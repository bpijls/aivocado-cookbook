---
titel: Waar kan ik het beste studeren?
---

## Introductie

Maak een adviseur die een studieplek voorstelt die bij iemands dag past.

Het thema is concentratie.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een lijst van vijf tot acht plekken die je kent. Noteer per plek het geluid, stopcontacten, openingstijden en of je er mag praten
- Twee testpersonen

## Aan de slag

1. Maak de lijst. Ga zo nodig even kijken.
2. Laat de AI adviseren.

```prompt
Mijn lijst met plekken | regels 8
Aantal vragen | schuif: 1-5
Reistijd | aan: Houd ook rekening met hoe lang ik onderweg ben. Vraag daarnaar.
---
Raad een studieplek aan uit mijn lijst. Vraag eerst wat ik ga doen, hoe lang en met wie.
Stel hoogstens dit aantal vragen: {{ Aantal vragen }}.
Geef daarna één plek en een reserveplek, met uitleg. Verzin geen eigenschappen die niet in de lijst staan.
{{ Reistijd }}

{{ Mijn lijst met plekken }}
```

3. Laat je testpersonen de tip een keer echt uitproberen.

## Variaties

- Vraag de testpersoon na afloop een cijfer en geef dat terug aan de AI.
- Laat de AI rekening houden met reistijd.
- Maak van de lijst een kaartje.

## Controle

- [ ] De aangeraden plek is open op het gevraagde moment.
- [ ] De uitleg klopt met je lijst.
- [ ] Iemand met een andere taak krijgt een ander advies.
