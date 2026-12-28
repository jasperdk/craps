# Arbejde i jasperdk/craps

Start med [sessionsguiden](docs/SESSION.md). Den beskriver de beslutninger, der ellers kun ville stå i tidligere samtaler. Læs derefter de relevante afsnit i [udviklerhåndbogen](docs/UDVIKLING.md) og [testvejledningen](docs/TEST-OG-UDGIVELSE.md).

## Før du retter

- Kør `git status -sb`, `git log -5 --oneline` og `git diff --stat`. Bevar andres ændringer. Kontrollér repo og gren, inden du udgiver.
- Brug dansk i dialog og dokumentation, medmindre brugeren vælger et andet sprog. Spillet skal fungere på både dansk og engelsk.
- Brug den aktuelle kode og tests til at efterprøve status. `PLAN.md` indeholder også historiske forslag. Gamle chatbeskeder, lokale hjælpescripts og arbejdsmapper er ikke nødvendige for at bygge eller teste spillet.

## Når du ændrer spillet

- Hold fokus på craps med virtuelle jetoner, læring, solo og private venneborde. Bevar øjeblikkelige terningeresultater, muligheden for at slå jetonanimationer fra og selvstændig offline-solo i `index.html`.
- Redigér kilden i repoet. Søg efter funktionsnavne i den store HTML-fil. Undgå automatisk formatering af hele filen og utilsigtede ændringer af indlejrede billeder, biblioteker, skrifttyper og licenser.
- Brug samme regler og afregning i solo og hos værten. Kontrollér både Klassisk og Udvidet. Ved nye brugerbeskeder skal begge sprog og eventuelle pladsholdere følge med.
- Genskab en fejl med et konkret forløb, tilføj en relevant regressionstest, og kør berørte tests. Ved ændret spiladfærd er alle seks testsæt et godt afsluttende tjek. Ved ren dokumentation kan du nøjes med at kontrollere links, kommandoer og faglige oplysninger.

## Ved afslutning

Skriv, hvad der er ændret, testet og stadig åbent. Skeln mellem lokalt arbejde, GitHub og den side, som GitHub Pages faktisk viser. Ved ændret adfærd opdateres spillervejledningen og relevante håndbøger. Brug [overleveringsskabelonen](docs/SESSION.md#overlevering), hvis der er arbejde at genoptage. Gem aldrig koder til private borde, adgangsoplysninger eller spillernes browserdata i repoet.
