# Geotraf

Strona z quizami geograficznymi na mapie. Żeby ją uruchomić, otwórz `index.html`.

## Quizy

- `gory/` – pasma górskie i wulkany (`?typ=pasma`, `?typ=wulkany`)
- `hydrografia/` – wody (`?typ=rzeki`, `jeziora`, `morza`, `zatoki`, `ciesniny`)
- `prady-morskie/`, `flagi/`, `slynne-miejsca/`, `wojewodztwa/`, `stany-usa/` – działają na wspólnym silniku `quiz.js`

## Dodanie kolejnego quizu

Skopiuj folder `slynne-miejsca/`, zmień nazwy i współrzędne w `data.js`, a potem dodaj pozycję `<a class="quiz">` w głównym `index.html` i wpis w `search.js` (wyszukiwarka).

## Źródła

Granice i mapa w tle: Natural Earth (domena publiczna). Flagi: flag-icons (licencja MIT). Font: Outfit (licencja OFL). Mapa: Leaflet.
