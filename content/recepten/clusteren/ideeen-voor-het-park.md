---
titel: Orde in de ideeën voor een park
---

## Introductie

Buurtbewoners mochten roepen wat ze in een nieuw park willen. Het resultaat is een rommelige lijst. Laat AI er groepen in zoeken en maak daar een overzicht van.

Het thema is de stad samen inrichten.

Clusteren betekent dingen die op elkaar lijken bij elkaar zetten zonder dat je de groepen vooraf kiest.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Papiertjes of plakbriefjes
- Deze zestien ideeën (verzonnen):

1. Een bankje in de zon
2. Een voetbalveldje
3. Meer bomen
4. Een plek om te barbecueën
5. Verlichting in de avond
6. Een moestuin
7. Een klimrek
8. Een drinkwaterpunt
9. Een vijver met kikkers
10. Een podium voor muziek
11. Een hondenveld
12. Lange picknicktafels
13. Een skatebaan
14. Wilde bloemen
15. Afvalbakken
16. Een toilet

## Aan de slag

1. Schrijf elk idee op een papiertje en maak zelf groepen. Geef elke groep een naam.
2. Laat de AI hetzelfde doen.

```prompt
De ideeën | regels 10
Groepeer op | lijst: wat bij elkaar past, wat het kost, wie er blij van wordt
Aantal groepen | lijst: dat bepaal jij zelf, twee, vier, zes
---
Hieronder staan ideeën van buurtbewoners voor een park. Zet ze in groepen op basis van {{ Groepeer op }}.
Aantal groepen: {{ Aantal groepen }}. Geef elke groep een korte naam en leg uit wat de ideeën gemeen hebben.
Noem ook de ideeën die nergens goed bij passen.

{{ De ideeën }}
```

3. Leg jouw groepen naast die van de AI. Waar verschillen ze, en waarom?
4. Maak een overzicht van het park met de groepen die jij het handigst vindt.

## Variaties

- Vraag de AI om precies twee groepen, en daarna om precies zes. Wat gaat er verloren?
- Vraag om te groeperen op iets anders, zoals wat het kost of wie er blij van wordt.
- Verzamel echte ideeën van medestudenten over jullie eigen gebouw en groepeer die.

## Controle

- [ ] Alle zestien ideeën staan precies één keer in het overzicht. Tel ze na.
- [ ] De naam van elke groep past bij alles wat erin zit.
- [ ] Iemand anders begrijpt je overzicht zonder uitleg.
- [ ] Een idee dat maar één persoon noemde, is niet ongemerkt verdwenen.
