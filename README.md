# Craps på dansk og engelsk

[Spil på GitHub Pages](https://jasperdk.github.io/craps/?v=3) · [Udviklingsplan](PLAN.md)

Lær craps ved at spille med 1.000 virtuelle jetoner. Guiden forklarer hvert kast, viser hvad der afgør din indsats og giver råd om sandsynligheder og husets fordel.

![Det grønne crapsbord med terninger, jetoner og dansk spilguide](bord.png)

## Vælg sprog

Første gang følger spillet browserens sprog. Dansk og engelsk understøttes. Alle andre sprog giver engelsk. Skift med **DA / EN** øverst på bordet, i indstillingerne eller i invitationen. Browseren husker dit valg, hvis lokal lagring er tilladt.

Hver spiller vælger sit eget sprog. Du kan skifte midt i en runde og læse tidligere kast på det valgte sprog. Felter som **Pass Line** og **Come** har samme navn på begge sprog.

## Spil med venner

To til seks spillere deler bord og terningekast. Hver spiller har sin egen saldo, sine egne indsatser og sin egen guide. Alle væddemål er åbne fra start, så længe kastets fase tillader dem.

1. Værten vælger **Spil med venner**, skriver sit navn og trykker på **Opret privat bord**.
2. Del invitationslinket eller bordkoden med vennerne. Med en kode vælger de **Spil med venner → Deltag**.
3. Læg jetoner på bordet. Prikkerne viser de andre spilleres farver. Tryk på en spiller for at se alle indsatser.
4. Alle gæster trykker **Klar** før hvert kast. Man kan godt sidde over. Tryk på **Ret indsats** for at ændre en klarmelding.
5. Værten trykker **Kast terninger**, når alle er klar. Ved første kast skal mindst én spiller have satset.

**Hold værtens fane åben.** Bordet findes i værtens browser. Hvis værten lukker eller genindlæser siden, ophører spillet. Ved et kort afbrud forsøger gæster automatisk at genoprette forbindelsen. Værten holder en afbrudt plads i 90 sekunder og kan fjerne en spiller fra bordmenuen. Når du forlader fællesbordet, får du dit solospil tilbage.

Del kun koden med venner, du stoler på. Alle med koden kan deltage, og deltagerne kan se hinandens spillernavne, saldi og indsatser. WebRTC kan vise IP-adresser mellem deltagere. Hvis forbindelsen fejler, skal du kontrollere, at værtens fane stadig er åben, og eventuelt prøve et andet netværk. Nogle netværk blokerer WebRTC.

## Spil alene

Hent [index.html](index.html) med GitHubs **Download raw file**, og åbn filen i en browser. Grafik, lyde og spillogik er samlet i filen, så du kan spille offline uden installation.

1. Vælg en jeton, og tryk på **Pass Line**.
2. Tryk på **Kast terninger**. På første kast vinder 7 og 11, mens 2, 3 og 12 taber.
3. Andre summer bliver dit pointtal. Ram det igen før 7 for at vinde.

## Flere væddemål i solospil

Når du har en indsats på Pass Line og et pointtal, kan du lægge en ekstra indsats på **Odds**.

| Afsluttede runder | Nye felter |
| --- | --- |
| 1 | Don’t Pass og Field |
| 2 | Place på 4, 5, 6, 8, 9 og 10 |
| 3 | Come og Don’t Come |

Tryk på et låst felt for at læse reglerne. Du kan også åbne alle felter under **Indstillinger**. Nogle indsatser kræver stadig et aktivt pointtal.

Solospillet gemmer saldo og de seneste 40 kast lokalt, hvis browseren tillader det. Jetoner har ingen pengeværdi.

## Teknik

Spillet er én HTML-fil med CSS og JavaScript. Multiplayer bruger [PeerJS 1.5.5](https://github.com/peers/peerjs) med PeerJS Cloud til at etablere WebRTC-forbindelser. To faner i samme browser kan bruge BroadcastChannel. Værtens browser validerer hver indsats og afregner alle spillere ud fra samme kast. Der er ingen central database. Solo kræver ingen forbindelse til PeerJS.

PeerJS er indlejret med sin MIT-licens. Terningekast bruger browserens Web Crypto API. Skrifttypen Noto Serif Display er indlejret med sin SIL Open Font License i HTML-filen.

For at tilføje et sprog angiver du sprogets navn og talformat i `languages` i `index.html` og tilføjer en oversættelse under hver nøgle i `messages`. Bevar pladsholdere som `{0}` og `{1}`. Sprogmenuerne dannes automatisk.

## Test

Testene kræver Node.js, Playwright og Chromium. Sæt eventuelt miljøvariablen `CHROMIUM_PATH` til en lokalt installeret Chromium.

- `node tests/languages.cjs` kontrollerer browserens sprog, engelsk som reservesprog, sprogskift, gemte spil, invitationer, afregning og layout på 12 skærmbredder.
- `node tests/multiplayer.cjs` tester et bord med seks spillere i samme browser, herunder forskellige sprog, afregning, ugyldige indsatser og genoprettelse efter genindlæsning.
