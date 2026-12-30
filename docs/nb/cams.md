# Kammer og nålvalg · fra bevegelse til overflate

[Nålegrensesnitt](needles.md) · [Bevegelsessimulator](../../website/index.html#cam) · [F2, F7, K2, P1, N8](sources.md)

![Forvalg, frigjøring, nedtrekk og forbikobling](graphics/cam.svg)

Når sleden går over faste spor, møter nålfoten stadig nye deler av en skrå føring. Sengen hindrer sidebevegelse, så kontaktkraften skyver nålen frem eller tilbake langs sporet. På en sylinder brettes banen ut ved **nålfotens kontaktradius**. Den uavhengige variabelen er relativ avstand langs kammen. Farten bestemmer tiden. Kurven for fotens senter kan ikke brukes direkte som skjærelinje.

### Ta utgangspunkt i masken

| Område | Funksjonsgrense som må måles | Tegn på feil |
|---|---|---|
| Innløp | Holderen plasserer foten i gripeområdet med plass til slark. Hold hvilende føtter unna åpningen | Foten treffer nesen, løfter seg under platen eller havner i feil bane |
| Fremskyving | Nok slag til å få gammel maske forbi åpen tunge under last | Masken følger opp eller gir utilsiktet fang |
| Hvile og mating | Tilgjengelig krok, åpen tunge, fører klar av stigende nåler og synkende naboer | Delt, uteblitt eller dobbelt garn |
| Tilbaketrekking | Gammel maske lukker tungen etter mating og glir uhindret over kroken | Garn skyves ut, masken hekter eller tungen bøyes |
| Nedtrekk | Kroken går prøvd avstand under avslagsplanet. Nabomasker og stoffnedtrekk samarbeider | Tung sveiv, løse maskestaver, ujevn lengde |
| Retur | Stabil hvile før neste stasjon eller vending | Slag på retur, velger ikke tilbakestilt, utilsiktet nytt inngrep |

**Tre baner.** Strikk frigjør og trekker gjennom. Ved delvis løft til fang tar kroken opp garn uten å slippe gammel maske. Ved hopp over holdes masken utenfor garnets gripeområde. En høyt parkert nål kan likevel samle garn hvis en fører passerer. LK150 løser fang på en annen måte. Vurder kamhøyden sammen med plasseringen av gammel maske og garn. En tom inaktiv nål må holdes unna alle tre banene.

**Begge retninger.** Lag en kontakttabell for hver vei. Innløp, mating og utløp må komme i den rekkefølgen begge veier. Ved baklengs kjøring kan et bratt utløp bli innløp. Prøv speilvendte kammer med retningsstyrte porter eller motvektløftere, felles trekkjustering med endestopp og garnfører som skifter forsprang ved vending. Snu bare i en definert frisone til delvendinger er prøvd. Sjekk at skiftet ikke tvinger naboføtter inn i uforenlige spor.

### Første bevegelsesmodell

La x være relativ vandring i mm og y aksial forskyvning i mm, positiv mot frigjøring. For en del med lengde L og høyde h med fortegn brukes u = (x − x₀)/L mellom 0 og 1.

```
S = 10u³ − 15u⁴ + 6u⁵
y = y₀ + h S
dy/dx = (h/L) 30u²(1−u)²
d²y/dx² = (h/L²) 60u(1−u)(1−2u)
hastighet = v dy/dx
akselerasjon = v² d²y/dx² + a_path dy/dx
```

Simulatoren bruker 10 % innløpshvile, 30 % løft, 10 % topphvile, 35 % senking, 5 % bunnhvile og 10 % retur til utgangspunktet. Løft H og nedtrekk D er uavhengige. Senkehøyden er −(H+D). Konstant v i mm/s gir a_path lik null. Andelene er eksempler. Polynomet møter hvilepartiene med null helning og akselerasjon. Endringsraten til akselerasjonen kan ha sprang. Største absolutte helning = 1,875 |h|/L og største |y″| = (10/√3) |h|/L². Dobbel fart gir dobbel nålehastighet og firedobbel akselerasjon ved konstant banefart. En kort retur kan bli dimensjonerende.

På en sirkel er x = Rθ med θ i radianer og v = 2πR × turtall i o/min / 60. Halveres R ved fast vinkel, halveres L. Samme slag gir da dobbel helning. Ved samme turtall er tiden uendret. Ved samme overflatefart firedobles akselerasjonskravet. Uendret utbrettet lengde krever dobbel vinkel. Sett av plass til fører, valg, porter, justering, tilbakestilling og klaring mellom stasjoner. Sjekk først q × (arbeidslengde + reservert lengde) ≤ 2πR for q like, jevnt fordelte systemer. Sjekk hver kontaktradius separat. Skivenålen har egen radiell vandring, fotradius og tidsstyring.

### Fra diagram til maskindel

1. Mål fotprofil, hjørneradius, kontakthøyde og største helning. Før virkelig profil langs y(x). For en rund følger forskyves profilen langs normalen. For en rektangulær fot brukes ytterkonturen av det faktiske avrundede rektangelet gjennom hele bevegelsen. Forskyv begge arbeidsflatene for utprøvd driftsklaring. Se etter underskjæringer, klemming, manglende føring og radier mindre enn følgeren. Kontroller en buet ring i 3D før aksialsnittene.
2. Lag tangentielt innløp med rom for spredning. Styr frem- og returbevegelsen eller dokumenter forspenningen som holder kontakten. Begrens bevegelig maskekam til posisjoner med sammenhengende inn- og utløp. Kalibrer merkene mot målt garn per maske. Skrueomdreininger alene er utilstrekkelige.
3. Med α = arctan |y′|, aksial motlast F og friksjonsfri glidning gir virtuelt arbeid normalkraft F/cos α og bevegelsesmotstand F tan α. Med Coulomb-friksjon μ på én stigende flate gir en enkel kilemodell F(tan α + μ)/(1 − μ tan α) for positiv nevner. Den utelater fotbøy, sporreaksjoner, støt, rykkvis glidning, smøring og garndynamikk. Ikke ekstrapoler nær null i nevneren. Stor helning og friksjon øker reaksjonene. Mykere innlegg må tåle spon og beholde formen.
4. Regn om bevegelig masse × akselerasjon til kraft med meter og sekunder. Summer momentan tangentialmotstand × lokal radius for samtidige kontakter og legg til lager- og girtap. Dimensjoner etter målte topper fra langsom kraftmåling og momentkurve under drift. Toppen for én nål ganger alle nålene gir vanligvis feil lasttilfelle.
5. Start med synlige, utskiftbare, avgradede innlegg på stivt underlag. Logg utskriftsretning, profilfeil, skjøter og overflate. Sammenlign egnet tørr føring med dokumentert smøring på prøvebiter før garnkontakt. Unngå fiberfeller. Prøv polerte sliteskinner i metall hvis kraftdrift, spordannelse eller varme overskrider grensene.

### Velg før belastning

En håndskyver endrer innløpslinjen. En gjenbrukbar velger kan trykke en skyver ned i sporet så foten passerer løftekammen fritt, eller slippe den inn i aktiv bane. Hovedkammen gjør strikkearbeidet. En lås må bevare valget til foten er bundet til banen. Én midlertidig bit gir to baner. Tre samtidige utfall krever flere tilstander, to trinn eller flere passeringer. Hvilende nåler må huskes på tvers av rader uavhengig av enkeltvalg.

Monter prøvevelgeren foran arbeidskammen med returmekanisme bak. Ved vending brukes en ny fremre enhet, eller velgeren flyttes til motsatt side mens maskinen står parkert. Mål forsprang ℓ fra beslutning til bindende inngrep. En nål ankommer hvert p/v sekund, men kontakten kan vare bare w/v med w < p. Stort forsprang kan skjule behandlingsforsinkelse. Mekanismen må likevel rekke å nullstille før neste nål. Mål stabilisering **og** frigjøring, tidsvariasjon og varme med vekslende valg. En port over flere føtter kan ikke velge dem uavhengig. Bruk en smal, ubelastet skyverstasjon med kontrollert innretting og helst direkte tilbakemelding om stillingen.

### Prøverigg med fem spor

Fest fem parallelle spor med nabostøtte for de tre midterste. Bruk boltet holder, flyttbar avslagskant, trinnvis innstilt trekkinnlegg, førerøye justerbart i to akser og nedtrekkslodd med fallsikring. Før skyvestykket med to lagre eller referanseskinne og flytende stabilisator. Baklys en gammel kontrastmaske, legg til målestokk og film begge veier. Prøv først ubelastet nål, så én fastholdt maske og deretter fem sammenhengende masker. Kontroller grensene i tabellen etter hver endring. Rett rigg avklarer maskerekkefølgen. Gjenta på en sirkelbue for å undersøke krumningen før full rotasjon. Se [T01–T06](experiments.md).
