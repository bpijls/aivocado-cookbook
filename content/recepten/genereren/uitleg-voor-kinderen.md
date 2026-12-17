---
titel: Leg iets moeilijks uit aan een kind
---

## Introductie

Maak een uitleg met plaatjes die een kind van acht begrijpt.

Het thema is begrijpelijk maken. Een uitleg kan lekker lezen en toch fout zijn. Dat ga je controleren.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een onderwerp, bijvoorbeeld: waarom is de lucht blauw?
- Een betrouwbare bron over dat onderwerp

## Aan de slag

1. Vraag om een uitleg in vier stappen.

```prompt
Mijn vraag
Voor wie | lijst: een kind van acht, een kind van twaalf, iemand van tachtig
Aantal stappen | schuif: 3-6
Zonder vergelijkingen | aan: Gebruik geen vergelijkingen.
Doorvragen | aan: Schrijf het als gesprek waarin de luisteraar doorvraagt.
---
Geef een uitleg voor {{ Voor wie }} op deze vraag: {{ Mijn vraag }}
Gebruik stappen met elk hoogstens twee zinnen en een voorbeeld uit het dagelijks leven. Aantal stappen: {{ Aantal stappen }}.
Beschrijf bij elke stap een eenvoudige tekening.
{{ Zonder vergelijkingen }}
{{ Doorvragen }}
Zeg erbij wat je voor de eenvoud hebt weggelaten.
```

2. Controleer elke stap met je bron.
3. Teken de vier plaatjes zelf of laat ze maken, en zet ze als strip onder elkaar.

## Variaties

- Leg hetzelfde uit aan iemand van tachtig.
- Vraag om een uitleg zonder vergelijkingen. Wordt het beter of slechter?
- Maak er een dialoog van waarin het kind doorvraagt.

## Controle

- [ ] Elke zin klopt volgens je bron.
- [ ] Je hebt de uitleg aan iemand laten lezen die het in eigen woorden kon navertellen.
- [ ] Je weet wat er is weggelaten en vindt dat verantwoord.
