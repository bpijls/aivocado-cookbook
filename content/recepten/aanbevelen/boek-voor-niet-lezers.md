---
titel: Een boek voor iemand die niet leest
---

## Introductie

Vind een boek voor iemand die zegt niet van lezen te houden.

Het thema is verhalen. AI verzint soms titels die niet bestaan. Controleer daarom elke titel.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een testpersoon die weinig leest
- De website van een bibliotheek

## Aan de slag

1. Vraag je testpersoon naar drie series, films of spellen die die wél leuk vindt.
2. Vraag om tips.

```prompt
Houdt van
Soort boek | lijst: boek, luisterboek, strip
Aantal tips | schuif: 1-5
Tegentip | aan: Noem ook één boek dat juist niet past, en leg uit waarom.
---
Iemand leest bijna nooit, maar houdt van {{ Houdt van }}.
Raad korte titels aan in deze vorm: {{ Soort boek }}. Geef er {{ Aantal tips }}.
Ze moeten echt bestaan. Noem de maker, ongeveer de lengte en waarom het past.
{{ Tegentip }}
Zeg het als je niet zeker weet of een titel bestaat.
```

3. Zoek elk boek op in de bibliotheek.
4. Laat je testpersoon de eerste bladzijde van het beste boek lezen.

## Variaties

- Vraag om luisterboeken of strips.
- Beschrijf alleen een stemming in plaats van voorbeelden.
- Vraag om één boek dat juist niet bij de persoon past, en waarom.

## Controle

- [ ] Alle drie de boeken bestaan en de schrijver klopt.
- [ ] Je testpersoon heeft gereageerd op minstens één tip.
- [ ] De uitleg verwijst naar de voorbeelden, niet naar wat 'mensen van jouw leeftijd' lezen.
