# FlyFlag

FlyFlag är ett enkelt webbläsarspel där ett flygplan flyger till ett land på
världskartan. När planet landar ska spelaren rita landets flagga på en canvas.

## Starta

Öppna `index.html` direkt i webbläsaren, eller kör en liten lokal server:

```sh
python3 -m http.server 5173
```

Gå sedan till `http://localhost:5173`.

## Innehåll

- Canvas-ritad världskarta med flygplansanimation.
- OpenStreetMap-baserad världskarta med flygrutt och flygplansmarkör.
- Länder laddas från Countries Now API, flaggor från flagcdn.com, med inbyggd fallback-lista om nätet saknas.
- Ritcanvas med färgpalett, penna, sudd, flytta, ångra, linjal, cirkel, rektangel och fyllningsverktyg.
- Enkel poängsättning genom att jämföra spelarens bild med en referensflagga.
- Avsluta-knapp och lokal leaderboard för bästa poäng.
