---
titel: Muziek voor precies dit moment
---

## Introductie

Stel een afspeellijst samen voor een heel specifiek moment.

Het thema is stemming. Denk aan op de fiets in de regen, vlak voor een presentatie.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Drie nummers die volgens jou bij het moment passen
- Een muziekdienst om de tips op te zoeken

## Aan de slag

1. Beschrijf het moment zo precies mogelijk.
2. Vraag om nummers.

```prompt
Moment
Drie nummers die passen | regels 3
Sfeer | lijst: rustig, opzwepend, dromerig, dapper
Aantal nieuwe nummers | schuif: 3-9
Onbekend | aan: Kies muziek uit een land of tijd die ik waarschijnlijk niet ken.
---
Ik zoek muziek voor dit moment: {{ Moment }}. De sfeer die ik wil is {{ Sfeer }}.
Deze nummers passen erbij:
{{ Drie nummers die passen }}
Stel andere nummers voor. Aantal: {{ Aantal nieuwe nummers }}. Leg bij elk in één zin uit waarom.
Niet alleen de bekendste, en alleen nummers die echt bestaan.
{{ Onbekend }}
```

3. Zoek ze op, luister en houd bij welke je bewaart.
4. Vertel de AI welke niet pasten en vraag om drie nieuwe.

## Variaties

- Vraag om muziek uit een land of tijd die je niet kent.
- Laat iemand raden bij welk moment de lijst hoort.
- Beschrijf het moment alleen met een kleur en een weersoort.

## Controle

- [ ] Alle nummers bestaan bij de genoemde artiest.
- [ ] Minstens twee nummers kende je nog niet.
- [ ] De tweede ronde paste beter dan de eerste, of je weet waarom niet.
