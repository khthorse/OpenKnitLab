# Dimensjoner stoffet før du velger maskindeler

[Størrelseskalkulator](../../website/index.html#fit) · [Dokumentasjon om barnestørrelser](machines.md) · [Kalibreringsmal](../../data/calibration.json)

## Tre forskjellige mål

1. **Nåledeling** måles fra senter til senter. Med vanlig angivelse av nåler per tomme er tettheten 25,4/p når delingen p er i mm. Industri og leverandører kan bruke andre systemer. På en sirkel er D nålenes delingsdiameter og N antall jevnt fordelte plasser. Vinkeldeling = 360°/N, buedeling = πD/N, korde = D sin(π/N). For tilnærmet parallelle sporbredder kan veggtykkelsen anslås ved å trekke tangentiell sporbredde fra korden. Sjekk mindre radier, slippvinkel og sporbunn i CAD. Annethvert spor gir effektiv buedeling 2p bare ved jevn veksling og partall.
2. **Maskelengde** er forbrukt garn per maske. Merk garnet og del forbruket over et kjent antall hele omganger i glattstrikk på antall strikkede masker. Utelat trådender. Kamdybde er en innstilling. Garntykkelse, tvinn, overflate, motstand i føreren, omfordeling mellom masker, trekkdybde og stoffnedtrekk påvirker lengden. Meter per 100 g identifiserer garn, men angir ingen krokklaring.
3. **Strikkefasthet** måles som masker i bredden og rader i lengden på en avspent, kondisjonert prøve. Sylinderen holder maskene åpne og strukket under arbeidet. Etterpå omfordeles garnet, krymper, fyller ut eller fjærer tilbake. Omkrets delt på π gir diameter bare for et rundt rør. Verken kroppen eller en flat prøve er en sirkel.

## Regn ut en størrelse

Mål personen stående der det passer. Ta omkretsen rundt bredeste del av forfoten uten å stramme målebåndet, lengden fra bak på hælen til lengste tå, ankel, legg ved ønsket kant, hældiagonal og ønsket skaftlengde. Registrer begge føtter, side og dato. Sjekk mot en sokk som passer godt. Be omsorgspersonen om faktiske mål for spedbarn. Alder eller skostørrelse kan ikke avgjøre hvor stram kanten trygt kan være.

La C være omkrets i cm, e ønsket negativ bevegelsesvidde som brøk, g masker per 10 cm og r rader per 10 cm.

```
Ønsket ustrukket omkrets    = C (1 − e)
Maskeantall før avrunding   = C (1 − e) g / 10
Omkrets med A maskestaver   = 10 A / g
Faktisk negativ bevegelsesvidde = 1 − 10 A / (g C)
Hele omganger i rett parti  = avrund(lengde i cm × r / 10)
```

For C = 23 cm, g = 28 og e = 0,10 blir målet 20,70 cm eller 57,96 masker. Med 60 masker får du 21,43 cm og omtrent **6,83 %** negativ bevegelsesvidde. Ved 40 rader per 10 cm trenger et eget rett parti på 15 cm 60 omganger. På to senger med to passeringer per omgang blir det 120 drag før eventuelle ekstradrag. En rapport på fire passer til 60, men ikke 54. En negativ verdi i feltet negativ bevegelsesvidde betyr at sokken er større enn foten. K5 foreslår 10 % som utgangspunkt for glattstrikk. Test strekk før du overfører dette til spedbarn, stramme trådsprang eller en bestemt kant.

Varierer g fra 27 til 29, gir 60 masker omtrent 20,69–22,22 cm. Usikkerheten kan overstige en planlagt justering. For rør på to senger summerer du aktive masker i begge vegger, teller hver stav én gang og kontrollerer garnbroene i sidene. Et ribbapparat **overtar** ofte eksisterende masker. Beregn på nytt når du endrer sengebruken.

Velg ferdig fotlengde separat. Mål hælens utstikk og tåens dybde på en sammenlignbar prøve med samme mønster og målemetode. Trekk begge fra ferdig lengde bare hvis de tre partiene ikke overlapper. Stopp og revider mønsteret ved negativ restlengde. Kalkulatoren beholder fotlengden til sammenligning og antar ingen hældybde eller lengdetilpasning. Behandle kant og skaft separat. Strikk til angitte overgangsmerker.

| Tilfelle | Forsøk og grunn til forkasting |
|---|---|
| Nyfødt | Ingen bekreftet oppskrift her. Sammenlign først fint rør på to senger og et sammensydd stykke. Sjekk fri åpning, sømmer, løse tråder og faktiske mål. Ikke stram inn et for stort rør rundt foten |
| Spedbarn og småbarn | C4 starter ved tre måneder. Prøv dokumentert maskinfamilie og nåletall bare hvis mekanikken tillater det. Sjekk sprang ved tåen, elastisk tilbakegang og hældiagonal |
| Barn | Sammenlign 48 masker i glattstrikk i tynt sokkegarn (fingering) med ribbeskaft ved høyere antall etter C3. Prøv foten separat. Forkast løsninger som krever for hardt trekk eller gir dårlig dekning |
| Voksen | Prøv nærmeste antall som passer rapporten og deretter nærmeste alternativ. Sammenlign partier av vanlig sokkegarn, passasje gjennom kanten og hvor godt skaftet holder i hvile |
| Tykt garn | Sjekk plass i kroken, tungelukking og kraft først. DK-resultatet i C3 kan ikke generaliseres til alle rundstrikkemaskiner. C5 anbefaler fingering til egen modell |

## Kalibrering

1. Gi forsøket en ID og oppsettet en entydig nøkkel. Vei eller identifiser partiet. Registrer nåleversjon, delingsreferanse, kammerke og kjent dybde, førerinnstilling, garnspenning, hengende masse eller målt stofflast, hastighet, radstruktur og avvik. Ta med temperatur og tørkemåte hvis mulig.
2. Stabiliser med hjelpegarn. Marker et tydelig felt unna opplegg, overganger og lodd. Strikk nok til å måle et indre intervall presist. På korte babyrør teller du alle staver og måler hele omkretsen. Ikke strekk prøven for å få 10 cm.
3. Mål straks etter avtaking, etter loggført tørr hvile (forslag 24 t) og etter planlagt vask og tørk med samme hvile. Bruk de samme merkede radene og stavene. Legg flatt uten strekk. Mål bredde i tre høyder, snu og gjenta. Doble bare når begge veggene er like og flate uten rullekant. Mål helst omkretsen direkte. Registrer metode, utelatte kanter og usikkerhet.
4. Beregn g = 10 × staver / målt bredde i cm og r = 10 × radintervaller / intervallengde i cm. Tell mellomrommene mellom merkene uten å telle begge endepunktene. Omkretsendring i prosent er 100 × (etter/før − 1). Registrer strekk ved en begrenset, reproduserbar last i riggen og tilbakegang etter avlasting. Prøv på lest eller oppmålt form før bruk.
5. Bruk minst tre uavhengige rør per oppsett i det avgjørende forsøket. Behold feil og enkeltresultater. Gjennomsnitt og variasjonsbredde viser spredningen. Gjentatte mål på ett rør teller som én prøve. Varier rekkefølgen tilfeldig og loggfør slitasje. Test kant, glattstrikket fot og fargemønster separat.

### Gjenbruk av målingene

Kopier den tomme JSON-malen for hvert forsøk. Behold ukjente verdier som null i JSON og reelle nullverdier som tallet 0. Skill produsentens observasjoner fra egne målinger. Vis først samsvarende forsøk med antall og observert spenn i tabell. Interpoler senere bare mellom prøvde innstillinger innen samme gruppe av maskindeler, garn, struktur og vask. Hold hele rør utenfor til kontroll av prediksjonsfeilen. Ikke ekstrapoler til ny sylinder eller blanding. Fastsett største tillatte passformfeil på forhånd og ta også med mislykkede forsøk.
