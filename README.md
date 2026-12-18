# Slim Winkelen v6

## Live aanbiedingen
- Zoekt actuele aanbiedingen via de gratis PrijsProfeet REST API.
- Alleen aanbiedingen met status `active` worden getoond; aanbiedingen die volgende week starten of al verlopen zijn worden niet als actueel gepresenteerd.
- Vermeldt PrijsProfeet als databron, zoals vereist op het gratis plan.
- De boodschappenlijst gebruikt geen verzonnen voorbeeldprijzen meer.

## Belangrijke beperking
De gratis API levert zoekresultaten en aanbiedingen, maar geen volledig assortiment met alle reguliere schapprijzen. Daardoor kan deze versie nog geen betrouwbare goedkoopste totaalmand per supermarkt berekenen. Exacte cross-retailer EAN-matching en volledige schapprijzen zijn Pro-functies bij PrijsProfeet. Prijzen kunnen per filiaal afwijken.

## Deploy op Render
Deze versie vervangt de vorige bestanden in dezelfde GitHub-repository. Render zal daarna automatisch opnieuw deployen.
- Build command: `npm install`
- Start command: `npm start`
- Gratis instance: `$0/month`

## Lokaal starten
Vereist Node.js 20+:
```bash
npm start
```
Open `http://localhost:3000`.
