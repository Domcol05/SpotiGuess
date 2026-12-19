const test = require('node:test');
const assert = require('node:assert/strict');
const Core = require('./game-core.js');

const tracks = Array.from({ length: 30 }, (_, i) => ({
  id: `t${i}`,
  title: `Canzone ${i}`,
  artist: `Artista ${i % 5}`,
  year: String(2000 + i)
}));

test('sfida giornaliera deterministica e diversa il giorno dopo', () => {
  const a = Core.pickDailyTracks(tracks, '2026-12-19', 10).map(t => t.id);
  const b = Core.pickDailyTracks([...tracks].reverse(), '2026-12-19', 10).map(t => t.id);
  const c = Core.pickDailyTracks(tracks, '2026-12-20', 10).map(t => t.id);
  assert.deepEqual(a, b);
  assert.equal(new Set(a).size, 10);
  assert.notDeepEqual(a, c);
});

test('anti-ripetizione preferisce brani mai usciti', () => {
  const played = tracks.slice(0, 25).map(t => Core.trackKey(t));
  const picked = Core.pickFreshTracks(tracks, played, 5, () => 0.42);
  assert.deepEqual(new Set(picked.map(t => t.id)), new Set(['t25', 't26', 't27', 't28', 't29']));
});

test('difficoltà: facile a scelte, difficile senza autocomplete e ascolti corti', () => {
  assert.equal(Core.DIFFICULTIES.easy.multipleChoice, true);
  assert.equal(Core.DIFFICULTIES.hard.autocomplete, false);
  assert.ok(Core.DIFFICULTIES.hard.steps[5] < Core.DIFFICULTIES.normal.steps[5]);
});

test('bonus serie con tetto', () => {
  assert.equal(Core.streakBonus(1), 0);
  assert.equal(Core.streakBonus(2), 10);
  assert.equal(Core.streakBonus(9), 30);
});

test('serie giornaliera', () => {
  assert.equal(Core.nextDailyStreak({ lastDailyDate: '2026-12-18', dailyStreak: 3 }, '2026-12-19'), 4);
  assert.equal(Core.nextDailyStreak({ lastDailyDate: '2026-12-17', dailyStreak: 3 }, '2026-12-19'), 1);
  assert.equal(Core.nextDailyStreak({ lastDailyDate: '2026-12-19', dailyStreak: 3 }, '2026-12-19'), 3);
});

test('classifica personale ordinata per punti', () => {
  const sorted = Core.sortLeaderboard([
    { score: 500, guessed: 8, createdAt: '2026-12-19' },
    { score: 700, guessed: 7, createdAt: '2026-12-18' },
    { score: 700, guessed: 9, createdAt: '2026-12-19' }
  ]);
  assert.deepEqual(sorted.map(e => e.guessed), [9, 7, 8]);
});

test('classifica 1v1 locale aggrega vittorie e punti', () => {
  const standings = Core.aggregateDuoStandings([
    { playerA: 'Domenico', playerB: 'Antonio', scoreA: 300, scoreB: 200, guessedA: 4, guessedB: 3 },
    { playerA: 'Antonio', playerB: 'Domenico', scoreA: 100, scoreB: 100, guessedA: 2, guessedB: 2 }
  ]);
  assert.equal(standings[0].name, 'Domenico');
  assert.equal(standings[0].wins, 1);
  assert.equal(standings[0].points, 400);
});

test('testo condivisione sfida giornaliera', () => {
  const text = Core.dailyShareText({
    dateLabel: '19/12/2026',
    score: 640,
    history: [
      { guessed: true, attemptsUsed: 1 },
      { guessed: true, attemptsUsed: 4 },
      { guessed: false, attemptsUsed: 6 }
    ]
  });
  assert.match(text, /640\/1000/);
  assert.match(text, /🟩🟧⬛/);
});

test('online: stesso turno, chi scrive prima chiude il round', () => {
  const session = new Core.OnlineRaceSession({ hostId: 'a', guestId: 'b', totalRounds: 2 });
  session.setReady('a');
  assert.equal(session.start().ok, false);
  session.setReady('b');
  assert.equal(session.start().ok, true);

  // A sbaglia: bloccato per questo step, B può ancora rispondere.
  assert.equal(session.submitAnswer('a', false).correct, false);
  assert.equal(session.submitAnswer('a', true, 100).reason, 'locked-this-step');

  // B scrive giusto per primo tra le risposte valide: round chiuso.
  const result = session.submitAnswer('b', true, 100);
  assert.equal(result.winnerId, 'b');
  assert.equal(session.players.b.score, 100);
  assert.equal(session.submitAnswer('a', true, 100).reason, 'round-not-open');

  assert.equal(session.nextRound().roundIndex, 1);
  // Entrambi sbagliano fino all'ultimo step: round senza vincitore.
  for (let step = 1; step <= 6; step++) {
    session.submitAnswer('a', false);
    session.submitAnswer('b', false);
  }
  assert.equal(session.status, 'finished');
  assert.equal(session.roundWinnerId, null);
});
