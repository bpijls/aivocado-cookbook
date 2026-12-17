# Cookbook

**<https://bpijls.github.io/aivocado-cookbook/>**

Recepten om met AI dingen te maken en te testen, voor de minor *AI Voor Creatieve Denkers en
Ontwerpers*. Een statische site, ook leesbaar voor AI-assistenten (`llms.txt`).

## Een recept toevoegen

1. Kopieer `content/_sjabloon.md` naar `content/recepten/<categorie>/<naam>.md`
   (`genereren`, `classificeren`, `aanbevelen`, `voorspellen` of `clusteren`).
2. Schrijf het recept. De onderdelen Introductie, Ingrediënten, Variaties en Controle zijn verplicht.
3. Commit en push naar `main`: de site wordt vanzelf gebouwd en gepubliceerd.

Een prompt die studenten kunnen kopiëren zet je in een blok dat begint met ```` ```prompt ````.
Afbeeldingen zet je naast het Markdown-bestand. Handleidingen staan in `content/handleidingen/`.

## Lokaal bekijken

```bash
docker compose up -d --build     # https://cookbook.paws.home
```
