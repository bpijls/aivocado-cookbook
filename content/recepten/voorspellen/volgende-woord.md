---
titel: Raad het volgende woord
---

## Introductie

Speel tegen AI. Wie voorspelt beter hoe een zin verdergaat?

Het thema is taal. Ook een taalmodel voorspelt steeds wat er volgt.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Vijf beginzinnen die je zelf verzint
- Een medestudent

## Aan de slag

1. Schrijf vijf halve zinnen op, van voorspelbaar (*Na regen komt …*) tot open (*In mijn tas zit …*).
2. Jij en je medestudent raden elk het volgende woord.
3. Vraag het de AI.

```prompt
Mijn vijf halve zinnen | regels 5
Aantal woorden | schuif: 1-5
Verrassend | aan: Geef ook het minst voorspelbare woord dat nog klopt.
---
Geef bij elke halve zin de woorden die het vaakst zouden volgen, met een geschat percentage. Aantal woorden per zin: {{ Aantal woorden }}.
{{ Verrassend }}

{{ Mijn vijf halve zinnen }}
```

4. Vergelijk. Bij welke zin was iedereen het eens?

## Variaties

- Vraag om het minst voorspelbare woord dat nog klopt.
- Gebruik zinnen uit een dialect of een andere taal.
- Laat de AI een verhaal maken door steeds het meest voorspelbare woord te kiezen.

## Controle

- [ ] Je kunt uitleggen waarom sommige zinnen makkelijker zijn.
- [ ] Je weet dat de percentages een schatting van de AI zelf zijn en geen meting.
- [ ] Je hebt gezien of dezelfde vraag twee keer hetzelfde oplevert.
