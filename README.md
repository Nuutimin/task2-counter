# task2-counter
VI-Logging-Task 2
# Task 2 - Tally Counter REST API

Node.js REST API laskurille, toteutettu Expressillä ja Winston-lokituksella.

## Käytetyt versiot
- Node.js: 20.20.1
- Express: 4.18.2 
- Winston: 3.11.0
- Mocha: 10.8.2

## Asennus
npm install

## Käyttö
node src/main.js

## Endpointit
- GET /counter-increase — kasvattaa laskuria yhdellä
- GET /counter-read    — palauttaa nykyisen arvon
- GET /counter-reset   — nollaa laskurin

## Testit
npm test

## Huomiot
- Laskurin arvo säilyy vain muistissa — nollautuu serverin uudelleenkäynnistyksessä
- Lokitiedostot (logs/) jätetty pois git-historiasta .gitignore-tiedostolla
