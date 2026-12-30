# Samme strikkeplan, to måter å utføre den på

Les [Knitout v2-spesifikasjonen](https://textiles-lab.github.io/knitout/knitout.html), særlig «Operations» og delen om logisk garnførerposisjon, sammen med [S2–S4](sources.md). Knitout er første kandidat til utvekslingsformat. Denne versjonen har en eksempelkontroll for et delsett. Den omfatter verken et nytt språk, en generell oversetter eller en maskindriver.

## Bevar sammenhengen mellom maskene før tidsplanlegging

| Lag | Ansvar | Avvis eller sett på pause ved |
|---|---|---|
| Plaggoppskrift | Målt strikkefasthet, ferdigmål, bevegelsesvidde, rapport, hæl og avslutning | Ukjent prøve eller motstridende antall |
| Knitout-inndata | Filhode, førere, knit, tuck, miss, retning, seng, rack, overføring, split og drop | Ukjent operasjon, utvidelse, retning, skyver eller førerliste |
| Masker og garn | Ordnet liste over åpne masker per plass, garn-ID, førerside, sprang, kantforbindelser og mottakerens innhold | Tom avgiver, planlagt strikking på hvilende nål eller fører som krysser feil kant |
| Maskinplan | Del opp i fysiske drag, velg før kammen og sjekk hvilevalg, områder, modul-ID, kaminnstillinger og retning | Kollisjon, manglende bane eller parkering, for mye fang, uverifisert timing eller funksjon |
| Utførelse | Vis håndgrep med bekreftelse eller klargjør avgrensede, verifiserte lokale sekvenser | Ukjent fase, ubekreftet håndgrep eller avvik mellom monterte deler og profil |

Knitout bruker nålenavn som f1 og b1 og skyvere som fs1 og bs1. Pluss betyr mot høyre i den lineære konvensjonen. Med garn erstatter knit maskene på nålen med en ny. Tuck legger til en løkke uten avslag. Miss flytter logiske førere uten ny maske. Fysisk forbikobling kan skje **uten** eksplisitt miss. Skill førerbevegelse fra hvile over flere rader. Tomme førersett har særskilt betydning og avvises i eksempelet. Rack forskyver sengene innbyrdes. Overføring flytter masker til mottakersengen. Split kan overføre gamle masker samtidig som en ny dannes. Inn- og utkobling av førere og krokoperasjoner avhenger av maskinvaren. Ignorer aldri en ukjent utvidelse.

**Rundstrikking.** Legg en tenkt søm rett før spor 0. Koble en uttrykkelig angitt sammenhengende stripe f0…f(N−1) til sporene og følg en kontinuerlig radkoordinat med fortegn. Definer pluss som stigende fysisk spornummer i profilen uavhengig av synlig sveivretning. Passering fra N−1 til 0 i plussretning er bare en rundgang i et deklarert sirkulært drag. Bevar førerens kontinuitet over sømmen. Bakre seng kan ikke automatisk bety ribbskive. Angi hvert skivespor og tillatt overføringspar, siden 30 skivenåler ikke svarer én til én til 60 sylindernåler. Avvis ukartlagte rundganger, underforståtte førerreturer, rack ulik null og ustøttede sengeoperasjoner. En forkortet rad har angitt start, slutt og vendemetode.

**Flatstrikking.** La x øke mot operatørens høyre på begge senger. Hold nullpunkt, fortegn og nummerering uavhengig av betraktningsside. Del opp etter mulig bane og førerbevegelse. Kontroller at returen ikke utilsiktet strikker aktive masker. Et rør over to drag, en tofargerad med to drag og to vanlige rader krever alle to passeringer med ulik maskesammenheng.

### Et første eksempel som kan testes

[Eksempelfilen](../../data/sample.k) forutsetter tre masker på f1–f3 og fører 1 innkoblet til venstre. Opplegg er utelatt. Kjør `node tools/preflight.js` fra prosjektroten. Programmet leser [eksempelprofiler](../../data/machine-profiles.json), avviser handlinger som ikke er oppgitt og gir bare veiledning til operatøren. Profilen støtter ett smalt, sammenhengende drag på fremre seng. En xfer skal avvises selv om brukeren eier et overføringsverktøy. En slik jobb krever en egen planlagt håndoverføring med uttrykkelige instrukser. Automatisk reservefunksjon skal ikke endre plagget.

Vis i praksis sengekart med nummer og tilstandstegn, pil og valgt farge, sjekkliste før drag og forventet sluttantall. Et bekreftet hæltrinn kan lyde «La vrist 0–29 hvile. Sett neste hælnål på listen i hvilestilling. Bekreft vendeomslag og hællodd. Gå til merket venstre grense.» Oppskriften angir nøyaktige indekser. Automatisk utførelse kan gjøre samme trinn om til valg ved kalibrerte posisjoner og overvåket mating bare hvis maskinvaren støtter det. Håndsøm med maskesting krever fortsatt menneskelig kontroll.

### Pause, avbrudd og gjenopptakelse

- Lagre oppskrift og kildekontrollverdier, maskin- og settversjon, garnparti, kaminnstilling, prøve-ID, indekskalibrering, drag/syklus, siste fullførte operasjon, retning, åpne masker, hvilestillinger, forskyvning, førere og bekreftelser. Skill råhendelser fra bekreftet fremdrift. Lagre tilstand atomisk og behold forrige gyldige kopi.
- Planlegg draget før bevegelse. Logg bevis for start og slutt. Godkjenn først etter full sensorrekke og eksplisitte manuelle bekreftelser. Det er enklere å gjenoppta etter en hel omgang enn etter en uobservert halvrad.
- Anta at stoffet er endret etter delvis bevegelse eller strømtap. Ikke gjenta forrige kommando. Trekk tilbake bare etter prøvd gjenopprettingsprosedyre. Inspiser nåler, slakk og parkerte førere. Rekk om nødvendig opp til hjelpegarn eller kjent grense. Finn referansen uten farlig passering av åpne masker. Sammenlign oppsett og krev bevisst gjenopptakelse.
- Test med lagrede enkoderspor, manglende pakker, doble bekreftelser, revers og simulert fastkjøring. Verken et tegnet diagram eller gyldig syntaks beviser at mekanikken kan gjøre jobben.
