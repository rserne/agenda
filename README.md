# Agenda

Je week in één oogopslag, als web-app (PWA) voor iPhone, iPad en laptop. De app leest je Outlook-agenda en laat zien wat opvalt: externe overleggen en interne afspraken die niet vast zijn. Daarnaast toont hij alles, of juist waar je nog tijd hebt.

- **Week:** per dag een lijst, met Opvallend, Alles en Vrij. De dagkop blijft bovenaan staan tijdens het scrollen. Op de telefoon trek je onderaan door naar de volgende week.
- **Vooruitblik:** zeven dagen vanaf vandaag in tegels. Extern en intern ad hoc zijn gevuld, een vast overleg is alleen omlijnd; in het donker is de vulling zacht, met lichte tekst, zodat de tegels niet feller zijn dan de rest van het scherm. Van vandaag staan alleen de afspraken die nog komen of nu bezig zijn; wat al voorbij is, verdwijnt vanzelf. Op de telefoon trek je onderaan door naar de volgende zeven dagen.
- **Weekkiezer:** tik op de titel; op de iPhone en de iPad staand is dat het label in de accentkleur, 'Week 46 ⌄' of 'Vooruitblik ⌄', met de datums eronder als grote titel (28 pt vet, de maand in drie letters: '9–15 nov', '28 nov – 4 dec'). Elke werkdag kleurt mee met hoe vol hij is (een heatmap): grijs bij een rustige dag, geel vanaf drie uur en rood vanaf zes uur aan afspraken (`MID_HOURS`, `FULL_HOURS`). Ook de dagen die al voorbij zijn, zodat je ziet hoe druk de afgelopen weken waren.
- **Detailscherm:** locatie, Teams-link, organisator en deelnemers per organisatie, notities uit de uitnodiging, je eigen notitie, en mailen naar één of alle deelnemers.
- **Notities:** een eigen tab met je notities, bij een afspraak of los, met labels. Bovenin zoek je, daaronder filter je op label.
- **Zoeken:** in je afspraken, op titel en locatie, verdeeld over Komend en Geweest.
- **Feestdagen:** de elf officiële feestdagen staan onder de dagkop; op een vrije feestdag stelt de app geen vrije tijden voor.

Zonder bouwstap: alle bestanden draaien zoals ze zijn op GitHub Pages. Licht en donker volgen de instelling van het toestel.

**Formaten**
- **Telefoon:** onderin het tandwiel (Instellingen) als rond knopje links, de tabs Agenda en Notities in het midden en de plusknop rechts. In de agenda een kop met titel, het weergaveknopje (Week of Vooruitblik, met een menu zoals in Outlook) en ‹ ›; nog een tik op de tab Agenda brengt je naar vandaag, zoals in Outlook. Daaronder de schakelaar; in de tab Notities staat daar het zoekveld. Scroll je in de agenda omlaag, dan worden de datums kleiner (20 pt), zoals in de apps van Apple; de schakelaar blijft staan, zodat je ook halverwege de week kunt wisselen; een stukje terug omhoog of bovenaan klapt de kop weer uit. Een marge onder de kop vult het verschil op, zodat de inhoud niet verspringt. Springt de app zelf naar een dag (vandaag, wisselen van filter), dan blijft de kop zoals hij is. Panelen komen van onderen. Agenda opent de weergave die je het laatst koos.
- **Tablet (vanaf 768 punten):** dezelfde opbouw in een kolom van 760 punten, Vooruitblik met vier tegels naast elkaar.
- **Desktop (vanaf 1200 punten):** in de stijl van Agenda op de Mac. Een zijbalk met de maandkalender (heatmap), de kopjes Agenda (Week, Vooruitblik) en Notities (Alle notities, Actiepunten, en in de tab Notities de labels), en onderaan Instellingen; een werkbalk met Opvallend, Alles of Vrij en ‹ Vandaag › (bij Notities het zoekveld), en de werkdagen als kolommen naast elkaar met een gekleurd streepje per afspraak. Het detailscherm opent als dialoog midden in beeld. Op de iPad liggend staat dezelfde balk als op de iPhone onderin, maar links (tandwiel, Agenda en Notities, plusknop), en het weergaveknopje in de werkbalk. De zijbalk klap je daar in en uit: in de agenda met de maandkalender (standaard dicht), in Notities met de filters (standaard open).

**Nieuwe afspraak.** Tik op de plusknop naast de tabbalk (op de desktop **Nieuw** in de werkbalk) en kies **Nieuwe afspraak**: je kiest de dag en de duur (standaard een uur, in stappen van een kwartier) en de app stelt begintijden voor die in je vrije blokken passen, tussen 8:00 en 18:00. Kies je zelf een andere tijd die botst, dan zie je meteen met welke afspraak. Een balk toont de werkdag: elk overleg in grijs, de vrije tijd in lichtblauw en de tijd die je kiest. Tik je op de balk, dan zie je eronder welke afspraken het zijn; vet zijn de afspraken die overlappen met de gekozen tijd (of iets aansluit, zie je aan de balk). Tik je op een vrij blok, dan blijft alles binnen dat blok; met **Andere tijd** kies je toch een tijd daarbuiten, en dan mag de duur ook langer zijn dan het blok. Omdat de app je agenda alleen leest, opent **Afmaken in Outlook** Outlook met alles ingevuld: titel, tijd, locatie, deelnemers en notitie. Daar sla je de afspraak op en verstuur je de uitnodiging. Op iPhone en iPad gaat dat naar de Outlook-app (`ms-outlook://events/new`), met de tijden in UTC en een Z erachter: een tijd zonder tijdzone leest de Outlook-app als UTC, waardoor 06:40 in de winter 07:40 werd. Elders gaat het naar Outlook op het web. **Openen in Outlook** in het detailscherm opent de app op de dag van de afspraak (`ms-outlook://events?date=…`); naar de afspraak zelf springen kan niet, want de gepubliceerde agenda bevat het id van Outlook niet. Een .ics-bestand downloaden kan ook, voor andere agenda's.

**Tijden uit een mail.** Vraagt iemand of je op een van een paar momenten kunt, tik dan op de plusknop (op de desktop **Nieuw**), kies **Tijden uit een mail** en plak de tekst. De app leest de dagen en tijden eruit en legt ze naast je agenda: per tijdvak zie je de begintijden in kleur: blauw is vrij (net als in Vrij), geel overlapt gedeeltelijk (net als het label Overlap), rood is helemaal bezet. Een tijdlijntje van een uur voor tot een uur na het tijdvak toont elk overleg in grijs, de vrije tijd in lichtblauw en de tijd die je kiest; zo zie je of die aansluit op een overleg ervoor of erna. Welke overleggen dat zijn, staat eronder, net als bij Nieuwe afspraak: één lijst op tijd, vet als het overlapt met een tijd die je in dat tijdvak kiest. Na het plakken klapt het tekstveld in tot drie regels, zodat de tijden meteen in beeld staan; **Hele tekst tonen** klapt het weer uit. **Inplannen** verschijnt zodra je precies één tijd kiest. Als begintijd stelt de app de vrije momenten voor, per half uur, en ook het begin en einde van elk overleg in het tijdvak: daar kun je een overleg overslaan.  Het antwoord noemt alleen de tijden die je kiest, nooit een reden. De duur haalt hij uit de tekst ('een uurtje', 'half uur', '45 minuten'), en die kun je aanpassen. Kies een of meer tijden en tik op **Antwoord kopiëren**: bij één tijd een zin ('Ik kan op maandag 9 november van 13:30 tot 14:30.'), bij meer 'Ik kan op de volgende tijdstippen:' met de dagen en tijden als opsomming. Of kies er één en tik op **Inplannen**: dan staat Nieuwe afspraak klaar, met Microsoft Teams bij Locatie als de mail 'online' of 'Teams' noemt.

**Sluiten met invoer.** Nieuwe afspraak en Tijden uit een mail openen altijd leeg; de app onthoudt niets van de vorige keer. Sluit je een van de twee terwijl je iets hebt ingevuld (een onderwerp, locatie, deelnemers of notitie, of een geplakte tekst), dan vraagt de app eerst of je wilt stoppen, hoe je ook sluit: met de knop, Escape, omlaag vegen of een tik ernaast. Ben je klaar, dan komt de vraag niet: bij Nieuwe afspraak na Afmaken in Outlook of het downloaden van het .ics-bestand, bij Tijden uit een mail na het kopiëren van het antwoord of na Inplannen. Een andere duur, dag of begintijd telt niet als invoer.

**Zoeken in de agenda.** Op de iPhone en de iPad staand tik je op het vergrootglas naast het weergaveknopje. Het zoekveld komt dan op de plek van Opvallend, Alles en Vrij, met **Annuleer** erachter, en de resultaten staan op de plek van de week. Op de iPad liggend en de Mac staat het zoekveld altijd in de werkbalk, met de resultaten in een lijst er direct onder, zoals de suggesties onder het zoekveld in Notities. De app zoekt in de titel en de locatie, zonder op hoofdletters of accenten te letten ('ecole' vindt École). Met meer woorden moeten ze er allemaal in staan. De resultaten staan onder **Komend** (de eerstvolgende bovenaan) en **Geweest** (de laatste bovenaan), met de gevonden woorden gemarkeerd. Een vast overleg staat er per groep één keer in, met bijvoorbeeld 'Om de week, nog 12 keer'; tik daarop om alle keren te zien. Op de telefoon opent een tik op een resultaat de afspraak. Op de iPad liggend en de Mac sluit een tik de lijst en zet hij de week op die afspraak, met een blauwe rand eromheen, ook als het een vast overleg is dat Opvallend anders verbergt. Een tik in het zoekveld opent de lijst weer, een tik ernaast sluit hem; de rand blijft staan zolang er iets in het zoekveld staat. Escape maakt het zoekveld leeg. De app zoekt een halfjaar terug en vooruit (`ZOEK_WEKEN`), maar een gepubliceerde Outlook-agenda reikt meestal minder ver terug. Onderaan staat daarom tot wanneer je agenda teruggaat. Op organisatie zoeken kan niet: die leidt de app af en is daarom niet betrouwbaar genoeg.

**Feestdagen.** De app rekent de elf officiële feestdagen zelf uit (`js/feestdagen.js`), dus zonder koppeling en ook offline. Pasen volgt uit een vaste rekenregel; Goede Vrijdag, Tweede Paasdag, Hemelvaart en Pinksteren rekenen vanaf Pasen. Valt 27 april op een zondag, dan is Koningsdag de zaterdag ervoor. Een feestdag is een eigenschap van de dag, geen afspraak. In de week en de Vooruitblik krijgt de datum de feestdagkleur, groen (`--feestTekst`), zonder achtergrond. Groen is de enige tint die nog geen betekenis had, zodat een feestdag niet lijkt op een overlap; is het vandaag, dan gaat het blauw van vandaag voor. In de week staat de naam rechts in de dagkop, op de regel van de datum, zodat de kaarten op één lijn blijven; in de Vooruitblik staat hij op een eigen regel boven de dag, zodat de tegels op één lijn met de datum blijven. Bij een zoekresultaat op een feestdag staat de naam erbij, met een kalender met ster. Op de telefoon krijgt een lege zaterdag of zondag met een feestdag een eigen kop; op de iPad liggend en de Mac blijft die kolom smal, met de naam op twee regels. Afspraken die de hele dag duren en de legenda blijven zoals ze zijn: een feestdag is geen soort afspraak. De kleuren staan als tokens bovenin `app.css`, voor licht en donker. Op een vrije feestdag toont **Vrij** geen vrije tijden en stelt Nieuwe afspraak geen tijden voor. Vrij zijn alle feestdagen, behalve Goede Vrijdag; Bevrijdingsdag alleen in een lustrumjaar (2025, 2030 enzovoort).

De lezer (`js/mailtijden.js`) werkt met vaste regels en draait op het toestel; er gaat niets naar buiten. Hij kent datums ('9 november', '10/11', 'di 10-11'), weekdagen ('dinsdag', 'volgende week dinsdag'), 'vandaag', 'morgen' en 'overmorgen', tijdvakken ('tussen 13:00 en 16:00', 'van 11 tot 12', '13.00-16.00', 'na 14:00', 'voor 12:00', 'om half 3'), dagdelen ('s ochtends, middag, na de lunch, eind van de middag) en meerdere tijdvakken op een dag. Tijden van 1 tot en met 6 zonder minuten zijn 's middags; 'half 3' is 14:30. Klopt een weekdag niet bij de datum, dan meldt hij dat. Vrij proza met voorwaarden ('elke ochtend behalve woensdag') leest hij niet.

## Waar de afspraken vandaan komen

Wat de app nodig heeft, geef je op onder **Instellingen**: het tandwiel links onderin op iPhone en iPad, op de Mac onderaan de zijbalk (als venster). Daar staat onder 'Instellingen' ook kort wanneer de agenda is bijgewerkt ('Bijgewerkt om 11:15'). Van boven naar beneden:

- **Cloudflare:** de koppeling met je Cloudflare Worker (de link met de sleutel erin). Daarmee haalt de app je Outlook-agenda op en houdt hij je notities en ruimtes gelijk op al je toestellen. Je ziet wanneer er voor het laatst is gesynchroniseerd, met **Nu synchroniseren** (haalt ook de agenda opnieuw op), **Koppeling wijzigen** en **Koppeling verwijderen**. De link zelf staat nergens leesbaar; hij blijft op het toestel (localStorage). Een eerder opgegeven agenda-link neemt de app vanzelf over.
- **Agenda:** waar de afspraken vandaan komen.
- **Ruimtes:** je vergaderruimtes.
- **Contacten**, **Verjaardagen** en **Google:** je contacten, je verjaardagen en de Google-sleutel. Die blijven op het toestel; dat staat in één regel onderaan, boven het versienummer.

Onder **Agenda** kies je de bron:

1. **Outlook-agenda:** via de koppeling met je Cloudflare Worker (zie hieronder). Is er nog geen koppeling, dan vraagt de app om de link.
2. **Eigen .ics-bestand:** een bestand dat je eenmalig inlaadt.
3. **Niets gekozen:** dan toont de app verzonnen voorbeeldgegevens uit `voorbeeld.js`. Met `?demo` achter het adres krijg je die altijd, ook als je een eigen agenda hebt gekoppeld.

```
iPhone, iPad of laptop (PWA op GitHub Pages)
   │  GET https://agenda.<account>.workers.dev/?sleutel=…
   ▼
Cloudflare Worker  cloudflare/worker.js
   │  controleert de sleutel, haalt de feed op (geheim ICS_URL)
   ▼
Outlook, gepubliceerde agenda (.ics)
```

De app leest het bestand in een Web Worker (`js/ics-werker.js`), zodat hij blijft reageren. Daar rolt `js/ical.js` de herhalingen uit en leidt `js/verrijk.js` de organisatie af. De uitgerolde weken (een halfjaar terug en vooruit) bewaart de app in IndexedDB. Bij het opstarten staan die meteen in beeld, ook als ze bij een ouder bestand horen; het inlezen gebeurt daarna op de achtergrond. Zonder Web Worker (oude browsers) leest de app het bestand zelf in.

Je link en je bestand blijven alleen op het toestel, in IndexedDB. Ze komen nooit in de code of in deze openbare repository. Zet daarom ook nooit een echt agenda-bestand in de repository.

### Agenda-link

De app haalt je agenda altijd op de achtergrond op: bij het opstarten, elk kwartier zolang de app open is, als je terugkomt in de app en als de verbinding terugkomt. Is er niets veranderd (alleen de DTSTAMP), dan leest hij niets opnieuw in. Is er wel iets veranderd, dan leest hij het nieuwe bestand naast het oude in en wisselt hij pas als alles klaar is. Onderin verschijnt kort een melding, ook als het misgaat (verkeerde sleutel, geen verbinding).

De link van je gepubliceerde Outlook-agenda zelf werkt niet: Outlook staat niet toe dat een andere website hem ophaalt (CORS). Daarom loopt het via de Cloudflare Worker, die die toestemming wel geeft. Geef je toch een `webcal://`- of Outlook-link op, dan verwijst de app je naar de Worker.

### Eigen .ics-bestand

Kies onder Agenda **Je eigen agenda kiezen** en dan **Uit een .ics-bestand**. De app leest het bestand in de browser en stuurt het nergens naartoe. Met **Voorbeeldgegevens** gaat de app terug naar de verzonnen afspraken. Het inlezen van een groot bestand kost op een telefoon enkele seconden; daarna staat de agenda bij elke start meteen in beeld.

## Contacten

Onder **Instellingen**, **Contacten** laad je een bestand met namen en e-mailadressen in. Typ je daarna bij een nieuwe afspraak een naam in het veld Deelnemers, dan stelt de app de passende contacten voor. Tik je er een aan, dan staat het adres in het veld. Op de desktop kies je met de pijltjes en Enter.

De app leest drie soorten bestanden:
- **De adrescache van Outlook**, geëxporteerd met [NK2Edit](https://www.nirsoft.net/utils/outlook_nk2_edit.html) als csv. Dit zijn de adressen die Outlook zelf aanvult, en de adressen die je het vaakst gebruikt, staan bovenaan.
- **Een csv met kopregel**, zoals een export van je contactpersonen uit Outlook of Gmail.
- **Een vCard** (.vcf), bijvoorbeeld uit Contacten op de iPhone of de Mac.

De lijst blijft alleen op het toestel, in IndexedDB, net als je agenda. Laad hem op elk toestel apart in. Zet nooit een echt contactenbestand in de repository: `test/contacten.csv` bevat alleen verzonnen namen.

## Verjaardagen

Onder **Instellingen**, **Verjaardagen** laad je een vCard (.vcf) in, bijvoorbeeld een export uit Contacten op de iPhone. De app bewaart alleen de contacten met een verjaardag, en daarvan alleen de naam en de datum; de rest van het bestand bewaart hij niet. Het is een eigen blok, los van Contacten: een export met alleen namen en verjaardagen zou je lijst voor deelnemers anders vervangen.

In Week en Vooruitblik staat bij Opvallend en Alles boven de actiepunten een regel met een cadeautje (zoals in Agenda op de iPhone): 'Anna Jansen (21), Bram de Vries'. Het cadeautje en de namen zijn roze (`--jarig`, alleen voor verjaardagen), de namen in gewicht 500; de leeftijd grijs. Bij Vrij niet. De leeftijd staat er alleen als het geboortejaar bekend is; iOS zet bij een verjaardag zonder jaar 1604 neer (`X-APPLE-OMIT-YEAR`). Wie op 29 februari jarig is, staat in een gewoon jaar op 28 februari. De regel heeft geen box: er valt niets te tikken. Op de Mac maakt een verjaardag een weekenddag tot een gewone, brede kolom.

De verjaardagen blijven alleen op het toestel (IndexedDB) en gaan niet mee met de synchronisatie: laad het bestand op elk toestel apart in. Zet nooit een echt bestand in de repository: `test/verjaardagen.vcf` bevat alleen verzonnen namen.

## Notities

Een eigen notitie maak je bij een afspraak met het knopje naast de titel in het detailscherm, of los met de plusknop (Notitie). Op de iPhone opent de notitie als eigen scherm. Op iPad en Mac opent hij in de tab Notities, rechts naast de lijst; dat geldt ook voor een notitie uit het overzicht van een dag. Een nieuwe notitie krijgt meteen de cursor, een bestaande opent bovenaan zonder cursor. Ook een nieuwe notitie met de plusknop (op de Mac **Nieuw**) opent op iPad en Mac in de tab Notities, ook als je in de agenda bent. Zo schrijf je daar altijd op dezelfde plek. Er is geen knop Bewaren: de app bewaart tijdens het typen. Een notitie bij een afspraak staat daarna in het detailscherm onder Mijn notitie; het knopje kleurt dan blauw.

**Labels.** Labels zijn tags met een hekje, zoals in Herinneringen van iOS, op een eigen regel onder de titel. Labels en actiepunten typ je in de notitie zelf (het tekstveld zegt het: *Notitie, #label of ! actiepunt*); hun regels verschijnen pas als er iets in staat. Een deadline typ je aan het eind van het actiepunt, bijvoorbeeld *! Offerte sturen eind volgende week*: de app haalt hem uit de tekst en zet hem in het datumveld. Dat werkt met een datum (*12-3*, *12 maart*), een werkdag (*vrijdag*, *dinsdag volgende week*), *vandaag*, *morgen*, *deze week*, *volgende week*, *over 3 werkdagen*, en met begin, medio of eind van een week of maand (*begin maart*, *medio maart*, *eind van de maand*). Een losse maand (*over maart*) telt niet. Alleen werkdagen: een einde, een midden of een datum in het weekend wordt de vrijdag ervoor, *morgen* op vrijdag wordt maandag. Dat geldt ook als je in een actiepunt zonder deadline op Enter drukt. Een actiepunt haal je weg met het kruisje erachter, een deadline met Herstel in de datumkiezer van iOS (Wissen op de Mac). Op een touchscreen ligt de datumkiezer van een actiepunt direct onder je vinger, zodat iOS hem zonder tussenstap opent. Na #woord maakt een spatie, komma of Enter er een tag van, in kleine letters (#pilot), en verdwijnt het uit de tekst. Typ je een label dat al bestaat, ook met andere hoofdletters of zonder accenten, dan gebruikt de app het bestaande. Een tik op een tag geeft hem een kruisje, nog een tik haalt hem weg. Verwijderen doe je overal via de knop met drie puntjes rechtsboven; op iPad en Mac staat die naast de datum. Op de iPhone opent een notitie als eigen scherm dat van rechts inschuift, zoals in Notities van iOS: terug met **‹ Notities** of door vanaf de linkerrand te vegen; omlaag vegen sluit niets.

**Actiepunten.** Actiepunten staan in de notitie zelf, bovenaan onder de titel en de labels; zo blijven de koppelingen met de notitie, het overleg en de labels vanzelf bewaard. Elk punt heeft een rondje om af te vinken, de tekst en een deadline (de datumkiezer van het toestel; voorbij is rood). Het rondje is 22 pixels, met een muis 18 (zoals in Herinneringen op de Mac); de plek om te tikken is groter dan het rondje. Met **! Actiepunt** voeg je er een toe, Enter maakt een volgend punt, Backspace in een leeg punt haalt het weg. Een regel in de tekst die begint met `!` wordt bij Enter een actiepunt. Een woord met een hekje in de tekst of in een actiepunt (`#klant`) wordt na een spatie, komma of Enter een label en verdwijnt uit de tekst; alleen als het met een letter begint, dus `#123` blijft tekst. Een los actiepunt is een notitie met alleen dat punt; de lijst noemt de notitie dan naar het punt. **Te doen** (in de suggesties onder het zoekveld, met het aantal open punten) toont alle open actiepunten uit je notities, geordend op Te laat, Vandaag, Morgen, Deze week, Later en Zonder deadline, met de notitie of het overleg erbij. Afvinken kan daar meteen; een tik op een punt opent de notitie. Met een label erbij zie je alleen de punten met dat label. In Week en Vooruitblik (bij Opvallend en Alles) staan de open punten met een deadline direct onder de dag, boven de afspraken: één regel per notitie, met de titel van de notitie ('3 acties n.a.v. Zaak KOM'); een los actiepunt met zijn eigen tekst. Voorop staat het pictogram van Actiepunten uit de zijbalk, geen rondje: een rondje belooft dat je kunt afvinken, en de regel staat voor meer punten. Hooguit drie regels, met `+ 2` voor de rest. Vandaag staat er ook wat te laat is: dan is het pictogram rood, met de deadline erachter. De vorm volgt de weergave. In de Week staan de afspraken per dag in een kaart, dus de actiepunten ook: een eigen kaart boven die van de afspraken, op iPad en Mac compact boven elke kolom, met twee regels per punt. In de Vooruitblik is elke afspraak een tegel; een box zou daar op een tegel lijken, dus staan de punten er als losse regels zonder box, één regel per punt. Op iPad liggend en Mac zijn ze daar hooguit twee tegels breed en even groot als de tekst in de tegels; met de muis erboven krijgen ze een achtergrond die links uitlijnt met de tegels. Een tik op de actiepunten opent het overzicht van die dag: één kaart per notitie, met bovenaan de titel en de datum van het overleg ('Zaak KOM · 29 okt') in dezelfde maat als de acties, alleen vetter; losse actiepunten samen in één kaart zonder titel. De lijnen tussen de acties beginnen bij de tekst, de lijn onder de titel loopt door. Het venster is zo hoog als de inhoud. Daar vink je af; een tik op een actie of op de titel opent de notitie (met de muis erboven kleuren die blauw).

**Notities zoeken.** In de tab Notities zoek je op tekst (op de iPhone bovenin, op iPad en Mac boven de lijst), label en de titel van de afspraak. Op de iPhone en de iPad staand tik je in het zoekveld, en dan staan eronder **Te doen** en je labels, zoals de zoekopties in iOS; kies je er een, dan komt die als blokje in het zoekveld. Na een label staan er de labels die daarbinnen voorkomen, om te verfijnen naar een subonderwerp. Typ je `#pl`, dan alleen de labels die zo beginnen. Backspace in een leeg zoekveld of het kruisje haalt een blokje weg; passen ze niet, dan veeg je ze opzij. Elke notitie hoort bij één moment: de afspraak, of bij een losse notitie de laatste wijziging. Daarop sorteert de lijst (de nieuwste bovenaan), daarnaar staan de kopjes (Binnenkort voor een afspraak die nog komt, Vandaag, Gisteren, Afgelopen 7 dagen enzovoort, zoals in Notities van Apple), en dat moment staat in de regel en bovenin de notitie; onder Vandaag en Gisteren alleen de tijd. Zo herken je een terugkerend overleg aan de datum. In de lijst staan per notitie de titel en de datum met een voorproef, op twee regels; de labels zie je alleen in de notitie zelf. In deze tab staat Notitie in het plusmenu het dichtst bij je duim, op de Mac bovenaan. Op de iPad liggend en de Mac staan de lijst en de notitie naast elkaar, met links de filters: **Alle notities** en **Actiepunten**, en daaronder de labels zonder # (de acht meest gebruikte, met Alle labels voor de rest). Achter elke keuze staat hoeveel er overblijft. Elk label heeft een vinkvakje; vink je er meer aan, dan zie je de notities met al die labels. Bij Actiepunten staan de open punten per deadline (Te laat, Vandaag, Morgen, Deze week, Later, Zonder deadline). Een tik op een notitie of actiepunt opent de notitie rechts; de notitie die daar staat, is in de lijst gekleurd. Een nieuwe notitie (plusknop, op de Mac **Nieuw**) opent ook rechts. Op de Mac staan de filters in de zijbalk onder het kopje Notities. Op de iPad vormen ze een eigen zijbalk, die je met het knopje naast de titel Notities in- en uitklapt; ingeklapt staan de gekozen filters als blokjes in het zoekveld. In deze tab staan de titel, dat knopje en het zoekveld boven de lijst in plaats van in de werkbalk. De tabbalk staat op de iPad altijd links, op dezelfde afstand van de rand als de knoppen in de zijbalk; in Notities past hij onder de lijst, zodat hij nooit over de notitie ligt. De titel van een notitie is die van de afspraak; bij een losse notitie is het de eerste regel, die je groot bovenaan typt (Enter gaat verder in de tekst eronder). Dat geldt ook op de iPhone. Een nieuwe notitie komt in de lijst zodra er iets in staat. Komt er intussen iets binnen via de Worker, dan ververst alleen de lijst.

**Opslag.** De notities staan op het toestel in IndexedDB (`notities`) en, als je Worker een database heeft, ook in Cloudflare (zie Cloudflare Worker, Notities synchroniseren). Elke notitie heeft een eigen id en een tijdstip van wijzigen, en een verwijderde notitie houdt een markering (`weg`). Zet nooit echte notities in de repository; de tests gebruiken verzonnen tekst.

## Ruimtes en plaatsen

Onder **Instellingen**, **Ruimtes** zet je je vergaderruimtes, elk met een naam en (optioneel) een e-mailadres. Met **Ruimte toevoegen** komt er een regel bij, met de rode min haal je er een weg. Tik je bij een nieuwe afspraak op Locatie, dan staan je ruimtes meteen klaar; typ je iets, dan filtert de lijst mee (accenten hoeven niet). De suggesties zweven over het formulier, zodat er niets verspringt terwijl je typt.

Kies je een ruimte met een e-mailadres, dan zet de app de ruimte ook als deelnemer in de uitnodiging, zodat Outlook hem reserveert. Typ je daarna zelf iets anders bij Locatie, dan haalt de app de ruimte weer uit de deelnemers. Of de ruimte vrij is, ziet de app niet; dat laat Outlook zien.

Met een **sleutel van Google** voor de Places API (New) vult Locatie vanaf drie letters ook adressen en plaatsen aan. De app vraagt pas als je even stopt met typen, met één sessie per afspraak; de vorige plaatsen blijven staan tot de nieuwe binnen zijn. Wat je in Locatie typt, gaat dan naar Google. Beperk de sleutel in Google Cloud Console tot de Places API (New) en tot de website `rserne.github.io`, zodat niemand anders er iets aan heeft. De app toont de sleutel nergens: je ziet alleen dat er een is, en je kunt hem testen, wijzigen of verwijderen. Na het bewaren test de app hem meteen.

De Google-sleutel staat alleen op het toestel (localStorage). De ruimtes staan ook op het toestel en gaan via je Worker naar je andere toestellen (zie Notities synchroniseren); ze staan nooit in de code of in de repository.

## Indeling

| Soort | Wanneer | Kleur |
|---|---|---|
| Extern | Externe organisator, of deelnemers buiten je eigen domein. Altijd opvallend, ook als het terugkeert. | paars |
| Intern, ad hoc | Alleen eigen domein en geen vast overleg | grafiet (blauwgrijs) |
| Intern, vast | Een herhaalreeks, of dezelfde titel in minstens twee verschillende weken | geen vulling, een rand van minstens 3:1 |

De afspraken hebben eigen kleuren, los van de rest van de app: blauw is vrij en aan te tikken, geel overlap, rood bezet of te laat. Zo heeft elke kleur één betekenis.

**Zonder organisator en deelnemers.** Een gepubliceerde Outlook-agenda bevat geen organisator en geen deelnemers. `js/verrijk.js` leidt daarom de organiserende organisatie af:
- uit de Teams-link: een klassieke uitnodiging bevat de tenant van de organisator. De tenant die het vaakst voorkomt, is je eigen organisatie; bij elke andere tenant leert de code welk maildomein erbij hoort (bijvoorbeeld tue.nl, dus TUE);
- uit de titel: 'Vernieuwenderwijs / CACI' of 'CACI / SURF'.

Het detailscherm toont dan 'Afgeleid uit de Teams-uitnodiging' of 'Afgeleid uit de titel'. Deelnemers en mailen zijn er dan niet. Een overleg dat CACI zelf organiseert met externe gasten blijft intern, tenzij de titel de andere organisatie noemt. Extra eigen maildomeinen zet je in `OWN_DOMAINS_EXTRA`.

**Overlap.** Lopen twee afspraken door elkaar, dan krijgt de afspraak die je als eerste ingaat een korte oranje regel: 'Overlap om 10:30' als de andere later begint (daar moet je misschien eerder weg), of 'Overlap' als ze tegelijk beginnen. Met welke afspraak, staat in het detailscherm en bij de muis in de tooltip. De afspraak die later begint, krijgt niets. Beginnen ze tegelijk, dan staat de regel alleen bij de bovenste in de lijst; in het detailscherm staat het bij allebei. Vaste overleggen tellen mee, ook als Opvallend ze verbergt. In de Vooruitblik krijgt de tegel een oranje rand.

**Vrij** toont de gaten tussen je afspraken, op werkdagen van 8:00 tot 18:00 en vanaf een half uur. Hele dagen, afgezegde afspraken en afspraken die op 'vrij' staan, tellen niet als bezet.

## Eenmalig instellen

### 1. Agenda publiceren in Outlook

Outlook op het web, Instellingen, Agenda, Gedeelde agenda's, Een agenda publiceren. Kies je agenda en **Kan alle details weergeven**, en kopieer de ICS-link. Mag dat niet binnen je organisatie, dan kan alleen 'beschikbaarheid' en blijven titels leeg.

### 2. GitHub Pages

Repository, Settings, Pages: Deploy from a branch, `main`, map `/ (root)`. De app staat dan op `https://rserne.github.io/agenda/`.

### 3. Cloudflare Worker

`cloudflare/worker.js` haalt de agenda op en geeft hem door aan de app; de agenda bewaart hij niet. Op `/notities` bewaart hij je notities in een D1-database, en op `/ruimtes` je lijst met ruimtes, zodat iPhone, iPad en Mac dezelfde notities en ruimtes hebben. Gratis, zonder betaalkaart.

1. cloudflare.com, gratis account, **Workers & Pages**, **Create**, **Worker** (Start with Hello World).
2. **Edit code**: vervang de code door `cloudflare/worker.js` en kies **Deploy**.
3. **Settings**, **Variables and Secrets**, twee keer **Add**, type *Secret*: `ICS_URL` (de ICS-link uit Outlook) en `SLEUTEL` (een lange willekeurige tekst). Kies opnieuw **Deploy** als Cloudflare daarom vraagt.
4. In de app, onder Instellingen, Cloudflare, Koppeling opgeven: `https://<worker>.<account>.workers.dev/?sleutel=<SLEUTEL>`.

Koppel je de Worker liever aan GitHub (Import a repository), dan gebruikt Cloudflare `wrangler.jsonc` en plaatst het alleen de Worker. De naam in dat bestand (`agenda`) moet gelijk zijn aan de naam van de Worker in Cloudflare.

De Worker-link is net zo geheim als de Outlook-link: wie hem heeft, ziet je agenda en je notities. Stel je een nieuwe sleutel in, dan werkt de oude link niet meer.

**Notities synchroniseren (D1).** Eenmalig, in het dashboard van Cloudflare:

1. **Storage & databases**, **D1 SQL Database**, **Create Database**. Naam `agenda-notities`. Kies bij **Data location** voor **Specify jurisdiction** en dan **European Union**. Dat kan alleen nu: achteraf de regio veranderen kan niet.
2. Bij de Worker: **Settings**, **Bindings**, **Add**, **D1 database**. Variabele `DB`, database `agenda-notities`. Kies **Deploy**.
3. Zet de nieuwe `cloudflare/worker.js` in de Worker (**Edit code**, plakken, **Deploy**). Is de Worker aan GitHub gekoppeld, dan moet de koppeling met de database ook in `wrangler.jsonc` staan, anders haalt een nieuwe deploy hem weg (zie de opmerking in dat bestand).
4. In de app: **Instellingen**, **Notities**, **Nu synchroniseren**. Daar staat daarna 'Gesynchroniseerd'. De tabel maakt de Worker zelf aan.

Hoe het werkt: de app gebruikt de koppeling met `/notities` erachter. Dat werkt ook als je agenda uit een .ics-bestand komt. Kort na elke wijziging, bij het openen en elke vijf minuten stuurt hij wat op het toestel is veranderd, en haalt hij op wat elders is veranderd. Per notitie wint de laatste wijziging; een verwijderde notitie gaat als markering mee. Zonder database, of met een Worker van vóór de notities, blijven de notities op het toestel en meldt Instellingen waarom.

De ruimtes gaan op dezelfde momenten mee, via `/ruimtes`, als één lijst in een eigen tabel (`lijsten`) die de Worker zelf aanmaakt. De laatste wijziging wint. Staan er nog geen ruimtes in de Worker, dan stuurt het eerste toestel met ruimtes zijn lijst; ruimtes van vóór het synchroniseren wijken voor een lijst die er al staat. Een Worker die `/ruimtes` nog niet kent, slaat de app over; de notities gaan gewoon door. De contacten en de Google-sleutel blijven op het toestel.

### MCP-server voor Claude

`cloudflare/mcp/worker.js` is een eigen Worker (`agenda-mcp`) waarmee Claude je agenda, notities, actiepunten en ruimtes kan lezen, en notities, actiepunten en labels kan toevoegen, ook op je iPhone en als je pc uit staat. Hij gebruikt dezelfde Outlook-agenda en dezelfde database als de Worker van de app. In Outlook schrijft hij nooit. Wat hij aan notities toevoegt, zet hij in de database zoals de app dat doet (met een nieuwe versie); je toestellen halen het op bij het volgende synchroniseren. Per notitie wint de laatste wijziging, net als tussen je toestellen. Verwijderen kan hij niet. Zet je hem uit, dan werkt de app gewoon door. Je verjaardagen en contacten kan hij niet zien: die staan alleen op je toestellen.

Tools: **afspraken** (per dag, of zoeken in titel en locatie), **vrije_tijd** (zoals Vrij in de app: werkdagen van 8 tot 18 uur, geen vrije feestdagen, Beschikbaar telt niet als bezet), **notities** (zoeken, op label), **notitie** (de hele tekst), **actiepunten** (per groep, zoals Te doen) en **ruimtes**. Om toe te voegen: **notitie_maken** (tekst, labels en actiepunten), **actiepunt_toevoegen** (in een notitie, of los) **labels_wijzigen** (toevoegen of weghalen) en **actiepunt_afvinken** (afvinken of weer open zetten, op id of op een tekst die bij één punt past). Labels worden tags zoals in de app: kleine letters, spaties worden streepjes, en een bestaand label houdt zijn schrijfwijze. Datums en tijden zijn Nederlandse tijd.

**Beveiliging.** Cloudflare Access staat voor de Worker, met Managed OAuth. Koppel je hem in Claude, dan vraagt Claude je in te loggen; alleen wie aan je Access-regel voldoet (jouw e-mailadres), komt erin. Er staat geen geheim in de link. Access stuurt bij elk verzoek een ondertekend bewijs mee; de Worker controleert dat zelf ook (teamdomein, AUD-tag, verlooptijd) en geeft niets zonder. Claude maakt verbinding vanuit de cloud van Anthropic, niet vanaf je toestel. Je e-mailadres staat alleen in de regel in Cloudflare, nooit in deze repository.

Eenmalig, in het dashboard van Cloudflare:

1. **Workers & Pages**, **Create**, **Import a repository**, kies deze repository. Naam `agenda-mcp`. Bij **Build**, **Deploy command**: `npx wrangler deploy --config cloudflare/mcp/wrangler.jsonc`. Kies **Deploy**.
2. Bij de nieuwe Worker: **Settings**, **Variables and Secrets**, **Add**, type *Secret*: `ICS_URL` (dezelfde ICS-link als bij de Worker van de app). De database (`DB`, `agenda-notities`) staat al in `cloudflare/mcp/wrangler.jsonc`: elke push naar GitHub plaatst de Worker opnieuw, en een koppeling die alleen in het dashboard staat, zou dan verdwijnen.
3. **Settings**, **Domains & Routes**: bij workers.dev **Enable Cloudflare Access**, daarna **Manage Cloudflare Access**. Zet in de regel (policy) alleen je eigen e-mailadres. Inloggen gaat dan met een code per mail (One-time PIN).
4. In die Access-applicatie: **Advanced settings**, zet **Managed OAuth** aan. Zet bij **Allowed redirect URIs** `https://claude.ai/api/mcp/auth_callback` en `https://claude.com/api/mcp/auth_callback`. Een **Grant session duration** van twee weken is genoeg; daarna log je opnieuw in.
5. Kopieer in de Access-applicatie de **Application Audience (AUD) Tag**, en bij **Zero Trust**, **Settings** je teamdomein. Zet ze bij de Worker als `ACCESS_AUD` en `TEAM_DOMEIN` (`https://<team>.cloudflareaccess.com`). Zonder die twee geeft de Worker niets.
6. In Claude: **Instellingen**, **Connectors**, **Add custom connector**, URL `https://agenda-mcp.<account>.workers.dev/mcp`. Kies **Connect** en log in met de code uit je mail. Daarna kun je hem ook op je iPhone gebruiken.

Toegang intrekken: zet de connector in Claude uit, of verwijder de regel in Access; dan werkt hij binnen een kwartier niet meer.

Het protocol is Streamable HTTP zonder sessie: Claude stuurt JSON-RPC met POST naar `/mcp`, elk antwoord is gewoon JSON. De Worker gebruikt dezelfde code als de app om de agenda uit te rollen (`js/ical.js`), dus herhalingen en verplaatste keren kloppen. De feestdagen staan er apart in; een test controleert dat ze gelijk zijn aan die van de app.

### 4. Op je iPhone en iPad

Open de app in Safari, tik op Delen, Zet op beginscherm. Geef daarna onder Instellingen, Cloudflare je koppeling op, en eventueel je contacten en ruimtes.

## Code

| Bestand | Inhoud |
|---|---|
| `index.html`, `app.css` | De pagina en de opmaak. Bovenin `app.css` staat een inhoudsopgave. |
| `vendor/inter/` | Het lettertype Inter (Open Font License), voor Windows en Android. Op de iPhone, iPad en Mac blijft het systeemlettertype van Apple (SF Pro). |
| `app.js` | Instellingen, hulpjes en iconen. Hier staat ook `APP_VERSIE`. |
| `js/gegevens.js` | Waar de afspraken vandaan komen: voorbeeld, .ics-bestand, agenda-link, IndexedDB. |
| `js/contacten.js` | Contacten inlezen (NK2Edit, csv, vCard), bewaren en zoeken. |
| `js/locaties.js` | Ruimtes en de Google-sleutel uit Instellingen, en plaatsen zoeken bij Google. |
| `js/mailtijden.js` | Dagen en tijden uit de tekst van een mail lezen. |
| `js/indeling.js` | Extern of intern, vast of ad hoc, overlap, vrije blokken en hoe vol een dag is. |
| `js/weergave.js` | Week, Vooruitblik, de kop en het tekenen van het scherm. |
| `js/panelen.js` | De basis voor panelen: openen, sluiten en omlaag vegen. |
| `js/weekkiezer.js` | De weekkiezer en de zijbalk met de maandkalender. |
| `js/detail.js` | Het detailscherm van een afspraak en het visitekaartje van een deelnemer. |
| `js/feestdagen.js` | De officiële feestdagen: uitrekenen, tonen onder de dagkop, en welke vrij zijn. |
| `js/zoeken.js` | Zoeken in de agenda: het zoekveld, de resultaten (op de desktop in een lijst onder het zoekveld) en de week naar een gevonden afspraak. |
| `js/nieuw.js` | Nieuwe afspraak (met aanvullen). |
| `js/instellingen.js` | Instellingen, de agenda-link en de agendakeuze. |
| `js/mailpaneel.js` | Het paneel Tijden uit een mail. |
| `js/menus.js` | Het keuzemenu onder de plusknop en het weergavemenu. |
| `js/notities.js` | Eigen notities: opslag, labels, datums en het herkennen van een deadline. |
| `js/notitieblad.js` | Een notitie bewerken: als eigen scherm, als venster of rechts naast de lijst. |
| `js/notitieagenda.js` | De actiepunten bij een dag in de agenda en de notitie in het detailscherm van een afspraak. |
| `js/notitielijst.js` | De tab Notities: de lijst, de filters in de zijbalk en het zoeken. |
| `js/synchroniseren.js` | Notities gelijk houden via de Cloudflare Worker, en de regel onder Instellingen. |
| `js/bediening.js` | Tikken, vegen en doortrekken, het opstarten, de versiecontrole en de service worker. |
| `js/ical.js`, `js/verrijk.js`, `js/ics-werker.js` | Het inlezen van een .ics-bestand (ook in de Web Worker). |
| `voorbeeld.js` | Verzonnen voorbeeldafspraken. |
| `sw.js` | De service worker: de app werkt ook zonder verbinding. |
| `cloudflare/worker.js`, `wrangler.jsonc` | De Cloudflare Worker: de agenda doorgeven en de notities bewaren. |
| `cloudflare/mcp/worker.js`, `cloudflare/mcp/wrangler.jsonc` | De MCP-server voor Claude: agenda, notities en actiepunten lezen (zie MCP-server voor Claude). |

De bestanden in `js/` zijn gewone scripts (geen modules) en laden in een vaste volgorde, die in `index.html` staat. Ze delen dezelfde variabelen, dus een functie in `detail.js` kan `render()` uit `weergave.js` aanroepen.

Bovenin `app.js` staan onder meer de werktijd (`WORK_START`, `WORK_END`), de grens voor vrije blokken (`FREE_MIN`), de heatmap (`MID_HOURS`, `FULL_HOURS`), de naam van je eigen organisatie (`OWN_ORG_NAME`) en hoeveel weken de app terug en vooruit kijkt om vaste overleggen te herkennen (`LOOK_AROUND_WEEKS`).

Handige adressen:
- `?demo`: altijd de voorbeeldgegevens.
- `?datum=2026-11-02`: doen alsof het die dag is.

## Testen

```
npm install
npx playwright install chromium   # eenmalig
npm test                          # de tests, in een echte browser
npm run schermen -- basis         # schermafbeeldingen in de map basis/
npm run schermen -- na basis      # nieuwe afbeeldingen in na/ en vergelijken met basis/
npm run meting -- basis           # metingen van de panelen in de map basis/
npm run meting -- na basis        # opnieuw meten in na/ en vergelijken met basis/
python3 -m http.server 8080       # en open http://localhost:8080/
```

`npm test` start de app met een vaste klok (woensdag 4 november 2026, 9:00) en de voorbeeldgegevens. De tests controleren onder meer het opstarten, wisselen van filter, doortrekken naar de volgende week en de volgende zeven dagen, het detailscherm, de weekkiezer, een nieuwe afspraak, het inladen van een .ics-bestand (met en zonder Web Worker), de agenda-link, de contacten, ruimtes en plaatsen (Google nagebootst), Instellingen, tijden uit een mail, notities, het synchroniseren (met de echte Worker-code op een nagebootste D1-database, `test/d1.mjs`), het zoeken in de agenda, de desktop en de MCP-server (Access, de tools, toevoegen via de echte Worker-code, dezelfde feestdagen als de app). Zet je een deel van een naam erachter, dan draaien alleen die tests, bijvoorbeeld `npm test -- desktop`.

`npm run schermen` maakt 76 schermafbeeldingen: telefoon, telefoon met .ics, iPad liggend en staand, en Mac, elk in licht en donker. Maak voor een grote wijziging eerst een basis en vergelijk daarna; zo zie je meteen of er iets verschuift.

`npm run meting` controleert het gedrag van de panelen, waar een schermafbeelding niet genoeg is. Elke meting opent een scherm, doet een vaste reeks handelingen en legt na elke handeling vast wat er staat: de HTML, de velden, de focus en wat de app bewaart of aanroept. Er zijn er vijf, in `test/metingen/`: het detailscherm met het visitekaartje, Nieuwe afspraak, Tijden uit een mail, Instellingen, en de overige panelen met de statusregel van Cloudflare; samen ruim 1100 stappen per toestel, op iPhone en Mac. Bij een verschil meldt de meting in welk scherm en na welke handeling het zit, met wat er was en wat er nu staat. Een volle ronde duurt ongeveer zes minuten; met `--alleen=nieuw,mail` meet je alleen die schermen. Maak de basis vóór je een paneel verbouwt, op de code die nog werkt. Verandert het gedrag met opzet, dan is het verschil dat de meting meldt precies wat je wilde; maak daarna een nieuwe basis.

`test/voorbeeld.ics` is een feed in Outlook-stijl met verzonnen namen: herhaalreeksen, een verplaatste keer, een uitzondering, een hele dag, een afgezegde en een vrije afspraak.

## Nieuwe versie online zetten

Hoog `APP_VERSIE` in `app.js` en `VERSION` in `sw.js` op, commit en push. GitHub Pages werkt zichzelf bij. Wie de app open heeft, krijgt onderin de melding 'Nieuwe versie beschikbaar' met **Vernieuwen**: de app leest kort na het openen, bij terugkomen en elk half uur `APP_VERSIE` uit het begin van `app.js` op de server en vergelijkt die met de versie die draait. GitHub Pages kan een nieuwe versie tot een paar minuten na de push nog oud uitleveren. De service worker geeft de app-bestanden meteen uit de cache (snelle start, ook zonder bereik) en haalt ze op de achtergrond opnieuw op; **Vernieuwen** leegt eerst die cache. Zet een nieuw bestand in `js/` ook in `index.html` en in de lijst `BESTANDEN` in `sw.js`.
