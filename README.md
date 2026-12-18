# Slim Winkelen v8

- Boodschappenlijst wordt automatisch opgeslagen in de lokale browseropslag (`localStorage`) op dit apparaat.
- Aangevinkte producten, namen en barcodes blijven bewaard bij opnieuw openen op hetzelfde apparaat en in dezelfde browser.
- De lijst synchroniseert niet automatisch tussen verschillende telefoons/computers.
- Supermarktlabels worden genormaliseerd, waaronder `albert_heijn` -> `Albert Heijn`.
- Aanbiedingen blijven gesorteerd op laagste actieprijs; vergelijk alleen identieke productvarianten/verpakkingen.
- Service worker gebruikt netwerk-eerst voor pagina's en een nieuwe cacheversie om oude schermen te verversen.

## Render
Upload alle bestanden naar de hoofdmap van de GitHub-repository.
Build: `npm install`
Start: `npm start`
