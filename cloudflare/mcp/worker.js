// Cloudflare Worker: MCP-server voor de agenda, zodat Claude je agenda, notities en actiepunten kan lezen, en notities,
// actiepunten en labels kan toevoegen
// Een eigen Worker, los van cloudflare/worker.js; je zet hem uit zonder dat de app iets mist. Hij leest dezelfde
// Outlook-agenda (ICS_URL) en dezelfde database (DB) als de Worker van de app. In Outlook schrijft hij nooit. Wat hij aan
// notities toevoegt of wijzigt, zet hij in de database zoals de app dat doet (met een nieuwe versie), zodat de app het bij
// het volgende synchroniseren ophaalt. Per notitie wint de laatste wijziging, net als tussen je toestellen. Verwijderen kan hij niet.
//
// Beveiliging: Cloudflare Access staat ervoor, met Managed OAuth. Claude vraagt bij het koppelen om in te loggen; alleen
// wie aan je Access-regel voldoet, komt erin. Access stuurt bij elk verzoek een ondertekend bewijs mee
// (Cf-Access-Jwt-Assertion); deze Worker controleert dat zelf ook, zodat hij niets geeft als Access er per ongeluk niet
// voor staat. Zie README.md, 'MCP-server voor Claude'.
//
// Instellingen (Worker, Settings, Variables and Secrets), niet in deze code:
//   ICS_URL      de ICS-link van je gepubliceerde agenda (dezelfde als bij de Worker van de app)
//   TEAM_DOMEIN  je Cloudflare Access-teamdomein, bijvoorbeeld https://<team>.cloudflareaccess.com
//   ACCESS_AUD   de Application Audience (AUD) Tag van de Access-applicatie
// Database (Settings, Bindings, D1 database): variabele DB, dezelfde database als de Worker van de app.
//
// Het protocol: Streamable HTTP zonder sessie. Claude stuurt JSON-RPC met POST naar /mcp; elk antwoord is gewoon JSON.

import ICAL from 'ical.js';
import { maakOmzetter } from '../../js/ical.js';

const NAAM = 'agenda';
const VERSIE = '1';
const PROTOCOLLEN = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const TZ = 'Europe/Amsterdam';
const WERK_BEGIN = 8, WERK_EIND = 18, VRIJ_MIN = 30; // zoals in de app (app.js)
const MAX_DAGEN = 62; // hoogstens zo'n periode per vraag
const ZOEK_WEKEN = 26; // zoeken zonder periode: een halfjaar terug en vooruit, zoals in de app

// ---------------------------------------------------------------- tijd in Nederland
// De Worker draait in UTC; alles wat de gebruiker ziet (dagen, tijden, werktijd) is Nederlandse tijd.
const delen = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' });
const WEEKDAG = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
export function lokaal(ms) {
  const p = Object.fromEntries(delen.formatToParts(new Date(ms)).map((x) => [x.type, x.value]));
  return { j: +p.year, m: +p.month, d: +p.day, u: +p.hour, min: +p.minute, wd: WEEKDAG[p.weekday] };
}
// Een Nederlandse datum en tijd als tijdstip (ms)
export function vanLokaal(j, m, d, u = 0, min = 0) {
  const gok = Date.UTC(j, m - 1, d, u, min);
  const verschil = (t) => { const l = lokaal(t); return Date.UTC(l.j, l.m - 1, l.d, l.u, l.min) - t; };
  let t = gok - verschil(gok);
  t = gok - verschil(t);
  return t;
}
const pad = (n) => String(n).padStart(2, '0');
const datumTekst = (j, m, d) => `${j}-${pad(m)}-${pad(d)}`;
const klok = (ms) => { const l = lokaal(ms); return `${pad(l.u)}:${pad(l.min)}`; };
const DAGNAMEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
function leesDatum(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
  if (!m) return null;
  return { j: +m[1], m: +m[2], d: +m[3] };
}
const vandaag = () => { const l = lokaal(Date.now()); return { j: l.j, m: l.m, d: l.d }; };
const volgende = ({ j, m, d }, n = 1) => { const x = new Date(Date.UTC(j, m - 1, d + n)); return { j: x.getUTCFullYear(), m: x.getUTCMonth() + 1, d: x.getUTCDate() }; };
const dagnummer = ({ j, m, d }) => Date.UTC(j, m - 1, d) / 864e5;
const weekdag = ({ j, m, d }) => new Date(Date.UTC(j, m - 1, d)).getUTCDay();

// ---------------------------------------------------------------- feestdagen (zoals js/feestdagen.js; een test vergelijkt ze)
function pasen(jaar) {
  const a = jaar % 19, b = Math.floor(jaar / 100), c = jaar % 100;
  const d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114;
  return { j: jaar, m: Math.floor(n / 31), d: (n % 31) + 1 };
}
export function feestdag(dag) {
  const { j } = dag;
  const p = pasen(j);
  const koning = { j, m: 4, d: 27 };
  if (weekdag(koning) === 0) koning.d = 26;
  const lijst = [
    [{ j, m: 1, d: 1 }, 'Nieuwjaarsdag', true],
    [volgende(p, -2), 'Goede Vrijdag', false],
    [p, 'Eerste Paasdag', true],
    [volgende(p, 1), 'Tweede Paasdag', true],
    [koning, 'Koningsdag', true],
    [{ j, m: 5, d: 5 }, 'Bevrijdingsdag', j % 5 === 0],
    [volgende(p, 39), 'Hemelvaartsdag', true],
    [volgende(p, 49), 'Eerste Pinksterdag', true],
    [volgende(p, 50), 'Tweede Pinksterdag', true],
    [{ j, m: 12, d: 25 }, 'Eerste Kerstdag', true],
    [{ j, m: 12, d: 26 }, 'Tweede Kerstdag', true],
  ];
  const f = lijst.find(([x]) => x.m === dag.m && x.d === dag.d);
  return f ? { naam: f[1], vrij: f[2] } : null;
}

// ---------------------------------------------------------------- agenda
const omzetter = maakOmzetter(ICAL);
let bewaard = null; // { tijd, reeksen }: een paar minuten bewaren, zodat een gesprek niet elke vraag de agenda ophaalt
async function reeksen(env) {
  if (bewaard && Date.now() - bewaard.tijd < 5 * 6e4) return bewaard.reeksen;
  if (!env.ICS_URL) throw new Error('De Worker mist ICS_URL');
  const r = await fetch(env.ICS_URL.trim().replace(/^webcals?:\/\//i, 'https://'), { headers: { Accept: 'text/calendar' } });
  if (!r.ok) throw new Error(`Outlook gaf fout ${r.status}`);
  bewaard = { tijd: Date.now(), reeksen: omzetter.voorbereid(await r.text()) };
  return bewaard.reeksen;
}
// Afspraken die een periode van hele dagen raken; tijden als ms
export function uitrollen(rs, van, tot) {
  const a = vanLokaal(van.j, van.m, van.d), b = vanLokaal(...Object.values(volgende(tot)));
  return omzetter.uitrollen(rs, new Date(a), new Date(b)).map((e) => {
    const s = e.allDay ? vanLokaal(...e.start.split('-').map(Number)) : Date.parse(e.start);
    const t = e.allDay ? vanLokaal(...e.end.split('-').map(Number)) : Date.parse(e.end);
    return { ...e, s, t };
  });
}
function afspraakUit(e) {
  const uit = { titel: e.title || 'Zonder titel' };
  if (e.allDay) uit.hele_dag = true;
  else { uit.start = klok(e.s); uit.eind = klok(e.t); }
  if (e.location) uit.locatie = e.location;
  if (e.free) uit.beschikbaar = true; // telt niet als bezet
  if (e.tentative) uit.voorlopig = true;
  if (e.canceled) uit.geannuleerd = true;
  if (e.recurring) uit.herhaalt = true;
  return uit;
}
function periode(args, { zoeken = false } = {}) {
  let van = args.van ? leesDatum(args.van) : null;
  let tot = args.tot ? leesDatum(args.tot) : null;
  if ((args.van && !van) || (args.tot && !tot)) throw new Error('Geef datums als jjjj-mm-dd');
  if (!van && !tot && zoeken) { van = volgende(vandaag(), -7 * ZOEK_WEKEN); tot = volgende(vandaag(), 7 * ZOEK_WEKEN); }
  van = van || vandaag();
  tot = tot || van;
  if (dagnummer(tot) < dagnummer(van)) throw new Error('tot ligt voor van');
  if (!zoeken && dagnummer(tot) - dagnummer(van) >= MAX_DAGEN) throw new Error(`Hoogstens ${MAX_DAGEN} dagen per vraag`);
  return { van, tot };
}
function perDag(lijst, van, tot) {
  const dagen = [];
  for (let d = van; dagnummer(d) <= dagnummer(tot); d = volgende(d)) {
    const a = vanLokaal(d.j, d.m, d.d), b = vanLokaal(...Object.values(volgende(d)));
    const items = lijst.filter((e) => e.t > a && e.s < b).sort((x, y) => (x.allDay === y.allDay ? x.s - y.s : x.allDay ? -1 : 1));
    const f = feestdag(d);
    dagen.push({ datum: datumTekst(d.j, d.m, d.d), dag: DAGNAMEN[weekdag(d)], ...(f ? { feestdag: f.naam } : {}), afspraken: items.map(afspraakUit) });
  }
  return dagen;
}

async function toolAfspraken(args, env) {
  const zoek = String(args.zoek || '').trim().toLowerCase();
  const { van, tot } = periode(args, { zoeken: !!zoek });
  let lijst = uitrollen(await reeksen(env), van, tot);
  if (!zoek) return { dagen: perDag(lijst, van, tot) };
  lijst = lijst.filter((e) => `${e.title} ${e.location}`.toLowerCase().includes(zoek)).sort((x, y) => x.s - y.s);
  const uit = lijst.slice(0, 200).map((e) => { const l = lokaal(e.s); return { datum: datumTekst(l.j, l.m, l.d), dag: DAGNAMEN[l.wd], ...afspraakUit(e) }; });
  return { gevonden: lijst.length, ...(lijst.length > 200 ? { getoond: 200 } : {}), afspraken: uit };
}

// Vrije tijd zoals Vrij in de app: werkdagen van 08:00 tot 18:00, blokken vanaf een half uur, geen vrije feestdagen,
// en een afspraak op Beschikbaar telt niet als bezet. Voor vandaag alleen wat nog komt.
export function vrijeBlokken(lijst, d, minimum = VRIJ_MIN) {
  const f = feestdag(d);
  if ((f && f.vrij) || weekdag(d) === 0 || weekdag(d) === 6) return [];
  let van = vanLokaal(d.j, d.m, d.d, WERK_BEGIN);
  const tot = vanLokaal(d.j, d.m, d.d, WERK_EIND);
  van = Math.max(van, Math.ceil(Date.now() / 9e5) * 9e5);
  if (van >= tot) return [];
  const bezet = lijst.filter((e) => !e.allDay && !e.free && !e.canceled).map((e) => [Math.max(e.s, van), Math.min(e.t, tot)]).filter(([a, b]) => b > a).sort((x, y) => x[0] - y[0]);
  const blokken = [];
  let c = van;
  bezet.forEach(([a, b]) => { if (a > c) blokken.push([c, a]); c = Math.max(c, b); });
  if (tot > c) blokken.push([c, tot]);
  return blokken.filter(([a, b]) => b - a >= minimum * 6e4).map(([a, b]) => ({ start: klok(a), eind: klok(b), minuten: Math.round((b - a) / 6e4) }));
}
async function toolVrijeTijd(args, env) {
  const { van, tot } = periode(args);
  const minimum = Math.max(VRIJ_MIN, Math.min(600, Number(args.duur_minuten) || VRIJ_MIN));
  const lijst = uitrollen(await reeksen(env), van, tot);
  const dagen = [];
  for (let d = van; dagnummer(d) <= dagnummer(tot); d = volgende(d)) {
    const wd = weekdag(d);
    if (wd === 0 || wd === 6) continue;
    const f = feestdag(d);
    dagen.push({ datum: datumTekst(d.j, d.m, d.d), dag: DAGNAMEN[wd], ...(f ? { feestdag: f.naam } : {}), vrij: vrijeBlokken(lijst, d, minimum) });
  }
  return { werktijd: `${pad(WERK_BEGIN)}:00–${WERK_EIND}:00`, dagen };
}

// ---------------------------------------------------------------- notities, actiepunten en ruimtes (alleen lezen)
async function alleNotities(env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  try {
    const { results } = await env.DB.prepare('SELECT data FROM notities').all();
    return results.map((r) => JSON.parse(r.data)).filter((n) => n && !n.weg);
  } catch (e) {
    if (/no such table/i.test(String(e && e.message))) return [];
    throw e;
  }
}
const puntenVan = (n) => (Array.isArray(n.punten) ? n.punten : []).filter((p) => p && String(p.tekst || '').trim());
// De titel zoals in de app: die van de afspraak, anders de eerste regel, anders het eerste actiepunt
function titelVan(n) {
  if (n.afspraak) return n.afspraak.titel || 'Zonder titel';
  const eerste = String(n.tekst || '').split('\n').map((r) => r.trim()).find(Boolean);
  if (eerste) return eerste;
  const p = puntenVan(n)[0];
  return p ? p.tekst.trim() : 'Nieuwe notitie';
}
const momentVan = (n) => Number(n.afspraak ? n.afspraak.start : (n.gewijzigd || n.gemaakt)) || 0;
function momentTekst(ms) { const l = lokaal(ms); return `${datumTekst(l.j, l.m, l.d)} ${pad(l.u)}:${pad(l.min)}`; }
const labelsVan = (n) => (Array.isArray(n.labels) ? n.labels : []).map((l) => `#${String(l).replace(/^#/, '')}`);
const gewoon = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

async function toolNotities(args, env) {
  const zoek = gewoon(args.zoek), label = gewoon(String(args.label || '').replace(/^#/, ''));
  const max = Math.max(1, Math.min(100, Number(args.max) || 20));
  let lijst = await alleNotities(env);
  if (label) lijst = lijst.filter((n) => labelsVan(n).some((l) => gewoon(l.slice(1)) === label));
  if (zoek) lijst = lijst.filter((n) => gewoon(`${titelVan(n)} ${n.tekst} ${labelsVan(n).join(' ')} ${puntenVan(n).map((p) => p.tekst).join(' ')}`).includes(zoek));
  lijst.sort((a, b) => momentVan(b) - momentVan(a));
  return {
    gevonden: lijst.length,
    notities: lijst.slice(0, max).map((n) => ({
      id: n.id, titel: titelVan(n), moment: momentTekst(momentVan(n)),
      ...(labelsVan(n).length ? { labels: labelsVan(n) } : {}),
      open_actiepunten: puntenVan(n).filter((p) => !p.klaar).length,
      voorproef: String(n.tekst || '').replace(/\s+/g, ' ').trim().slice(0, 160),
    })),
  };
}
async function toolNotitie(args, env) {
  const n = (await alleNotities(env)).find((x) => x.id === String(args.id || ''));
  if (!n) throw new Error('Geen notitie met dat id');
  return {
    id: n.id, titel: titelVan(n), moment: momentTekst(momentVan(n)),
    ...(n.afspraak ? { afspraak: { titel: n.afspraak.titel, start: momentTekst(n.afspraak.start), ...(n.afspraak.end ? { eind: klok(n.afspraak.end) } : {}) } } : {}),
    labels: labelsVan(n), tekst: String(n.tekst || ''),
    actiepunten: puntenVan(n).map((p) => ({ id: p.id, tekst: p.tekst.trim(), klaar: !!p.klaar, ...(p.deadline ? { deadline: p.deadline } : {}) })),
  };
}
// Open actiepunten per groep, zoals Te doen in de app
const GROEPEN = ['Te laat', 'Vandaag', 'Morgen', 'Deze week', 'Later', 'Zonder deadline'];
function groepVan(deadline) {
  const d = leesDatum(deadline);
  if (!d) return 'Zonder deadline';
  const dagen = dagnummer(d) - dagnummer(vandaag());
  return dagen < 0 ? 'Te laat' : dagen === 0 ? 'Vandaag' : dagen === 1 ? 'Morgen' : dagen < 7 ? 'Deze week' : 'Later';
}
async function toolActiepunten(args, env) {
  const items = [];
  for (const n of await alleNotities(env)) {
    for (const p of puntenVan(n)) {
      if (p.klaar && !args.ook_afgevinkt) continue;
      items.push({ groep: p.klaar ? 'Afgevinkt' : groepVan(p.deadline), id: p.id, tekst: p.tekst.trim(), ...(p.deadline ? { deadline: p.deadline } : {}), notitie: titelVan(n), notitie_id: n.id });
    }
  }
  items.sort((a, b) => (a.deadline || '9999').localeCompare(b.deadline || '9999'));
  const groepen = [...GROEPEN, 'Afgevinkt'].map((g) => ({ groep: g, actiepunten: items.filter((i) => i.groep === g).map(({ groep, ...rest }) => rest) })).filter((g) => g.actiepunten.length);
  return { open: items.filter((i) => i.groep !== 'Afgevinkt').length, groepen };
}
async function toolRuimtes(args, env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  try {
    const r = await env.DB.prepare("SELECT data FROM lijsten WHERE sleutel = 'ruimtes'").first();
    return { ruimtes: r ? JSON.parse(r.data) : [] };
  } catch (e) {
    if (/no such table/i.test(String(e && e.message))) return { ruimtes: [] };
    throw e;
  }
}

// ---------------------------------------------------------------- notities, actiepunten en labels toevoegen
// Labels zijn tags zoals in de app (js/notities.js): één woord in kleine letters, spaties worden streepjes, zonder hekje.
// Een label dat al bestaat (ook met andere hoofdletters of accenten) houdt zijn bestaande schrijfwijze.
const tagVan = (l) => String(l).replace(/[#,]/g, ' ').trim().toLowerCase().replace(/\s+/g, '-');
function labelsNaar(invoer, bestaande) {
  const uit = [];
  for (const l of Array.isArray(invoer) ? invoer : []) {
    const t = tagVan(l);
    if (!t) continue;
    const zelfde = bestaande.find((x) => gewoon(tagVan(x)) === gewoon(t));
    const label = zelfde ? tagVan(zelfde) : t;
    if (!uit.some((x) => gewoon(x) === gewoon(label))) uit.push(label);
  }
  return uit;
}
const alleLabels = (lijst) => lijst.flatMap((n) => (Array.isArray(n.labels) ? n.labels : []));
function puntVan(p) {
  const tekst = String((p && p.tekst) || '').trim();
  if (!tekst) throw new Error('Een actiepunt heeft tekst nodig');
  if (p.deadline != null && p.deadline !== '' && !leesDatum(p.deadline)) throw new Error('Geef een deadline als jjjj-mm-dd');
  return { id: crypto.randomUUID(), tekst, klaar: false, deadline: p.deadline ? String(p.deadline) : null };
}
// Bewaren zoals de Worker van de app: een nieuwe versie, zodat de app hem bij het volgende synchroniseren ophaalt
async function bewaarNotitie(env, n) {
  n.gewijzigd = Math.max(Date.now(), (n.gewijzigd || 0) + 1);
  await env.DB.batch([
    env.DB.prepare('CREATE TABLE IF NOT EXISTS notities (id TEXT PRIMARY KEY, gewijzigd INTEGER NOT NULL, versie INTEGER NOT NULL, data TEXT NOT NULL)'),
    env.DB.prepare('CREATE INDEX IF NOT EXISTS notities_versie ON notities (versie)'),
  ]);
  await env.DB.prepare(`INSERT INTO notities (id, gewijzigd, versie, data)
    VALUES (?1, ?2, (SELECT COALESCE(MAX(versie), 0) + 1 FROM notities), ?3)
    ON CONFLICT(id) DO UPDATE SET gewijzigd = excluded.gewijzigd, versie = excluded.versie, data = excluded.data
    WHERE excluded.gewijzigd > notities.gewijzigd`).bind(n.id, n.gewijzigd, JSON.stringify(n)).run();
  return n;
}
async function notitieMetId(env, id) {
  const lijst = await alleNotities(env);
  const n = lijst.find((x) => x.id === String(id || ''));
  if (!n) throw new Error('Geen notitie met dat id');
  return { n, lijst };
}
const puntUit = (p) => ({ id: p.id, tekst: String(p.tekst).trim(), klaar: !!p.klaar, ...(p.deadline ? { deadline: p.deadline } : {}) });
const kortUit = (n) => ({ id: n.id, titel: titelVan(n), labels: labelsVan(n), actiepunten: puntenVan(n).map(puntUit) });

async function toolNotitieMaken(args, env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  const tekst = String(args.tekst || '').replace(/\r\n?/g, '\n').trim();
  const punten = (Array.isArray(args.actiepunten) ? args.actiepunten : []).map(puntVan);
  if (!tekst && !punten.length) throw new Error('Een notitie heeft tekst of een actiepunt nodig');
  const lijst = await alleNotities(env);
  const nu = Date.now();
  const n = { id: crypto.randomUUID(), tekst, labels: labelsNaar(args.labels, alleLabels(lijst)), punten, afspraak: null, gemaakt: nu, gewijzigd: nu, weg: false };
  await bewaarNotitie(env, n);
  return { gemaakt: kortUit(n) };
}
// Een actiepunt in een notitie, of zonder notitie_id een los actiepunt (in de app: een notitie met alleen dat punt)
async function toolActiepuntToevoegen(args, env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  const p = puntVan(args);
  if (!args.notitie_id) {
    const nu = Date.now();
    const n = { id: crypto.randomUUID(), tekst: '', labels: [], punten: [p], afspraak: null, gemaakt: nu, gewijzigd: nu, weg: false };
    await bewaarNotitie(env, n);
    return { toegevoegd: { tekst: p.tekst, ...(p.deadline ? { deadline: p.deadline } : {}) }, notitie: kortUit(n) };
  }
  const { n } = await notitieMetId(env, args.notitie_id);
  n.punten = [...(Array.isArray(n.punten) ? n.punten : []), p];
  await bewaarNotitie(env, n);
  return { toegevoegd: { tekst: p.tekst, ...(p.deadline ? { deadline: p.deadline } : {}) }, notitie: kortUit(n) };
}
async function toolLabelsWijzigen(args, env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  const { n, lijst } = await notitieMetId(env, args.notitie_id);
  const weg = new Set(labelsNaar(args.verwijderen, []).map(gewoon));
  const huidig = (Array.isArray(n.labels) ? n.labels : []).filter((l) => !weg.has(gewoon(tagVan(l))));
  const erbij = labelsNaar(args.toevoegen, alleLabels(lijst)).filter((l) => !huidig.some((x) => gewoon(tagVan(x)) === gewoon(l)));
  if (!erbij.length && huidig.length === (n.labels || []).length) return { ongewijzigd: true, notitie: kortUit(n) };
  n.labels = [...huidig, ...erbij];
  await bewaarNotitie(env, n);
  return { notitie: kortUit(n) };
}

// Afvinken (of weer open zetten), zoals het rondje in de app. Het punt op id, of op tekst als die maar bij één punt past.
async function toolActiepuntAfvinken(args, env) {
  if (!env.DB) throw new Error('De Worker heeft geen database (DB)');
  const { n } = await notitieMetId(env, args.notitie_id);
  const lijst = Array.isArray(n.punten) ? n.punten : [];
  let p = args.actiepunt_id ? lijst.find((x) => x && x.id === String(args.actiepunt_id)) : null;
  if (!p && args.tekst) {
    const zoek = gewoon(String(args.tekst).trim());
    const passend = lijst.filter((x) => x && String(x.tekst || '').trim() && gewoon(x.tekst).includes(zoek));
    const precies = passend.filter((x) => gewoon(String(x.tekst).trim()) === zoek);
    if (precies.length === 1 || passend.length === 1) p = precies.length === 1 ? precies[0] : passend[0];
    else if (passend.length > 1) throw new Error(`Die tekst past bij ${passend.length} actiepunten; geef het actiepunt_id`);
  }
  if (!p) throw new Error('Geen actiepunt gevonden in die notitie');
  const klaar = args.klaar !== false;
  if (!!p.klaar === klaar) return { ongewijzigd: true, actiepunt: puntUit(p), notitie: kortUit(n) };
  n.punten = lijst.map((x) => (x === p ? { ...x, klaar } : x));
  await bewaarNotitie(env, n);
  return { actiepunt: puntUit({ ...p, klaar }), notitie: kortUit(n) };
}

// ---------------------------------------------------------------- de tools
const datum = { type: 'string', description: 'Datum als jjjj-mm-dd (Nederlandse tijd)', pattern: '^\\d{4}-\\d{2}-\\d{2}$' };
const lezen = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const schrijven = { readOnlyHint: false, destructiveHint: false, idempotentHint: false, openWorldHint: false };
const punt = { type: 'object', properties: { tekst: { type: 'string' }, deadline: { ...datum, description: 'Deadline als jjjj-mm-dd (optioneel)' } }, required: ['tekst'] };
const labels = { type: 'array', items: { type: 'string' }, description: 'Labels (tags), met of zonder #; een bestaand label houdt zijn schrijfwijze' };
export const TOOLS = [
  {
    name: 'afspraken', title: 'Afspraken',
    description: 'Afspraken uit de Outlook-agenda, per dag (zonder zoek) of als lijst van treffers (met zoek). Zonder van is het vandaag; zonder tot alleen die dag; hoogstens 62 dagen. Met zoek zonder datums: een halfjaar terug en vooruit. Een afspraak met beschikbaar telt niet als bezet. Tijden zijn Nederlandse tijd.',
    inputSchema: { type: 'object', properties: { van: datum, tot: datum, zoek: { type: 'string', description: 'Zoek in titel en locatie (hoofdletters tellen niet)' } } },
    annotations: lezen, run: toolAfspraken,
  },
  {
    name: 'vrije_tijd', title: 'Vrije tijd',
    description: 'Vrije blokken op werkdagen (08:00–18:00), zoals Vrij in de app: geen weekend, geen vrije feestdagen, afspraken op Beschikbaar tellen niet mee. Voor vandaag alleen wat nog komt. Zonder van is het vandaag; hoogstens 62 dagen.',
    inputSchema: { type: 'object', properties: { van: datum, tot: datum, duur_minuten: { type: 'integer', minimum: 30, maximum: 600, description: 'Alleen blokken van minstens zo lang (standaard 30)' } } },
    annotations: lezen, run: toolVrijeTijd,
  },
  {
    name: 'notities', title: 'Notities zoeken',
    description: 'Notities uit de app, de nieuwste eerst, met titel, moment, labels, aantal open actiepunten en een voorproef. Zoek in tekst, titel, labels en actiepunten, of filter op een label. Gebruik notitie voor de hele tekst.',
    inputSchema: { type: 'object', properties: { zoek: { type: 'string' }, label: { type: 'string', description: 'Label, met of zonder #' }, max: { type: 'integer', minimum: 1, maximum: 100, description: 'Hoeveel notities (standaard 20)' } } },
    annotations: lezen, run: toolNotities,
  },
  {
    name: 'notitie', title: 'Notitie',
    description: 'Eén notitie helemaal: tekst, labels, de afspraak waar hij bij hoort en de actiepunten.',
    inputSchema: { type: 'object', properties: { id: { type: 'string', description: 'Het id uit notities of actiepunten' } }, required: ['id'] },
    annotations: lezen, run: toolNotitie,
  },
  {
    name: 'actiepunten', title: 'Actiepunten',
    description: 'Open actiepunten uit alle notities, per groep zoals Te doen in de app: Te laat, Vandaag, Morgen, Deze week, Later, Zonder deadline. Met de notitie waar elk punt bij hoort.',
    inputSchema: { type: 'object', properties: { ook_afgevinkt: { type: 'boolean', description: 'Ook afgevinkte punten (standaard niet)' } } },
    annotations: lezen, run: toolActiepunten,
  },
  {
    name: 'ruimtes', title: 'Ruimtes',
    description: 'De vergaderruimtes uit de app, met naam en e-mailadres.',
    inputSchema: { type: 'object', properties: {} },
    annotations: lezen, run: toolRuimtes,
  },
  {
    name: 'notitie_maken', title: 'Notitie maken',
    description: 'Een nieuwe losse notitie in de app, met tekst (de eerste regel is de titel), eventueel labels en actiepunten met een deadline. Hij verschijnt op je toestellen bij het volgende synchroniseren.',
    inputSchema: { type: 'object', properties: { tekst: { type: 'string', description: 'De tekst; de eerste regel is de titel' }, labels, actiepunten: { type: 'array', items: punt } }, required: ['tekst'] },
    annotations: schrijven, run: toolNotitieMaken,
  },
  {
    name: 'actiepunt_toevoegen', title: 'Actiepunt toevoegen',
    description: 'Een actiepunt toevoegen aan een bestaande notitie (met notitie_id uit notities), of zonder notitie_id als los actiepunt. Eventueel met een deadline.',
    inputSchema: { type: 'object', properties: { tekst: { type: 'string' }, deadline: { ...datum, description: 'Deadline als jjjj-mm-dd (optioneel)' }, notitie_id: { type: 'string', description: 'De notitie waar het punt in komt; leeg voor een los actiepunt' } }, required: ['tekst'] },
    annotations: schrijven, run: toolActiepuntToevoegen,
  },
  {
    name: 'labels_wijzigen', title: 'Labels wijzigen',
    description: 'Labels (tags) van een notitie toevoegen of weghalen.',
    inputSchema: { type: 'object', properties: { notitie_id: { type: 'string' }, toevoegen: labels, verwijderen: labels }, required: ['notitie_id'] },
    annotations: schrijven, run: toolLabelsWijzigen,
  },
  {
    name: 'actiepunt_afvinken', title: 'Actiepunt afvinken',
    description: 'Een actiepunt afvinken, zoals het rondje in de app, of met klaar: false weer open zetten. Geef de notitie_id en het actiepunt_id (uit actiepunten of notitie), of de tekst van het punt als die maar bij één punt in de notitie past.',
    inputSchema: { type: 'object', properties: { notitie_id: { type: 'string' }, actiepunt_id: { type: 'string' }, tekst: { type: 'string', description: 'Als er geen actiepunt_id is: (een deel van) de tekst' }, klaar: { type: 'boolean', description: 'Standaard true; false zet het punt weer open' } }, required: ['notitie_id'] },
    annotations: { ...schrijven, idempotentHint: true }, run: toolActiepuntAfvinken,
  },
];

// ---------------------------------------------------------------- JSON-RPC
const rpc = (id, result) => ({ jsonrpc: '2.0', id, result });
const rpcFout = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });
export async function behandel(bericht, env) {
  if (!bericht || bericht.jsonrpc !== '2.0' || typeof bericht.method !== 'string') return rpcFout(bericht && bericht.id !== undefined ? bericht.id : null, -32600, 'Ongeldig verzoek');
  const { id, method, params = {} } = bericht;
  if (id === undefined) return null; // een melding (zoals notifications/initialized): geen antwoord
  if (method === 'initialize') {
    const gevraagd = params.protocolVersion;
    return rpc(id, {
      protocolVersion: PROTOCOLLEN.includes(gevraagd) ? gevraagd : PROTOCOLLEN[0],
      capabilities: { tools: {} },
      serverInfo: { name: NAAM, title: 'Agenda', version: VERSIE },
      instructions: 'De agenda, notities en actiepunten van de gebruiker, uit zijn agenda-app. De agenda is alleen lezen. Notities, actiepunten en labels kun je toevoegen, en actiepunten afvinken; dat verschijnt in de app bij het volgende synchroniseren. Datums als jjjj-mm-dd, tijden in Nederlandse tijd. Afspraken op beschikbaar tellen niet als bezet.',
    });
  }
  if (method === 'ping') return rpc(id, {});
  if (method === 'tools/list') return rpc(id, { tools: TOOLS.map(({ run, ...t }) => t) });
  if (method === 'tools/call') {
    const tool = TOOLS.find((t) => t.name === params.name);
    if (!tool) return rpcFout(id, -32602, `Onbekende tool: ${params.name}`);
    try {
      const uit = await tool.run(params.arguments || {}, env);
      return rpc(id, { content: [{ type: 'text', text: JSON.stringify(uit) }], structuredContent: uit });
    } catch (e) {
      return rpc(id, { content: [{ type: 'text', text: e && e.message ? e.message : String(e) }], isError: true });
    }
  }
  return rpcFout(id, -32601, `Onbekende methode: ${method}`);
}

// ---------------------------------------------------------------- Cloudflare Access controleren
// Het bewijs van Access (een JWT, RS256) moet kloppen: ondertekend met een sleutel van je teamdomein, voor deze
// applicatie (aud), niet verlopen. Zo geeft de Worker niets als Access er niet voor staat.
let sleutels = null; // { tijd, lijst }
const b64url = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((s.length + 3) % 4)), (c) => c.charCodeAt(0));
async function accessSleutels(team) {
  if (sleutels && Date.now() - sleutels.tijd < 36e5) return sleutels.lijst;
  const r = await fetch(`${team}/cdn-cgi/access/certs`);
  if (!r.ok) throw new Error('Geen sleutels van Access');
  sleutels = { tijd: Date.now(), lijst: (await r.json()).keys || [] };
  return sleutels.lijst;
}
export async function controleerAccess(request, env, { haalSleutels = accessSleutels } = {}) {
  const team = String(env.TEAM_DOMEIN || '').trim().replace(/\/+$/, '');
  const aud = String(env.ACCESS_AUD || '').trim();
  if (!team || !aud) return 'De Worker mist TEAM_DOMEIN of ACCESS_AUD';
  const jwt = request.headers.get('Cf-Access-Jwt-Assertion');
  if (!jwt) return 'Geen toegang';
  const [h, p, s] = jwt.split('.');
  if (!h || !p || !s) return 'Geen toegang';
  let kop, inhoud;
  try { kop = JSON.parse(new TextDecoder().decode(b64url(h))); inhoud = JSON.parse(new TextDecoder().decode(b64url(p))); } catch (e) { return 'Geen toegang'; }
  if (kop.alg !== 'RS256') return 'Geen toegang';
  const jwk = (await haalSleutels(team)).find((k) => k.kid === kop.kid);
  if (!jwk) return 'Geen toegang';
  const sleutel = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const goed = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', sleutel, b64url(s), new TextEncoder().encode(`${h}.${p}`));
  if (!goed) return 'Geen toegang';
  const nu = Date.now() / 1000;
  const auds = Array.isArray(inhoud.aud) ? inhoud.aud : [inhoud.aud];
  if (!auds.includes(aud) || inhoud.iss !== team || !(inhoud.exp > nu) || (inhoud.nbf && inhoud.nbf > nu + 60)) return 'Geen toegang';
  return null;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.replace(/\/+$/, '') !== '/mcp') return new Response('Niet gevonden', { status: 404 });
    const fout = await controleerAccess(request, env);
    if (fout) return new Response(fout, { status: fout.startsWith('De Worker') ? 500 : 403 });
    if (request.method !== 'POST') return new Response('Alleen POST', { status: 405, headers: { Allow: 'POST' } });
    let invoer;
    try { invoer = JSON.parse(await request.text()); } catch (e) { return Response.json(rpcFout(null, -32700, 'Geen geldige JSON'), { status: 400 }); }
    const antwoorden = (await Promise.all((Array.isArray(invoer) ? invoer : [invoer]).map((b) => behandel(b, env)))).filter(Boolean);
    if (!antwoorden.length) return new Response(null, { status: 202 });
    return Response.json(Array.isArray(invoer) ? antwoorden : antwoorden[0], { headers: { 'Cache-Control': 'no-store' } });
  },
};
