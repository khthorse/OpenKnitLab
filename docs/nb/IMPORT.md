# Integrer versjon 0.2

1. Pakk ut i en ren midlertidig mappe. Åpne **OpenKnitLab/website/index.html** lokalt. Du trenger verken nettserver eller nettforbindelse. Originale håndbøker og STL-filer er utelatt.
2. Kjør [kontrollene](VALIDATION.md) der. Sammenlign med målkopien, vanligvis C:\workspace\OpenKnitLab. Bruk `git status --short` i målkopien og undersøk lokale endringer først. Behold originalarkivet, eksisterende AGENTS.md, data/assembly.raw.json og tools/extract_blender_assembly.py urørt.
3. Flett **innholdet i OpenKnitLab** inn i prosjektroten uten å lage et ekstra kodelager inni det første. Legg til manglende filer. Ved navnekonflikt sammenligner du med `git diff --no-index -- "eksisterende bane" "ny bane"`. Returverdi 1 betyr forskjeller. Flett med omtanke. De nummererte kapitlene fra 0.1 kan arkiveres, med nye docs/README.md som inngang. Behold andre startsider og lokale stiler.
4. Hvis website/index.html har en annen funksjon, legg hele den medfølgende nettstedmappen under website/lab. Behold de interne filnavnene samlet. Oppdater verktøylenker i håndboken og nettstedbanen i de to Python-skriptene. Lag en lenke fra eksisterende hjemmeside. website/calculators/index.html sender besøkende fra den gamle inngangen til det nye verktøyet. Vurder andre kalkulatorer før de eventuelt erstattes.
5. Bygg og test etter fletting. Inspiser `git status --short`, `git diff --stat` og `git diff --check`. Gå gjennom usporede filer særskilt. Utgaven medførte ingen innsjekking, opplasting, publisering eller endring i prosjektkopien på spill-PC-en.

## Her redigerer du nettstedet

Åpne website/index.html og velg English eller Norsk bokmål øverst. Første besøk bruker engelsk. Nettleseren husker valget når lokal lagring er tilgjengelig. Begge utgavene bruker samme kapitteladresser, inndata og beregninger.

| Innhold | Engelsk kilde | Norsk bokmål |
|---|---|---|
| Menyer, kapittelnavn, kalkulatortekst, diagrammer og meldinger | locales/en.json | locales/nb.json |
| Håndbok | docs/*.md og ROADMAP.md, IMPORT.md, VALIDATION.md, CHANGELOG.md i prosjektroten | docs/nb/*.md med samme filnavn |
| Katalog | data/needles.json med felles mål og lenker | data/needles.nb.json per del-ID |
| Illustrasjoner | docs/graphics/*.svg | docs/nb/graphics/*.svg |

Endre for eksempel tools.ring.title i hver språkfil for å gi sylinderverktøyet nytt navn. Behold JSON-nøkler og plassholdere som {field}. Endre startverdier i website/app.js og formler i website/math.js bare når virkemåten skal endres. Bruk website/index.html til sidestruktur og website/style.css til utseende.

Kjør `python tools/build_site.py` i OpenKnitLab-mappen etter redigering. Last siden på nytt og kjør [kontrollene](VALIDATION.md). Byggingen erstatter website/library.js og kopiene i website/graphics. Gjør endringer i kildefilene i tabellen.

## Vedlikehold

Skriptet bruker Pythons standardbibliotek. Det gjør overskrifter, avsnitt, tabeller, kode, lister, relative lenker og figurer om til innhold i website/library.js og kopierer SVG-filene. Den medfølgende siden er ferdigbygd. Behold direkte kildelenker ved dokumentasjonen via kilde-ID. Angi parti og revisjon for fysiske påstander.

En statisk vert kan bruke den genererte website-mappen som nettstedsrot, også under en undermappe i kodelageret. Innebygde kapitler og katalog bruker lokale ressurser. Kildelenker krever internett. Private datamaler vises som referanser til kodelageret. Ved senere Pages-publisering skal bare gjennomgått nettstedinnhold publiseres. Utelat reference/original, rå sammenstillingseksporter, personmål og midlertidige kontrollfiler. Sjekk rettigheter og kreditering først. Lokal bruk krever ingen publiseringskonfigurasjon.
