# Fortsæt i en ny session

[README](../README.md) · [Instruktioner til kodeassistenter](../AGENTS.md) · [Udvikling](UDVIKLING.md) · [Test og udgivelse](TEST-OG-UDGIVELSE.md)

Projektet er [jasperdk/craps](https://github.com/jasperdk/craps). Spillet kører på [GitHub Pages](https://jasperdk.github.io/craps/). Denne guide hjælper dig med at fortsætte udviklingen uden adgang til en tidligere chat. En spillers saldo og åbne indsatser ligger i spillerens browser og følger ikke med kildekoden.

## De første fem minutter

1. Åbn repoet. Hvis det mangler på maskinen, kan du hente det med `git clone https://github.com/jasperdk/craps.git` og gå til `cd craps`. Genbrug en eksisterende arbejdskopi, hvis der er en.
2. Kør kommandoerne nedenfor i projektets rod. Kontrollér, at `origin` peger på det rigtige repo. Et lokalt `origin/main` viser kun det senest hentede øjebliksbillede.
3. Har du netadgang, kan du opdatere fjernreferencer med `git fetch origin` og sammenligne med `git log --oneline --left-right HEAD...origin/main`. En eksisterende arbejdsgren kan have upubliceret arbejde. Undersøg forskelle, før du skifter gren eller fletter.
4. Vælg arbejdsområde i tabellen nedenfor. Genskab problemet eller prøv funktionen, og kør den nærmeste test før og efter rettelsen.

```sh
git rev-parse --show-toplevel
git remote -v
git status -sb
git log -5 --oneline
git diff --stat
git diff --cached --stat
```

| Opgave | Start i `index.html` | Første test |
| --- | --- | --- |
| Pointtal, Place eller Come efter et kast | `resolve`, `onHold`, `openSummary` | [point.cjs](../tests/point.cjs) |
| Jetoner, Odds, lav saldo eller gendannelse | `terms`, `checkStake`, `shortPlayOut`, `safeUndo` | [chips.cjs](../tests/chips.cjs) |
| Guide, sprog eller mobilvisning | `messages`, `coach`, `targets`, `render` | [languages.cjs](../tests/languages.cjs) |
| Træning, husfordel, statistik eller offlinebrug | `lesson`, `edge`, `record`, [sw.js](../sw.js) | [advanced.cjs](../tests/advanced.cjs) |
| Forbindelse, spillerpladser og individuelle saldi | `startRoom`, `accept`, `sync`, `receiveState` | [multiplayer.cjs](../tests/multiplayer.cjs) |
| Kaster, turnering, chat eller værtskifte | `hostRoll`, `rotate`, `handover`, `promote` | [tables.cjs](../tests/tables.cjs) |

## Hvis en ny session mangler adgang til GitHub

Du kan overføre den seneste gemte kode som en ZIP-fil. Kør kommandoen i den eksisterende arbejdskopi, og vedhæft ZIP-filen til den nye session. Den indeholder alle filer i det valgte commit, herunder håndbøger og tests, men ingen Git-historik. Vælg et ledigt filnavn.

```sh
git archive --format=zip --prefix=craps/ -o ../craps-session.zip HEAD
```

Skal historikken med, kan du på en navngiven gren bruge `git bundle create ../craps-session.bundle HEAD --branches` og i den nye session `git clone craps-session.bundle craps`. Kontrollér grenen bagefter. En klon fra en bundle har filen som `origin`. Kontrollér derfor fjernadressen før en senere udgivelse til GitHub. Del kun historik med personer, der må se den.

Begge metoder udelader lokale ændringer, der endnu ikke er gemt i et commit. Kontrollér `git status -sb` før overførsel. En enkelt kopi af `index.html` er nok til at spille solo, men mangler tests, håndbøger og installationsfiler.

## Status ved version 4.4

[Spilkoden i adf37af](https://github.com/jasperdk/craps/commit/adf37aff1dfee223f84145731820fba92b74ad68) er referencepunktet for denne guide. Se Git-historikken for senere ændringer. Dokumentationsændringer kan ligge efter den seneste spilversion.

- De syv områder i [planen](../PLAN.md) er implementeret. Der er ingen aftalt næste funktion. Tag udgangspunkt i brugerens aktuelle opgave.
- Den seneste spilændring gav Klassisk hele gevinster, jetoner på 6 og 12 samt beløbsforslag. Tidligere optjente decimaler bevares. En uforenelig, åben Place- eller Odds-indsats tilbagebetales ved indlæsning.
- Ekstrakast kan afgøre bundne Come-indsatser uden en ny runde. Et fællesbord kræver mindst to tilsluttede spillere for at kaste. Værten og kasteren kan være forskellige personer.
- Ved udgivelsen blev alle seks Chromium-testsæt kørt. En separat kontrol på GitHub Pages brugte to Firefox-profiler med WebRTC, forskellige sprog, fælles kast og genindlæsning. Den kontrol er beskrevet som en manuel prøve i [testvejledningen](TEST-OG-UDGIVELSE.md#onlineprøve).
- Fysisk installation på Android og iOS, vibration og lokale dealerstemmer mangler kontrol på konkrete enheder. Reserveværten kan mangle den seneste ændring ved forbindelsestab. Hvis både vært og reserve forsvinder, kan bordet gå tabt.

## Beslutninger at bevare

Craps er det eneste spil. Begynderen starter med få felter og får flere undervejs. Spilleren kan springe introduktionen over. Klassisk og Udvidet er to regelsæt i samme spil. Vejledningsniveau og sprog må ikke ændre bordets regler.

Bevar grøn filt, tydelige jetoner og terninger med dybde. Vis resultatet straks uden animation af kastet. Jetoner må bevæge sig efter spillerens valg. En deltager kan skifte mellem dansk og engelsk uden at påvirke andre. Engelsk bruges som reserve.

Et ramt pointtal afslutter runden. Der kan stadig være jetoner på bordet. Brug [regneeksemplet](UDVIKLING.md#regneeksempel), før du ændrer den adfærd.

## Overlevering

Ved en pause kan du kopiere felterne til den næste besked eller gemme en kort status her, hvis arbejdet skal følge repoet. Gem ændringerne på en gren eller i en patch, som den næste session faktisk kan åbne. Et lokalt commit findes kun i den pågældende arbejdskopi, indtil det deles.

```text
Opgave og forventet resultat
Gren, commit og placering af eventuelle ikke-committede ændringer
Ændrede filer og begrundelse
Sådan genskabes problemet eller afprøves ændringen
Kørte tests, resultat og manglende kontroller
Status på GitHub og GitHub Pages
Næste konkrete skridt og eventuelle åbne spørgsmål
```
