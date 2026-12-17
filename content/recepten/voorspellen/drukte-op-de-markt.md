---
titel: Hoe druk wordt het op de ruilmarkt?
---

## Introductie

Een studentenvereniging houdt elke week een ruilmarkt voor kleding. Voorspel hoeveel bezoekers er komen, en kijk wie het beter doet: jij of de AI.

Het thema is **plannen met onzekerheid**.

Voorspellen betekent: met voorbeelden van eerder schatten wat je nog niet weet.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- De bezoekers van acht eerdere weken (verzonnen cijfers):

| Week | Weer | Tentamenweek | Bezoekers |
|---|---|---|---|
| 1 | zon | nee | 62 |
| 2 | regen | nee | 35 |
| 3 | bewolkt | nee | 48 |
| 4 | zon | ja | 30 |
| 5 | zon | nee | 70 |
| 6 | regen | ja | 14 |
| 7 | bewolkt | nee | 52 |
| 8 | regen | nee | 39 |

- Drie weken om te voorspellen:

| Week | Weer | Tentamenweek |
|---|---|---|
| 9 | zon | nee |
| 10 | regen | nee |
| 11 | bewolkt | ja |

## Aan de slag

1. Schrijf eerst je eigen schatting op voor week 9, 10 en 11.
2. Vraag het aan de AI.

```prompt
Dit zijn de bezoekers van een ruilmarkt in eerdere weken:
week 1: zon, geen tentamens, 62
week 2: regen, geen tentamens, 35
week 3: bewolkt, geen tentamens, 48
week 4: zon, tentamenweek, 30
week 5: zon, geen tentamens, 70
week 6: regen, tentamenweek, 14
week 7: bewolkt, geen tentamens, 52
week 8: regen, geen tentamens, 39

Voorspel de bezoekers voor:
week 9: zon, geen tentamens
week 10: regen, geen tentamens
week 11: bewolkt, tentamenweek

Geef per week een getal en een marge, en leg in gewone taal uit hoe je eraan komt.
```

3. Open daarna pas de uitkomst hieronder. Wie zat er het dichtst bij?

??? question "Uitkomst: bekijk dit pas na je voorspelling"
    Week 9 had **66** bezoekers, week 10 had **37** en week 11 had **41**.

    Week 11 was drukker dan je zou verwachten: er was die dag gratis koffie. Dat stond niet in de gegevens.

## Variaties

- Vraag dezelfde voorspelling drie keer in een nieuw gesprek. Krijg je steeds hetzelfde?
- Voeg een eigen kenmerk toe, zoals "gratis koffie", en verzin wat dat doet.
- Verzamel zelf een week lang cijfers, bijvoorbeeld hoeveel minuten je reis duurt, en voorspel de volgende dag.

## Controle

- [ ] Je hebt je eigen schatting opgeschreven vóór je de AI iets vroeg.
- [ ] Je hebt per week uitgerekend hoeveel de voorspelling ernaast zat.
- [ ] Je kunt een reden noemen waarom een voorspelling niet uitkomt die niet in de tabel staat.
- [ ] Je kunt zeggen of je met deze voorspelling iets zou durven beslissen, en wat er gebeurt als die fout is.
