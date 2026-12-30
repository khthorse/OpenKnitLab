# Hva referansemodellen inneholder

**Omfang.** Analyse av JeepingJohnnys modell 355228, V2 i Legare-stil. Dokumentene er angitt under [R1–R3 og H1–H3 i kildeoversikten](sources.md). Originalmodell, bilder, håndbøker, råtransformasjoner og samtaleutskrift følger ikke med. Ingen del er skrevet ut eller kjørt i denne gjennomgangen.

## Grunnlag og gjenfinning

Ved arbeidet med 0.2 viste prosjekthistorikken 140 ulike innlegg i «Finne strikkenåler». Prosjektlisten viste denne ene samtalen. Gjennomgangen omfattet tekniske forespørsler, innebygd diagramtekst og tilgjengelige resultater, blant annet tidlige norske innkjøpsspørsmål, CAD-arbeidsflyt, kontrollpunkt for uttrekk og senere maskindiskusjoner. Flere innlegg hadde plassholdere for vedlegg. Ett langt svar nådde meldingsgrensen. Interaktive elementer, alle tidligere vedlegg, interne kildehenvisninger, alternative grener og et eget minnelager kunne ikke verifiseres i sin helhet. Verktøyene er rekonstruert. Assistentforslag dokumenterer ingen manglende brukergodkjenning.

Alle 15 filene i den mottatte 0.1-ZIP-en var bytevis identiske med arbeidskopiene. Et separat startarkiv beskriver STL-visning og oversikt over omsluttende bokser. Behold det eventuelt privat. Begge er urørt i denne utgaven. Fra prosjektkopien på spill-PC-en kom skrivebeskyttede kopier av AGENTS.md, tools/extract_blender_assembly.py og data/assembly.raw.json. Samtalen viser kontrollpunkt 727e79b og en kjøring med Blender 4.4.3. Analysen leser resultatdataene uavhengig. Den fastslår verken nåværende Git-revisjon eller hvilken .blend som ga JSON-filen. Blender ble ikke kjørt på nytt. Det lokale originalarkivet har én .blend med filhode BLENDER-v304, 60 binære STL-filer, én 3MF og en veiledning på 35 sider.

| Inndata | SHA-256 |
|---|---|
| Originalt modellarkiv | `1609288258ec31a855d4b11ebb41a42743518509caf86c30cd6e87a48fc2639c` |
| main-machine-assembeled.blend i ZIP-filen | `ad5453607068b3969de1197886477328a7c7009201fea6d51d510dbe0f805ecc` |
| Undersøkt assembly.raw.json | `7c459df6f02a1af39fdf0b15d2e86ca2ee7610555a60299343c253464aa42e8b` |

### Gjenta med private inndata

Sett $archive til banen til originalarkivet fra importert prosjektrot. Kjør `python tools/audit_reference.py "$archive" data/assembly.raw.json` og `python tools/section_reference.py "$archive"`. Begge leser filene der de ligger. Det første skriptet sjekker STL-lengde og endelige koordinater, måler ytterpunkter og beregner åtte verdenshjørner fra hver lokal boks med lagret verdensmatrise i radrekkefølge multiplisert med en homogen kolonnevektor. Det andre bruker arkivets spesifikke utskriftskoordinater. Sjekk origo på nytt hvis arkivet endres.

**Verifiserte tall.** 569 521 trekanter og 67 nettobjekter med unike navn. Største euklidiske avvik mellom matriseberegning og hjørne var 0,00001532 sceneenheter avrundet opp. Bare intern regning er prøvd. Eksportøren transformerer hjørnene av lokale bokser som kan overvurdere et rotert nett. Origo er en translasjon, ofte langt fra lagersenteret. Synlighetsfeltene utelater faktisk ekskludering av samlinger og skjuling i visningen. De ti sylinderobjektene og sju skivene er alternativer og må ikke behandles som én kollisjonsmodell. Behold verdensmatriser og rotasjonsmodus. Rotasjonslisten på toppnivå inneholder Euler-data også ved annen aktiv representasjon.

**Enhetsvarsel.** JSON angir METRIC og scale_length 1.0. Begge kilder gir rammemål 215,9 × 190,5 × 101,6. Veiledningen s. 6 oppgir omtrent 216 × 190 × 102 mm. STL mangler pålitelig enhetsangivelse. Én tallenhet ≈ 1 mm er en godt underbygd arbeidstolkning for disse nettene tross sceneinnstillingen. Ikke gang automatisk med 1 000. Kontroller ramme og aksel fysisk og uavhengig før STEP-utveksling. Yttermål og veiledning tyder på aksial +Z, radialt XY-plan og sveivaksel parallell med X. Utskriftsaksene varierer per del.

| Observasjon | Utstrekning i filkoordinater | Tolkningsgrense |
|---|---|---|
| Sylindre 48, 54, 60, 64, 72 med og uten stopp | X 121,992–121,9981, Y 121,992, Z 78,0139–78,0430 | Samme nominelle yttermål. Nålesenterlinjen er ikke bestemt |
| Skiver 20, 24, 27, 30, 32, 36, 40 | X og Y ca. 107,94–107,95, Z 11,6205 | Navn garanterer ingen bestemt sylinderkombinasjon |
| Krage- og sveivgir i utskriftsstilling | Begge XY ca. 162,05, Z 9,271 | Lik utstrekning gir ikke alene utvekslingen |
| Cylinder Riser 8mm | 109,9728 × 109,984 × **0,8000** i STL og verdensboks | Veiledning s. 16–17 og navnet tyder på 8 mm. Avklar før dimensjonering av byggehøyde |
| Kragens verdensboks | 137,1924 × 160,8053 × 55,1954 | Inkluderer utstikk. Ingen bekreftet pasning i boringen |

I verdenskoordinater går sylinderen omtrent fra z = 0 til 78 og rammen ender nær 0. Forhøyningen går fra 0,259 til 1,059, avstandsstykket fra −0,493 til 9,032 og kragegiret fra −0,001 til 9,270. Skiven med 30 spor går fra 74,30 til 85,92 og kamfølgeren fra 85,66 til 94,55. Overlapp i z beviser ikke kollisjon. Snitt anleggsringene, inspiser skuldrene og sammenlign montert aksialspill og nålehøyde. Ikke utled et ekstra mellomlegg på 7,2 mm.

### Uavhengig snittprøve

Skjær trekantene i hver vanlig sylinder ved STL z = 20,13, 30,13 og 45,13. Finn skjæringspunktene mellom linjestykkene og en sirkel med sentrum (125, 105) og radius 59. Sorter vinklene og gang påfølgende vinkelavstander rundt sirkelen i radianer med 59. Hvert snitt gir angitt antall gjentatte par. Kort bue er omtrent 1,397 i alle tilfeller, forenlig med et spor. Ved z = 20,13 og radius 60,3 finnes ingen skjæringer. Boksdiameteren overvurderer denne delen av arbeidsveggen. Måleradien ble valgt innenfor sporbåndet og er **ikke** en målt nåleradius.

| Antall | Median for lengste bue ved radius 59 | Vinkelperiode |
|---|---:|---:|
| 48 | 6,3260 | 7,5° |
| 54 | 5,4679 | 6,667° |
| 60 | 4,7814 | 6° |
| 64 | 4,3953 | 5,625° |
| 72 | 3,7517 | 5° |

Ved r = 79 og z = 3,33, 5,33 og 7,33 i hver girfil gir samme metode 40 par per omdreining. En **utledet hypotese** om 40 tenner på hvert hjul og utveksling 1 til 1 støttes av monteringsretningen. Bekreft ved å merke begge hjul og telle omdreininger under last. Skriptet rapporterer vekslende buer uten å klassifisere materialsiden. Det måler ikke flankekontakt, toleranser, modul, trykkvinkel eller slark. Prøv brukbar klaring med et snitt normalt på det virkelige sporet og målepinner på en utskrift.

## Les maskinen fra bordet og opp

| Delgruppe | Dokumentert grunnlag | Arbeidsmodell og kontroll |
|---|---|---|
| Fast gruppe | R1 s. 11–18. Aksel gjennom rammelager, flenser og sveivgir. Fire M3-fester gjennom forhøyningen inn i sylinderen | Bordet bærer ramme og fast sporsylinder. Kontroller flensfeste, monteringstilgang og girklaring mot bord og forsenkede frontbolter |
| Bevegelig gruppe | R1 s. 6–7 og 15–17. Krage rundt sylinder, avstandsstykke og gir under. Løftere monteres før sylinder og justerbar kam skyves inn | Giret driver kragen rundt fast sylinder. Finn lastveien begge veier med dødgang ved stopp. Felles rotasjon beviser ikke stiv kobling |
| Løfter A/B og maskekam | R1 s. 6–7 og 15. Posisjonsbestemte løftere med motvekt og vertikal justering med boltholder | Trolig retningsavhengig inn- og utløp. Følg én fot begge veier under gjennomsiktig deksel. Kontroller retur, trekk og lukket bane før valg av ledd |
| Fastholding | R2 angir sylinderfjær. R1 s. 15 beskriver fjærsete | Fastholding rundt omkretsen er sannsynlig. Sjekk spor, radiell forspenning, tilgang og løftefriksjon. Skill hælfjær fra nåleholder |
| Skive | Stoppvarianter, justering, aksel, arm, kamfølger, retnings- og maskekammer i arkivet. R2 beskriver tidspunkt for stopp | Forvent indeksert skive mot sylinder og roterende kamvirkning. Følg driv- og stoppflater for hånd. Sjekk vending, slark og fase. En skive med halvt antall dekker ikke nødvendigvis all ribb |
| Garnmating | R1 s. 15 og 19–20. Fører på kragegiret mellom løfterstopp, vannrett og loddrett justering, mast, ledd, brems, tråd og lodd | Sjekk forsprang begge veier, slakk ved vending og støt mot lukket tunge. Skill fri mating og hælfjær fra stoffnedtrekk |
| Holdbarhet | R1 s. 21–27 omtaler friksjon, vridning, glideflater, utskriftsretning og vektvirkning | Prøv små biter først. Ikke kjør en trang mekanisme fort for å slite den inn. Sjekk partikler, kontaktmerker og kraft før og etter smøring |

**Ribbdetaljer i R2 har lavere sikkerhet enn den lokale PDF-en.** Den indekserte veiledningen beskriver egne inn/ut- og trekkjusteringer på kamfølgeren, en arm festet til den og en justering under skiven for stoppinnretting. Spor armen og drivkontakten separat fra skivestoppen. Speilkopien har en senere januardato enn lokal PDF. Bruk miniatyr, justeringstekst og nåleliste til krysskontroll til versjonen er avklart.

## Rettigheter

Arkivets veiledning s. 35 viser **CC BY-NC-SA 4.0**. Side 28 viser flere tidligere bearbeidelser. [Creative Commons-sammendraget og tilknyttede lisensvilkår](https://creativecommons.org/licenses/by-nc-sa/4.0/) krever kreditering, lisenslenke, angivelse av endringer, ikke-kommersiell bruk og deling på samme vilkår ved distribusjon av omfattede bearbeidelser. Behold merknader, oppgi JeepingJohnny og tidligere bidragsytere og sjekk hvert verk og senere revisjoner separat. Varemerke-, patent- og andre rettigheter er ikke avklart. Offentlig nedlasting eller «Open» i navnet gir ingen generell tillatelse.

Oppbevar originaler, uttrekk og CAD avledet fra geometrien separat og privat til gjennomgang. Identifiser faktiske kildeversjoner og tillatt lisens før deling. Skaff nødvendige tillatelser for kommersiell bruk. Pakken inneholder egne forklaringsfigurer og tallobservasjoner uten originale referansefiler. Avklar lisenser separat for ny kode, dokumentasjon og maskinvare før frigivelse. Utfør navnekontrollen fra planleggingen før offentlig profilering. Ingen juridisk klarering er gitt.
