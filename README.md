# Craps på dansk

Lær craps ved at spille med 1.000 virtuelle jetoner. Guiden forklarer hvert kast, viser hvad der afgør din indsats og giver råd om sandsynligheder og husets fordel.

![Det grønne crapsbord med terninger, jetoner og dansk spilguide](bord.png)

## Spil lokalt

Hent [index.html](index.html) med GitHubs **Download raw file**, og åbn filen i en browser. Grafik, lyde og spillogik er samlet i filen, så du kan spille offline uden installation.

1. Vælg en jeton, og tryk på **Pass Line**.
2. Tryk på **Kast terninger**. På første kast vinder 7 og 11, mens 2, 3 og 12 taber.
3. Andre summer bliver dit pointtal. Ram det igen før 7 for at vinde.

## Flere væddemål

Når du har en indsats på Pass Line og et pointtal, kan du lægge en ekstra indsats på **Odds**.

| Afsluttede runder | Nye felter |
| --- | --- |
| 1 | Don’t Pass og Field |
| 2 | Place på 4, 5, 6, 8, 9 og 10 |
| 3 | Come og Don’t Come |

Tryk på et låst felt for at læse reglerne. Du kan også åbne alle felter under **Indstillinger**. Nogle indsatser kræver stadig et aktivt pointtal.

Spillet gemmer saldo og de seneste 40 kast lokalt, hvis browseren tillader det. Jetoner har ingen pengeværdi.

## Teknik

Spillet bruger HTML, CSS og JavaScript uden eksterne biblioteker. Terningekast bruger browserens Web Crypto API. Skrifttypen Noto Serif Display er indlejret med sin SIL Open Font License i HTML-filen.
