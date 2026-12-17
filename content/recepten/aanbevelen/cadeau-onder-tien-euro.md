---
titel: Een cadeau onder de tien euro
---

## Introductie

Laat AI cadeau-ideeën geven voor iemand die je beschrijft zonder naam.

Het thema is aandacht geven.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Iemand in gedachten
- Vijf dingen over die persoon, zonder naam of andere persoonlijke gegevens

## Aan de slag

1. Vraag eerst zonder informatie om ideeën en bewaar het antwoord.

```prompt
Noem vijf cadeaus onder de 10 euro.
```

2. Vraag nu met informatie.

```prompt
Vijf dingen over deze persoon | regels 5
Heeft al of wil niet
Aantal ideeën | schuif: 3-10
Zonder spullen | aan: Kies alleen cadeaus zonder spullen, zoals iets doen of meegeven.
---
Geef cadeau-ideeën onder de 10 euro. Aantal: {{ Aantal ideeën }}.
Ze zijn voor iemand die je zo kunt omschrijven:
{{ Vijf dingen over deze persoon }}
Dit heeft de persoon al of wil die niet: {{ Heeft al of wil niet }}
Minstens twee ideeën moet ik zelf kunnen maken of doen.
Leg bij elk uit bij welke eigenschap het past.
{{ Zonder spullen }}
```

3. Vergelijk de twee lijsten.

## Variaties

- Geef ook op wat de persoon al heeft of niet wil.
- Vraag om cadeaus zonder spullen.
- Laat een vriend dezelfde persoon beschrijven. Komen er andere ideeën?

## Controle

- [ ] De tweede lijst is duidelijk persoonlijker dan de eerste.
- [ ] De prijzen heb je zelf nagekeken.
- [ ] Je hebt niets ingevoerd waarvan de persoon het vervelend zou vinden.
