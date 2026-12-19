# SpotiGuess Online — predisposizione 1v1 e classifiche

Stato: interfaccia e logica pura pronte, backend non ancora collegato.
Niente dati finti: finché il backend non esiste, l'app dice chiaramente che
l'online è in arrivo.

## Regole scelte

- **1v1 Locale**: 2 giocatori sullo stesso telefono, a turni alterni.
- **1v1 Online**: 2 giocatori su telefoni diversi, **stesso turno e stessa
  canzone**. Chi scrive prima la risposta giusta chiude il round e prende i
  punti dello step di ascolto corrente; l'altro prende 0 in quel round.
- Risposta sbagliata o Salta: quel giocatore è bloccato fino allo step dopo.
  Quando entrambi sono bloccati, si passa all'ascolto più lungo.
- Anno del brano sempre visibile, anche online e in Difficile.
- Anteprime da Apple Music/iTunes, Deezer solo come riserva.

La macchina a stati di queste regole è `OnlineRaceSession` in `game-core.js`
ed è coperta dai test in `game-core.test.cjs`.

## Backend consigliato

Firebase, come FlegreaMatch: Authentication anonima o Google/Apple,
Firestore per stanze e classifiche, regole di sicurezza lato server.
In alternativa Supabase con Realtime e Row Level Security. La scelta va fatta
prima di scrivere il trasporto: l'app deve parlare con un'interfaccia unica
`createRoom / joinRoom / setReady / submitAnswer / subscribeRoom`, così la UI
non cambia se cambia il backend.

## Modello dati minimo

```text
rooms/{roomCode}
  status: waiting | ready | playing | round-closed | finished
  hostId, guestId
  categoryId, difficulty
  playlist: [{ title, artist, year, previewUrl, artworkUrl }]  // 10 brani
  roundIndex, step, roundStartedAt, roundWinnerId
  scores: { host, guest }
  createdAt, updatedAt

rooms/{roomCode}/answers/{roundIndex}_{playerId}_{step}
  playerId, guessTitle, guessArtist, correct, createdAt (server timestamp)

leaderboardEntries/{entryId}
  playerId, playerName, mode, scope, score, guessed, total,
  difficulty, categoryId, dateKey, createdAt
```

## Punti critici da non sbagliare

1. **Chi scrive prima** va deciso con timestamp del server e transazione:
   il primo che chiude il round vince, il secondo deve ricevere
   "round già chiuso", non punti doppi.
2. **Anti-cheat**: se titolo e artista sono nel documento stanza leggibile
   dai client, un giocatore tecnico può leggerli. Per partite tra amici può
   bastare; per classifiche globali serie serve validazione server
   (Cloud Function) e risposta non esposta prima della chiusura.
3. **Classifiche**: scope previsti `global`, `friends`, `weekly`, `daily`,
   più 1v1 online. Il payload client è già unico
   (`buildResultPayload` in `game-core.js`), ma il server deve rivalidarlo.
4. **Disconnessioni**: heartbeat/presenza, timeout di stanza, rientro nella
   stessa stanza con riepilogo e rivincita.
5. **Audio sincronizzato**: entrambi devono partire dallo stesso step;
   il server detta round e step, i telefoni riproducono l'anteprima locale.
