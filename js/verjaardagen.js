// Agenda, verjaardagen
// Verjaardagen uit een vCard-bestand (.vcf), bijvoorbeeld uit Contacten op de iPhone. Alleen op dit toestel (IndexedDB).
// In Week en Vooruitblik staat bij Opvallend en Alles een regel met wie er jarig is, boven de actiepunten.
// Gewoon script (geen module): het deelt de bovenste laag met de andere bestanden; de volgorde staat in index.html.
'use strict';

let VERJAARDAGEN = new Map(); // 'MM-DD' → [{ naam, jaar }], jaar is null als het geboortejaar onbekend is
let VERJAARDAGEN_INFO = null; // { naam, datum, aantal }

// BDAY in een vCard: '2005-10-23', '20051023', '--10-23' (vCard 4) of met een tijd erachter. iOS zet bij een verjaardag
// zonder jaar 1604 neer, met X-APPLE-OMIT-YEAR=1604.
function leesVerjaardag(regel) {
  const kop = regel.slice(0, regel.indexOf(':'));
  const waarde = regel.slice(regel.indexOf(':') + 1).trim();
  const m = waarde.match(/^(\d{4}|--)-?(\d{2})-?(\d{2})/);
  if (!m) return null;
  const maand = Number(m[2]), dag = Number(m[3]);
  if (maand < 1 || maand > 12 || dag < 1 || dag > 31) return null;
  const zonder = kop.match(/X-APPLE-OMIT-YEAR=(\d{4})/i);
  const jaar = m[1] === '--' || (zonder && zonder[1] === m[1]) || m[1] === '1604' ? null : Number(m[1]);
  return { maand, dag, jaar };
}

// Tekst van een vCard-bestand → [{ naam, maand, dag, jaar }], zonder dubbele, op datum. Alleen contacten met een verjaardag,
// en daarvan alleen de naam en de datum: telefoonnummers, adressen en de rest van het bestand bewaart de app niet.
function leesVerjaardagen(tekst) {
  tekst = String(tekst || '').replace(/^﻿/, '');
  if (!/BEGIN:VCARD/i.test(tekst)) return [];
  const regels = tekst.replace(/\r\n?/g, '\n').replace(/\n[ \t]/g, '').split('\n'); // vervolgregels plakken
  const waarde = (r) => r.slice(r.indexOf(':') + 1).replace(/\\([,;\\])/g, '$1').replace(/\s+/g, ' ').trim();
  const uit = [], gezien = new Set();
  let naam = '', n = '', bday = null;
  for (const r of regels) {
    if (/^BEGIN:VCARD/i.test(r)) { naam = ''; n = ''; bday = null; }
    else if (/^(item\d+\.)?FN[;:]/i.test(r)) naam = waarde(r);
    else if (/^(item\d+\.)?N[;:]/i.test(r)) { const [achter, voor, , tussen] = r.slice(r.indexOf(':') + 1).split(';'); n = [voor, tussen, achter].map((x) => (x || '').trim()).filter(Boolean).join(' '); }
    else if (/^(item\d+\.)?BDAY[;:]/i.test(r)) bday = leesVerjaardag(r.replace(/^item\d+\./i, ''));
    else if (/^END:VCARD/i.test(r) && bday) {
      const wie = naam || n;
      const sleutel = `${wie.toLowerCase()}|${bday.maand}|${bday.dag}`;
      if (wie && !gezien.has(sleutel)) { gezien.add(sleutel); uit.push({ naam: wie, ...bday }); }
    }
  }
  return uit.sort((a, b) => a.maand - b.maand || a.dag - b.dag || a.naam.localeCompare(b.naam, 'nl'));
}

const mmdd = (maand, dag) => `${String(maand).padStart(2, '0')}-${String(dag).padStart(2, '0')}`;
function zetVerjaardagen(lijst) {
  VERJAARDAGEN = new Map();
  lijst.forEach((v) => {
    const k = mmdd(v.maand, v.dag);
    if (!VERJAARDAGEN.has(k)) VERJAARDAGEN.set(k, []);
    VERJAARDAGEN.get(k).push({ naam: v.naam, jaar: v.jaar });
  });
}

async function laadVerjaardagen() {
  try {
    const b = await IDB.get('verjaardagen');
    if (b && Array.isArray(b.lijst)) { zetVerjaardagen(b.lijst); VERJAARDAGEN_INFO = { naam: b.naam, datum: b.datum, aantal: b.lijst.length }; }
  } catch (e) { /* geen opslag: dan zonder verjaardagen */ }
}

async function openVerjaardagen(bestand) {
  if (!bestand) return;
  const lijst = leesVerjaardagen(await bestand.text());
  if (!lijst.length) throw new Error('geen verjaardagen');
  const b = { naam: bestand.name, datum: Date.now(), lijst };
  zetVerjaardagen(lijst);
  VERJAARDAGEN_INFO = { naam: b.naam, datum: b.datum, aantal: lijst.length };
  await IDB.set('verjaardagen', b).catch(() => {});
  return lijst.length;
}

async function vergeetVerjaardagen() {
  VERJAARDAGEN = new Map(); VERJAARDAGEN_INFO = null;
  await IDB.del('verjaardagen').catch(() => {});
}

// Wie er op een dag jarig is. Wie op 29 februari jarig is, viert het in een gewoon jaar op 28 februari.
function jarigOp(d) {
  const lijst = [...(VERJAARDAGEN.get(mmdd(d.getMonth() + 1, d.getDate())) || [])];
  const schrikkel = (j) => (j % 4 === 0 && j % 100 !== 0) || j % 400 === 0;
  if (d.getMonth() === 1 && d.getDate() === 28 && !schrikkel(d.getFullYear())) lijst.push(...(VERJAARDAGEN.get('02-29') || []));
  return lijst.map((v) => ({ naam: v.naam, leeftijd: v.jaar && v.jaar <= d.getFullYear() ? d.getFullYear() - v.jaar : null }));
}

// Eén regel met een cadeautje: 'Anna Jansen (21), Bram de Vries'. De leeftijd alleen als het geboortejaar bekend is.
function verjaardagHtml(d) {
  const lijst = jarigOp(d);
  if (!lijst.length) return '';
  const wie = lijst.map((v) => `<span class="jnaam">${esc(v.naam)}</span>${v.leeftijd !== null ? ` <span class="jleeftijd">(${v.leeftijd})</span>` : ''}`).join(', ');
  const label = `Jarig: ${lijst.map((v) => (v.leeftijd !== null ? `${v.naam}, ${v.leeftijd}` : v.naam)).join('; ')}`;
  return `<div class="verjaardag" aria-label="${esc(label)}"><span class="jicoon">${I.cadeau}</span><span class="jwie">${wie}</span></div>`;
}
