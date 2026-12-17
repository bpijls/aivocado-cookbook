---
titel: Een spel voor in de wachtrij
---

## Introductie

Bedenk een spelletje dat je zonder spullen kunt spelen terwijl je wacht.

Het thema is spelen. De AI bedenkt de regels. Of ze werken, merk je als je het speelt.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Twee medestudenten die willen testen
- Tien minuten om te spelen

## Aan de slag

1. Vraag om ideeën.

```prompt
Bedenk vijf spellen voor drie mensen die in een rij staan. Geen spullen, geen telefoon, niet rennen of schreeuwen.
Leg elk spel uit in hoogstens vier regels.
```

2. Kies het spel dat je het meest nieuwsgierig maakt en speel het precies volgens de regels.
3. Vertel de AI wat er misging.

```prompt
Naam van het spel
Wat er misging | regels 4
Aantal aanpassingen | schuif: 1-3
Stil spelen | aan: Het spel moet ook in een stille trein gespeeld kunnen worden.
---
We speelden {{ Naam van het spel }}. Dit ging mis:
{{ Wat er misging }}
Stel kleine aanpassingen aan de regels voor en leg uit wat ze oplossen. Aantal: {{ Aantal aanpassingen }}.
{{ Stil spelen }}
```

4. Speel het opnieuw met één aanpassing.

## Variaties

- Maak een versie voor in de trein, waar je stil moet zijn.
- Maak een versie om Nederlandse woorden te oefenen met iemand die de taal leert.
- Ontwerp een spelkaart met de regels en een tekening.

## Controle

- [ ] Iemand die het niet kent, kan meedoen na één keer voorlezen.
- [ ] Je hebt het minstens twee keer echt gespeeld.
- [ ] Niemand valt af en moet lang wachten, of je weet waarom dat niet erg is.
