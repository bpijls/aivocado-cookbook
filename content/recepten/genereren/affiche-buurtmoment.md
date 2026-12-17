---
titel: Een affiche dat de buurt bij elkaar brengt
---

## Introductie

Verzin een klein evenement waar buren elkaar ontmoeten, en laat AI helpen met de naam, de tekst en het beeld voor een affiche.

Het thema is samenkomen.

AI is snel in veel ideeën bedenken. Jij bent degene die kiest wat klopt.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een idee voor een plek: een plein, een portiek, een kantine
- Iemand die je affiche wil bekijken
- Ongeveer 45 minuten

## Aan de slag

1. Vraag om ideeën. Vul de plek en de mensen in.

```prompt
Plek
Wie komen daar
Aantal ideeën | schuif: 5-15
Vreemde ideeën | aan: Zet er ook twee vreemde ideeën tussen.
---
Ik wil mensen bij elkaar brengen op deze plek: {{ Plek }}. Hier komen: {{ Wie komen daar }}.
Bedenk kleine evenementen die weinig geld kosten. Aantal: {{ Aantal ideeën }}. Geef bij elk idee een naam en één zin uitleg.
{{ Vreemde ideeën }}
```

2. Kies er één. Combineren mag.
3. Laat de tekst maken.

```prompt
Mijn evenement
Voor wie | lijst: de hele buurt, kinderen, ouderen, studenten
Toon | meerdere: vrolijk, rustig, plechtig, grappig
Aantal woorden | schuif: 15-40, 5
---
Schrijf de tekst voor een affiche over {{ Mijn evenement }}. Het is bedoeld voor {{ Voor wie }}.
Gebruik hoogstens dit aantal woorden: {{ Aantal woorden }}. Noem een titel, wanneer, waar en één zin die nieuwsgierig maakt.
Toon: {{ Toon }}
Geef drie versies die van elkaar verschillen.
```

4. Laat een beeld maken. Kan jouw assistent geen afbeeldingen maken, vraag dan om een beschrijving en teken het zelf.

```prompt
Mijn evenement
Stijl | lijst: uitgeknipt papier met felle kleuren, waterverf, een oude zeefdruk, een vrolijke strip, een foto bij avondlicht
---
Maak een afbeelding voor een affiche over {{ Mijn evenement }}.
Stijl: {{ Stijl }}. Laat ruimte vrij voor de tekst. Zet geen letters in het beeld.
```

5. Zet tekst en beeld samen in een programma dat je al kent, of op papier.

## Variaties

- Maak hetzelfde affiche voor kinderen en voor ouderen. Wat verandert er?
- Maak een gesproken uitnodiging van 20 seconden in plaats van een affiche.
- Laat de AI eerst vijf vragen aan jou stellen voordat ze ideeën geeft.

## Controle

- [ ] Iemand die het affiche vijf seconden ziet, kan zeggen wat er te doen is, wanneer en waar.
- [ ] Alle woorden en getallen kloppen (kijk ook of er geen rare letters in het beeld staan).
- [ ] Je kunt aanwijzen wat jij zelf hebt gekozen of veranderd.
- [ ] Het affiche past bij de mensen voor wie het bedoeld is, en niemand wordt er als grap of cliché neergezet.
