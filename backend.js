/* SpotiGuess backend — Firebase (Spark) via SDK compat da CDN.
   Login anonimo: ogni telefono ha un uid stabile senza password.
   Se Firebase non è raggiungibile, ogni funzione fallisce in silenzio
   (ritorna null/[]) e il gioco locale continua identico. */
(function () {
  'use strict';

  var CONFIG = {
    apiKey: 'AIzaSyBc6X4bolqpv8CivJW9Yf2n2jNmtEcLgZQ',
    authDomain: 'spotiguess-dfb37.firebaseapp.com',
    projectId: 'spotiguess-dfb37',
    storageBucket: 'spotiguess-dfb37.firebasestorage.app',
    messagingSenderId: '958217086261',
    appId: '1:958217086261:web:c6b692f571bbd80ecf987c'
  };

  var PROFILE_KEY = 'spotiguess_profile_v1';
  var state = { user: null, readyPromise: null, failed: false };

  function available() {
    return typeof window !== 'undefined' && !!window.firebase
      && typeof window.firebase.initializeApp === 'function';
  }

  function db() { return window.firebase.firestore(); }
  function serverTs() { return window.firebase.firestore.FieldValue.serverTimestamp(); }

  function profileName() {
    try {
      var raw = localStorage.getItem(PROFILE_KEY);
      var name = raw ? (JSON.parse(raw).name || '') : '';
      return String(name).trim().slice(0, 24) || 'Giocatore';
    } catch (e) { return 'Giocatore'; }
  }

  function weekKeyOf(dateKey) {
    // Settimana ISO (lunedì-domenica) della data italiana YYYY-MM-DD.
    var parts = String(dateKey || '').split('-').map(Number);
    if (parts.length !== 3 || parts.some(isNaN)) return '';
    var d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
    var day = d.getUTCDay() || 7; // lun=1 ... dom=7
    d.setUTCDate(d.getUTCDate() + 4 - day); // giovedì della stessa settimana
    var yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    var week = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return d.getUTCFullYear() + '-W' + String(week).padStart(2, '0');
  }

  function upsertProfile(uid) {
    var ref = db().collection('profiles').doc(uid);
    return ref.get().then(function (snap) {
      var data = { name: profileName(), updatedAt: serverTs() };
      if (!snap.exists) data.createdAt = serverTs();
      return ref.set(data, { merge: true });
    }).catch(function () { /* profilo non critico */ });
  }

  function ready() {
    if (state.readyPromise) return state.readyPromise;
    if (!available()) { state.failed = true; return Promise.resolve(null); }
    state.readyPromise = new Promise(function (resolve) {
      try {
        if (!window.firebase.apps.length) window.firebase.initializeApp(CONFIG);
        var auth = window.firebase.auth();
        var settled = false;
        var finish = function (user) {
          if (settled) return;
          settled = true;
          state.user = user || null;
          if (!user) state.failed = true;
          resolve(state.user);
        };
        setTimeout(function () { finish(auth.currentUser); }, 8000);
        auth.onAuthStateChanged(function (user) {
          if (user) { upsertProfile(user.uid); finish(user); }
        }, function () { finish(null); });
        if (!auth.currentUser) {
          auth.signInAnonymously().catch(function () { finish(null); });
        }
      } catch (e) { finish(null); }
    });
    return state.readyPromise;
  }

  function uid() { return state.user ? state.user.uid : null; }

  function withUser(fn) {
    return ready().then(function (user) {
      if (!user) return null;
      return fn(user.uid);
    }).catch(function () { return null; });
  }

  function submitResult(payload) {
    return withUser(function (myUid) {
      var data = Object.assign({}, payload, {
        uid: myUid,
        playerName: String(payload.playerName || profileName()).slice(0, 24),
        weekKey: payload.weekKey || weekKeyOf(payload.dateKey),
        createdAt: serverTs()
      });
      return db().collection('results').add(data).then(function (ref) { return ref.id; });
    });
  }

  function createChallenge(data) {
    return withUser(function (myUid) {
      var doc = {
        creatorUid: myUid,
        creatorName: String(data.creatorName || profileName()).slice(0, 24),
        categoryId: data.categoryId || '',
        categoryName: data.categoryName || '',
        difficulty: data.difficulty || 'normal',
        songs: (data.songs || []).slice(0, 10).map(function (s) {
          return { title: s.title || '', artist: s.artist || '', year: String(s.year || '') };
        }),
        creatorScore: data.creatorScore || 0,
        creatorGuessed: data.creatorGuessed || 0,
        createdAt: serverTs()
      };
      return db().collection('challenges').add(doc).then(function (ref) { return ref.id; });
    });
  }

  function getChallenge(id) {
    if (!id) return Promise.resolve(null);
    return withUser(function () {
      return db().collection('challenges').doc(id).get().then(function (snap) {
        return snap.exists ? Object.assign({ id: snap.id }, snap.data()) : null;
      });
    });
  }

  function submitChallengeEntry(challengeId, data) {
    return withUser(function (myUid) {
      var doc = {
        uid: myUid,
        playerName: String(data.playerName || profileName()).slice(0, 24),
        score: data.score || 0,
        guessed: data.guessed || 0,
        total: data.total || 0,
        createdAt: serverTs()
      };
      return db().collection('challenges').doc(challengeId)
        .collection('entries').doc(myUid).set(doc)
        .then(function () { return myUid; });
    });
  }

  function listChallengeEntries(challengeId) {
    return withUser(function () {
      return db().collection('challenges').doc(challengeId)
        .collection('entries').get()
        .then(function (snap) {
          return snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
        });
    }).then(function (rows) { return rows || []; });
  }

  function getMyChallengeEntry(challengeId) {
    return withUser(function (myUid) {
      return db().collection('challenges').doc(challengeId)
        .collection('entries').doc(myUid).get()
        .then(function (snap) {
          return snap.exists ? Object.assign({ id: snap.id }, snap.data()) : null;
        });
    });
  }

  // Classifiche senza indici composti: una sola query ordinata per punti
  // (indice a campo singolo automatico), filtri giornaliera/settimanale
  // applicati lato client sui primi 300 risultati.
  function fetchResults(limit) {
    return withUser(function () {
      return db().collection('results')
        .orderBy('score', 'desc').limit(limit || 300).get()
        .then(function (snap) {
          return snap.docs.map(function (d) { return Object.assign({ id: d.id }, d.data()); });
        });
    }).then(function (rows) { return rows || []; });
  }

  function sortRows(rows) {
    return rows.slice().sort(function (a, b) {
      return (b.score - a.score) || ((b.guessed || 0) - (a.guessed || 0));
    });
  }

  function leaderboardGlobal(limit) {
    return fetchResults(300).then(function (rows) {
      return sortRows(rows).slice(0, limit || 50);
    });
  }

  function leaderboardDaily(dateKey, limit) {
    return fetchResults(300).then(function (rows) {
      return sortRows(rows.filter(function (r) {
        return r.mode === 'daily' && r.dateKey === dateKey;
      })).slice(0, limit || 50);
    });
  }

  function leaderboardWeekly(weekKey, limit) {
    return fetchResults(300).then(function (rows) {
      return sortRows(rows.filter(function (r) { return r.weekKey === weekKey; }))
        .slice(0, limit || 50);
    });
  }

  window.SGBackend = {
    ready: ready,
    uid: uid,
    weekKeyOf: weekKeyOf,
    submitResult: submitResult,
    createChallenge: createChallenge,
    getChallenge: getChallenge,
    submitChallengeEntry: submitChallengeEntry,
    listChallengeEntries: listChallengeEntries,
    getMyChallengeEntry: getMyChallengeEntry,
    leaderboardGlobal: leaderboardGlobal,
    leaderboardDaily: leaderboardDaily,
    leaderboardWeekly: leaderboardWeekly
  };

  // Login anonimo in background, senza bloccare l'interfaccia.
  if (available()) ready();
})();
