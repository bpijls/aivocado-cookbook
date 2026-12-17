---
titel: Wie zoekt wie in de klas?
---

## Introductie

Groepeer hobby's en ontdek onverwachte verbanden.

Het thema is verbinding. Werk met nummers in plaats van namen.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Van minstens tien mensen, met hun toestemming, drie dingen die ze graag doen

## Aan de slag

1. Verzamel de antwoorden en geef iedereen een nummer.
2. Vraag de AI om groepen.

```prompt
Nummers met hobby's | regels 10
Soort groep | lijst: mensen die iets gemeen hebben, mensen die veel van elkaar kunnen leren
Kaartje | aan: Teken de groepen ook als Mermaid-diagram.
---
Hieronder staan per nummer drie hobby's. Maak groepen van {{ Soort groep }}.
Zoek ook naar een verrassend verband, niet alleen dezelfde hobby. Iedereen zit in precies één groep.
{{ Kaartje }}

{{ Nummers met hobby's }}
```

3. Bedenk per groep een activiteit en vraag de groep of die klopt.

## Variaties

- Vraag om groepen van mensen die juist veel van elkaar kunnen leren.
- Laat de AI een kaart tekenen als Mermaid-diagram.
- Doe het opnieuw met groepen van precies drie.

## Controle

- [ ] Iedereen is precies één keer ingedeeld.
- [ ] Er staan geen namen of gevoelige gegevens in wat je invoerde.
- [ ] Minstens één groep vindt zelf dat het verband klopt.
