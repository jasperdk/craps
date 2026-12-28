# Craps på dansk og engelsk

[Spil på GitHub Pages](https://jasperdk.github.io/craps/?v=4.4) · [Plan og teststatus](PLAN.md)

Vælg en jeton, tryk på **Pass Line** og derefter **Kast terninger**. Du får 1.000 virtuelle jetoner uden pengeværdi. På første kast vinder 7 og 11, mens 2, 3 og 12 taber. Et andet tal bliver dit pointtal. Ram det før 7 for at vinde.

![Crapsbordet med fælles kast, jetoner og individuel guide](bord.png)

## Vælg bord

Tryk på **Klassisk** under jetonerne eller **Indstillinger → Bordregler**. Vælg **Klassisk** eller **Udvidet**, og tryk **Anvend**. Du kan skifte mellem runder, når alle indsatser er afgjort eller fjernet. På et fællesbord træffer værten valget i oprettelsesvinduet.

| Bord | Væddemål |
| --- | --- |
| Klassisk | Pass Line, Don’t Pass, Odds på Pass Line, Come, Don’t Come, Field og Place |
| Udvidet | Alle klassiske samt Hardways, Any Seven, Any Craps, Horn, Buy, Lay og Odds på Don’t Pass |

**Flere felter** og **Hovedbord** skifter mellem de to dele af et udvidet bord. Du kan se indsatser på den anden del under jetonerne. Navnene beskriver udvalget i spillet. Fysiske casinoer kan tilbyde begge udvalg og forskellige regler.

- I solo åbner Don’t Pass og Field efter én runde, Place efter to og Come og Don’t Come efter tre. Vælg **Spring introen over** for at åbne hovedbordet straks.
- **Horn ×4** satser én jeton på hvert af tallene 2, 3, 11 og 12. Ved træf trækkes de tre tabte dele fra gevinsten.
- På **Klassisk** skal kasteren selv satse på **Pass Line** eller **Don’t Pass** ved hvert come-out. De andre spillere kan frit vælge deres indsatser eller sidde over. En vindende Place-indsats bliver stående. Har du fx 12 på Place 6 og slår 6 med aktivt pointtal, får du 14 i gevinst og har stadig 12 på feltet. Du kan tage indsatsen hjem under **Mine indsatser**. Slår du 7 med aktivt pointtal, taber du den.
- På **Udvidet** får du både gevinsten og Place-indsatsen tilbage. Kasteren kan spille uden en linjeindsats. Her afrundes gevinster til to decimaler pr. indsats.
- Rammer du pointtallet, slutter runden. Tilbageværende Place-indsatser får mærket **OFF**. De er på pause under hele come-out, også hvis du slår deres tal eller 7. De bliver aktive fra kastet efter et nyt pointtal. Det samme gælder Hardways, Buy og Lay på Udvidet. Et **C** eller **D** på et tal gælder fortsat under come-out. Come vinder, hvis tallet kommer før 7, og Don’t Come vinder, hvis 7 kommer først.
- Bordreglerne bestemmer minimum pr. felt, højeste ekstra risiko på Odds, udbetalingen på Field ved 12 og kommission ved gevinst. Buy beregner gebyret af indsatsen og Lay af bruttogevinsten.

## Hele jetoner på Klassisk

Klassisk har også jetoner på 6 og 12. Hvis beløbet ikke passer, foreslår spillet gyldige beløb inden for saldoen og bordets grænser. Du vælger selv, om du vil lægge et af dem. **Fortryd** fjerner hele det senest tilføjede beløb.

| Tal | Place | Odds på Pass Line |
| --- | --- | --- |
| 4 og 10 | Trin på 5 | Alle hele beløb |
| 5 og 9 | Trin på 5 | Lige beløb |
| 6 og 8 | Trin på 6 | Trin på 5 |

Ved åbning af et ældre solospil får du eventuelle Place- og Odds-indsatser på Klassisk tilbage, hvis de ikke passer til trinnene. Resten af spillet bevares, også tidligere optjente decimaler.

Hvis ingen kan dække en linjeindsats, og der kun er bundne Come-indsatser tilbage, kan du vælge **Ekstrakast**. De afgør Come uden at starte en ny runde. På et fællesbord skal de andre spillere stadig melde sig klar.

## Lær spillet

**Hvorfor?** forklarer de afgjorte indsatser. **Chancer** viser alle 36 terningepar. **Træning** har 17 øvelser med faste eksempler og egen saldo. Vælg mellem at minimere husfordelen og at begrænse beløbet i risiko. Rigtige spil bruger tilfældige kast.

**Statistik** viser separate resultater for solo, træning og spil med venner på denne enhed. Gevinstprocenten er vundne divideret med vundne og tabte. Husfordelen vægtes efter oprindelig indsats og inkluderer åbne indsatser. Kurven viser formuen inklusive bundne indsatser over op til 200 kast. Statistik starter med den nye version og kan nulstilles pr. spiltype.

## Spil med venner

1. Vælg **Spil med venner**, skriv dit navn og vælg bordtype. Åbn **Bordregler · Spilform** for at vælge fri leg eller en turnering på 5, 10 eller 20 runder.
2. Vælg **Opret privat bord**. Del link, kode eller QR-kode med op til fem venner. Brug den samme version af spillet.
3. Tryk på en spiller for at se indsatser. I kan chatte, reagere med emoji eller slå chat fra. Værten kan fjerne en spiller.
4. Mindst to spillere skal være tilsluttet. Alle tilsluttede spillere undtagen kasteren vælger **Klar** før hvert kast. Man kan sidde over eller vælge **Ret indsats**. Kasteren kaster, og værten afregner. 7 med aktivt pointtal giver turen videre. Kasteren kan også give terningerne videre frivilligt.
5. Turneringer låser deltagerlisten ved første kast. Ved rundeloftet returneres frie indsatser, og bundne spilles færdig. På Klassisk slutter turneringen også, hvis alle er under bordets minimum og alle indsatser er afgjort. Højeste formue vinder, og ved lighed deler spillerne førstepladsen. Værten kan starte en revanche.

Gå til bordmenuen og vælg **Giv værtsrollen videre**, inden du lukker værtens fane. Værtskiftet kræver, at alle spillere er online og har kvitteret for den seneste tilstand. Vent på genforbindelse. Ved et uventet udfald forsøger en reservevært at overtage. En afbrudt plads er reserveret i 90 sekunder. Når du forlader bordet, får du dit solospil tilbage.

Del kun invitationen med venner, du stoler på. Alle med koden kan tilslutte sig et åbent bord og se saldi og indsatser. WebRTC kan vise deltagernes IP-adresser. Reserveværten modtager en kopi af bordets tilstand inklusive genforbindelsesnøgler i hukommelsen. Chat gemmes kun midlertidigt ved bordet. Brug et kaldenavn.

## Sprog, grafik og mobil

Ved første besøg vælger spillet dansk eller engelsk ud fra browserens sprog med engelsk som reserve. **DA / EN** gemmer dit eget valg. Alle kan skifte sprog uafhængigt. Tilføj nye sprog under `languages` og `messages` i HTML-filen. Bevar pladsholdere som `{0}`.

Under **Indstillinger** kan du vælge vejledningsniveau, Las Vegas, Monte Carlo eller VIP, jetonanimationer, vibration og separate lyde. Dealeren anvender kun en lokal stemme på det valgte sprog. Teksten vises også uden stemme. Fuldskærm og vibration afhænger af browseren.

Åbn siden online én gang for at gemme den til offlinebrug. Brug **Installér spillet** eller browserens installationsmenu. På iOS vælger du **Del → Føj til hjemmeskærm** i Safari. Solo fungerer offline. Du kan også hente [index.html](index.html) som rå fil og åbne den direkte uden installation.

## Drift og begrænsninger

GitHub Pages leverer statiske filer. [PeerJS 1.5.5](https://github.com/peers/peerjs) og PeerJS Cloud formidler forbindelser. I samme browser kan spillet bruge BroadcastChannel. Ved overtagelse prøver reserveværten at registrere det samme Peer-ID eller få en eksklusiv Web Lock ved lokale borde. Der er ingen central database eller ny betalt tjeneste. Hvis reserveværten også forsvinder, den fælles tjeneste er nede, eller forbindelsen blokeres, kan bordet gå tabt. En ændring, som endnu ikke er nået til reserveværten, kan gå tabt ved nedbrud.

[QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 genererer koder lokalt. Browserens Web Crypto API afgør kastet. Terningerne viser resultatet med det samme i både solo og multiplayer. MIT-licenserne og Noto Serif Displays SIL Open Font License er indlejret. Versionsnummeret i `sw.js` skal ændres ved hver ny udgivelse for at opdatere offlinekopien.

## Test

Brug Node.js, Playwright og Chromium. Angiv eventuelt `CHROMIUM_PATH` til en lokal Chromium-installation.

- `node tests/languages.cjs` tester sprog, gemte spil, invitationer og 12 skærmbredder.
- `node tests/advanced.cjs` tester afregning og husfordel, alle øvelser, statistik, mobilvisning og offline genstart.
- `node tests/chips.cjs` tester beløbstrin, udbetalinger, beløbsforslag, gamle gemte spil og ekstrakast ved lav saldo.
- `node tests/point.cjs` tester rundeskift med åbne indsatser, næste come-out, gemte spil og nulstilling til 1.000 jetoner.
- `node tests/multiplayer.cjs` tester seks spillere, blandede sprog, kontrol af ugyldige indsatser og genforbindelse.
- `node tests/tables.cjs` tester QR, chat, en turnering, turfordeling, revanche, værtskifte og lukning af værtens fane.
