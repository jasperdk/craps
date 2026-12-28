# Udviklingsplan for Craps

Målet er ét craps-spil, hvor en ny spiller kan lære reglerne, forstå sine valg og spille med venner. Alle indsatser er virtuelle. Solo skal fortsat kunne bruges offline. Onlineborde skal fungere fra GitHub Pages på mobil og computer.

> Skal du fortsætte arbejdet, så start i [sessionsguiden](docs/SESSION.md). De syv trin nedenfor er den oprindelige plan. Afsnittet om en separat tjeneste til værtskifte beskriver en tidlig idé. Den nuværende løsning er forklaret i [udviklerhåndbogen](docs/UDVIKLING.md#spil-med-venner).

## Status i version 4.4

Alle syv trin har en implementering i [spillet](https://jasperdk.github.io/craps/?v=4.4). Vælg Klassisk eller Udvidet under Bordregler i solo eller ved oprettelse af et fællesbord. Begge valg omfatter udelukkende craps.

- Klassisk har hele jetoner på Place og Odds, beløbsforslag og ekstrakast ved bundne Come-indsatser. Ekstrakast ved en turnerings afslutning tæller ikke som nye runder.
- Automatiske tests dækker de 36 kastkombinationer, bordregler, statistik, lektioner, sprog, turneringer, chat, genforbindelse, værtskifte og offline genindlæsning. To separate Firefox-profiler har afprøvet WebRTC med skift af vært og et efterfølgende udfald.
- Automatisk overtagelse bruger en reservekopi hos en medspiller og PeerJS Clouds eksisterende registrering af bordets ID. Lokale borde bruger Web Locks. Der er ikke bestilt ekstern lagring, og løsningen har ingen garanti for gendannelse ved samtidige udfald. Se [driftsgrænserne](README.md#drift-og-begrænsninger).
- Skærmstørrelser, touch, rotation og offlinebrug er testet i browser. Installation på fysiske iOS- og Android-enheder samt vibration og tilgængelige lokale stemmer skal fortsat verificeres på de konkrete enheder.

De oprindelige mål og godkendelseskriterier følger herunder.

## 1. Sprog og fælles spillogik

- Behold dansk og tilføj engelsk til hele spillet, inklusive guiden, reglerne, tilgængelighedstekster, fejl, historik og invitationer.
- Brug browserens foretrukne sprog ved første besøg. Vælg engelsk, når sproget ikke understøttes. Gem et manuelt valg separat fra spillet.
- Gem kast og resultater som data. Hver deltager ser beskeder, tal og resultater på sit eget sprog. Behold felternes internationale navne.
- Ved flere sprog tilføjes én oversættelse pr. tekstnøgle, et sprognavn og en lokal talformatering. Test manglende tekster og pladsmangel på små skærme.

**Godkendelse** · Skift sprog midt i en runde uden at miste indsatser. Lad en dansk vært og en engelsk gæst se samme kast med hver sin forklaring. Kontroller også en gemt historik fra den første danske udgave.

## 2. Træner og realistisk turfordeling

- Forklar hver afgørelse med kast, betingelse, tilbagebetalt indsats og nettogevinst. Vis fortsat aktive indsatser særskilt. Vis fx hvorfor en 7'er kan vinde på Come og samtidig tabe på Pass Line.
- Vis de 36 mulige terningepar. Lad spilleren vælge et tal og se parrene, sandsynligheden på næste kast og chancen for at ramme pointtallet før 7.
- Tilføj korte lektioner om come-out, pointtal, Odds, Come og Place. Start med et valg, vis udfaldet og forklar det. Brug markerede øvelseskast i lektioner og tilfældige kast ved rigtige spil.
- Tilbyd begynder, øvet og ekspert med gradvist færre forklaringer. Træningstilstand vurderer beslutninger ud fra risiko, husfordel og det valgte mål. Vis, hvorfor et godt valg kan tabe. Foreslå aldrig at øge indsatsen for at indhente tab.
- Adskil spilleren, der kaster, fra værten, der afregner. Behold kasteren efter et ramt pointtal og efter et afsluttet come-out. Skift med uret ved 7 med aktivt pointtal (seven-out). Giv mulighed for at give turen videre og spring fraværende spillere over.

**Godkendelse** · Test alle 36 udfald med og uden aktivt pointtal. En 7'er på come-out beholder kasteren. En 7'er efter fastsat pointtal giver turen videre præcis én gang. Alle klienter viser den samme kaster.

## 3. Statistik og feedback

- Vis kast, afgjorte indsatser, gevinstprocent, nettoresultat, største gevinst, gennemførte lektioner og en kurve for saldoen inklusive bundne jetoner. Adskil solo, træning og fællesborde.
- Beregn gevinstprocent som vundne divideret med vundne plus tabte væddemål. Vis uafgjorte og endnu åbne indsatser separat.
- Beregn gennemsnitlig husfordel vægtet efter oprindeligt indsatsbeløb og det aktive regelsæt. Medregn Odds med 0 % og undgå at tælle samme indsats igen ved hvert kast. Vis, hvis et væddemål mangler en verificeret beregning.
- Gem personlige tal lokalt med mulighed for nulstilling og en teksttabel som alternativ til grafer. Del kun resultater for det aktuelle fællesbord.

**Godkendelse** · Afstem tal og graf med kendte spilforløb, herunder en uafgjort Don’t Pass, en Come der flytter, og tilbagebetalte jetoner. Genindlæsning må ikke give dobbelttælling.

## 4. Venner, stabilitet og turneringer

- Generér QR-kode på enheden fra invitationslinket. Behold deling, kopiering og manuel kode. Sæt et synligt navn på kasteren. Tilføj korte chatbeskeder og emoji-reaktioner med begrænset frekvens, lydløs tilstand og mulighed for at fjerne en deltager.
- Indfør nummererede spiltilstande og kvitteringer. Lad værten overdrage bordet til en gæst. Til automatisk overdragelse ved udfald skal en separat tjeneste kunne afgøre, hvem der er vært, og hvilken tilstand der senest blev bekræftet. GitHub Pages kan fortsat levere klienten. Afklar drift, pris og opbevaring før valg af tjeneste.
- Vis en løbende resultatliste med nettoændring og formue. Gør turneringer valgfrie. Start fx med 20 afsluttede runder, lige startbeløb og låst deltagerliste. En runde går fra come-out til øjeblikkelig afgørelse, ramt point eller seven-out.
- Ved rundeloftet lukkes for nye indsatser. Returnér frie indsatser, og afregn bundne væddemål ved fortsatte kast. Del førsteplads ved lighed. Vis slutresultat og mulighed for revanche.

**Godkendelse** · Test to til seks deltagere, en langsom mobil, genforbindelse, værtskifte midt i et kast og afbrudt netværk. Hvert kast skal afregnes én gang. Invitationer, chat og resultater fra ét bord må ikke dukke op ved et andet.

## 5. Flere væddemål i craps

| Trin | Leverance | Kontrol før udgivelse |
| --- | --- | --- |
| A | Hardways på 4, 6, 8 og 10 | Dobbelt vinder, samme sum uden dobbelt eller 7 taber. Test også kast uden afgørelse. |
| B | Any Seven, Any Craps og Horn | Vis at de gælder ét kast. Del Horn i fire lige indsatser på 2, 3, 11 og 12. Vis nettotal efter de tre tabende dele. |
| C | Buy, Lay og odds på Don’t Pass | Vis kommission, hvornår den opkræves, forhold mellem risiko og gevinst og hvilke beløb der er gyldige. |
| D | Bordregler og minimumsindsats | Værten vælger bl.a. minimum, oddsgrænse, Field-udbetaling og kommission inden start. Alle ser samme regler. |

Hvert væddemål får et regneeksempel, en forklaring af risiko og husfordel, en lektion og en visuel markering. Vis avancerede felter på en ekstra del af crapsbordet, så begyndere kan beholde det enkle bord.

**Godkendelse** · Kontrollér hver udbetaling og husfordel mod en uafhængig beregning af de 36 udfald, inklusive gentagne kast, pauser på come-out og afrunding. Kør samme test i solo og multiplayer.

## 6. Mobil og installation

- Prioritér større trykflader, tydelig aktiv jeton, tilgængelige kontroller, fuldskærm, stående og liggende visning. Tilbyd valgfri vibration ved kast, hvor enheden understøtter det.
- Gør spillet installerbart som PWA med ikoner, manifest og versionsstyret offlinecache i projektstien /craps/. Vis tydeligt, når kun solo er tilgængeligt. Anvend opdateringer mellem spil.
- Behold den selvstændige HTML-fil til download. Sørg for at indstillinger og historik overlever opdateringer.

**Godkendelse** · Test på Android med Chrome, iOS med Safari og computer, både i browser og installeret. Prøv flytilstand, genstart, skærmrotation og opdatering midt i en session.

## 7. Grafik, lyd og dealer

- Vis terningernes slutresultat med det samme for alle spillere. Fra version 4.1 vises kast uden animation.
- Vis jetonstakke og animér indsatser, gevinster og tilbagebetalinger. Bevar læsbare totaler, også på små felter med flere spillere.
- Tilføj originale bordtemaer inspireret af Las Vegas, Monte Carlo og et VIP-bord. Bevar genkendelig placering og tilstrækkelig kontrast.
- Tilføj valgfri dansk og engelsk dealer med undertekster. Brug stemmer på enheden, når de findes. Giv separate kontroller til tale, kast, jetoner og casinoatmosfære.

**Godkendelse** · Kontroller alle terningepar, også med reduceret bevægelse. Historik, slutbillede og tale skal stemme overens. Manglende stemmer eller grafikacceleration må ikke blokere spillet.

## Rækkefølge og udgivelse

Lever ét afgrænset trin ad gangen. Prioritér sproglaget, træneren og pålidelig afregning før statistik og turneringer. Mobilforbedringer og QR-deling kan begynde efter trin 1. Alle nye tekstnøgler skal have både dansk og engelsk indhold. Test gemte spil, blandede sprog ved ét bord og den udgivne GitHub Pages-adresse ved hver opdatering.
