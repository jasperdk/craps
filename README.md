# Craps på dansk og engelsk

[Spil version 4.6](https://jasperdk.github.io/craps/?v=4.6) · [Fortsæt i en ny session](docs/SESSION.md) · [Plan og teststatus](PLAN.md)

Lær craps ved at spille alene eller sammen med op til fem venner. Guiden forklarer dit seneste kast og viser, hvad der kan ske med dine indsatser på det næste. Spillet er gratis og kræver ingen konto.

## Første runde

Vælg en jeton, tryk på **Pass Line** og derefter **Kast terninger**. Du får 1.000 virtuelle jetoner uden pengeværdi. På første kast vinder 7 og 11, mens 2, 3 og 12 taber. Et andet tal bliver dit pointtal. Ram det før 7 for at vinde.

Tryk på bogen øverst for at læse **Spilleregler**. De tre streger øverst til højre åbner **Menu**. Her kan du tilpasse spillet, spille med venner, træne og se statistik. Pilen i en undermenu fører tilbage til menuen. Krydset lukker den og viser spillet igen.

![Crapsbordet med jetoner og guide til første indsats](bord.png)

## Fortsæt arbejdet i en anden session

Åbn [jasperdk/craps](https://github.com/jasperdk/craps) i den nye session, eller [overfør projektet som ZIP](docs/SESSION.md#hvis-en-ny-session-mangler-adgang-til-github). Indsæt denne besked, og erstat teksten i kantede parenteser med din opgave.

> Fortsæt i jasperdk/craps. Læs AGENTS.md og docs/SESSION.md. Tjek den aktuelle gren, seneste commits og lokale ændringer. Min opgave er [beskriv ændringen og det forventede resultat]. Afprøv ændringen, og fortæl mig, hvad der er gemt lokalt, og hvad der er udgivet.

| Jeg vil … | Læs |
| --- | --- |
| Genoptage projektet uden den gamle samtale | [Sessionsguide og status](docs/SESSION.md) |
| Finde en regel, ændre en tekst eller følge et kast gennem koden | [Udviklerhåndbog](docs/UDVIKLING.md) |
| Køre spillet lokalt, teste eller rette en fejl på GitHub Pages | [Test og udgivelse](docs/TEST-OG-UDGIVELSE.md) |
| Se projektets oprindelige mål og godkendelseskriterier | [Udviklingsplan](PLAN.md) |

## Vælg bord

Åbn **Menu → Bordregler**. Vælg **Klassisk** eller **Udvidet**, og tryk **Anvend**. Du kan skifte mellem runder, når alle indsatser er afgjort eller fjernet. På et fællesbord træffer værten valget i oprettelsesvinduet.

| Bord | Væddemål |
| --- | --- |
| Klassisk | Pass Line, Don’t Pass, Odds på Pass Line, Come, Don’t Come, Field og Place |
| Udvidet | Alle klassiske samt Hardways, Any Seven, Any Craps, Horn, Buy, Lay og Odds på Don’t Pass |

**Flere felter** og **Hovedbord** skifter mellem de to dele af et udvidet bord. Du kan se indsatser på den anden del under jetonerne. Navnene beskriver udvalget i spillet. Fysiske casinoer kan tilbyde begge udvalg og forskellige regler.

- I solo åbner Don’t Pass og Field efter én runde, Place efter to og Come og Don’t Come efter tre. Vælg **Menu → Spring introen over** for at åbne hovedbordet straks.
- **Horn ×4** satser én jeton på hvert af tallene 2, 3, 11 og 12. Ved træf trækkes de tre tabte dele fra gevinsten.
- På **Klassisk** skal kasteren selv satse på **Pass Line** eller **Don’t Pass** ved hvert come-out. De andre spillere kan frit vælge deres indsatser eller sidde over. En vindende Place-indsats bliver stående. Har du fx 12 på Place 6 og slår 6 med aktivt pointtal, får du 14 i gevinst og har stadig 12 på feltet. Du kan tage indsatsen hjem under **Mine indsatser**. Slår du 7 med aktivt pointtal, taber du den.
- På **Udvidet** får du både gevinsten og Place-indsatsen tilbage. Kasteren kan spille uden en linjeindsats. Her afrundes gevinster til to decimaler pr. indsats.
- Rammer du pointtallet, slutter runden. Tilbageværende Place-indsatser får mærket **OFF**. De er på pause under hele come-out, også hvis du slår deres tal eller 7. De bliver aktive fra kastet efter et nyt pointtal. Det samme gælder Hardways, Buy og Lay på Udvidet. Et **C** eller **D** på et tal gælder fortsat under come-out. Come vinder, hvis tallet kommer før 7, og Don’t Come vinder, hvis 7 kommer først.
- Bordreglerne bestemmer minimum pr. felt, højeste ekstra risiko på Odds, udbetalingen på Field ved 12 og kommission ved gevinst. Buy beregner gebyret af indsatsen og Lay af bruttogevinsten. Ved en halv hundrededel rundes op. På Lay 4 giver 3 jetoner med 5 % kommission derfor 1,43 i nettogevinst, hvis 7 kommer først.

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

Når du har Pass Line og et pointtal, tjekker guiden, om du har råd til den mindste tilladte Odds-indsats på det valgte bord.

**Hvorfor?** forklarer de afgjorte indsatser. **Menu → Chancer** viser alle 36 terningepar. **Menu → Træning** har 17 øvelser med faste eksempler og egen saldo. Vælg mellem at minimere husfordelen og at begrænse beløbet i risiko. Rigtige spil bruger tilfældige kast.

**Menu → Statistik** viser separate resultater for solo, træning og spil med venner på denne enhed. Gevinstprocenten er vundne divideret med vundne og tabte. Husfordelen vægtes efter oprindelig indsats og inkluderer åbne indsatser. Kurven viser formuen inklusive bundne indsatser over op til 200 kast. I træning viser kurven 1.000 plus det samlede nettoresultat af øvelserne. Du kan nulstille tallene for hver spiltype separat.

### Strategiguide

Åbn **Menu → Indstillinger → Strategiguide**. Forslagene vises under **Din guide**. Funktionen er slået fra til at begynde med. Dit valg gemmes i browseren. Guiden opdaterer sit forslag efter indsatser og kast. Du placerer selv jetonerne.

| Strategi | Sådan vælger guiden |
| --- | --- |
| Lav risiko | Foreslår bordets minimum for at starte spillet. Undlader ekstra indsatser og foreslår at sidde over, når du er medspiller uden terningerne. |
| Matematisk optimal | Prioriterer lavest teoretisk husfordel. På et åbent hovedbord foreslår den fx Don’t Pass på come-out. Har du kun en linjeindsats og et pointtal, kan den foreslå Odds op til linjeindsatsen. |
| Balanceret | Starter med Pass Line og begrænser hvert forslag til 10 jetoner eller bordets minimum, hvis det er højere. Odds begrænses også til linjeindsatsen. |

Har du 10 på Pass Line og point 6, kan guiden foreslå 10 på Odds. Kommer 6 før 7, vinder du 12 ekstra. Kommer 7 først, taber du de ekstra 10. Husfordelen på 0 % gælder kun Odds. Tallene viser den ekstra risiko og mulige nettogevinst ved forslaget. Husfordelen beregnes før afrunding og siger ikke, hvor ofte du vinder.

Guiden kan foreslå at vente eller beholde de nuværende indsatser. Hvis du er meldt klar på et vennebord, eller der kun er ekstrakast tilbage, vises ingen nye forslag. Skift til **Slået fra** for at beholde den almindelige guide alene.

## Gem eller nulstil dit spil

Solospillet gemmes automatisk i den aktuelle browser, når den tillader lokal lagring. Brug samme browserprofil og samme adresse for at fortsætte. Åbne faner på samme webadresse deler solospillet. Vent på, at den næste fane viser den nye saldo, før du spiller videre dér. Et vennebord har sin egen saldo. En anden enhed, en downloadet HTML-fil og GitHub Pages deler ikke automatisk saldo.

| Hvad vil du gøre? | Sådan gør du |
| --- | --- |
| Starte forfra med 1.000 jetoner | Vælg **Menu → Indstillinger → Start forfra → Start nyt spil** i solo. Det sletter åbne indsatser og kasthistorik og starter introduktionen igen. Bordregler og statistik bevares. |
| Slette statistikken for én spiltype | Vælg **Menu → Statistik → spiltype → Nulstil statistik → Bekræft**. Det sletter også fremskridt for den valgte spiltype. Saldoen bevares. |
| Gå fra et fællesbord tilbage til solo | Åbn **Menu → Dit bord**, og vælg **Forlad bordet** som gæst. Er du vært, kan du først give værtsrollen videre. **Luk bordet** afslutter bordet for alle. |

## Spil med venner

1. Vælg **Menu → Spil med venner**, skriv dit navn og vælg bordtype. Åbn **Bordregler · Spilform** for at vælge fri leg eller en turnering på 5, 10 eller 20 runder.
2. Vælg **Opret privat bord**. Del link, kode eller QR-kode med op til fem venner. Brug den samme version af spillet.
3. Vælg **Menu → Dit bord** for at invitere flere eller se spillernes indsatser. Under **Menu → Chat** kan I skrive sammen, reagere med emoji eller slå chat fra. Værten kan fjerne en spiller.
4. Mindst to spillere skal være tilsluttet. Alle tilsluttede spillere undtagen kasteren vælger **Klar** før hvert kast. Man kan sidde over eller vælge **Ret indsats**. Kasteren kaster, og værten afregner. 7 med aktivt pointtal giver turen videre. Kasteren kan også give terningerne videre frivilligt.
5. Turneringer låser deltagerlisten ved første kast. Ved rundeloftet returneres frie indsatser, og bundne spilles færdig. På Klassisk slutter turneringen også, hvis alle er under bordets minimum og alle indsatser er afgjort. Højeste formue vinder, og ved lighed deler spillerne førstepladsen. Værten kan starte en revanche.

Åbn **Menu → Dit bord** og vælg **Giv værtsrollen videre**, inden du lukker værtens fane. Værtskiftet kræver, at alle spillere er online og har kvitteret for den seneste tilstand. Vent på genforbindelse. Ved et uventet udfald forsøger en reservevært at overtage. En afbrudt plads er reserveret i 90 sekunder. Når du forlader bordet, får du dit solospil tilbage.

Del kun invitationen med venner, du stoler på. Alle med koden kan tilslutte sig et åbent bord og se saldi og indsatser. WebRTC kan vise deltagernes IP-adresser. Reserveværten modtager en kopi af bordets tilstand inklusive genforbindelsesnøgler i hukommelsen. Chat gemmes kun midlertidigt ved bordet. Brug et kaldenavn.

## Sprog, grafik og mobil

Ved første besøg vælger spillet dansk eller engelsk ud fra browserens sprog med engelsk som reserve. Vælg selv sprog i **Menu → Indstillinger → Sprog**. Alle kan skifte sprog uafhængigt. Se [udviklerhåndbogen](docs/UDVIKLING.md#sprog-og-guide), hvis du vil tilføje et sprog.

Under **Menu → Indstillinger** kan du vælge vejledningsniveau, Las Vegas, Monte Carlo eller VIP, jetonanimationer, vibration og separate lyde. Dealeren anvender kun en lokal stemme på det valgte sprog. Teksten vises også uden stemme. Fuldskærm og vibration afhænger af browseren.

Åbn siden online én gang for at gemme den til offlinebrug. Brug **Installér spillet** eller browserens installationsmenu. På iOS vælger du **Del → Føj til hjemmeskærm** i Safari. Solo fungerer offline. Du kan også hente [index.html](index.html) som rå fil og åbne den direkte uden installation.

## Drift og begrænsninger

GitHub Pages leverer statiske filer. [PeerJS 1.5.5](https://github.com/peers/peerjs) og PeerJS Cloud formidler forbindelser. I samme browser kan spillet bruge BroadcastChannel. Ved overtagelse prøver reserveværten at registrere det samme Peer-ID eller få en eksklusiv Web Lock ved lokale borde. Spillet har ingen central database. Hvis reserveværten også forsvinder, den fælles tjeneste er nede, eller forbindelsen blokeres, kan bordet gå tabt. En ændring, som endnu ikke er nået til reserveværten, kan gå tabt ved nedbrud.

[QR Code Generator](https://github.com/kazuhikoarase/qrcode-generator) 1.4.4 genererer koder lokalt. Browserens Web Crypto API afgør kastet. Terningerne viser resultatet med det samme i både solo og multiplayer. MIT-licenserne og Noto Serif Displays SIL Open Font License er indlejret.

## Test

Spillet kræver ingen byggetrin. Med Node.js, Playwright og Chromium kan du fra projektets rod køre eksempelvis `node tests/point.cjs` for at kontrollere rundeskift. Se [installation, alle seks testsæt og udgivelse](docs/TEST-OG-UDGIVELSE.md).
