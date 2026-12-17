---
titel: Sorteer een kledingkast
---

## Introductie

Wat houd je, wat ruil je en wat gaat weg? Laat AI meedenken volgens jouw regels.

Het thema is bewust omgaan met spullen. De regels maak jij.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Tien kledingstukken (van jezelf of verzonnen), elk in één zin beschreven
- Drie groepen: **houden**, **ruilen**, **inleveren**

## Aan de slag

1. Schrijf per groep twee regels op, bijvoorbeeld: houden als ik het dit jaar droeg.
2. Geef regels en kledingstukken aan de AI.

```prompt
Mijn regels | regels 6
Mijn kledingstukken | regels 10
Toon | lijst: nuchter, streng, aanmoedigend
---
Deel elk kledingstuk in bij houden, ruilen of inleveren. Gebruik alleen mijn regels.
Past een stuk bij geen regel of bij twee regels, zeg dat dan in plaats van te raden.
Schrijf in een {{ Toon }}e toon.

Regels:
{{ Mijn regels }}

Kledingstukken:
{{ Mijn kledingstukken }}
```

3. Verbeter de regels tot er geen twijfelgevallen meer zijn die je zelf wel kunt beslissen.

## Variaties

- Gebruik foto's in plaats van beschrijvingen.
- Laat een medestudent eigen regels maken en vergelijk.
- Sorteer iets anders: boeken, apps of bestanden.

## Controle

- [ ] Elk stuk staat in precies één groep of is als twijfelgeval gemeld.
- [ ] De AI heeft geen regels verzonnen.
- [ ] Je bent het eens met de uitkomst, of je weet welke regel niet deugt.
