# 🎵 SpotiGuess — Il Gioco Musicale Italiano

**SpotiGuess v1.1** è una web app mobile in stile *Heardle / SongPop*:
ascolti un frammento di anteprima e indovini la canzone italiana.
L'anno del brano è sempre visibile.

> Per giocare serve la connessione: anteprime, ricerca e import playlist
> arrivano da servizi online. La PWA tiene in cache solo l'interfaccia.

## Modalità

- **Singolo** — 10 canzoni, record personale.
- **Sfida giornaliera** — stesse 10 canzoni per tutti (data italiana),
  un tentativo che conta, serie giornaliera e risultato condivisibile
  su WhatsApp.
- **Modalità Artista** — solo brani di Geolier, Tedua, Tony Boy,
  Sfera Ebbasta, Rocco Hunt, Shiva, Kid Yugi e altri.
- **1 vs 1 Locale** — 2 giocatori sullo stesso telefono, a turni alterni,
  con nomi, bonus serie, spareggio in caso di pareggio e rivincita.
- **Sfida asincrona** — giochi 10 canzoni e mandi il link a un amico:
  lui gioca le stesse canzoni quando vuole, chi fa più punti vince.
  Mini-classifica se la mandi a più amici, rivincita con nuove canzoni.
- **1 vs 1 Online realtime (in arrivo)** — stesso turno e stessa canzone,
  **chi scrive prima** la risposta giusta chiude il round.
  Vedi [ONLINE.md](ONLINE.md).
- **Playlist Spotify / personalizzata** — incolla un link pubblico Spotify
  o inserisci i brani a mano; giochi solo con quelli.

## Difficoltà

- **Facile**: 4 scelte, ascolti più lunghi.
- **Normale**: autocomplete, ascolti 0,5–15 secondi.
- **Difficile**: niente autocomplete, ascolti più corti, più punti.

## Categorie

Misto Italiano, Pop, Rock, Rap, Cantautori, Sanremo Hits, Indie,
Napoli & Neomelodico, Rap 2020–2026, Tormentoni Estivi, Anni '90 & 883,
Sanremo per Anno. Le canzoni già uscite vengono evitate finché è possibile.

## Classifiche e profilo

Menu inferiore Liquid Glass: **Home · Classifiche · Profilo**.

- Classifiche locali: personale, sfida giornaliera, 1v1 locale.
- Classifiche online vere (Firebase, login anonimo senza password):
  globale, settimanale e giornaliera di oggi.
- Profilo locale: nome giocatore, record, precisione, primo tentativo,
  serie giornaliera e artista più forte.

## Audio

Spotify non offre un'API adatta a riprodurre anteprime libere nel gioco,
quindi:

1. **Apple Music / iTunes** fornisce anteprima e copertina (fonte principale).
2. **Deezer** è solo la riserva se Apple non trova il brano o non risponde.
3. Se un brano resta senza audio, viene sostituito senza far perdere il round.

## Sviluppo

HTML, CSS e Vanilla JavaScript, nessuna build.

```bash
npm start   # server locale su http://localhost:3456
npm test    # test della logica pura in game-core.js
```

File principali: `index.html`, `style.css`, `app.js`, `backend.js`
(Firebase: login anonimo, risultati, sfide asincrone, classifiche),
`game-core.js`
(logica testabile: sfida giornaliera, anti-ripetizione, classifiche,
macchina a stati online), `manifest.webmanifest`, `sw.js`.

## Pubblicazione

Sito statico: pubblicabile su GitHub Pages da branch `main`, cartella root,
oppure su qualsiasi hosting statico. Su iPhone: Safari → Condividi →
Aggiungi alla schermata Home.
