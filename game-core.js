/**
 * SpotiGuess - logica pura condivisa da gioco, classifiche e futuro online.
 * Nessun accesso a DOM, rete o localStorage: così è testabile da Node.
 */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SpotiGuessCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const DIFFICULTIES = {
    easy: {
      id: 'easy',
      label: 'Facile',
      description: '4 scelte, ascolti più lunghi',
      steps: [1, 2, 4, 7, 11, 15],
      points: [100, 80, 60, 40, 20, 10],
      multipleChoice: true,
      autocomplete: false
    },
    normal: {
      id: 'normal',
      label: 'Normale',
      description: 'Autocomplete, ascolti classici',
      steps: [0.5, 1.5, 3, 5, 9, 15],
      points: [100, 80, 60, 40, 20, 10],
      multipleChoice: false,
      autocomplete: true
    },
    hard: {
      id: 'hard',
      label: 'Difficile',
      description: 'Niente autocomplete, ascolti corti',
      steps: [0.5, 1, 2, 3, 5, 9],
      points: [120, 100, 80, 60, 40, 20],
      multipleChoice: false,
      autocomplete: false
    }
  };

  function normalizeKeyPart(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\(.*?\)|\[.*?\]/g, '')
      .replace(/feat\..*|ft\..*|with.*/gi, '')
      .replace(/[^a-z0-9]/g, '');
  }

  function trackKey(track) {
    if (!track) return '';
    return `${normalizeKeyPart(track.title)}|${normalizeKeyPart(track.artist)}`;
  }

  function hashString(value) {
    let hash = 2166136261;
    const text = String(value || '');
    for (let i = 0; i < text.length; i++) {
      hash ^= text.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function seededRandom(seedText) {
    let state = hashString(seedText) || 1;
    return function next() {
      state += 0x6D2B79F5;
      let t = state;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRandom(items, random) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function uniqueTracks(tracks) {
    const seen = new Set();
    return (tracks || []).filter(track => {
      const key = trackKey(track);
      if (!key || seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }

  /**
   * Sfida giornaliera: stessa selezione per tutti quelli con la stessa
   * versione del catalogo. Ordina prima per chiave stabile, poi mescola
   * con seme = data, così l'ordine nel codice non cambia il risultato.
   */
  function pickDailyTracks(tracks, dateKey, count = 10) {
    const pool = uniqueTracks(tracks)
      .slice()
      .sort((a, b) => trackKey(a).localeCompare(trackKey(b)));
    return shuffleWithRandom(pool, seededRandom(`spotiguess-daily-${dateKey}`)).slice(0, count);
  }

  /**
   * Preferisce brani mai giocati. Se non bastano, riusa prima quelli
   * giocati più tempo fa (playedKeys è dal più recente al più vecchio,
   * oppure una lista semplice: in quel caso l'ordine conta meno).
   */
  function pickFreshTracks(tracks, playedKeys, count = 10, random = Math.random) {
    const pool = uniqueTracks(tracks);
    const played = new Set(playedKeys || []);
    const fresh = shuffleWithRandom(pool.filter(t => !played.has(trackKey(t))), random);
    if (fresh.length >= count) return fresh.slice(0, count);

    const recency = new Map((playedKeys || []).map((key, index) => [key, index]));
    const old = pool
      .filter(t => played.has(trackKey(t)))
      .sort((a, b) => (recency.get(trackKey(b)) || 0) - (recency.get(trackKey(a)) || 0));
    return [...fresh, ...old].slice(0, count);
  }

  function streakBonus(currentStreak) {
    if (!currentStreak || currentStreak < 2) return 0;
    return Math.min(30, (currentStreak - 1) * 10);
  }

  function dailyShareText({ dateLabel, score, maxScore = 1000, history = [], url = '' }) {
    const symbols = history.map(round => {
      if (!round.guessed) return '⬛';
      if (round.attemptsUsed <= 1) return '🟩';
      if (round.attemptsUsed <= 3) return '🟨';
      if (round.attemptsUsed <= 5) return '🟧';
      return '🟥';
    }).join('');
    const guessed = history.filter(r => r.guessed).length;
    const lines = [
      `🎵 SpotiGuess — Sfida del ${dateLabel}`,
      `${score}/${maxScore} punti · ${guessed}/${history.length} indovinate`,
      symbols
    ];
    if (url) lines.push(url);
    return lines.join('\n');
  }

  function sortLeaderboard(entries, limit = 10) {
    return [...(entries || [])]
      .sort((a, b) =>
        (b.score || 0) - (a.score || 0) ||
        (b.guessed || 0) - (a.guessed || 0) ||
        String(a.createdAt || '').localeCompare(String(b.createdAt || ''))
      )
      .slice(0, limit);
  }

  function aggregateDuoStandings(matches) {
    const table = new Map();
    const ensure = name => {
      const clean = String(name || 'Giocatore').trim() || 'Giocatore';
      if (!table.has(clean.toLowerCase())) {
        table.set(clean.toLowerCase(), { name: clean, played: 0, wins: 0, draws: 0, points: 0, guessed: 0 });
      }
      return table.get(clean.toLowerCase());
    };
    (matches || []).forEach(match => {
      const a = ensure(match.playerA);
      const b = ensure(match.playerB);
      a.played++; b.played++;
      a.points += match.scoreA || 0;
      b.points += match.scoreB || 0;
      a.guessed += match.guessedA || 0;
      b.guessed += match.guessedB || 0;
      if ((match.scoreA || 0) > (match.scoreB || 0)) a.wins++;
      else if ((match.scoreB || 0) > (match.scoreA || 0)) b.wins++;
      else { a.draws++; b.draws++; }
    });
    return [...table.values()].sort((x, y) =>
      y.wins - x.wins || y.points - x.points || y.guessed - x.guessed || x.name.localeCompare(y.name)
    );
  }

  function nextDailyStreak(previous, dateKey) {
    const prevDate = previous && previous.lastDailyDate;
    const prevStreak = (previous && previous.dailyStreak) || 0;
    if (!prevDate) return 1;
    if (prevDate === dateKey) return Math.max(1, prevStreak);
    const prev = new Date(`${prevDate}T12:00:00Z`);
    const current = new Date(`${dateKey}T12:00:00Z`);
    const diffDays = Math.round((current - prev) / 86400000);
    return diffDays === 1 ? prevStreak + 1 : 1;
  }

  /**
   * Payload unico per classifica locale oggi e classifica online domani.
   * Il backend futuro dovrà rivalidare punteggio e partita: questo oggetto
   * è una dichiarazione del client, non una prova.
   */
  function buildResultPayload(input) {
    return {
      version: 1,
      clientResultId: input.clientResultId,
      mode: input.mode, // solo | daily | duo-local | duo-online
      scope: input.scope || 'personal', // personal | daily | global | friends | weekly
      playerName: String(input.playerName || 'Giocatore').slice(0, 24),
      score: Number(input.score) || 0,
      guessed: Number(input.guessed) || 0,
      total: Number(input.total) || 0,
      difficulty: input.difficulty || 'normal',
      categoryId: input.categoryId || 'misto',
      categoryName: input.categoryName || '',
      dateKey: input.dateKey || null,
      createdAt: input.createdAt || new Date().toISOString()
    };
  }

  /**
   * Macchina a stati della futura gara 1v1 online.
   * Regole scelte da Domenico: stesso turno per entrambi, chi scrive
   * prima la risposta giusta chiude il round e prende i punti.
   * Una risposta sbagliata blocca quel giocatore fino allo step dopo,
   * così non si può sparare risposte a raffica.
   */
  class OnlineRaceSession {
    constructor({ roomCode = '', hostId = 'host', guestId = 'guest', totalRounds = 10 } = {}) {
      this.roomCode = roomCode;
      this.totalRounds = totalRounds;
      this.status = 'waiting'; // waiting | ready | playing | round-closed | finished
      this.roundIndex = 0;
      this.step = 1;
      this.players = {
        [hostId]: { id: hostId, role: 'host', ready: false, score: 0, guessed: 0, lockedStep: 0 },
        [guestId]: { id: guestId, role: 'guest', ready: false, score: 0, guessed: 0, lockedStep: 0 }
      };
      this.roundWinnerId = null;
    }

    setReady(playerId, ready = true) {
      const player = this.players[playerId];
      if (!player) return { ok: false, reason: 'unknown-player' };
      player.ready = Boolean(ready);
      const allReady = Object.values(this.players).every(p => p.ready);
      this.status = allReady ? 'ready' : 'waiting';
      return { ok: true, status: this.status };
    }

    start() {
      if (this.status !== 'ready') return { ok: false, reason: 'not-ready' };
      this.status = 'playing';
      this.roundIndex = 0;
      this.step = 1;
      this.roundWinnerId = null;
      return { ok: true, status: this.status, roundIndex: this.roundIndex, step: this.step };
    }

    submitAnswer(playerId, isCorrect, points = 0) {
      const player = this.players[playerId];
      if (!player) return { ok: false, reason: 'unknown-player' };
      if (this.status !== 'playing') return { ok: false, reason: 'round-not-open' };
      if (player.lockedStep === this.step) return { ok: false, reason: 'locked-this-step' };

      if (!isCorrect) {
        player.lockedStep = this.step;
        const everyoneLocked = Object.values(this.players).every(p => p.lockedStep === this.step);
        if (everyoneLocked && this.step < 6) {
          this.step++;
          return { ok: true, correct: false, advancedStep: true, step: this.step };
        }
        if (everyoneLocked && this.step >= 6) return this.closeRound(null, 0);
        return { ok: true, correct: false, advancedStep: false, step: this.step };
      }

      // Prima risposta giusta: il round si chiude subito per entrambi.
      return this.closeRound(playerId, points);
    }

    skipStep(playerId) {
      // Saltare equivale a bloccarsi per questo step: quando entrambi
      // hanno saltato/sbagliato, si passa all'ascolto più lungo.
      return this.submitAnswer(playerId, false, 0);
    }

    closeRound(winnerId, points) {
      this.roundWinnerId = winnerId;
      if (winnerId && this.players[winnerId]) {
        this.players[winnerId].score += Number(points) || 0;
        this.players[winnerId].guessed++;
      }
      this.status = this.roundIndex >= this.totalRounds - 1 ? 'finished' : 'round-closed';
      return {
        ok: true,
        correct: Boolean(winnerId),
        winnerId,
        points: Number(points) || 0,
        status: this.status,
        roundIndex: this.roundIndex
      };
    }

    nextRound() {
      if (this.status === 'finished') return { ok: false, reason: 'finished' };
      if (this.status !== 'round-closed') return { ok: false, reason: 'round-open' };
      this.roundIndex++;
      this.step = 1;
      this.roundWinnerId = null;
      Object.values(this.players).forEach(p => { p.lockedStep = 0; });
      this.status = 'playing';
      return { ok: true, status: this.status, roundIndex: this.roundIndex, step: this.step };
    }
  }

  return {
    DIFFICULTIES,
    trackKey,
    hashString,
    seededRandom,
    shuffleWithRandom,
    uniqueTracks,
    pickDailyTracks,
    pickFreshTracks,
    streakBonus,
    dailyShareText,
    sortLeaderboard,
    aggregateDuoStandings,
    nextDailyStreak,
    buildResultPayload,
    OnlineRaceSession
  };
});
