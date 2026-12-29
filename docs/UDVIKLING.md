# Udviklerhåndbog

[README](../README.md) · [Sessionsguide](SESSION.md) · [Test og udgivelse](TEST-OG-UDGIVELSE.md)

## Hvor ligger koden?

[Spillet](../index.html) er en selvstændig HTML-fil med CSS, indlejret grafik, scripts og licenser. Den kan åbnes direkte til solo. Der er intet byggetrin. [Manifestet](../manifest.webmanifest), [service workeren](../sw.js) og ikonerne bruges ved installation og offlinebrug fra en webadresse. [bord.png](../bord.png) er et skærmbillede til README.

Brug funktionsnavne som bogmærker. Nogle linjer med indlejrede data er meget lange. Denne søgning giver et kort over den relevante kode uden at udskrive billeder og biblioteker.

```sh
grep -nE '^(function (add|applyMove|resolve|render|coach|hostRoll|sync|record|validSnapshot)\(|const (languages|messages|variants|defaults|tableProtocol)=)' index.html | cut -c1-120
```

## Fra jeton til resultat

1. **Indsats.** `add` behandler et tryk. `blockReason` kontrollerer felt, spilfase og oplåsning. `checkStake` kontrollerer beløbstrin, minimum, saldo og oddsloft. `suggestStake` viser mulige valg uden at trække noget. `applyMove` validerer en kommando i solo eller hos værten, også når en gæst har sendt den.
2. **Kast.** `roll` håndterer solo. Ved et fællesbord går handlingen via `tableAction` til `hostRoll`. To kald til `randDie` giver ét terningepar. I multiplayer afregnes samme par for hver spiller. `lesson` bruger en separat øvelsessaldo og faste kast.
3. **Afregning.** `resolve(a,b,state,playOut)` ændrer den angivne spiltilstand og returnerer en post til historikken. Placér beregninger her og i de tilhørende regelfunktioner. `render`, `coach`, `targets`, `ledger` og `openSummary` viser og forklarer resultatet.
4. **Registrering.** `record` opdaterer statistik for den valgte spiltype og genkender nyligt behandlede id’er. `save` gemmer solospillet. Gentegning eller sprogskift må ikke udløse et nyt kast eller bogføre et resultat igen.

### Data du møder under fejlsøgning

| Felt | Betydning |
| --- | --- |
| `s` og `room` | Den lokale spillers aktuelle spil og et eventuelt fællesbord. Værten har også `room.seats` med en `game` pr. spiller. |
| `cash`, `bet`, `undo` | Frie jetoner, åbne indsatser fordelt på felter og beløb tilføjet siden sidste kast. Formue er `round(cash + sum(bet))`. |
| `point`, `rolls`, `rounds` | 0 betyder intet aktivt pointtal. Kast og afsluttede runder tælles hver for sig. |
| `log[0]` | Nyeste af op til 40 kast. `p` er pointtal før kastet, `next` efter. `end` markerer rundens afslutning, `playOut` et ekstrakast. |
| `items`, `open`, `net` | Hændelser ved kastet, tilbageværende indsatser og nettoændring i formuen. `delta` kan mangle, når Come flyttes. `kept` betyder, at indsatsen bliver stående. `refund` er en tilbagebetaling. |

### Regneeksempel

Start med 1.000 på Klassisk, spring introduktionen over, og brug forløbet i en test med faste terninger. På et almindeligt bord er kastene tilfældige.

| Handling | Fri saldo | Åbne indsatser | Formue |
| --- | ---: | --- | ---: |
| Læg 10 på Pass Line. Slå 3 + 3 | 990 | Pass Line 10, point 6 | 1.000 |
| Læg 12 på Place 6 | 978 | Pass Line 10 og Place 6 på 12 | 1.000 |
| Slå 2 + 4 | 1.012 | Place 6 på 12, nu OFF | 1.024 |
| Læg 10 på Pass Line. Slå 3 + 4 på come-out | 1.022 | Place 6 på 12, stadig OFF | 1.034 |
| Tag Place hjem under **Mine indsatser** | 1.034 | Ingen | 1.034 |

Ved det andet kast får spilleren 10 i oprindelig linjeindsats, 10 i linjegevinst og 14 i Place-gevinst. Saldoen stiger med 34, men nettogevinsten er 24. Brug formuen til at kontrollere `rec.net`. Afstem både saldo og åbne indsatser, så en dobbelt tilbagebetaling ikke overses.

## Regler der let forveksles

- **Klassisk.** Kasteren skal selv have Pass Line eller Don’t Pass på hvert come-out. En anden spillers linjeindsats tæller ikke. `terms` giver gevinst og beløbstrin for Place og Pass Line Odds. Se [beløbstabellen](../README.md#hele-jetoner-på-klassisk). En vindende Place bliver stående.
- **Udvidet.** Vindende Place returneres med gevinsten. Gevinsten afrundes pr. felt til to decimaler. `amountFor` behandler Horn som fire delindsatser. `extraRate` beregner blandt andet Buy og Lay med kommission. Ved gevinst på Lay regner `resolve` i hundrededele med heltal frem til den sidste division. Det sikrer, at fx 142,5 hundrededele bliver til 1,43.
- **Rundeskift.** `p6` er Place 6. `c6` og `d6` er flyttede Come og Don’t Come med eget måltal. Under come-out hviler Place, Hardways, Buy og Lay, mens flyttede Come og Don’t Come stadig afgøres. `onHold` styrer visningen. `resolve` afgør, hvilke indsatser der afregnes, ud fra pointtallet **før** kastet.
- **Ekstrakast.** `shortPlayOut` gælder på Klassisk uden aktivt point, når alle er under minimum, og de eneste åbne indsatser er bundne Come. Ved turneringens rundeloft returnerer `hostRoll` frie indsatser. Begge forløb kan bruge `playOut` uden at tælle nye runder eller sætte et nyt pointtal.
- **Grænser.** `variants` definerer valgmulighederne. `defaults` har Klassisk, minimum 1, højst 2 gange linjen på Odds, dobbelt Field-gevinst på 12 og 5 % kommission, hvor den gælder. Minimum gælder ved åbning af et felt. Oddsloftet gælder samlet.

Ved en ny indsatstype skal felt, tilladte tidspunkter, beløb, afregning, pauser, mulighed for at tage indsatsen hjem og statistik passe sammen. Gennemgå også `edge`, `helpText`, evt. `extraHelp`, `lessons` og `validSnapshot`. Beregn forventede facit uafhængigt af produktionskoden i testen.

## Spilleside og menu

Spillesiden viser spillet, saldoen, hjælp og vejledning. `mainMenu` opretter knapperne til indstillinger, bordregler, spil med venner, træning, chancer og statistik i dialogen. På et vennebord viser samme menu bordadministration, chat og stilling. `menuBack` går tilbage til menuen. Spilleregler og hjælp til låste felter er læsevisninger. Knappen til flere felter skifter kun visning på Udvidet.

Ved nye indstillinger skal betjeningen ligge i menuen. Eksempelvis læser `renderStrategy` spillerens valg, mens `settings` viser vælgeren. Brug [menu.js](../tests/menu.js) i browsertestene til at åbne menuen og afprøve valgene.

## Sprog og guide

`startLanguage` foretrækker et gemt valg og derefter grundsproget fra `navigator.language`. Uden match bruges engelsk. `languages` indeholder sprognavn og landestandard. `messages` indeholder teksterne. `tr` indsætter værdier i eksempelvis `{0}`, mens `fmt` viser tal på det valgte sprog.

Ved en tekstændring skal alle sprog have samme pladsholdere. Brug spillets tal og feltnøgler i historik og netværksbeskeder, så modtageren kan vælge sprog. Kontrollér både det synlige felt, hjælpen, fejlbeskeder og tilgængelighedsnavne. Brug kun betroede tekster til HTML. Spillerinput skal vises som tekst eller behandles sikkert før indsættelse.

Ved et nyt sprog skal du også gennemgå sprogmenuer, talformat og lokal dealerstemme. Tilføj en browserprofil til [sprogtesten](../tests/languages.cjs). Bevar en test med et ikke-understøttet sprog, hvis det tidligere eksempel bliver understøttet.

### Strategiguide

`recommend` læser den lokale spillers spil og bordets status. `blockReason` og `checkStake` udelukker lukkede felter og ugyldige beløb. `edge` sammenligner teoretisk husfordel før afrunding. På et bord med pointtal og uden egne indsatser sammenlignes et udvalg af Come, Don’t Come, Place og Buy. Buy 6 repræsenterer de gebyrfri Buy- og Lay-valg ved lighed. Med kommission har Buy 4 og Buy 10 den laveste husfordel blandt Buy og Lay.

`renderStrategy` viser forslaget uden at kalde `applyMove`. `pref.strategy` er adskilt fra træningens `pref.goal`. Valget ligger i `crapsPrefs4` og sendes ikke til værten. Kontrollér både kaster og medspiller ved ændringer i `needsLine`, `shortPlayOut` eller klarmelding.

## Gemte data

| Lagring | Nøgle | Indhold |
| --- | --- | --- |
| localStorage | `crapsDK1` | Solospil inklusive indsatser, historik og valgte regler |
| localStorage | `crapsBackup` | En tidligere læsbar gemning, der ikke bestod kontrollen ved start |
| localStorage | `crapsLanguage`, `crapsPrefs4` | Valgt sprog og personlige indstillinger |
| localStorage | `crapsStats4.solo`, `crapsStats4.training`, `crapsStats4.online` | Adskilte statistikker og træningsfremskridt |
| sessionStorage | `crapsName`, `crapsRoomV4` efterfulgt af bordkoden | Kaldenavn og nøgle til at genoptage en plads i samme fane |

Indlæsningen sidst i scriptet kombinerer `initial()` med gemte felter og kontrollerer dem via `validSnapshot`. Ældre solospil behandles særskilt. `safeUndo` filtrerer ugyldige fortrydelser. Test en ændring i formatet med både en gammel og en ny gemning, og genindlæs to gange. En tilbagebetaling skal kun ske én gang. Brug en separat testprofil, så en rigtig gemning forbliver urørt.

Fanerne deler solospil via `storage`. `refreshSolo` læser den aktuelle gemning og opdaterer `s` i solo eller `room.solo` ved et vennebord. `save` sammenligner også med den senest læste værdi før skrivning, fordi beskeden kan være forsinket. Et forældet kast må ikke registreres i statistikken. Læsning og skrivning i localStorage er to separate handlinger, så helt samtidige handlinger kan stadig kollidere.

Træningskurven bruger 1.000 plus akkumuleret netto. For ældre træningsdata beregner `statsFor` kurven baglæns fra totalen, da en gammel øvelse gemte 1.000 plus øvelsens eget resultat. Ved næste registrering gemmes kurven med `cumulative` sat til sand.

## Spil med venner

- `startRoom` lægger solo til side og starter et særskilt spil. En gæst sender handlinger. Værten validerer, kaster og afregner. `match` skelner partier, `turn` henviser til antallet af kast, og `seq` stiger også ved ændringer mellem kast.
- `readyToRoll` kræver en tilsluttet kaster og mindst én anden tilsluttet spiller. Øvrige tilsluttede spillere skal være klar. En 7’er med aktivt pointtal giver terningerne videre. En 7’er på come-out gør ikke.
- `sync` sender spillerlisten og den enkelte spillers spil. `receiveState` kontrollerer data og rækkefølge og sender kvittering. Én tilsluttet gæst modtager desuden `checkpoint` til mulig overtagelse. Frakoblede pladser er normalt reserveret i 90 sekunder.
- `handover` kræver alle tilsluttet og seneste tilstand kvitteret. Ved udfald forsøger `elect` og `promote` at overtage via samme Peer-ID på nettet eller en Web Lock i samme browser. Det er muligt at miste de seneste ændringer.
- Ved version 4.4 er `tableProtocol` 5. Det er uafhængigt af versionsnummeret i links og cache. Ændr protokollen ved inkompatible beskeder eller regler. Test også, at blandede klientversioner får en forståelig fejl. Undgå at omdøbe gamle lagernøgler og Peer-ID’er alene på grund af en ny udgave.
