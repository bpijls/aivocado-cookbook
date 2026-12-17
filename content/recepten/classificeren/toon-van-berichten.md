---
titel: Vraag, klacht of compliment?
---

## Introductie

Laat AI berichten aan een sportschool sorteren en zoek de twijfelgevallen.

Het thema is goed luisteren. De berichten zijn verzonnen.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- De groepen: **vraag**, **klacht**, **compliment**
- Deze zes berichten:
    1. Hoe laat zijn jullie zondag open?
    2. Alweer een kapotte douche. Fijn hoor.
    3. De nieuwe trainer is geweldig!
    4. Mooi dat de prijs omhoog gaat, echt een cadeautje.
    5. Kunnen jullie de muziek eens zachter zetten?
    6. Prima zaal, alleen jammer van de kleedkamer.

## Aan de slag

1. Sorteer de berichten eerst zelf.
2. Vraag het de AI.

```prompt
De berichten | regels 7
Gemengd | aan: Je mag ook de groep gemengd gebruiken.
Weet ik niet | aan: Twijfel je te veel, gebruik dan de groep "weet ik niet".
Zekerheid | aan: Zeg bij elk bericht hoe zeker je bent: laag, midden of hoog.
---
Deel elk bericht in bij precies één groep. De groepen zijn vraag, klacht en compliment.
{{ Gemengd }}
{{ Weet ik niet }}
Geef per bericht de groep en waarom.
{{ Zekerheid }}

{{ De berichten }}
```

3. Vergelijk. Bespreek vooral de berichten waarbij sarcasme of twee bedoelingen spelen.

## Variaties

- Voeg de groep **gemengd** toe.
- Schrijf zelf drie berichten die de AI waarschijnlijk fout heeft.
- Probeer dezelfde berichten in straattaal of in een andere taal.

## Controle

- [ ] Je hebt voor elk bericht zelf gekozen vóór je het antwoord zag.
- [ ] Je kunt uitleggen waarom een twijfelgeval twijfel geeft.
- [ ] Je weet wat er gebeurt als een klacht per ongeluk als compliment wordt gezien.
