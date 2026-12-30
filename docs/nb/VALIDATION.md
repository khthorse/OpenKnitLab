# Verifiseringslogg

Kjør fra prosjektroten med Python 3.10 eller nyere og Node.js 18 eller nyere.

```powershell
python tools/build_site.py --check
python tests/structure.py
node --test tests/numerics.test.js
node tools/preflight.js
```

Den valgfrie nettlesertesten bruker Playwright og Chromium. Når Node finner Playwright og nettleseren er installert lokalt, setter du CHROME_PATH til programfilen eller bruker standardinstallasjonen av Chromium fra Playwright. Kjør `node tests/browser.js`. Arbeidsbenken krever ingen nettforbindelse. Den private referansekontrollen kjøres separat. Se [referansefiler og kontrollverdier](reference-audit.md).

## Kontroll av tospråklig nettsted

Nettlesertesten sjekker begge språk, språkbytte, bevaring av inndata, katalogsøk, alle kapitteladresser og oversatte figurer. Gjenta testen etter endring av en språkversjon. Loggen nedenfor gjelder den opprinnelige engelske utgaven.

## Gjennomgang 28. desember 2026

| Kontroll | Resultat og omfang |
|---|---|
| Node 24.24.0 | 22 tester bestått. Uavhengige sekskant- og trekanttilfeller, omvendt diameterberegning, toleransekjede, størrelse og avrunding, radiell kollisjon, tidsstyring og retur, girmoment og enheter, deriverte av jevn kambane, mønstertilstand, hælsekvens, ugyldige inndata og streng forhåndsavvisning |
| Python 3.13.9 | Tre valgfrie referanseprøver bestått med angitte private filer. Gjenta med `python tests/reference.py "$archive" data/assembly.raw.json`. Endret kontrollverdi for arkiv eller råuttrekk utløser bevisst feil frem til vurdering |
| Struktur | Kontroll av 18 Markdown-filer, tre JSON-datasett, ti ulike SVG-er og genererte kopier, interne fillenker, tabellstruktur, HTML-ressursbaner, Python-kompilering, JavaScript-syntaks og samsvar med genererte data |
| Chrome 159.0.8154.113 via Playwright | Direkte lokal fil ved 1366 × 900 og 390 × 844 CSS-piksler. Prøvd ni verktøy, endring, nullstilling, animasjon, feil, søk, alle 18 kapitler, figurinnlasting, lenkemål, sidebredde og gammel kalkulatorinngang |
| Manuell gjennomgang | Sammenlignet kapittelpåstander med kildenotater, skannede håndboksider, mål og beslutningsavhengigheter. Visuell kontroll av SVG-er og utvalgte visninger i PC- og mobilbredde |

### Rettelser under gjennomgangen

Første nettlesertest fant samme ID på nullstillingsknappen og feltet for frigjøringstid. Disse har nå egne ID-er og en test for duplikater. Den historiske Dulex-oppskriften for baby og SK160-tillegget ble funnet ved ny kildegjennomgang. Ulik spakvirkning på LK150 og SK860 er fremhevet. Beregnet veggtykkelse og bakklaring innen 10⁻¹² mm fra null normaliseres for å unngå misvisende avrundingsrester ved berøring.

### Begrensninger

Nettlesertesten bruker to vindusstørrelser i én nettlesermotor på PC. Fysiske telefoner, skjermlesere og andre nettlesere er ikke dekket. Den bekrefter ikke eksterne lenkers tilgjengelighet, varelager, passform, reell kamdynamikk, levetid eller sikkerhet. Arbeidsbenken er laget for læring med valgte grenser som hindrer ekstreme verdier. Gyldige inndata garanterer ingen praktiske eller sikre mål. Kamsimulatoren har fast avspillingstid. Oppgitte hastigheter følger angitt banefart uavhengig av avspillingen. Nålvalgsimulatoren starter med én løkke per plass og antar vellykket operasjon. Hælvisningen viser ett symmetrisk undervisningseksempel.

Garn, nåleprøver, utskrevne deler, virkelige aktuatorer og strømførende mekanismer er ikke testet. Ingen produksjonsfiler er godkjent. Se [registeret](decisions.md) for kildeklassifisering og åpne spørsmål.
