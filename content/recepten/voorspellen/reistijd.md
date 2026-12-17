---
titel: Hoe lang duurt je reis morgen?
---

## Introductie

Houd je reistijd bij en laat jezelf en AI de volgende reis voorspellen.

Het thema is op tijd komen. Je gebruikt je eigen metingen.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een week lang je reistijd in minuten, met per dag het weer en het tijdstip van vertrek

## Aan de slag

1. Meet vijf reizen en schrijf ze op.
2. Schat de zesde zelf.
3. Vraag het de AI.

```prompt
Mijn metingen | regels 6
Dag | lijst: maandag, dinsdag, woensdag, donderdag, vrijdag
Vertrektijd
Weer | lijst: droog, regen, harde wind, sneeuw
---
Dit zijn vijf reizen van mij (dag, vertrektijd, weer, minuten):
{{ Mijn metingen }}
Voorspel de reistijd voor {{ Dag }}, vertrek om {{ Vertrektijd }}, weer: {{ Weer }}.
Geef een getal en een marge, en zeg hoe betrouwbaar dit is met zo weinig metingen.
```

4. Meet de zesde reis en vergelijk.

## Variaties

- Meet nog een week en kijk of de voorspelling beter wordt.
- Laat het weer weg. Maakt dat uit?
- Bereken het gemiddelde zelf. Doet de AI het beter?

## Controle

- [ ] Je hebt voorspeld vóór je vertrok.
- [ ] Je hebt geen adressen ingevoerd.
- [ ] Je weet hoeveel minuten eerder je zou vertrekken om zeker op tijd te zijn.
