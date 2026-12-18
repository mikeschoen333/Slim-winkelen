# Slim Winkelen — online zetten

## Gratis proefhosting via Render
Deze projectmap is geschikt gemaakt voor een gratis Render Web Service. Render geeft na publicatie een adres zoals `https://slim-winkelen.onrender.com`.

### Wat je nodig hebt
- Een gratis GitHub-account.
- Een gratis Render-account.
- De ZIP van dit project.

### Stappen
1. Download en pak `slim_winkelen_online_klaar.zip` uit.
2. Maak op GitHub een nieuw repository aan met de naam `slim-winkelen`.
3. Upload de bestanden en mappen uit de map `slim_winkelen_v5` naar de hoofdmap van dat repository. Upload dus niet de bovenliggende map als extra map.
4. Maak een gratis account op Render en koppel GitHub.
5. Kies in Render **New → Blueprint** en selecteer het repository `slim-winkelen`.
6. Render leest `render.yaml`. Controleer dat het plan **Free** is en bevestig de aanmaak.
7. Wacht tot de status **Live** is. Open daarna het `onrender.com`-adres dat Render toont.

### Belangrijk
- Render Free is bedoeld voor prototypes en tests. De server gaat na 15 minuten zonder verkeer slapen; de eerste opening daarna kan ongeveer een minuut duren.
- Dit project heeft nog geen account- of cloudopslag voor persoonlijke boodschappenlijsten. Bewaar dus geen gevoelige gegevens.
- Voorbeeldprijzen in de app zijn fictief. Live aanbiedingen zijn afhankelijk van de externe PrijsProfeet-bron en eventuele API-toegang.
- Een online adres is nog geen APK en publiceert de app niet automatisch in de Play Store.
- Voeg geen API-sleutels toe aan GitHub. Als PrijsProfeet een sleutel vereist, stel die later in via Render → Environment.

## Lokaal starten
Vereist Node.js 20+:
```bash
npm start
```
Open `http://localhost:3000`. De healthcheck staat op `/health`.
