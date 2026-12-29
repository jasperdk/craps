# Test og udgivelse

[README](../README.md) · [Sessionsguide](SESSION.md) · [Udviklerhåndbog](UDVIKLING.md)

## Kør spillet lokalt

Åbn `index.html` direkte for at afprøve solo. Brug en webserver til offlinecache og installation. Fra en lokal HTML-fil peger invitationslinks på den offentlige GitHub Pages-udgave. Fra repoets rod kan du bruge Python 3 på en ledig lokal port.

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Åbn [den lokale side](http://127.0.0.1:3000/) på samme maskine. Stop serveren med Ctrl+C. Brug samme værtsnavn og port ved genindlæsning, da browserlagring afhænger af adressen. Et lokalt link til 127.0.0.1 kan kun bruges på den samme maskine. Brug den udgivne HTTPS-side ved afprøvning på flere enheder.

## Klargør tests

Testene er almindelige Node.js-scripts med Playwright. De leverer selv HTML til browseren eller starter en midlertidig server. Du behøver ikke starte serveren ovenfor for at køre dem. Projektet har ingen `package.json` eller `npm test`. Kommandoerne herunder er til Bash, kørt fra repoets rod.

Kontrollér først, hvad der allerede er installeret.

```sh
node --version
node -p "require('playwright/package.json').version"
```

Har du allerede Playwright og den tilhørende Chromium-browser, kan du fortsætte direkte. Ved denne dokumentationskontrol fungerede Node.js 24.22.3 og Playwright 1.62.1 med systemets Chromium. På en ny maskine kan du bruge en understøttet Node.js LTS med npm og installere testværktøjerne uden for repoet.

```sh
TOOLS_DIR="$HOME/.local/share/craps-tests"
npm install --prefix "$TOOLS_DIR" playwright
export NODE_PATH="$TOOLS_DIR/node_modules${NODE_PATH:+:$NODE_PATH}"
"$TOOLS_DIR/node_modules/.bin/playwright" install chromium
```

Gentag de to linjer med `TOOLS_DIR` og `export NODE_PATH` i en ny terminal, hvis du brugte denne installation. Har du i stedet en kompatibel systembrowser, kan du sætte `export CHROMIUM_PATH="$(command -v chromium)"`. Brug `unset CHROMIUM_PATH` for at vende tilbage til Playwrights browser.

## Kør alle tests

Kør i en separat shell, så en fejl stopper testen og ikke lukker din terminal.

```sh
(
set -e
node --version
node -p "require('playwright/package.json').version"
for testfil in tests/*.cjs
do
  echo "$testfil"
  node "$testfil"
done
)
```

Kør en enkelt test med eksempelvis `node tests/chips.cjs`. Ved visuelle ændringer kan du gemme skærmbilleder uden for repoet med `mkdir -p ../craps-shots` og `SHOTS=../craps-shots node tests/languages.cjs`. Også `advanced.cjs`, `point.cjs` og `chips.cjs` understøtter `SHOTS`.

| Test | Hvad den afslører |
| --- | --- |
| [advanced.cjs](../tests/advanced.cjs) | Forkerte udbetalinger og husfordele ved de 36 terningepar. Kontrollerer strategiguidens beløb, husfordel og sprog. Afprøver også afrunding på små Lay-indsatser, Odds-råd ved lav saldo, træningskurven, temaer og offlinegenstart. |
| [chips.cjs](../tests/chips.cjs) | Ugyldige beløb, grænser, forslag, mobilbredder, gamle gemninger, deling af solospil mellem faner, fortrydelse og Come ved lav saldo. |
| [languages.cjs](../tests/languages.cjs) | Indstillinger uden for menuen, navigation tilbage fra indstillinger, oversættelser, gemt sprogvalg og layout ved forskellige skærmbredder. |
| [multiplayer.cjs](../tests/multiplayer.cjs) | Seks lokale spillere, fyldt bord, blandede sprog, individuelle saldi, adskillelse fra solo, ugyldige kommandoer og genforbindelse. |
| [point.cjs](../tests/point.cjs) | Pointtal, næste come-out, hvilende Place, aktive Come-indsatser, gentagne gevinster og nulstilling. |
| [tables.cjs](../tests/tables.cjs) | Strategiråd til kaster og medspiller, kasterens egen linjeindsats, lav saldo, QR, chat, turneringsslut, revanche, værtskifte og udfald. |

Ved fejl skal du notere testfil, første fejlmeddelelse, gren og commit. Gentag den pågældende test alene. Ved `Cannot find module 'playwright'` skal du kontrollere `NODE_PATH` i den aktuelle terminal. Ved manglende browser skal du kontrollere `CHROMIUM_PATH` eller installere Playwrights Chromium. Ved en fejl i afregningen bør du skrive de to terninger, pointtallet, saldoen og alle åbne indsatser ned før og efter kastet.

## Onlineprøve

Multiplayertestene i repoet bruger faner i samme browser med BroadcastChannel. For også at kontrollere PeerJS og WebRTC skal du bruge to adskilte browserprofiler eller to enheder. Brug testnavne og hold invitationskoden privat.

1. Åbn [den udgivne side](https://jasperdk.github.io/craps/) hos værten. Vælg **Menu → Spil med venner**, og start et privat klassisk bord på dansk. Åbn invitationslinket i den anden profil, vælg engelsk og tilslut gæsten.
2. Lad værten lægge 10 på Pass Line og gæsten 25 på Don’t Pass. Kontrollér frie saldi på henholdsvis 990 og 975. Kasteren skal vente på gæstens klarmelding.
3. Lad gæsten melde sig klar, fortryde klarmeldingen og melde sig klar igen. Kast én gang. Begge skal se de samme terninger og det samme pointtal med hver sin forklaring.
4. Genindlæs gæstens fane, og tilslut igen. Kontrollér, at gæsten får samme plads, saldo og indsatser. Der må ikke være kommet et ekstra kast.
5. Når begge er tilsluttet, overdrages værtsrollen. Kontrollér spillerliste og saldo efter genforbindelsen. Afslut testbordet og kontrollér, at solospillet vender tilbage.

Ved mobilændringer bør du også afprøve stående og liggende visning, store tal, de syv klassiske jetoner, sprogskift og reduceret bevægelse. Prøv installation og genstart i flytilstand på en fysisk telefon. Notér browser, enhed og de funktioner, der faktisk blev testet.

## Udgivelse på GitHub Pages

GitHub Pages er konfigureret til `main`, mappen `/ (root)`, i [jasperdk/craps](https://github.com/jasperdk/craps). En ændring på den gren kan udløse en udgivelse. Vurdér altid opgavens aftalte omfang, og kontrollér `git status -sb`, `git diff --check` og `git diff --cached --stat` inden publicering. Brug en normal push eller det aftalte pull request-forløb, og bevar andres ændringer.

### Når spillet ændres

1. Opdatér relevante tests og spillertekster. Kør testsættene, og kontrollér begge bordtyper og sprog.
2. Ved en ny spiludgave opdateres `inviteUrl` i `index.html`, relevante links i README og versionsreferencer i testene. Søg efter `?v=` og skeln mellem aktuelle links og prøver af ældre invitationer. Et rent dokumentationsskift behøver ingen ny spilversion.
3. Ved ændrede cachede spilfiler skal `cacheName` i [sw.js](../sw.js) have en ny, unik værdi. Bevar præfikset `jasperdk-craps-`, som bruges ved oprydning. Opdatér listen `shell`, hvis der tilføjes nødvendige filer. Bevar relative stier under `/craps/`.
4. Gennemgå ændringerne, medtag kun de ønskede filer, og gem et commit. Ved udgivelse fra den aftalte `main` kan du bruge `git push origin main`. Kontrollér den relevante kørsel i [GitHub Actions](https://github.com/jasperdk/craps/actions). Et vellykket push og en færdig Pages-udgivelse er to forskellige trin.
5. Sammenlign det udgivne spil med det ønskede commit, og afprøv det i en frisk browserprofil. Ved ændret multiplayer skal du også køre onlineprøven. Notér commit, testresultat og eventuelle begrænsninger i [overleveringen](SESSION.md#overlevering).

### Kontrollér den udgivne fil

Kør dette, når `HEAD` er det ønskede commit på `main`. Kommandoerne henter HTML uden om browserens service worker og sammenligner indholdet med filen i Git.

```sh
(
set -e
git rev-parse HEAD
git ls-remote origin refs/heads/main
arbejde=$(mktemp -d ../craps-kontrol.XXXXXX)
git show HEAD:index.html > "$arbejde/forventet.html"
curl -fsSL "https://jasperdk.github.io/craps/?check=$(git rev-parse --short HEAD)" -o "$arbejde/udgivet.html"
cmp "$arbejde/forventet.html" "$arbejde/udgivet.html"
echo "HTML-filerne er identiske"
)
```

Ved ren dokumentation kan HTML være identisk på flere commits. Kontrollér da også de nye Markdown-filer på GitHub og den præcise revision i Actions.

## Fejlfinding

| Problem | Første kontrol |
| --- | --- |
| 404 på GitHub Pages | Brug `https://jasperdk.github.io/craps/` med projektnavnet. Se under **Settings → Pages**, at kilden er `main` og roden, at filen hedder `index.html`, og at seneste Pages-kørsel lykkedes. |
| Gammel udgave efter en opdatering | Afslut igangværende indsatser og forlad fællesbordet. Vælg **Menu → Indstillinger → Opdatér spil**, når knappen vises, eller luk alle spilfaner og åbn igen online. Service workeren fjerner forespørgselsdelen af adressen ved cacheopslag. Et nyt `?v=` alene tømmer derfor ikke cachen. |
| Solo virker, men venner kan ikke tilslutte sig | Kontrollér, at begge bruger samme version, at værtsfanen er åben, og at invitationen er aktuel. Prøv adskilte profiler og eventuelt et andet netværk. En turnering låser nye deltagere ude efter første kast. |
| En gemning ser ud til at mangle | Kontrollér browserprofil, webadresse og privat tilstand. Undgå at slette webstedsdata som første trin. Det kan fjerne både spil og statistik. |
| En udgivelse skal rulles tilbage | Find det fejlbehæftede commit. Forbered en målrettet tilbageførsel med `git revert`, og gennemgå resultatet. Giv ændrede spilfiler en ny cacheversion, test og udgiv efter samme procedure. |
