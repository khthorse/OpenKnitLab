# Utviklingsplan for OpenKnitLab · 0.2

[Håndbok](README.md) · [Beslutninger](decisions.md) · [Prøvekrav](experiments.md) · [Arbeidsbenk uten nett](../../website/index.html) · [Integrasjon](IMPORT.md)

**Mål.** Først en manuell rundstrikkemaskin som gir en tilpasset sokk med håndavslutning. Deretter en flatstrikkemaskin som kan utvides fra enkel slede til programmerbar maskin med to senger. Begge skal kunne brukes manuelt. Videre fremdrift avhenger av beståtte prøver. Ingen fysiske trinn er registrert som bestått.

## De neste verkstedøktene i rekkefølge

1. Bekreft opprinnelig settrevisjon og utskriftsretning med [referansegjennomgangen](reference-audit.md). Undersøk avviket på 0,8 enheter i forhøyningen med aksialsnitt, inkludert skulder og aksialspill i gir. Hold kildegeometrien privat.
2. Be om [små nåleprøver](needles.md) og en prøve av holderen. Prioriter vanlig CSM #7 og tilhørende skivenål til sammenligning. Be samtidig om pris på én hovednålfamilie til flat seng og en tilleggssengprøve. Skaff passende ruller til LK-forsøk. Unngå komplette sett, motorpakker og hele brukte maskiner.
3. Klargjør prøvejournal, forstørrelse og kraftmåling. Tegn ytterkonturer i Onshape med uavhengige variabler for krok til fot, slag og fastholding. Utfør T01. Merk ukjente verdier tydelig.
4. Skriv ut prøver med ulike sporbredder og justerbar femnålsrigg. Mål utskriften og ta hensyn til helning. Utfør T02–T06. Film en fungerende maske fra siden med kontrastgarn og synlig skala.
5. Velg første ring når arbeidsområdene for krok, mating og belastet kam er kjent. Fullfør en sektor og monter måleutstyr på basen før resten av nålene kjøpes til **ett** sett. Strikk et merket kontrollrør og ta vare på vasket prøve.
6. Fullfør én sokk for hånd. Mål brukeren og sammenlign oppsett før valg av diameterfamilie. Gjenta spor- og kamforsøk med flatstrikkenåler samtidig hvis mulig.

## Felles grunnlag og frigivelse

| Trinn | Forutsetter | Dokumentasjon og innkjøpsgrense |
|---|---|---|
| S0 · opphav | Arkivert kilde, 0.1 og uttrekk | 0.2 gir [observasjoner](reference-audit.md). Bekreft rådata ved neste uttrekk med filkontrollverdier, enheter, kildeversjon og sceneinnstillinger. Sjekk rettigheter per publisering |
| S1 · delens ytterkontur | Små kjøpte eller lånte prøver | T01, fullstendig parti og referanser for én familie. Kjøp bare manglende måleutstyr, holdere og sammenligningsprøver |
| S2 · glidepar | S1 og planlagt skriver og orientering | T02–T03, målte bredder, forspenning, slitasje og kraftgrenser. Velg utskrevet, kombinert eller metallisk grensesnitt på dette grunnlaget |
| S3 · maskecelle | S2, garnfører, lodd og glatte innlegg | T04–T06, gjentakbar frigjøring, fangst, nedtrekk og vending under last. Arkiver posisjoner og kraftkurver. Gjenta S1–S3 for vesentlig ulike familier |
| S4 · gjenbrukbart oppsett | S3 og målte grensesnitt | Frigi revisjonsmerket del- og sammenstillingstegning med referanser, kontrollmål, kjente feil og sporbare forsøk. Behold mislykkede varianter utenfor aktiv stykkliste |

Kildekontroll S0, forespørsler S1, prøvejournal, papirmønstre, grensesnitt og uavhengige kodetester kan gå parallelt. En egen prøvebit krever ingen ferdig referansemaskin. S3 er felles fysisk flaskehals. En vellykket sylinderprøve kvalifiserer ikke flatstrikkenåler.

## Rundstrikkemaskin

| Trinn | Forutsetter | Leveranse og stoppregel |
|---|---|---|
| C0 · arkitektur | S0, S1 for rundmaskin | List bevegelige og faste grupper, lag koordinatsystem og avklar mellomlegg og feste. Angi første antall som foreløpig |
| C1 · buet sektor | C0, S3 for rundmaskin | Gjenta T05–T06 med reell krumning. Sjekk innløp fra begge sider, fase, mating og hælklaring. Kjøp rammelagre, aksel og standardfester etter kontroll av byggehøyder |
| C2a · base og ring | C1, S4 for aktuelle grensesnitt | T07, ett mekanisk kodet håndsett med lite kast, gjentakbar demontering og ingen konflikt med bord eller gir. Kjøp fullt antall og reserver bare for denne revisjonen |
| C2b · **manuell minsteversjon** | C2a | T08, sammenhengende rør, gjentakbar hæl og tå med vendinger, håndlukking og enkel kant eller fald. Brukbar sokk uten motor, skive eller digitalt valg |
| C3 · størrelsesfamilie | C2b og passformgrenser | T09, sammenlign nytt antall ved like yttermål, selektiv nålebruk og mindre prototypesett. Frigi felles grensesnitt bare ved tilstrekkelig gevinst. Dokumentert valg av én diameter er godkjent resultat |
| C4 · valgfri ekte ribb | C2b, valgt grensesnitt og målte skivedeler | T10, bekreftet nålefordeling for hvert støttet par, kant og sikker overgang. Ribb på én diameter krever ikke utvidelse i C3 |
| C5 · assistent | C2b, E1, W1 | T12, riktig omgang, retning, vending og retting. Kan overlappe C3–C4 |
| C6 · valgfri drift | C5, E3, W2, T15–T16 | Skjermet frakoblingsbar drift, prøvd stopp og manuell reserve. Automatisk rett rør først. Stopp for håndforming |
| C7 · behovsstyrt valg | Dokumentert behov, E2, prøvd hæl- eller mønsteroppskrift | T13 og ved garnbytte T14. Automatisk forming krever vendestyring og samordnet mating. Helautomatisk syklus krever også C6, E3 og W2 |

Skive og familie for fine sokker er ønskede utvidelser. Første brukbare sokk kan lages uten. Reserver festeplass i C1. Mislykkede smådiameterforsøk bør ikke forsinke en fungerende voksenmaskin.

## Flatstrikkemaskin i fast rekkefølge

| Trinn | Forutsetter | Leveranse og dokumentasjon |
|---|---|---|
| F0 | S1–S2 for flat seng, studer F2 og F7 i [kildene](sources.md) | Kort rett seng, lagre, utskiftbare spor og frittgående håndslede. Registrer glidemotstand, skinneløft og gjentakbare posisjoner |
| F1 · **manuell minsteversjon** | F0, S3 for flat seng | Utskiftbare plater, manuelt forvalg og stabil mating. T11, gjentakbart flatt stykke over skjøt med manuelt endret bredde. Brukbar prøve eller sammensydd tilbehør |
| F2 | F1, S1–S3 for sekundærprøver | Koblet motstående modul. T10, ribb og åpent rør, kartlagt nøytralstilling og begrenset forskyvning. Velg først nå full skinnelengde |
| F3 | F2, E1, W1 | Digital strikkeassistent. T12 for flate stykker, rør og vending. Synlig hvilekart, veiledning og retur fra kontrollpunkt |
| F4 | F3, E2 | Avtakbar sledevelger. T13 begge veier. Gjenopprett hånddrift ved demontering. Prøv strikk og hopp over før fang |
| F5 | F4 | T14 stripeveksler, deretter selektive farger. Sjekk sprang og kantforbindelser ved strekk. Behold manuell treing |
| F6 | F5, E3, W2, T15–T16 | Motordrevet slede med skjerming, uavhengig vern, reversibel frakobling og bevisst gjenstart. Prøv glattstrikk før mønstre |
| F7 | F6 og separate verktøyprøver | Overføringer, automatisk forming, lengre sengforskyvning, plettering, hullmønster og avansert førerstyring. Funksjoner forblir avslått til de er prøvd |

## Felles arbeid som kan gå parallelt

| Område | Første milepæl | Krav før frigivelse |
|---|---|---|
| E1 · observer | Bygg teller på enkoderrigg med lagrede spor. Ingen strøm til aktuatorer | T12 på hver maskin etter montering. Avvis tvetydige tellinger og utdaterte maskin-ID-er |
| E2 · velg | Etter S3 kartlegges prøveskyver og forsprang. Sammenlign solenoid og magnetlås | T13 før og etter montering. Gjenbruk protokoller og rigg, mål deling på nytt |
| E3 · beveg | Bruk reelle håndlaster og T15 til å velge drift og utforme vern. T16 på erstatningsrigg | Fagkyndig farevurdering og ny integrert T16 før planlagt bruk |
| W1 · veiled | Utvid [veiledningskontrollen](software.md) med oppskrifter, sengevisning, avspilling og pausejournal | Avvis handlinger uten støtte og krev håndbekreftelser. Simuler nullstilling, vending og feil med opptatte nåler |
| W2 · utfør | Gjør støttede drag om til avgrensede lokale sekvenser med kalibrerte avvik og sikre stoppgrenser | Prøv maskinvare i simulert sløyfe uten drift først. Avvis gamle planer, fasetap, ukjent oppsett og utrygg fortsettelse |
| Opplæring | Hold læring, maskinoversikt, nåler, konstruksjon, kalkulatorer, byggeveiledning, teknikk og utviklingsplan tilgjengelig i håndbok og arbeidsbenk | Kilde-ID, diagramtype, mobil- og frakoblet test ved hver utgave. Fremtidig utforsker leser lokal geometri valgt av brukeren. Konstruksjonsverktøy eksporterer kun validerte parametersett |
| Produksjon | Vedlikehold Onshape-referanser, oppsetts-ID, tegninger, stykkliste, materialer, retning og monteringsrekkefølge | En annen bygger skal kunne gjenta innrettingen og skifte slitedeler med kjente kontrollmål. Registrer følger av endringer og gjenta berørte T-prøver |
| Testarkiv | Råopptak, CSV, stoffprøver, mislykkede deler, instrument-ID og kalibrerte grenser | Hver endring knyttes til forsøk eller blir stående som forslag. Publiser bare klarerte data og fjern personmål |

## Risiko som endrer planen

Bortfall av en del åpner S1 igjen. For tynne plastvegger eller for stor slitasje krever annen deling eller metallføring fremfor vilkårlig strammere utskriftsmål. Trang skive taler for opphengt fald eller rør på to senger. Krafttopper ved vending hindrer motordimensjonering. Ukjent nåletilstand sperrer automatisk fortsettelse. En velger som ikke rekker retur, krever lavere fart eller en annen bane. Sammenlign kostnad og byttetid for et ekstra sett med et enklere bytte av antall. Dokumenter også når en foretrukket løsning forkastes.

Se [prioriterte undersøkelser](decisions.md). Fremdriften krever verken én aktuator per nål, kjøp av ferdig maskin, automatisk opplegg, helautomatisk tåbinding, serieproduksjon, offentlig CAD-utgivelse eller ubevoktet strikking.
