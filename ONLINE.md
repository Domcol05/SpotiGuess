# SpotiGuess Online — backend attivo

Stato: **backend Firebase attivo** (progetto `spotiguess-dfb37`, piano Spark
gratuito, Firestore `europe-west3`, Authentication anonima).
Sfida asincrona e classifiche online sono vere; mancano solo le stanze
1v1 in tempo reale. Niente dati finti: se il backend non risponde,
il gioco locale continua identico e le classifiche online lo dicono.

## Regole scelte

- **1v1 Locale**: 2 giocatori sullo stesso telefono, a turni alterni.
- **Sfida asincrona**: giochi le tue 10 canzoni su una categoria e mandi
  il link `?sfida=ID` a un amico. Lui gioca le **stesse canzoni, stesso
  ordine, stessa difficoltà**, quando vuole. Chi fa più punti vince.
  Il punteggio da battere è mostrato come obiettivo. Una sola
  partecipazione per utente per sfida (imposto dalle regole Firestore);
  la sfida si può mandare a più amici e diventa una mini-classifica.
  Rivincita = nuova sfida con nuove canzoni, stessa categoria.
- **1v1 Online (realtime, in arrivo)**: stesso turno e stessa canzone,
  **chi scrive prima** la risposta giusta chiude il round; errore o
  Salta blocca quel giocatore fino allo step dopo.
- Anno del brano sempre visibile, anche online e in Difficile.
- Anteprime da Apple Music/iTunes, Deezer solo come riserva.

## Modello dati (Firestore)

```text
profiles/{uid}                 name, createdAt, updatedAt
results/{id}                   uid, playerName, mode (solo|daily|artist|challenge),
                               categoryId, categoryName, difficulty, score,
                               guessed, total, dateKey, weekKey, challengeId,
                               createdAt (server) — immutabili
challenges/{id}                creatorUid, creatorName, categoryId, categoryName,
                               difficulty, songs[{title,artist,year}] (max 10),
                               creatorScore, creatorGuessed, createdAt — immutabile
challenges/{id}/entries/{uid}  uid, playerName, score, guessed, total,
                               createdAt — una sola per utente, immutabile
rooms/{roomId}                 predisposte per il realtime (host/guest, answers/)
```

Regole in `firestore.rules`: ognuno scrive solo i propri dati,
risultati e sfide non si modificano dopo la creazione, limiti di sanità
sui punti (`score <= total * 120`).

## Classifiche online

Tab **Classifiche → Online**: Globale, Settimanale (settimana ISO) e
Giornaliera di oggi, con la propria riga evidenziata. Una sola query
`results orderBy score desc limit 300` (indice a campo singolo
automatico) e filtri settimana/giorno lato client: **nessun indice
composto da creare**. La giornaliera invia solo il tentativo che conta.

## Cosa manca: realtime

La macchina a stati è `OnlineRaceSession` in `game-core.js`, testata.
Per attivare le stanze serve:

1. **Chi scrive prima** deciso con timestamp server e transazione:
   il primo chiude il round, il secondo riceve "round già chiuso".
2. **Anti-cheat**: titolo/artista nel documento stanza sono leggibili
   dai client; per amici può bastare, per classifiche serie serve
   validazione server (Cloud Function, richiede Blaze) o risposte
   non esposte prima della chiusura.
3. **Disconnessioni**: presenza/heartbeat, timeout, rientro con riepilogo.
4. **Audio sincronizzato**: il server detta round e step, i telefoni
   riproducono l'anteprima locale.
