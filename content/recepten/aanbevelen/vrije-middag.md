---
titel: Wat doen we met een vrije middag?
---

## Introductie

Maak een adviseur die iemand helpt kiezen wat die met een vrije middag gaat doen. Test of de tips echt bij die persoon passen.

Het thema is vrije tijd.

Aanbevelen betekent uit veel mogelijkheden kiezen wat bij iemand past.

## Ingrediënten

- Een AI-assistent in de browser ([zo gebruik je die](../../handleidingen/ai-assistent.md))
- Een testpersoon: een medestudent, vriend of familielid
- Deze lijst met activiteiten (verzonnen, vervang ze gerust door plekken bij jou in de buurt):

| Activiteit | Kosten | Binnen of buiten | Alleen of samen | Rustig of actief |
|---|---|---|---|---|
| Museum | € 12 | binnen | allebei | rustig |
| Klimhal | € 15 | binnen | samen | actief |
| Stadswandeling met foto's | gratis | buiten | allebei | rustig |
| Kringloopwinkels langs | € 5 | binnen | allebei | rustig |
| Frisbee in het park | gratis | buiten | samen | actief |
| Bibliotheek | gratis | binnen | alleen | rustig |
| Keramiekworkshop | € 25 | binnen | allebei | rustig |
| Skeeleren | gratis | buiten | allebei | actief |

## Aan de slag

1. Laat de AI eerst vragen stellen. Je testpersoon geeft de antwoorden.

```prompt
De tabel met activiteiten | regels 9
Aantal vragen | schuif: 2-6
Aantal tips | schuif: 1-3
Verrassing | aan: Geef ook één verrassende tip die buiten mijn gewoonte valt.
---
Je helpt iemand kiezen wat die met een vrije middag gaat doen.
Stel eerst korte vragen, één tegelijk. Aantal vragen: {{ Aantal vragen }}.
Kies daarna activiteiten uit mijn lijst en leg bij elk uit waarom die past. Aantal tips: {{ Aantal tips }}.
Kies alleen uit de lijst.
{{ Verrassing }}

{{ De tabel met activiteiten }}
```

2. Vraag je testpersoon of die dit echt zou doen. Geef elke tip een cijfer van 1 tot 5.
3. Vraag de testpersoon wat er niet klopte, geef dat terug aan de AI en kijk of de nieuwe tips beter zijn.

## Variaties

- Laat de AI geen vragen stellen, maar raden op basis van drie dingen die iemand vorige maand leuk vond.
- Vraag ook om één verrassende tip die buiten iemands gewoonte valt.
- Maak een adviseur voor iets anders: een boek, een route naar school, een cadeau.

## Controle

- [ ] De tips komen uit de lijst en de prijzen en kenmerken kloppen.
- [ ] De uitleg verwijst naar iets wat je testpersoon echt heeft gezegd.
- [ ] Twee testpersonen met andere voorkeuren krijgen andere tips.
- [ ] De AI heeft niet gevraagd om gegevens die niet nodig zijn, en jij hebt geen namen of adressen ingevoerd.
