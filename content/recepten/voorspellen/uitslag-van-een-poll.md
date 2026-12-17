---
titel: Wat kiest de groep?
---

## Introductie

Voorspel de uitslag van een kleine peiling voordat je hem houdt.

Het thema is aannames over mensen. Let vooral op het verschil tussen verwachting en uitslag.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een onschuldige vraag met drie antwoorden, bijvoorbeeld: fiets, trein of lopen?
- Minstens tien medestudenten die anoniem willen antwoorden

## Aan de slag

1. Schrijf je eigen voorspelling op.
2. Vraag de AI.

```prompt
Aantal studenten | schuif: 10-60, 5
Stad of omgeving
Vraag met drie antwoorden
---
Ik stel een vraag aan studenten in {{ Stad of omgeving }}. Aantal studenten: {{ Aantal studenten }}.
De vraag: {{ Vraag met drie antwoorden }}
Voorspel hoeveel elk antwoord krijgt. Leg uit welke aannames je doet en waarom die fout kunnen zijn.
```

3. Houd de peiling en leg de drie uitslagen naast elkaar.

## Variaties

- Stel de vraag aan een andere groep. Klopt de voorspelling daar beter?
- Geef de AI eerst de uitslag van een eerdere peiling.
- Laat de AI voorspellen welke vraag de meeste verdeeldheid geeft.

## Controle

- [ ] Voorspellingen stonden vast vóór de peiling.
- [ ] Niemand is herleidbaar in je resultaten.
- [ ] Je kunt een aanname van de AI aanwijzen die niet klopte, of uitleggen waarom ze klopten.
