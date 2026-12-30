# Elektronikk med mulighet for manuell drift

[Tidsmarginer for nålvalg](../../website/index.html#time) · [Kilder E1–E4, K2, P1](sources.md) · [Programvaregrensesnitt](software.md)

![Tre driftsmåter og uavhengig vern](graphics/control.svg)

## Ansvarsgrenser

| Driftsmåte | Operatør, styring og maskin |
|---|---|
| Manuell | Strøm av, motor mekanisk frakoblet, velger låst i nøytral eller fjernet. Posisjonsmerker og manuelle kontroller er tilgjengelige. Vern over gir og ubrukt vandring beholdes |
| Assistert | Operatøren driver maskinen. Posisjon og retning utløser veiledning. Første versjon har ingen aktivering. Senere kan en separat prøvd lavenergivelger brukes innen bekreftet hastighets- og posisjonsvindu |
| Motordrevet | Sveiv fjernet eller sikkert frakoblet. Skjermet bevegelse, uavhengig vernekjede, lokal sekvensstyring og fysisk start kreves. Skjermen alene kan ikke aktivere moment |

En operatør kan bevege maskinen raskere enn aktuatoren rekker å følge. Skjermen kan ikke stoppe personen pålitelig. Ved uklarhet i assistert drift skal nye valg opphøre, alarm gis og fysisk tilstand avstemmes. Prøv hva en strømløs velger gjør med neste nålfot. Fjærretur inn i en opptatt bane kan skade deler. Foretrekk mekanisk sikker geometri i alle mellomstillinger.

### Foreslått signal- og kraftfordeling

```
Roterende A/B + indeks eller lineær A/B + referanse → maskinvareteller og registrering
Førerøye + garnlast + motorstrøm + målt posisjon → lokal feilhåndtering
Godkjent jobbuffer → posisjonsstyring → velgerdriver → tilbakemelding
                                     → garnveksler → førerbekreftelse
                                     → bevegelsesønske → drivverk → kobling
Lokal tilstand + hendelseslogg ↔ kablet meldingsforbindelse ↔ skjerm, oppskrifter og figurer
Vern + nødstopp + gjenstartsperre → uavhengig vernesystem
                                 → risikovurdert sikker tilstand for drift og aktuatorer
```

Mat logikk og effekt separat fra egnet beskyttet forsyning dimensjonert etter målte topplaster. Skill retur for høy strøm fra sensorreferanser. Sørg for nivåtilpasning, kabelfeste, sikringer, støydemping og målepunkter. Induktive laster krever egnet driver med sikker standardstilling. Mål spolestrøm og frigjøring med faktisk spenningsbegrensning. En enkel friløpsdiode kan forsinke frigjøringen. Sjekk spoletemperatur og strøm ved blokkering i tyngste planlagte drift. Bruk kodede plugger og angi maskin-ID, jord, forsyningsklasse og signalspenning per revisjon. Elektriske detaljer er foreløpige.

## Posisjon må måles

- Rundstrikkemaskin. Mål **relativ** bevegelse mellom sylinder og kam nærmest mulig arbeidsdelen. En sveivsensor før en kobling med slark mister fase ved vending. Registrer dekodet kvadraturtelling C per relativ omdreining, indeksavvik fra null og fortegn. Nålekoordinat = sammenhengende telling med fortegn × N/C + kalibrert avvik. Bruk modulo bare til sporadressen. Behold runde og retning. Sammenlign målt indeksintervall med C. Summer brøkdeler uten avrunding for hvert steg. Sjekk mot kjente spor begge veier.
- Flatstrikkemaskin. Lineær skala og leser måler faktisk sledebevegelse. Motorsteg eller remskivepulser overser glidning. Med deling p, q tellinger per mm og første nålereferanse x₀ er nålekoordinaten (telling/q − x₀)/p. Fremre velger og etterfølgende strikkekam trenger egne avvik per retning. Isoler én nål og film hendelsene langsomt. Gjenta under last. Mål begge ender og segmentskjøter.
- Tell et drag først etter innløp fra riktig side, ordnet passering av arbeidsområdet og klarering av motsatt grense med **siste nødvendige kam**. Vending inne i området er delbevegelse eller feil. Par to utfyllende halvdrag for rør. På en sirkel kreves ordnet sektorpassering og aktivert ny inngang i tillegg til indekskryssing. Bruk angitt kort område og vendetilstand ved hælen. Prøv sensorstøy og pendling rundt null.
- Sperr hvis summen av tellefeil, slark, skinnefeil, tidsusikkerhet ganger fart og aktuatorspredning når fasemarginen. Teoretisk delingsintervall er 1000p/v ms på seng eller 60000/(N × turtall i o/min) ms på sylinder. Med 72 ved 10 o/min passerer 12 plasser/s, altså 83,33 ms per plass. Et brukbart vindu på 45 % gir bare 37,5 ms. Forspranget avgjør nødvendig bufring. Mål faktisk vindu.

## Velg styring etter måling

| Kandidat | Hvorfor vurdere den | Må bekreftes |
|---|---|---|
| ESP32-familien | E1 beskriver kvadraturdekoding med PCNT og filtrering på ESP32. Praktisk for tilkoblet assistent | Nøyaktig variant, tellergrenser, utvidelse ved overløp, avbruddsvariasjon med radiotrafikk og pinnebruk |
| STM32-familien | Egnede modeller har timere med enkodermodus, maskinvareregistrering og sammenligning, E3 | Timerkobling, filterforsinkelse, samtidige kanaler og største avbruddsforsinkelse |
| RP2040 | E2 oppgir åtte PIO-tilstandsmaskiner som kan avlaste flankeregistrering og pulsgenerering | Lag og test tellerlogikk, FIFO-overløp og tidsforhold mellom klokkedomener. Sjekk forstyrrelser fra flash og grensesnitt |

Bruk helst liten lokal sekvensstyring med forhåndsbufrede deler. Grensesnittet kan være PC, enkel skjerm eller eget kort. Start med USB-serieforbindelse og versjonerte meldinger med lengde, type, sekvens, jobb-ID, innhold og kontrollsum. Bekreft konfigurasjonens kontrollverdi, fjern duplikater ved gjentakelse og avvis gamle sesjoner. Bruk tidsavbrudd ved manglende livstegn. Sammenlign senere differensiell RS-485 og CAN for lange kabler og støy. Tidskritiske pulser må aldri vente på trådløs forbindelse. En langsom skjerm kan godtas. Manglende flanker kan ikke gjettes.

### Sensorer og aktuatorer som må prøves

| Funksjon | Muligheter og feilkilder | Måling |
|---|---|---|
| Referanse og endestilling | Optisk flagg eller Hall-mål for indeks, mekanisk bestemt endereferanse. Støv, løs magnet eller blokkert flagg | Repeterbarhet begge veier, flankevariasjon og frakobling. Separate vernegrenser etter behov |
| Garn | Målehjul eller optisk bryter med spennarm eller lastcelle. Garnet kan stå stille ved vending | Kalibrer kraft langs faktisk bane med kjente lodd. Vurder stillstand mot forventet forbruk. Prøv slakk, lo, hekting, brudd og tom kon |
| Valg | Liten solenoid med returfjær, magnet som holder bevegelig skyver, dreieport eller servo for langsomme, varige valg | Mål belastet respons, retur, restmagnetisme, utelatte plasser, støy og temperaturstigning. En servo som er for treg per nål, kan skifte en hel rad |
| Slede | Stegmotor med tilbakemelding ved lav fart eller regulert servo over større moment- og hastighetsområde. Begge må dimensjoneres og strømbegrenses | Mål kraft mot fart, akselerasjon, termisk driftssyklus, overføringstap, omregnet treghet og stoppvei |
| Fastkjøring | Sammenlign kommando, målt posisjon, strøm og forventet last. Strømmen i en blokkert stegmotor kan fortsatt være regulert | Kartlegg kraft ved start, glattstrikk, vending og ribb. Oppdag etterslep og lastøkning. Stol aldri bare på strøm |

For en remskive er akselmoment før reduksjon omtrent sledekraft × delingsradius pluss akselerasjonsledd. Lineær kraft i konsistente SI-enheter omfatter m a, glidefriksjon og nålereaksjoner. Første anslag for stoppvei er v × forsinkelse + v²/(2 × bekreftet retardasjon i absoluttverdi). Ta med usikkerhet i etterløp og prøv verste last. Anslaget alene bestemmer ingen verneavstand.

## Lokal tilstandsmaskin og sikkerhetskrav

```
Oppstart → utganger sperret → identifiser sett → manuell drift eller referansekjøring
Referansekjøring → klar → assistert sporing → ferdig / pause / avstemming
Klar + gyldig jobb + vern i orden + bevisst start → motordrift
Drift → planlagt stopp ved grense → bekreft fysisk tilstand → klar
Avvik → sperr nye kommandoer → risikovurdert stopp → låst feil
Feil → isoler før inngrep → inspiser og avstem → tilbakestill → referansekjøring
```

Vernet må virke også når mikrokontroller eller skjerm låser seg. Kartlegg åpne kroker, klemsoner ved slede, fjærutløsning, trekkvalser, roterende sveiv, inntrekkspunkter, fallende lodd, varme drivere og uventet start. Skjerm gir og ender, sikre lodd, begrens tilgang til nåler i bevegelse og bruk egnet kapsling med sperre ved automatisk testing. Vurder for hver fare om friløp, bremsing eller opprettholdt støtte er trygt. Strømbrudd kan slippe en last. Bygg vernestyring og stoppfunksjoner på dokumentert risikovurdering med fagkyndig gjennomgang. Nødstopp supplerer vern. Tilbakestilling og gjeninnkobling av strøm må aldri starte bevegelse. Isoler energi, bekreft stillstand og sikre lagrede laster før fastkjøring ryddes. Bruk aldri fingre som testhindring.

Første motorforsøk bruker isolert og fastspent drivverk med prøvelast. Sjekk vern, kabelfeil, gjenstartsperre og målt stoppområde før maskinen kobles til. Det gis ingen garanti for sikkerhetsnivå, samsvar, ubevoktet drift eller adgang til salg. [HSEs maskinveiledning](https://www.hse.gov.uk/work-equipment-machinery/introduction.htm) støtter de generelle forholdsreglene. Avklar gjeldende norske krav før frigivelse.
