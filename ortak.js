(function patchLateDomReady() {
  const origAdd = document.addEventListener.bind(document);
  document.addEventListener = function (type, listener, options) {
    if (type === 'DOMContentLoaded' && document.readyState !== 'loading' && typeof listener === 'function') {
      setTimeout(function () {
        try { listener(new Event('DOMContentLoaded')); } catch (e) {}
      }, 0);
      return;
    }
    return origAdd(type, listener, options);
  };
})();


(function () {
  if (!location.search.includes('t=')) {
    const sep = location.search ? '&' : '?';
    location.replace(location.pathname + location.search + sep + 't=' + Date.now() + location.hash);
    return;
  }
})();

(function () {
  if (!window.switchKlasikGame) {
    window.switchKlasikGame = function (gameId, btnEl) {
      document.querySelectorAll('.game-panel').forEach(p => p.classList.remove('active'));
      document.querySelectorAll('.sub-btn').forEach(b => b.classList.remove('active'));
      const target = document.getElementById('panel-' + gameId);
      if (target) target.classList.add('active');
      if (btnEl) btnEl.classList.add('active');
      if (gameId === 'bricks' && typeof window.startNewBrickGame === 'function') window.startNewBrickGame();
      if (gameId === 'bubbles' && typeof window.startNewBubbleGame === 'function') window.startNewBubbleGame();
      if (gameId === 'snake' && typeof window.startNewSnakeGame === 'function') window.startNewSnakeGame();
      if (gameId === 'tetris' && typeof window.startNewTetrisGame === 'function') window.startNewTetrisGame();
    };
  }
  if ('caches' in window) {
    caches.keys().then(names => names.forEach(name => caches.delete(name)));
  }
})();

function bbIsHomePage() {
  const p = (window.location.pathname || '').toLowerCase();
  return p === '' || p === '/' || p.endsWith('/index.html') || p.endsWith('/zeka-oyunlari/') || p.endsWith('/zeka-oyunlari');
}

// ==================== TEK MERKEZ SAYFA DÜZENİ & MOBİL DOKUNMA KORUMASI ====================
(function initUnifiedLayoutRules() {
  const style = document.createElement('style');
  style.id = 'bb-unified-layout-rules';
  let css =
    '*, *::before, *::after, canvas, button, a, div {' +
      '-webkit-tap-highlight-color: transparent !important;' +
      '-webkit-touch-callout: none !important;' +
      'outline: none !important;' +
    '}\n' +
    '#hub-daily-modal { display: none !important; visibility: hidden !important; pointer-events: none !important; }\n';

  if (!bbIsHomePage()) {
    css += '#zeka-rank-hub, #zeka-theme-btn, #zeka-theme-menu, #hub-target-quest-btn, #hub-rank-pill { display: none !important; }\n';
  }
  style.textContent = css;
  (document.head || document.documentElement).appendChild(style);
})();

// ==================== FIREBASE CANLI BULUT SIRALAMA MOTORU ====================
const RANKS = [
  { min: 0,      title: 'Çırak',      icon: '🌱' },
  { min: 1500,   title: 'Kaşif',      icon: '🧭' },
  { min: 4500,   title: 'Stratejist', icon: '⚔️' },
  { min: 10000,  title: 'Bilgin',     icon: '🧠' },
  { min: 20000,  title: 'Usta',       icon: '🎓' },
  { min: 35000,  title: 'Dahi',       icon: '💎' },
  { min: 60000,  title: 'Büyük Usta', icon: '👑' },
  { min: 100000, title: 'Efsane',     icon: '🏆' }
];

function getRankBadgeText(pts) {
  let current = RANKS[0];
  for (let i = 0; i < RANKS.length; i++) {
    if (pts >= RANKS[i].min) current = RANKS[i];
  }
  return current.icon + ' ' + current.title;
}

(async function initBrainBoxCloud() {
  try {
        const proto = 'https' + '://';
    const host = ['www', 'gstatic', 'com'].join('.');
    const base = proto + host + '/firebasejs/10.12.2/';
    const { initializeApp } = await import(base + 'firebase-app.js');
    const { getFirestore, doc, setDoc, getDoc, collection, query, where, orderBy, limit, getDocs } = await import(base + 'firebase-firestore.js');

    const firebaseConfig = {
      apiKey: 'AIzaSyDt-h4gIJxAqV4D64tVwjpIDVxaG04Udbw',
      authDomain: 'brainbox-e6a17' + '.firebaseapp.com',
      projectId: 'brainbox-e6a17',
      storageBucket: 'brainbox-e6a17.firebasestorage.app',
      messagingSenderId: '613154470151',
      appId: '1:613154470151:web:cef7b50b6194c44c6c6da2'
    };

    const app = initializeApp(firebaseConfig);
    const db = getFirestore(app);
    window.db = db;
    window.firebaseConfig = firebaseConfig;

    let uid = localStorage.getItem('bb_player_uid');
    if (!uid) {
      uid = 'user_' + Date.now() + '_' + Math.random().toString(36).substring(2, 8);
      localStorage.setItem('bb_player_uid', uid);
    }

    function getPeriods() {
      const now = new Date();
      const dayKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      const monthKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`;
      const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
      const dayNum = d.getUTCDay() || 7;
      d.setUTCDate(d.getUTCDate() + 4 - dayNum);
      const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
      const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
      const weekKey = `${d.getUTCFullYear()}-W${String(weekNo).padStart(2, '0')}`;
      return { dayKey, weekKey, monthKey };
    }

    window.BrainBoxCloud = {
      uid: uid,
      syncScore: async function (addedPts) {
        try {
          const name = localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu';
          const totalPts = Math.max(
            parseInt(localStorage.getItem('zekaToplamPuan') || '0', 10),
            parseInt(localStorage.getItem('zeka_toplam_puan') || '0', 10)
          );
          const { dayKey, weekKey, monthKey } = getPeriods();
          const ref = doc(db, 'leaderboard', uid);
          const snap = await getDoc(ref);

          if (!snap.exists()) {
            await setDoc(ref, {
              name, dayKey,
              dailyScore: Math.max(addedPts, totalPts),
              weekKey,
              weeklyScore: Math.max(addedPts, totalPts),
              monthKey,
              monthlyScore: Math.max(addedPts, totalPts),
              totalScore: totalPts,
              updatedAt: Date.now()
            });
          } else {
            const data = snap.data();
            const newDaily = data.dayKey === dayKey ? (data.dailyScore || 0) + addedPts : addedPts;
            const newWeekly = data.weekKey === weekKey ? (data.weeklyScore || 0) + addedPts : addedPts;
            const newMonthly = data.monthKey === monthKey ? (data.monthlyScore || 0) + addedPts : addedPts;
            await setDoc(ref, {
              name, dayKey, dailyScore: newDaily,
              weekKey, weeklyScore: newWeekly,
              monthKey, monthlyScore: newMonthly,
              totalScore: totalPts,
              updatedAt: Date.now()
            }, { merge: true });
          }
          if (typeof window.refreshOnlineLeaderboard === 'function') window.refreshOnlineLeaderboard();
        } catch (e) {}
      },
      fetchLeaderboard: async function (period) {
        try {
          const { dayKey, weekKey, monthKey } = getPeriods();
          let q;
          if (period === 'daily') q = query(collection(db, 'leaderboard'), where('dayKey', '==', dayKey), limit(50));
          else if (period === 'weekly') q = query(collection(db, 'leaderboard'), where('weekKey', '==', weekKey), limit(50));
          else if (period === 'monthly') q = query(collection(db, 'leaderboard'), where('monthKey', '==', monthKey), limit(50));
          else q = query(collection(db, 'leaderboard'), orderBy('totalScore', 'desc'), limit(50));

          const snap = await getDocs(q);
          const rows = [];
          snap.forEach(d => {
            const val = d.data();
            const pts = period === 'daily' ? (val.dailyScore || 0)
              : period === 'weekly' ? (val.weeklyScore || 0)
              : period === 'monthly' ? (val.monthlyScore || 0)
              : (val.totalScore || 0);
            if (pts > 0 || d.id === uid) {
              rows.push({
                name: (val.name || 'Oyuncu') + (d.id === uid ? ' (Sen)' : ''),
                pts: pts,
                rank: getRankBadgeText(val.totalScore || pts),
                isMe: d.id === uid
              });
            }
          });
          rows.sort((a, b) => b.pts - a.pts);
          return rows;
        } catch (e) {
          return null;
        }
      }
    };

    await window.BrainBoxCloud.syncScore(0);
  } catch (err) {}
})();
// ==================== CANLI ONLINE LİDERLİK TABLOSU ====================
(function initLeaderboardModule() {
  let activePeriod = 'weekly';
  let liveRows = [];
  let isLoading = false;

  function getPeriodLabel(p) {
    const now = new Date();
    if (p === 'daily') return 'Bugünün En İyileri';
    if (p === 'weekly') return 'Bu Haftanın En İyileri';
    if (p === 'monthly') {
      const months = ['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
      return `${months[now.getMonth()]} ${now.getFullYear()} Sıralaması`;
    }
    return 'Tüm Zamanların En İyileri';
  }

  function injectLeaderboardStyles() {
    if (document.getElementById('zeka-lb-style')) return;
    const st = document.createElement('style');
    st.id = 'zeka-lb-style';
    st.textContent = `
      .zrh-lb-btn { background: rgba(56,189,248,0.2); border: 1px solid #38bdf8; color: #bae6fd; padding: 5px 10px; border-radius: 9px; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
      .zrh-lb-panel { display: none; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,0.12); }
      .zrh-lb-panel.open { display: block; }
      .zrh-lb-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 8px; }
      .zrh-lb-tab { padding: 6px 4px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.14); background: rgba(30,41,59,0.75); color: #cbd5e1; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
      .zrh-lb-tab.active { background: linear-gradient(135deg,#0284c7,#2563eb); color: #fff; border-color: #7dd3fc; }
      .zrh-lb-list { display: flex; flex-direction: column; gap: 5px; max-height: 240px; overflow-y: auto; }
      .zrh-lb-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-radius: 9px; background: rgba(30,41,59,0.78); font-size: 0.82rem; }
      .zrh-lb-row.me { background: rgba(16,185,129,0.22); border: 1px solid #34d399; }
      .zrh-lb-pos { display: inline-block; width: 24px; font-weight: 800; color: #fde047; }
    `;
    document.head.appendChild(st);
  }

  async function fetchAndRenderLeaderboard() {
    isLoading = true;
    renderLeaderboard();
    if (window.BrainBoxCloud && typeof window.BrainBoxCloud.fetchLeaderboard === 'function') {
      const rows = await window.BrainBoxCloud.fetchLeaderboard(activePeriod);
      if (Array.isArray(rows)) liveRows = rows;
    }
    isLoading = false;
    renderLeaderboard();
  }

  window.refreshOnlineLeaderboard = fetchAndRenderLeaderboard;

  function renderLeaderboard() {
    injectLeaderboardStyles();
    const hub = document.getElementById('zeka-rank-hub');
    if (!hub) return;

    const questBtn = hub.querySelector('.zrh-quest-btn');
    if (questBtn && !hub.querySelector('.zrh-lb-btn')) {
      const lbBtn = document.createElement('button');
      lbBtn.type = 'button';
      lbBtn.className = 'zrh-lb-btn';
      lbBtn.textContent = '🏅 Sıralama';
      lbBtn.onclick = () => {
        const qBox = hub.querySelector('.zrh-quests');
        if (qBox) qBox.classList.remove('open');
        const pBox = hub.querySelector('.zrh-lb-panel');
        if (pBox) {
          const opening = !pBox.classList.contains('open');
          pBox.classList.toggle('open');
          if (opening) fetchAndRenderLeaderboard();
        }
      };
      questBtn.parentNode.insertBefore(lbBtn, questBtn);
    }

    let panel = hub.querySelector('.zrh-lb-panel');
    const wasOpen = panel && panel.classList.contains('open');
    if (!panel) {
      panel = document.createElement('div');
      panel.className = 'zrh-lb-panel';
      hub.appendChild(panel);
    }

    const medals = ['🥇', '🥈', '🥉'];
    let listHtml = '';

    if (isLoading && liveRows.length === 0) {
      listHtml = '<div style="text-align:center;padding:12px;color:#94a3b8;font-size:0.8rem;">⏳ Canlı sıralama yükleniyor...</div>';
    } else if (liveRows.length === 0) {
      listHtml = '<div style="text-align:center;padding:12px;color:#94a3b8;font-size:0.8rem;">Henüz skor yok. Bir oyun bitir, ilk sıraya yerleş!</div>';
    } else {
      listHtml = liveRows.slice(0, 10).map((row, idx) => `
        <div class="zrh-lb-row ${row.isMe ? 'me' : ''}">
          <div>
            <span class="zrh-lb-pos">${medals[idx] || (idx + 1) + '.'}</span>
            <strong>${row.name}</strong>
            <span style="font-size:0.74rem;color:#94a3b8;margin-left:4px;">${row.rank || ''}</span>
          </div>
          <span style="color:#fde047;font-weight:800;">${row.pts.toLocaleString('tr-TR')} P</span>
        </div>
      `).join('');

      const myIndex = liveRows.findIndex(r => r.isMe);
      if (myIndex >= 10) {
        const meRow = liveRows[myIndex];
        listHtml += `
          <div style="text-align:center;color:#64748b;font-size:0.75rem;margin:2px 0;">• • •</div>
          <div class="zrh-lb-row me">
            <div>
              <span class="zrh-lb-pos">${myIndex + 1}.</span>
              <strong>${meRow.name}</strong>
              <span style="font-size:0.74rem;color:#94a3b8;margin-left:4px;">${meRow.rank || ''}</span>
            </div>
            <span style="color:#fde047;font-weight:800;">${meRow.pts.toLocaleString('tr-TR')} P</span>
          </div>
        `;
      }
    }

    panel.className = 'zrh-lb-panel' + (wasOpen ? ' open' : '');
    panel.innerHTML = `
      <div class="zrh-lb-tabs">
        <button type="button" class="zrh-lb-tab ${activePeriod === 'daily' ? 'active' : ''}" data-p="daily">☀️ Günlük</button>
        <button type="button" class="zrh-lb-tab ${activePeriod === 'weekly' ? 'active' : ''}" data-p="weekly">📅 Haftalık</button>
        <button type="button" class="zrh-lb-tab ${activePeriod === 'monthly' ? 'active' : ''}" data-p="monthly">🗓️ Aylık</button>
        <button type="button" class="zrh-lb-tab ${activePeriod === 'all' ? 'active' : ''}" data-p="all">👑 Genel</button>
      </div>
      <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:6px;display:flex;justify-content:space-between;">
        <span>${getPeriodLabel(activePeriod)}</span>
        <span>🟢 Canlı Online</span>
      </div>
      <div class="zrh-lb-list">${listHtml}</div>
    `;

    panel.querySelectorAll('.zrh-lb-tab').forEach(btn => {
      btn.onclick = () => {
        activePeriod = btn.dataset.p;
        fetchAndRenderLeaderboard();
      };
    });
  }

  const observer = new MutationObserver(() => {
    const hub = document.getElementById('zeka-rank-hub');
    if (hub && !hub.querySelector('.zrh-lb-btn')) renderLeaderboard();
  });

  function boot() {
    renderLeaderboard();
    if (document.body) observer.observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
// ==================== PROFİL, PUAN & GÜNLÜK GÖREVLER ====================
(function initRankAndQuests() {
  const STORAGE_POINTS = 'zekaToplamPuan';
  const STORAGE_ALT_POINTS = 'zeka_toplam_puan';
  const STORAGE_QUESTS = 'zeka_gunluk_gorevler_v1';
  const STORAGE_PLAYER_NAME = 'zeka_oyuncu_adi';

  function getPlayerName() {
    return localStorage.getItem(STORAGE_PLAYER_NAME) || 'Oyuncu';
  }

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getPoints() {
    return Math.max(
      parseInt(localStorage.getItem(STORAGE_POINTS) || '0', 10),
      parseInt(localStorage.getItem(STORAGE_ALT_POINTS) || '0', 10)
    );
  }

  function setPoints(val) {
    const clean = Math.max(0, Math.floor(val));
    localStorage.setItem(STORAGE_POINTS, String(clean));
    localStorage.setItem(STORAGE_ALT_POINTS, String(clean));
  }

  function getRankInfo(pts) {
    let current = RANKS[0];
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (pts >= RANKS[i].min) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((pts - current.min) / (next.min - current.min)) * 100)) : 100;
    return { current, next, pct };
  }

  function loadDailyState() {
    const today = getTodayKey();
    let state = null;
    try { state = JSON.parse(localStorage.getItem(STORAGE_QUESTS) || 'null'); } catch (e) {}
    if (!state || state.date !== today) {
      state = { date: today, klasikWins: 0, wordLogicWins: 0, dailyPts: 0, claimed: { q1: false, q2: false, q3: false } };
      localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state));
    }
    if (typeof state.klasikWins !== 'number') state.klasikWins = 0;
    return state;
  }

  function addPoints(amount, sourceType) {
    if (!amount || amount <= 0) return;
    setPoints(getPoints() + amount);

    const state = loadDailyState();
    state.dailyPts += amount;
    if (sourceType !== 'quest') {
      const page = location.pathname.toLowerCase();
      if (page.includes('klasik') || sourceType === 'klasik') state.klasikWins += 1;
      if (page.includes('kelime') || sourceType === 'wordlogic') state.wordLogicWins += 1;
    }
    localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state));
    renderRankBar();

    if (window.BrainBoxCloud && typeof window.BrainBoxCloud.syncScore === 'function') {
      window.BrainBoxCloud.syncScore(amount);
    }
  }

  function claimQuest(qId, bonus) {
    const state = loadDailyState();
    if (state.claimed[qId]) return;
    const ok =
      (qId === 'q1' && state.klasikWins >= 1) ||
      (qId === 'q2' && state.wordLogicWins >= 1) ||
      (qId === 'q3' && state.dailyPts >= 700);
    if (!ok) return;
    state.claimed[qId] = true;
    localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state));
    addPoints(bonus, 'quest');
  }

  window.setZekaPlayerName = function () {
    const nextName = prompt('Oyuncu adınızı girin (Sıralamada görünecek):', getPlayerName());
    if (nextName && nextName.trim()) {
      localStorage.setItem(STORAGE_PLAYER_NAME, nextName.trim().slice(0, 18));
      renderRankBar();
      if (window.BrainBoxCloud && typeof window.BrainBoxCloud.syncScore === 'function') {
        window.BrainBoxCloud.syncScore(0);
      }
    }
  };

  window.ZekaSistemi = {
    puanGetir: getPoints,
        puanEkle: function (pts) {
      const params = new URLSearchParams(location.search || '');
      const qGame = String(params.get('oyun') || '').trim().toLowerCase();
      const file = (location.pathname.split('/').pop() || '').replace(/\.html?$/i, '').toLowerCase();
      const token = qGame || file;
      const klasikListe = [
        'klasik', '2048', 'o2048', 'mayin', 'sayitahmin', 'blok', 'bricks',
        'balon', 'bubbles', 'yilan', 'tetris', 'bounce', 'galaksi', 'dino', 'xox',
        'naravcisi', 'bozkarga', 'oklabirenti', 'susiralama', 'renkkoprusu',
        'tekcizgi', 'labirent'
      ];
      const kelimeMantikListe = [
        'kelime', 'anagram', 'anagramcaprazi', 'harfmerdiveni', 'cagrisim',
        'sifrelisoz', 'kelimeara', 'harfcarki', 'isimsehir', 'adamasmaca',
        'adam', 'hafiza', 'baloncuk-grup', 'baloncuk_grup', 'sudoku',
        'sifrekirma', 'sifre', 'hanoi', 'simon', 'refleks', 'isiklarisondur',
        'kaydirmalisayi', 'queens', 'sayiyolu', 'satranc', 'dama', 'tavla',
        'amiral', 'mangala', 'sos', 'patibahce', 'vidasomun', 'sevimlihuni',
        'kervanterazisi', 'ruzgargulu', 'yankiodasi', 'carpan', 'mahjong',
        'okpuzzle', 'matkare', 'sayiesles', 'nonogram', 'othello', 'tangram',
        'bilgicarki', 'futbol-halkasi', 'futbol_halkasi', 'milyonyolu',
        'plaka', 'harita', 'haritalar'
      ];
            let source = 'game';
      if (klasikListe.indexOf(token) !== -1 || file === 'klasik') {
        source = 'klasik';
      } else if (kelimeMantikListe.indexOf(token) !== -1 || file === 'kelime') {
        source = 'kelime';
      }
      addPoints(pts, source);

      if (source === 'klasik' || source === 'kelime') {
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i) || '';
            if (!/(quest|gorev|zeka|daily)/i.test(k)) continue;
            const raw = localStorage.getItem(k);
            if (!raw || raw.charAt(0) !== '{') continue;
            const obj = JSON.parse(raw);
            let changed = false;
            Object.keys(obj).forEach(function (prop) {
              if (source === 'klasik' && /klasik|classic/i.test(prop) && typeof obj[prop] === 'number' && obj[prop] < 1) {
                obj[prop] = 1;
                changed = true;
              }
              if (source === 'kelime' && /kelime|word|mantik|logic/i.test(prop) && typeof obj[prop] === 'number' && obj[prop] < 1) {
                obj[prop] = 1;
                changed = true;
              }
            });
            if (changed) {
              localStorage.setItem(k, JSON.stringify(obj));
            }
          }
        } catch (e) {}
      }
    },


    gorevTopla: claimQuest,
    sesCal: function () {
      if (window.OyunEfekt && typeof window.OyunEfekt.tikla === 'function') window.OyunEfekt.tikla();
    }
  };
  window.puanEkle = window.ZekaSistemi.puanEkle;

  function injectStyles() {
    if (document.getElementById('zeka-rank-style')) return;
    const st = document.createElement('style');
    st.id = 'zeka-rank-style';
    st.textContent =
      '#zeka-rank-hub{width:100%;max-width:680px;margin:0 auto 10px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.28);border-radius:14px;padding:10px 14px;color:#f8fafc;box-sizing:border-box;display:block !important;visibility:visible !important;opacity:1 !important;}' +
      '#zeka-rank-hub *{box-sizing:border-box;}' +
      '.zrh-top{display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;}' +
      '.zrh-rank{display:flex;align-items:center;gap:8px;font-weight:800;font-size:0.92rem;}' +
      '.zrh-badge{background:linear-gradient(135deg,#0284c7,#2563eb);padding:3px 10px;border-radius:999px;font-size:0.8rem;}' +
      '.zrh-pts{font-size:0.85rem;color:#fde047;font-weight:700;}' +
      '.zrh-quest-btn{background:rgba(245,158,11,0.2);border:1px solid #f59e0b;color:#fde68a;padding:5px 10px;border-radius:9px;font-size:0.8rem;font-weight:700;cursor:pointer;}' +
      '.zrh-bar-wrap{width:100%;height:6px;background:rgba(255,255,255,0.1);border-radius:999px;overflow:hidden;margin-top:8px;}' +
      '.zrh-bar-fill{height:100%;background:linear-gradient(90deg,#38bdf8,#22c55e);transition:width 0.35s ease;}' +
      '.zrh-quests{display:none;margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);flex-direction:column;gap:7px;}' +
      '.zrh-quests.open{display:flex;}' +
      '.zrh-q-item{display:flex;justify-content:space-between;align-items:center;gap:8px;background:rgba(30,41,59,0.8);padding:7px 10px;border-radius:10px;font-size:0.82rem;}' +
      '.zrh-claim{border:none;border-radius:8px;padding:5px 10px;font-weight:700;font-size:0.78rem;cursor:pointer;background:#334155;color:#94a3b8;}' +
      '.zrh-claim.ready{background:#16a34a;color:#fff;}' +
      '.zrh-claim.done{background:rgba(34,197,94,0.2);color:#86efac;cursor:default;}' +
      '#hub-target-quest-btn,#hub-rank-pill{display:inline-flex !important;visibility:visible !important;opacity:1 !important;}' +
      'html body:not(.bb-home-page) #zeka-rank-hub,' +
      'html body:not(.bb-home-page) #bb-left-weekly-stack,' +
      'html body:not(.bb-home-page) #hub-target-quest-btn,' +
      'html body:not(.bb-home-page) #hub-rank-pill,' +
      'html body:not(.bb-home-page) #zeka-theme-btn,' +
      'html body:not(.bb-home-page) #zeka-theme-menu{display:none !important;visibility:hidden !important;}';

    document.head.appendChild(st);
  }


    function isHomePage() {
    const p = (location.pathname || '').toLowerCase();
    return p === '' || p === '/' || p.endsWith('/index.html') || p === 'index.html';
  }

    function renderRankBar() {
    if (!isHomePage()) {
      const mevcut = document.getElementById('zeka-rank-hub');
      if (mevcut) mevcut.remove();
      return;
    }
    injectStyles();
    let hub = document.getElementById('zeka-rank-hub');
    const wasOpen = hub && hub.querySelector('.zrh-quests')?.classList.contains('open');
    const home = isHomePage();
    document.body.classList.toggle('bb-game-page', !home);
    document.body.classList.toggle('bb-home-page', home);
    if (!hub) {
      hub = document.createElement('div');
      hub.id = 'zeka-rank-hub';
      const nav = document.querySelector('.hub-nav');
      if (home && nav && nav.parentNode) nav.parentNode.insertBefore(hub, nav.nextSibling);
      else if (document.body) document.body.appendChild(hub);
    }


    const pts = getPoints();
    const { current, next, pct } = getRankInfo(pts);
    const state = loadDailyState();
    const quests = [
      { id: 'q1', text: `Klasik oyun tamamla (${Math.min(1, state.klasikWins)}/1)`, bonus: 100, ready: state.klasikWins >= 1, done: state.claimed.q1 },
      { id: 'q2', text: `Kelime veya Mantık oyunu çöz (${Math.min(1, state.wordLogicWins)}/1)`, bonus: 150, ready: state.wordLogicWins >= 1, done: state.claimed.q2 },
      { id: 'q3', text: `Bugün 700 puan topla (${Math.min(700, state.dailyPts)}/700)`, bonus: 200, ready: state.dailyPts >= 700, done: state.claimed.q3 }

    ];
    const readyCount = quests.filter(q => q.ready && !q.done).length;
    const nextText = next ? `Sonraki: ${next.icon} ${next.title} (${next.min.toLocaleString('tr-TR')})` : 'En Üst Rütbe!';

    hub.innerHTML =
      `<div class="zrh-top">` +
        `<div class="zrh-rank">` +
          `<button type="button" onclick="window.setZekaPlayerName()" title="İsmi Değiştir" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:#fff;padding:3px 9px;border-radius:8px;font-weight:700;font-size:0.82rem;cursor:pointer;">👤 ${getPlayerName()} ✏️</button>` +
          `<span class="zrh-badge">${current.icon} ${current.title}</span>` +
          `<span class="zrh-pts">🏆 ${pts.toLocaleString('tr-TR')} Puan</span>` +
        `</div>` +
        `<div style="display:flex;align-items:center;gap:8px;">` +
          `<span style="font-size:0.75rem;color:#94a3b8;">${nextText}</span>` +
          `<button type="button" class="zrh-quest-btn" onclick="document.querySelector('#zeka-rank-hub .zrh-quests').classList.toggle('open')">📋 Görevler ${readyCount > 0 ? '(' + readyCount + ' Ödül!)' : ''}</button>` +
        `</div>` +
      `</div>` +
      `<div class="zrh-bar-wrap"><div class="zrh-bar-fill" style="width:${pct}%"></div></div>` +
      `<div class="zrh-quests ${wasOpen ? 'open' : ''}">` +
        quests.map(q =>
          `<div class="zrh-q-item">` +
            `<span>${q.done ? '✅' : '🎯'} ${q.text}</span>` +
            `<button type="button" class="zrh-claim ${q.done ? 'done' : (q.ready ? 'ready' : '')}" ${q.done || !q.ready ? 'disabled' : ''} onclick="window.ZekaSistemi.gorevTopla('${q.id}', ${q.bonus})">${q.done ? 'Alındı' : '+' + q.bonus + ' Puan'}</button>` +
          `</div>`
        ).join('') +
      `</div>`;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', renderRankBar);
  else renderRankBar();
})();
// ==================== TEK MERKEZ ÜST MENÜ (ANA SAYFA + 5 SEKME + ?oyun=...) ====================
(function initUnifiedTopNav() {
  const st = document.createElement('style');
  st.id = 'unified-hub-nav-style';
  st.textContent =
    '.hub-nav{display:flex !important;align-items:center !important;justify-content:center !important;gap:7px !important;background:rgba(15,23,42,0.94) !important;padding:7px 10px !important;border-radius:999px !important;border:1px solid rgba(56,189,248,0.28) !important;box-shadow:0 8px 24px rgba(0,0,0,0.45) !important;margin:10px auto 12px auto !important;width:fit-content !important;max-width:96vw !important;flex-wrap:nowrap !important;}' +
    '.hub-nav a,.hub-nav .hub-link{display:inline-flex !important;flex-direction:row !important;align-items:center !important;justify-content:center !important;gap:5px !important;padding:7px 12px !important;border-radius:999px !important;text-decoration:none !important;font-weight:800 !important;font-size:0.82rem !important;white-space:nowrap !important;transition:all 0.2s ease !important;border:1.5px solid rgba(255,255,255,0.12) !important;background:rgba(30,41,59,0.65) !important;color:#e2e8f0 !important;min-height:auto !important;flex:unset !important;}' +
    '.hub-nav a.active,.hub-nav .hub-link.active{background:linear-gradient(135deg,#0284c7,#2563eb) !important;color:#fff !important;border-color:#7dd3fc !important;}' +
    '@media (max-width:520px){.hub-nav{display:grid !important;grid-template-columns:repeat(6,1fr) !important;width:96vw !important;max-width:96vw !important;gap:4px !important;padding:5px !important;border-radius:16px !important;}.hub-nav a,.hub-nav .hub-link{flex-direction:column !important;padding:6px 2px !important;font-size:0.66rem !important;gap:2px !important;border-radius:11px !important;}}';
  document.head.appendChild(st);

  function setupNav() {
    document.querySelectorAll('.hub-nav').forEach(nav => {
      const fourth = nav.querySelector('a:nth-child(4)');
      if (fourth && fourth.textContent.includes('Satranç')) {
        fourth.innerHTML = '<span class="nav-icon">🎯</span><span>Strateji</span>';
      }
      nav.querySelectorAll('a[href="index.html"], a[href="./index.html"], a[href="hafiza.html"]').forEach(a => {
        if (a.textContent.includes('Hafıza') || a.textContent.includes('Eşleştirme')) {
          a.setAttribute('href', 'hafiza.html');
          a.innerHTML = '<span class="nav-icon">🧠</span><span>Eşleştirme</span>';
          a.classList.toggle('active', location.pathname.toLowerCase().includes('hafiza.html'));
        }
      });
      if (!nav.querySelector('a[href="arena.html"]')) {
        const arenaA = document.createElement('a');
        arenaA.href = 'arena.html';
        arenaA.className = 'hub-link' + (location.pathname.toLowerCase().includes('arena.html') ? ' active' : '');
        arenaA.innerHTML = '<span class="nav-icon">🏆</span><span>Arena</span>';
        nav.appendChild(arenaA);
      }
      const hasHome = Array.from(nav.querySelectorAll('a')).some(a =>
        (a.getAttribute('href') || '').includes('index.html') || /ana\s*sayfa/i.test(a.textContent)
      );
      if (!hasHome) {
        const homeA = document.createElement('a');
        homeA.href = 'index.html';
        homeA.className = 'hub-link' + (bbIsHomePage() ? ' active' : '');
        homeA.innerHTML = '<span class="nav-icon">🏠</span><span>Ana Sayfa</span>';
        nav.insertBefore(homeA, nav.firstChild);
      }
    });
  }

  function autoSelectGame() {
    const target = (new URLSearchParams(window.location.search).get('oyun') || '').toLowerCase();
    if (!target) return;
    const map = {
      kelime: ['kelime avı', 'wordle'], wordle: ['kelime avı', 'wordle'],
      anagram: ['anagram'], sudoku: ['sudoku'], adam: ['adam asmaca'],
      sifre: ['şifre kırma'], hanoi: ['hanoi'], simon: ['simon'],
      '2048': ['2048'], mayin: ['mayın'], yilan: ['yılan', 'snake'],
      tetris: ['tetris'], galaksi: ['galaksi', 'uzay'], xox: ['xox', 'tic-tac'],
      queens: ['queens'], zip: ['sayı yolu', 'zip'], satranc: ['satranç'],
      dama: ['dama'], tavla: ['tavla'], amiral: ['amiral'],
      bounce: ['bounce'], dino: ['dinozor', 'dino']
    };
    const keys = map[target] || [target];
    for (const sel of document.querySelectorAll('select')) {
      const opt = Array.from(sel.options).find(o => {
        const txt = o.text.toLocaleLowerCase('tr-TR');
        const val = o.value.toLocaleLowerCase('tr-TR');
        return keys.some(k => txt.includes(k) || val.includes(k));
      });
      if (opt) {
        sel.value = opt.value;
        sel.dispatchEvent(new Event('change', { bubbles: true }));
        break;
      }
    }
  }

  window.addEventListener('keydown', function (e) {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
      e.stopImmediatePropagation();
    }
  }, true);

  window.addEventListener('DOMContentLoaded', () => {
    setupNav();
    setTimeout(setupNav, 300);
    setTimeout(autoSelectGame, 250);
    setTimeout(autoSelectGame, 650);
  });
})();
// ==================== CANLI GENEL SOHBET & ODA DAVET SİSTEMİ ====================
(function initGlobalLobbyChat() {
  const BAD_WORDS = ['küfür1', 'küfür2', 'aptal', 'salak', 'gerizekalı', 'oç', 'amk', 'aq', 'sik', 'piç'];
  let chatUnsub = null;
  let lastSentAt = 0;
  let latestMsgId = '';
  let lastSeenMsgId = localStorage.getItem('zeka_chat_last_seen_id') || '';

  function cleanText(str) {
    let out = String(str || '').trim().slice(0, 120);
    BAD_WORDS.forEach(w => {
      out = out.replace(new RegExp(w, 'gi'), '***');
    });
    return out;
  }

  function markChatAsReadAndScroll() {
    const box = document.getElementById('zeka-chat-msgs');
    const fabEl = document.getElementById('zeka-chat-fab');
    if (latestMsgId) {
      lastSeenMsgId = latestMsgId;
      localStorage.setItem('zeka_chat_last_seen_id', lastSeenMsgId);
    }
    localStorage.setItem('zeka_chat_last_seen_ts', String(Date.now()));
    if (fabEl) {
      fabEl.classList.remove('has-unread');
      fabEl.style.removeProperty('background');
      fabEl.style.removeProperty('animation');
      fabEl.innerHTML = '💬 <span>Sohbet</span>';
    }
    if (box) box.scrollTop = box.scrollHeight;
  }

  function injectChatUI() {
    if (document.getElementById('zeka-chat-fab')) return;
    const st = document.createElement('style');
    st.textContent =
      '#zeka-chat-fab{position:fixed;right:6px;top:42%;z-index:9990;height:30px;padding:0 10px;background:linear-gradient(135deg,rgba(2,132,199,0.9),rgba(37,99,235,0.9));color:#fff;border:1.5px solid #7dd3fc;border-radius:999px;font-weight:800;font-size:0.74rem;box-shadow:0 4px 14px rgba(2,132,199,0.45);cursor:grab;display:inline-flex;align-items:center;gap:4px;touch-action:none;user-select:none;white-space:nowrap;}' +
      '#zeka-chat-fab.dragging{cursor:grabbing;transform:scale(1.08);}' +
      '@keyframes zekaChatPulse{0%{transform:scale(1);box-shadow:0 0 0 0 rgba(244,63,94,0.9);}50%{transform:scale(1.1);box-shadow:0 0 18px 6px rgba(250,204,21,0.85);}100%{transform:scale(1);box-shadow:0 0 0 0 rgba(244,63,94,0);}}' +
      '#zeka-chat-fab.has-unread{background:linear-gradient(135deg,#f43f5e,#f59e0b) !important;border:1.5px solid #fef08a !important;animation:zekaChatPulse 1s infinite !important;}' +
      '#zeka-chat-drawer{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9991;width:340px;max-width:94vw;background:rgba(15,23,42,0.97);border:1.5px solid rgba(56,189,248,0.45);border-radius:16px;box-shadow:0 16px 40px rgba(0,0,0,0.75);display:none;flex-direction:column;overflow:hidden;backdrop-filter:blur(8px);}' +
      '#zeka-chat-drawer.open{display:flex;}' +
      '#zeka-chat-msgs{height:230px;overflow-y:auto;padding:10px;display:flex;flex-direction:column;gap:6px;font-size:0.82rem;}' +
      '.zchat-msg{background:rgba(30,41,59,0.88);padding:6px 9px;border-radius:10px;color:#f1f5f9;line-height:1.35;word-break:break-word;}' +
      '.zchat-msg.invite{background:rgba(16,185,129,0.2);border:1px solid #34d399;}';
    document.head.appendChild(st);

    const fab = document.createElement('button');
    fab.id = 'zeka-chat-fab';
    fab.type = 'button';
    fab.innerHTML = '💬 <span>Sohbet</span>';

    try {
      const savedPos = JSON.parse(localStorage.getItem('zeka_chat_fab_pos') || 'null');
      if (savedPos && typeof savedPos.top === 'number') {
        fab.style.top = Math.max(56, Math.min(window.innerHeight - 60, savedPos.top)) + 'px';
        fab.style[savedPos.side === 'left' ? 'left' : 'right'] = '6px';
        fab.style[savedPos.side === 'left' ? 'right' : 'left'] = 'auto';
      }
    } catch (e) {}

    const drawer = document.createElement('div');
    drawer.id = 'zeka-chat-drawer';
    drawer.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:rgba(30,41,59,0.95);border-bottom:1px solid rgba(255,255,255,0.1);">' +
        '<strong style="color:#38bdf8;font-size:0.88rem;">💬 Oyuncu Sohbeti & Oda Davet</strong>' +
        '<button id="zeka-chat-close" type="button" style="background:none;border:none;color:#94a3b8;font-size:1rem;cursor:pointer;">✖</button>' +
      '</div>' +
      '<div id="zeka-chat-msgs"><div style="color:#94a3b8;text-align:center;padding:16px;">Mesajlar yükleniyor...</div></div>' +
      '<div style="padding:7px 8px;background:rgba(15,23,42,0.95);border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-direction:column;gap:6px;">' +
        '<button id="zeka-chat-invite-btn" type="button" style="width:100%;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;padding:6px;border-radius:8px;font-weight:800;font-size:0.78rem;cursor:pointer;">📢 Aktif Oda Kodunu Sohbete Gönder</button>' +
        '<form id="zeka-chat-form" style="display:flex;gap:5px;">' +
          '<input id="zeka-chat-input" type="text" maxlength="120" placeholder="Mesaj yaz (örn: 4321 Arena gelin)..." style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:0.82rem;">' +
          '<button type="submit" style="background:#22c55e;color:#fff;border:none;padding:7px 11px;border-radius:8px;font-weight:800;cursor:pointer;">Gönder</button>' +
        '</form>' +
      '</div>';

    document.body.appendChild(fab);
    document.body.appendChild(drawer);

    let startX = 0, startY = 0, origLeft = 0, origTop = 0, moved = false, active = false;
    fab.addEventListener('pointerdown', (e) => {
      active = true; moved = false; startX = e.clientX; startY = e.clientY;
      const r = fab.getBoundingClientRect();
      origLeft = r.left; origTop = r.top;
      fab.classList.add('dragging');
      if (fab.setPointerCapture) fab.setPointerCapture(e.pointerId);
    });
    fab.addEventListener('pointermove', (e) => {
      if (!active) return;
      const dx = e.clientX - startX, dy = e.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (!moved) return;
      fab.style.left = Math.max(4, Math.min(window.innerWidth - 48, origLeft + dx)) + 'px';
      fab.style.right = 'auto';
      fab.style.top = Math.max(52, Math.min(window.innerHeight - 56, origTop + dy)) + 'px';
    });
    const endDrag = (e) => {
      if (!active) return;
      active = false;
      fab.classList.remove('dragging');
      if (fab.releasePointerCapture && e.pointerId !== undefined) {
        try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
      }
      if (moved) {
        const r = fab.getBoundingClientRect();
        const side = (r.left + r.width / 2) < window.innerWidth / 2 ? 'left' : 'right';
        fab.style[side] = '6px';
        fab.style[side === 'left' ? 'right' : 'left'] = 'auto';
        try { localStorage.setItem('zeka_chat_fab_pos', JSON.stringify({ side, top: Math.round(r.top) })); } catch (err) {}
      } else {
        const opening = !drawer.classList.contains('open');
        drawer.classList.toggle('open');
        if (opening) {
          startListeningChat();
          requestAnimationFrame(markChatAsReadAndScroll);
          setTimeout(markChatAsReadAndScroll, 220);
        }
      }
    };
    fab.addEventListener('pointerup', endDrag);
    fab.addEventListener('pointercancel', endDrag);

    document.getElementById('zeka-chat-close').onclick = () => drawer.classList.remove('open');
    document.getElementById('zeka-chat-form').onsubmit = async (e) => {
      e.preventDefault();
      const inp = document.getElementById('zeka-chat-input');
      if (!inp.value || !inp.value.trim()) return;
      const raw = inp.value;
      inp.value = '';
      await sendChatMessage(raw, false);
    };
    document.getElementById('zeka-chat-invite-btn').onclick = async () => {
      const match = (document.body.innerText || '').match(/Oda Kodu:\s*([A-Z0-9]{4})/i);
      const code = match ? match[1] : prompt('Paylaşmak istediğiniz 4 haneli Oda Kodunu girin:');
      if (!code || !code.trim()) return;
      const p = location.pathname;
      const pageName = p.includes('arena') ? '🏆 Bilgi Arena' : p.includes('satranc') ? '🎯 Strateji' : p.includes('klasik') ? '🎮 XOX' : '🧠 Hafıza';
      await sendChatMessage(`🚀 ${code.trim().toUpperCase()} nolu ${pageName} odasına rakip bekleniyor!`, true);
    };
  }
  async function getRefs() {
    const base = 'https://' + ['www', 'gstatic', 'com'].join('.') + '/firebasejs/10.12.2/';
    const { getApps } = await import(base + 'firebase-app.js');
    const fs = await import(base + 'firebase-firestore.js');
    if (!getApps().length) return null;
    return { db: fs.getFirestore(getApps()[0]), fs };
  }

  async function sendChatMessage(rawText, isInvite) {
    if (Date.now() - lastSentAt < 2000) return;
    const text = cleanText(rawText);
    if (!text) return;
    lastSentAt = Date.now();
    try {
      const refObj = await getRefs();
      if (!refObj) return;
      const { db, fs } = refObj;
      const sender = (localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu').slice(0, 20);
      await fs.addDoc(fs.collection(db, 'global_chat'), {
        sender,
        text,
        isInvite: Boolean(isInvite),
        createdAt: Date.now()
      });
    } catch (e) {}
  }

  async function startListeningChat() {
    if (chatUnsub) return;
    try {
      const refObj = await getRefs();
      if (!refObj) return;
      const { db, fs } = refObj;
      const q = fs.query(fs.collection(db, 'global_chat'), fs.orderBy('createdAt', 'desc'), fs.limit(25));
      chatUnsub = fs.onSnapshot(q, (snap) => {
        const box = document.getElementById('zeka-chat-msgs');
        if (!box) return;
        const list = [];
        snap.forEach(d => list.push({ id: d.id, ...d.data() }));
        list.reverse();
        if (!list.length) {
          box.innerHTML = '<div style="color:#94a3b8;text-align:center;padding:16px;">Henüz mesaj yok. İlk mesajı sen yaz! 👋</div>';
          return;
        }

        const myName = (localStorage.getItem('zeka_oyuncu_adi') || '').trim();
        const hidden = JSON.parse(localStorage.getItem('zeka_hidden_chat_ids') || '[]');
        box.innerHTML = list.filter(m => !hidden.includes(m.id)).map(m => {
          const s = String(m.sender || 'Oyuncu').replace(/</g, '&lt;');
          const t = String(m.text || '').replace(/</g, '&lt;');
          const isOwn = myName && m.sender === myName;
          return (
            '<div class="zchat-msg ' + (m.isInvite ? 'invite' : '') + '" style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">' +
              '<div><strong style="color:#38bdf8;">' + s + ':</strong> <span>' + t + '</span></div>' +
              (!isOwn ? '<button type="button" data-hide-msg="' + m.id + '" title="Mesajı Gizle / Şikayet Et" style="background:none;border:none;color:#94a3b8;font-size:0.78rem;cursor:pointer;padding:0 2px;flex-shrink:0;">🚫</button>' : '') +
            '</div>'
          );
        }).join('');

        box.querySelectorAll('button[data-hide-msg]').forEach(btn => {
          btn.onclick = async () => {
            const msgId = btn.getAttribute('data-hide-msg');
            if (!confirm('Bu mesajı gizlemek ve bildirmek istiyor musunuz?')) return;
            const cur = JSON.parse(localStorage.getItem('zeka_hidden_chat_ids') || '[]');
            if (!cur.includes(msgId)) cur.push(msgId);
            localStorage.setItem('zeka_hidden_chat_ids', JSON.stringify(cur.slice(-100)));
            const row = btn.closest('.zchat-msg');
            const msgText = row ? row.innerText.replace('🚫', '').trim() : '';
            if (row) row.remove();
            try {
              await fs.addDoc(fs.collection(db, 'sikayetler'), {
                mesajId: msgId,
                mesajIcerik: msgText.slice(0, 200),
                bildiren: myName || 'Oyuncu',
                tarih: new Date().toLocaleString('tr-TR'),
                createdAt: Date.now()
              });
            } catch (e) {}
          };
        });

        const last = list[list.length - 1];
        latestMsgId = last.id;
        const drawerEl = document.getElementById('zeka-chat-drawer');
        const fabEl = document.getElementById('zeka-chat-fab');
        const open = drawerEl && drawerEl.classList.contains('open');
        const seenTs = parseInt(localStorage.getItem('zeka_chat_last_seen_ts') || '0', 10);
        if (open || (myName && last.sender === myName) || !lastSeenMsgId || (seenTs > 0 && Number(last.createdAt || 0) <= seenTs)) {
          lastSeenMsgId = latestMsgId;
          localStorage.setItem('zeka_chat_last_seen_id', lastSeenMsgId);
          if (open) requestAnimationFrame(markChatAsReadAndScroll);
        } else if (latestMsgId !== lastSeenMsgId && fabEl && !fabEl.classList.contains('has-unread')) {
          fabEl.classList.add('has-unread');
          fabEl.innerHTML = '🔴 <span>Yeni Mesaj!</span>';
        }
      });
    } catch (e) {}
  }

  function boot() {
    injectChatUI();
    const waitFb = setInterval(() => {
      if (chatUnsub) clearInterval(waitFb);
      else startListeningChat();
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
// ==================== MERKEZİ OYUN KURALLARI & KULLANIM KILAVUZU ====================
(function initGameGuides() {
  const GUIDES = {
    hafiza: {
      title: '🧠 Hafıza (Eşleşme) Oyunları',
      rules: [
        'Kart Eşleştirme: Kapalı kartlardan ikisini açarak aynı görsele sahip çiftleri en az hamlede bulun.',
        '20 Farklı Tema: Ülke bayrakları, hayvanlar, uzay, sporlar ve daha fazlasıyla 12, 16 veya 24 kartlık tahtalarda oynayın.',
        'Oyun Modları: Tek Kişilik, Zamana Karşı, 2 Kişilik (1v1) veya Botlara karşı yarışabilirsiniz.'
      ]
    },
    kelime: {
      title: '🔤 Kelime & Mantık Oyunları Rehberi',
      rules: [
        'Kelime Avı (Wordle): 5-6 harfli gizli kelimeyi tahmin edin. Yeşil doğru yer, sarı yanlış yer demektir.',
        'Anagram & Adam Asmaca: Karışık harflerden kelime türetin veya ipucuna göre harf seçin.',
        'Şifre Kırma, Simon Says, Hanoi & Queens/Zip: İpuçlarını izleyerek sırayı veya bölge yerleşimini tamamlayın.'
      ]
    },
    klasik: {
      title: '🎮 Klasik & Arcade Oyunları Rehberi',
      rules: [
        '2048 & Mayın Tarlası: Aynı sayıları birleştirip 2048’e ulaşın; komşu sayılara bakarak tuzaklara bayrak koyun.',
        'Sudoku, XOX, Yılan, Tetris, Galaksi & Dino: Klasik kurallarla en yüksek skora ulaşın.'
      ]
    },
    satranc: {
      title: '🎯 Strateji & Masa Oyunları Rehberi',
      rules: [
        'Satranç, Türk Daması, Tavla & Amiral Battı: Tek kişilik, yapay zeka veya 4 haneli oda koduyla Online 1v1 oynayın.'
      ]
    },
    arena: {
      title: '🏆 Bilgi Yarışması Arenası',
      rules: [
        '5 oyuncunun aynı anda katıldığı 10 soruluk düellodur. Maç başına 1 kez 50:50 jokeri vardır.',
        'Ödüller: 1. olan +150, 2. olan +100, 3. olan +60 Zeka Puanı kazanır.'
      ]
    },
    sos: {
      title: '⭕ Geniş Ekran SOS (10x10 - 22x22)',
      rules: [
        'Sıranızda "S" veya "O" koyarak yatay, dikey veya çapraz "SOS" oluşturun; her SOS ekstra hamle verir.'
      ]
    },
    isimsehir: {
      title: '📓 İsim Şehir Hayvan Ülke',
      rules: [
        'Seçilen harfle başlayan İsim, 81 İl, Hayvan, Bitki, Eşya, Ülke ve Meslek yazıp süre dolmadan kontrol edin.',
        'Aynı doğru cevap 5, farklı doğru cevap 10 puan kazandırır.'
      ]
    },
    mangala: {
      title: '🪵 Türk Mangalası',
      rules: [
        'Seçtiğiniz kuyudaki taşları saat yönünün tersine birer birer dağıtın. Son taş hazinenize gelirse tekrar oynarsınız.'
      ]
    },
    plaka: {
      title: '🚘 Plaka & İlçe Bilgi Yarışması',
      rules: [
        'Plaka → İl, İl → Plaka veya İlçe → İl modlarında 10 saniye içinde %50 ve Çift Cevap jokerleriyle yarışın.'
      ]
    },
    harita: {
      title: '🗺️ Gerçek Siyasi Harita Oyunu',
      rules: [
        'Turuncu sınırlarla işaretlenen il veya ülkeyi 12 saniyede tahmin edin; +, − ve ⟲ ile yakınlaşın.'
      ]
     },
    yeniBulmacalar: {
      title: '🧩 Yeni Zeka & Bulmaca Oyunları',
      rules: [
        'Çarpan Toplam, Matkare, Bozkarga Mahjong, Sayı Eşleştir, Ok Labirenti, Ok Bulmacası, Su Sıralama, Renk Köprüsü, Kelime Arama, Harf Çarkı, Bozkarga Uçuşu ve Kim Daha Hızlı?',
        'Nonogram: Satır ve sütun başlarındaki sayılara göre kareleri doldur; boş kareleri ✕ ile işaretle.',
        'Reversi (Othello): Rakip taşlarını kendi siyah taşlarının arasına sıkıştırarak çevir ve oyunu önde bitir.',
        'Tek Çizgi Yolu: Başlangıç noktasından tek çizgiyle tüm açık karelerden birer kez geçerek bölümü tamamla.',
        'Labirentten Kaçış: Kaydırarak veya yön tuşlarıyla sarı topu duvarlara takılmadan yeşil çıkışa ulaştır.',
        'Pati Bahçesi: 8×8, 9×9 ve 10×10 renkli bölgelere çapraz dahil komşu olmayacak şekilde birer sevimli hayvan yerleştir.',
        'Vida ve Somun: Üstteki renkli somunları boş veya üst rengi aynı olan vidalara taşıyarak her vidada 4 aynı rengi topla.',
        'Sevimli Huni: Çayırdaki sevimli hayvanları alttaki dar oluğa düşür ve art arda gelen 2 aynı karakteri eşleştir.',
      'Kervan Terazisi: Ağırlık taşlarını sol ve sağ kefeye dağıtarak istenen tam ağırlık farkını yakala.',
      'Rüzgâr Gülü: Körük yönlerini ayarlayıp toplam rüzgârla kâğıt tekneyi kayalara değmeden iskeleye ulaştır.',
      'Yankı Odası: Taş bırakıp yankı halkasıyla duvarları gör, ardından başlangıçtan yeşil kapıya güvenli yolu çiz.',
        'Tangram: Geometrik parçaları seçip döndürerek hedef silüetin tamamını boşluksuz doldur.'
      ]
    }
  };

  function getGuideKey() {
    const p = location.pathname.toLowerCase();
    if (p.includes('sos')) return 'sos';
    if (p.includes('isimsehir')) return 'isimsehir';
    if (p.includes('mangala')) return 'mangala';
    if (p.includes('plaka')) return 'plaka';
    if (p.includes('harita')) return 'harita';
    if (p.includes('kelime')) return 'kelime';
    if (p.includes('klasik')) return 'klasik';
    if (p.includes('satranc')) return 'satranc';
    if (p.includes('arena')) return 'arena';
    if (/(carpan|bozkarga|mahjong|oklabirenti|okpuzzle|matkare|kelimeara|sayiesles|susiralama|harfcarki|renkkoprusu|hizliduel)/.test(p)) {
      return 'yeniBulmacalar';
    }
    return 'hafiza';
  }

  function showPrivacyPolicyModal() {
    const old = document.getElementById('hub-privacy-modal');
    if (old) old.remove();
    const modal = document.createElement('div');
    modal.id = 'hub-privacy-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100006;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:20px 16px;max-width:500px;width:100%;max-height:82vh;display:flex;flex-direction:column;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px;">' +
          '<h3 style="color:#facc15;font-size:1.1rem;font-weight:900;margin:0;">🔒 Gizlilik Politikası & Kullanım Koşulları</h3>' +
          '<button id="close-privacy-modal" type="button" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer;">✖ Kapat</button>' +
        '</div>' +
        '<div style="overflow-y:auto;text-align:left;color:#cbd5e1;font-size:0.82rem;line-height:1.55;">' +
          '<p style="margin-bottom:8px;"><strong>1. Toplanan Veriler:</strong> Yalnızca belirlediğiniz takma ad, anonim cihaz kimliği, oyun puanları ve sıralama verileri HTTPS üzerinden işlenir.</p>' +
          '<p style="margin-bottom:8px;"><strong>2. Yerel Depolama:</strong> Ses/titreşim tercihleri, 7 günlük giriş serisi, rütbeler, bölüm ilerlemesi ve sohbet engelleme listesi cihazınızda saklanır.</p>' +
          '<p style="margin-bottom:8px;"><strong>3. Çevrimiçi Odalar ve Kısa Mesaj:</strong> Online 1v1, Arena ve Maskeli Düello odaları bulutta tutulur. Maskeli Düello mesajları en fazla 80 karakterdir ve filtrelenir; <strong>Şikâyet Et</strong> bildirimi kaydeder, <strong>Sohbette Engelle</strong> yalnızca oyun içi sohbeti kapatır.</p>' +
          '<p style="margin-bottom:8px;"><strong>4. Soru Hata Bildirimi:</strong> Hata Bildir seçildiğinde oyun adı, soru metni ve hata nedeni kalite iyileştirmesi için iletilir.</p>' +
          '<p style="margin:0;color:#94a3b8;font-size:0.76rem;">Sürüm: 1.9 • Tüm hakları saklıdır. • <a href="gizlilik.html" style="color:#38bdf8;font-weight:700;">Tam Gizlilik Politikası</a></p>' +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    document.getElementById('close-privacy-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }
  window.showHubPrivacyModal = showPrivacyPolicyModal;
  function showAllGuidesModal() {
    const old = document.getElementById('all-guides-modal');
    if (old) old.remove();
    const sections = Object.values(GUIDES).map(g =>
      '<div style="background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.28);border-radius:12px;padding:12px;margin-bottom:10px;">' +
        '<div style="font-weight:800;color:#38bdf8;font-size:0.95rem;margin-bottom:6px;">' + g.title + '</div>' +
        '<ul style="margin:0;padding-left:18px;color:#e2e8f0;font-size:0.82rem;line-height:1.55;">' +
          g.rules.map(r => '<li style="margin-bottom:4px;">' + r + '</li>').join('') +
        '</ul>' +
      '</div>'
    ).join('');
    const modal = document.createElement('div');
    modal.id = 'all-guides-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:2147483646;display:flex;align-items:center;justify-content:center;padding:14px;';
    modal.innerHTML =
      '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:18px;max-width:540px;width:100%;max-height:85vh;display:flex;flex-direction:column;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<h2 style="color:#facc15;font-size:1.1rem;font-weight:900;margin:0;">📚 Tüm Oyunlar Kullanım Kılavuzu</h2>' +
          '<button id="close-guide-modal" type="button" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer;">✖ Kapat</button>' +
        '</div>' +
        '<div style="overflow-y:auto;text-align:left;">' + sections + '</div>' +
      '</div>';
    document.body.appendChild(modal);
    document.getElementById('close-guide-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }

  window.addEventListener('DOMContentLoaded', () => {
    let box = document.getElementById('game-guide-footer');
    if (!box) {
      box = document.createElement('div');
      box.id = 'game-guide-footer';
      box.style.cssText = 'order:11;width:100%;max-width:540px;margin:14px auto 10px;padding:0 6px;';
      document.body.appendChild(box);
    }
    const cur = GUIDES[getGuideKey()];
    let soundOn = localStorage.getItem('hub_sound_enabled') !== 'false';
    let vibOn = localStorage.getItem('hub_vib_enabled') !== 'false';

    box.innerHTML =
      '<details style="background:rgba(15,23,42,0.88);border:1px solid rgba(56,189,248,0.35);border-radius:14px;padding:10px 14px;color:#f8fafc;text-align:left;">' +
        '<summary style="cursor:pointer;font-weight:800;font-size:0.9rem;color:#38bdf8;list-style:none;display:flex;justify-content:space-between;">' +
          '<span>📖 Nasıl Oynanır & Oyun Kuralları</span><span>Aç / Kapat ▾</span>' +
        '</summary>' +
        '<div style="margin-top:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.1);">' +
          '<div style="font-weight:800;color:#fde047;font-size:0.88rem;margin-bottom:6px;">' + cur.title + '</div>' +
          '<ul style="margin:0 0 10px;padding-left:18px;color:#cbd5e1;font-size:0.82rem;line-height:1.5;">' +
            cur.rules.map(r => '<li>' + r + '</li>').join('') +
          '</ul>' +
          '<button id="open-full-guide-btn" type="button" style="width:100%;background:linear-gradient(135deg,#0284c7,#2563eb);color:#fff;border:none;padding:9px;border-radius:10px;font-weight:800;font-size:0.82rem;cursor:pointer;">📚 Tüm Oyunların Kullanım Kılavuzunu Göster</button>' +
        '</div>' +
      '</details>' +
      '<div id="hub-unified-settings-bar" style="display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:6px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:7px;margin-top:8px;">' +
        '<button id="unified-sound-btn" type="button" style="background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">' + (soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı') + '</button>' +
        '<button id="unified-vib-btn" type="button" style="background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">' + (vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı') + '</button>' +
        '<button id="unified-privacy-btn" type="button" style="background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.4);color:#7dd3fc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">🔒 Gizlilik Politikası</button>' +
      '</div>';

    document.getElementById('open-full-guide-btn').onclick = showAllGuidesModal;
    document.getElementById('unified-privacy-btn').onclick = showPrivacyPolicyModal;
    document.getElementById('unified-sound-btn').onclick = function () {
      soundOn = !soundOn;
      localStorage.setItem('hub_sound_enabled', String(soundOn));
      this.textContent = soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
      if (soundOn && window.OyunEfekt && window.OyunEfekt.tikla) window.OyunEfekt.tikla();
    };
    document.getElementById('unified-vib-btn').onclick = function () {
      vibOn = !vibOn;
      localStorage.setItem('hub_vib_enabled', String(vibOn));
      this.textContent = vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı';
      if (vibOn && navigator.vibrate) navigator.vibrate(50);
    };
  });
})();
// ==================== MOBİL DENEYİM PAKETİ (SES, TİTREŞİM, OFFLINE, GERİ TUŞU) ====================
(function initMobileExperiencePack() {
  function applyAudioPatches() {
    if (window.OyunEfekt && !window.OyunEfekt._origPatched) {
      window.OyunEfekt._origPatched = true;
      ['tikla', 'basari', 'hata', 'kazan', 'kart'].forEach(m => {
        if (typeof window.OyunEfekt[m] === 'function') {
          const origFn = window.OyunEfekt[m].bind(window.OyunEfekt);
          window.OyunEfekt[m] = function (...args) {
            if (localStorage.getItem('hub_sound_enabled') === 'false') return;
            return origFn(...args);
          };
        }
      });
    }

        if (navigator.vibrate && !navigator._vibPatched) {
      navigator._vibPatched = true;
      const origVibrate = navigator.vibrate.bind(navigator);
      let userInteracted = false;
      const unlockVib = function () { userInteracted = true; };
      window.addEventListener('pointerdown', unlockVib, { once: true, passive: true });
      window.addEventListener('keydown', unlockVib, { once: true, passive: true });
      navigator.vibrate = function (pattern) {
        if (localStorage.getItem('hub_vib_enabled') === 'false') return false;
        const active = navigator.userActivation ? navigator.userActivation.hasBeenActive : userInteracted;
        if (!active && !userInteracted) return false;
        try { return origVibrate(pattern); } catch (e) { return false; }
      };
    }


    window.hubTitresim = function (pattern = 40) {
      if (navigator.vibrate) navigator.vibrate(pattern);
    };
  }
    if (document.head && !document.querySelector('link[rel*="icon"]')) {
      const fav = document.createElement('link');
      fav.rel = 'icon';
      fav.type = 'image/svg+xml';
            const svgNs = 'http://' + ['www', 'w3', 'org'].join('.') + '/2000/svg';
      fav.href = 'data:image/svg+xml,' + encodeURIComponent(
        '<svg xmlns="' + svgNs + '" viewBox="0 0 64 64">' +
        '<rect width="64" height="64" rx="16" fill="#071120"/>' +
        '<rect x="5" y="5" width="54" height="54" rx="14" fill="none" stroke="#38bdf8" stroke-width="3.5"/>' +
        '<path d="M32 13c-9.4 0-17 7.3-17 16.4 0 5.8 3 10.7 7.8 13.7 1.3.8 2.2 2.2 2.2 3.8V49h14v-2.1c0-1.6.9-3 2.2-3.8 4.8-3 7.8-7.9 7.8-13.7C49 20.3 41.4 13 32 13z" fill="#facc15" fill-opacity="0.2" stroke="#facc15" stroke-width="3.2" stroke-linejoin="round"/>' +
        '<path d="M32 18v22M26 24c-3 0-4.5 2-4.5 4.2 0 1.9 1.4 3.4 3.3 3.7M38 24c3 0 4.5 2 4.5 4.2 0 1.9-1.4 3.4-3.3 3.7M25 34.5c2 1.8 4.5 2.5 7 2.5s5-.7 7-2.5" fill="none" stroke="#38bdf8" stroke-width="2.6" stroke-linecap="round"/>' +
        '<rect x="26" y="51" width="12" height="3.5" rx="1.7" fill="#f8fafc"/>' +
        '</svg>'
      );

      document.head.appendChild(fav);
    }

  function setupNetworkBanner() {
    if (document.getElementById('hub-network-banner')) return;
    const banner = document.createElement('div');
    banner.id = 'hub-network-banner';
    banner.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100002;text-align:center;font-size:0.8rem;font-weight:800;padding:6px 12px;transition:transform 0.3s ease;transform:translateY(-100%);';
    document.body.appendChild(banner);

    function updateStatus(initial) {
      if (!navigator.onLine) {
        banner.style.background = '#b91c1c';
        banner.style.color = '#fff';
        banner.textContent = '📡 Çevrimdışı Moddasınız — Botlara karşı oynamaya devam edebilirsiniz.';
        banner.style.transform = 'translateY(0)';
      } else if (!initial) {
        banner.style.background = '#15803d';
        banner.style.color = '#fff';
        banner.textContent = '🟢 İnternet Bağlantısı Yenilendi!';
        banner.style.transform = 'translateY(0)';
        setTimeout(() => {
          if (navigator.onLine) banner.style.transform = 'translateY(-100%)';
        }, 2800);
      }
    }

    window.addEventListener('offline', () => updateStatus(false));
    window.addEventListener('online', () => updateStatus(false));
    updateStatus(true);
  }

  function setupBackButtonGuard() {
    if (window.__hubBackGuardInstalled) return;
    window.__hubBackGuardInstalled = true;

    const handleBack = () => {
      const chatDrawer = document.getElementById('zeka-chat-drawer');
      if (chatDrawer && chatDrawer.classList.contains('open')) {
        chatDrawer.classList.remove('open');
        return;
      }
      const privacyModal = document.getElementById('hub-privacy-modal');
      if (privacyModal) { privacyModal.remove(); return; }

      const themeMenu = document.getElementById('zeka-theme-menu');
      if (themeMenu && themeMenu.style.display === 'flex') {
        themeMenu.style.display = 'none';
        return;
      }

      const existing = document.getElementById('hub-exit-modal');
      if (existing) { existing.remove(); return; }

      const isHome = bbIsHomePage();
      const modal = document.createElement('div');
      modal.id = 'hub-exit-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.9);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
      modal.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:22px 18px;max-width:330px;width:100%;text-align:center;">' +
          '<div style="font-size:2.6rem;margin-bottom:6px;">🚪</div>' +
          '<h3 style="color:#f8fafc;font-size:1.15rem;font-weight:900;margin-bottom:6px;">' + (isHome ? 'Uygulamadan Çıkmak İstiyor Musunuz?' : 'Oyundan Çıkmak İstiyor Musunuz?') + '</h3>' +
          '<p style="color:#94a3b8;font-size:0.84rem;margin-bottom:16px;">' + (isHome ? 'Zeka Oyunları Merkezi\'nden ayrılmak üzeresiniz.' : 'Ana menüye dönerseniz mevcut tur puanınız sıfırlanır.') + '</p>' +
          '<div style="display:flex;gap:10px;">' +
            '<button id="hub-stay-btn" type="button" style="flex:1.2;padding:11px;border-radius:11px;border:none;background:#22c55e;color:#0f172a;font-weight:900;cursor:pointer;">🎮 Oyuna Dön</button>' +
            '<button id="hub-leave-btn" type="button" style="flex:0.8;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,0.2);background:#334155;color:#e2e8f0;font-weight:800;cursor:pointer;">' + (isHome ? 'Çıkış Yap' : 'Ana Menü') + '</button>' +
          '</div>' +
        '</div>';
      (document.body || document.documentElement).appendChild(modal);

      document.getElementById('hub-stay-btn').onclick = () => {
        modal.remove();
        window.history.pushState({ hubGuard: true }, '', window.location.href);
      };
      document.getElementById('hub-leave-btn').onclick = () => {
        modal.remove();
        if (!isHome) {
          window.location.href = 'index.html';
          return;
        }
        const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
        if (capApp && typeof capApp.exitApp === 'function') capApp.exitApp();
        else if (navigator.app && typeof navigator.app.exitApp === 'function') navigator.app.exitApp();
        else window.history.go(-2);
      };
    };

    let tries = 0;
    const capTimer = setInterval(() => {
      tries++;
      const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (capApp && typeof capApp.addListener === 'function') {
        clearInterval(capTimer);
        capApp.addListener('backButton', handleBack);
      } else if (tries > 25) {
        clearInterval(capTimer);
      }
    }, 250);

    setTimeout(() => {
      window.history.pushState({ hubGuard: true }, '', window.location.href);
    }, 450);
    window.addEventListener('popstate', handleBack);
  }

  setupBackButtonGuard();
  window.addEventListener('DOMContentLoaded', () => {
    applyAudioPatches();
    setupNetworkBanner();
    setTimeout(applyAudioPatches, 500);
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();
// ==================== CANLI ÇEVRİMİÇİ SAYACI & ONLİNE EMOJİ TEPKİLERİ ====================
(function initLivePresenceAndReactions() {
  async function startPresence() {
    for (let i = 0; i < 20; i++) {
      if (window.db) break;
      await new Promise(r => setTimeout(r, 250));
    }
    if (!window.db) return;

     let deviceUid = localStorage.getItem('bb_player_uid');
    if (!deviceUid) {
      deviceUid = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem('bb_player_uid', deviceUid);
    }

    try {
      const modUrl = 'https://' + ['www', 'gstatic', 'com'].join('.') + '/firebasejs/10.12.2/firebase-firestore.js';
      const { doc, setDoc, collection, query, where, onSnapshot } = await import(modUrl);
      const myRef = doc(window.db, 'online_presence', deviceUid);

      const ping = () => {
        if (navigator.onLine) {
          setDoc(myRef, { uid: deviceUid, lastSeen: Date.now() }, { merge: true }).catch(() => {});
        }
      };
      ping();
      const hb = setInterval(ping, 45000);
      window.addEventListener('beforeunload', () => {
        clearInterval(hb);
      });


      const q = query(collection(window.db, 'online_presence'), where('lastSeen', '>=', Date.now() - 120000));
      onSnapshot(q, (snap) => {
        const count = Math.max(1, snap.size);
        const pill = document.querySelector('.arena-live-pill');
        if (pill) pill.innerHTML = '<span class="arena-pulse-dot"></span> 5 KİŞİLİK ARENA • 🟢 ' + count + ' Aktif';

        let badge = document.getElementById('hub-global-online-badge');
        if (!badge) {
          badge = document.createElement('div');
          badge.id = 'hub-global-online-badge';
          badge.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:99990;background:rgba(15,23,42,0.9);border:1px solid rgba(74,222,128,0.4);color:#4ade80;padding:5px 10px;border-radius:999px;font-size:0.75rem;font-weight:800;';
          document.body.appendChild(badge);
        }
        badge.textContent = '🟢 ' + count + ' Çevrimiçi';
      }, () => {});
    } catch (e) {}
  }

  const REACTIONS = [
    { label: '👏 Tebrikler', text: '👏 Tebrikler!' },
    { label: '⚡ Hızlısın', text: '⚡ Çok Hızlısın!' },
    { label: '😅 Şanslıydın', text: '😅 Şanslıydın!' },
    { label: '🔥 Efsane', text: '🔥 Efsane Hamle!' },
    { label: '🤝 İyi Oyun', text: '🤝 İyi Oyundu!' }
  ];
  let lastReactId = '';
  let cooldown = false;

  function showToast(sender, text) {
    const old = document.getElementById('hub-global-toast');
    if (old) old.remove();
    const toast = document.createElement('div');
    toast.id = 'hub-global-toast';
    toast.style.cssText = 'position:fixed;top:15%;left:50%;transform:translateX(-50%);background:#0f172a;border:2px solid #facc15;color:#fff;padding:9px 18px;border-radius:999px;font-size:0.9rem;font-weight:900;z-index:100015;pointer-events:none;white-space:nowrap;';
    toast.innerHTML = '<span style="color:#38bdf8;">' + sender + ':</span> ' + text;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2400);
  }

  function detectRoom() {
    const g = window._activeOnlineRoomId || window.currentRoomId || window.activeRoomCode || sessionStorage.getItem('active_online_room');
    if (g) return String(g).trim().toUpperCase();
    const match = (document.body.innerText || '').toUpperCase().match(/(?:ODA\s*KODU|ODA|ROOM)[\s:]*([A-Z0-9]{4,8})/);
    return match ? match[1] : null;
  }

  async function initEmojiBar() {
    if (bbIsHomePage() || location.pathname.toLowerCase().includes('arena')) return;
    const footer = document.getElementById('game-guide-footer');
    if (!footer || document.getElementById('hub-universal-emoji-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'hub-universal-emoji-bar';
    bar.style.cssText = 'display:flex;justify-content:center;gap:5px;flex-wrap:wrap;background:rgba(15,23,42,0.88);border:1px solid rgba(250,204,21,0.3);border-radius:12px;padding:7px;margin:8px auto;width:100%;max-width:560px;order:10;';
    bar.innerHTML = REACTIONS.map(r =>
      '<button type="button" class="hub-uni-react" data-text="' + r.text + '" style="background:#1e293b;border:1px solid rgba(148,163,184,0.35);color:#f8fafc;padding:5px 9px;border-radius:999px;font-size:0.74rem;font-weight:800;cursor:pointer;">' + r.label + '</button>'
    ).join('');
    footer.parentNode.insertBefore(bar, footer);

    const mySession = sessionStorage.getItem('hub_live_uid') || ('u_' + Math.random().toString(36).slice(2, 8));
    bar.querySelectorAll('.hub-uni-react').forEach(btn => {
      btn.onclick = async () => {
        if (cooldown) return;
        cooldown = true;
        setTimeout(() => { cooldown = false; }, 2000);
        const sender = (localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu').trim();
        showToast(sender, btn.dataset.text);
        const room = detectRoom();
        if (room && window.db && window.fbSetDoc && window.fbDoc) {
          const reactId = mySession + '_' + Date.now();
          lastReactId = reactId;
          await window.fbSetDoc(window.fbDoc(window.db, 'online_presence', 'react_' + room), {
            id: reactId, senderUid: mySession, senderName: sender, text: btn.dataset.text, ts: Date.now()
          }).catch(() => {});
        }
      };
    });

    for (let i = 0; i < 20; i++) {
      if (window.db) break;
      await new Promise(r => setTimeout(r, 250));
    }
    if (!window.db) return;

    try {
      const modUrl = 'https://' + ['www', 'gstatic', 'com'].join('.') + '/firebasejs/10.12.2/firebase-firestore.js';
      const fb = await import(modUrl);
      window.fbDoc = fb.doc;
      window.fbSetDoc = fb.setDoc;
      let watched = null;
      let unsub = null;
      setInterval(() => {
        const room = detectRoom();
        if (room && room !== watched) {
          watched = room;
          if (unsub) unsub();
          unsub = fb.onSnapshot(fb.doc(window.db, 'online_presence', 'react_' + room), (snap) => {
            if (!snap.exists()) return;
            const d = snap.data();
            if (d.id && d.id !== lastReactId) {
              lastReactId = d.id;
              if (d.senderUid !== mySession && (Date.now() - (d.ts || 0) < 12000)) {
                showToast(d.senderName, d.text);
              }
            }
          }, () => {});
        }
      }, 1500);
    } catch (e) {}
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(startPresence, 350);
    setTimeout(initEmojiBar, 400);
  });
})();
// ==================== 6 BULMACA OYUNU İÇİN MERKEZİ BÖLÜM & ZAFER SİSTEMİ ====================
window.BozkargaBolumSistemi = (function () {
  function acBolumSecici(opts) {
    const old = document.getElementById('bk-level-modal');
    if (old) old.remove();

    const maxUnlocked = parseInt(localStorage.getItem(opts.storageKey + '_max') || String(opts.currentLevel), 10);
    let gridHtml = '';
    for (let i = 1; i <= opts.maxLevel; i++) {
      const ok = i <= maxUnlocked;
      const bg = i === opts.currentLevel ? '#0284c7' : i < maxUnlocked ? 'rgba(34,197,94,0.22)' : ok ? '#1e293b' : 'rgba(15,23,42,0.5)';
      gridHtml +=
        '<button type="button" data-lvl="' + i + '" ' + (!ok ? 'disabled' : '') +
        ' style="aspect-ratio:1/1;border-radius:10px;border:1px solid #475569;background:' + bg + ';color:#fff;font-weight:900;font-size:0.82rem;cursor:' + (ok ? 'pointer' : 'not-allowed') + ';">' +
        (ok ? i : '🔒') +
        '</button>';
    }

    const modal = document.createElement('div');
    modal.id = 'bk-level-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100030;display:flex;align-items:center;justify-content:center;padding:16px;';
    modal.innerHTML =
      '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:18px;max-width:400px;width:100%;max-height:82vh;display:flex;flex-direction:column;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
          '<h3 style="color:#38bdf8;font-size:1rem;font-weight:900;margin:0;">📋 Bölüm Seçin (1 - ' + opts.maxLevel + ')</h3>' +
          '<button type="button" id="bk-lvl-close" style="background:#334155;border:none;color:#fff;width:30px;height:30px;border-radius:8px;font-weight:900;cursor:pointer;">✕</button>' +
        '</div>' +
        '<div style="overflow-y:auto;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:4px;">' +
          gridHtml +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    document.getElementById('bk-lvl-close').onclick = () => modal.remove();
    modal.querySelectorAll('button[data-lvl]').forEach(btn => {
      btn.onclick = () => {
        modal.remove();
        opts.onSelectLevel(parseInt(btn.dataset.lvl, 10));
      };
    });
  }

  function guncelle(opts) {
    const prevMax = parseInt(localStorage.getItem(opts.storageKey + '_max') || '1', 10);
    const maxUnlocked = Math.max(prevMax, opts.currentLevel);
    localStorage.setItem(opts.storageKey + '_max', String(maxUnlocked));
    const lvlEl = document.getElementById(opts.levelElId);
    if (lvlEl) {
      lvlEl.style.cursor = 'pointer';
      lvlEl.innerHTML = 'Bölüm: ' + opts.currentLevel + ' / ' + opts.maxLevel + ' ▾';
      lvlEl.onclick = () => acBolumSecici(opts);
    }
  }

  function bolumBitti(opts) {
    const nextLvl = opts.currentLevel < opts.maxLevel ? opts.currentLevel + 1 : 1;
    const prevMax = parseInt(localStorage.getItem(opts.storageKey + '_max') || '1', 10);
    if (nextLvl > prevMax) localStorage.setItem(opts.storageKey + '_max', String(nextLvl));
    if (window.ZekaSistemi && opts.points) window.ZekaSistemi.puanEkle(opts.points);
    if (window.OyunEfekt) window.OyunEfekt.basari();

    const old = document.getElementById('bk-win-modal');
    if (old) old.remove();

    const modal = document.createElement('div');
    modal.id = 'bk-win-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100035;display:flex;align-items:center;justify-content:center;padding:16px;';
    modal.innerHTML =
      '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #22c55e;border-radius:22px;padding:24px 18px;max-width:350px;width:100%;text-align:center;">' +
        '<div style="font-size:3rem;margin-bottom:6px;">🏆</div>' +
        '<h3 style="color:#4ade80;font-size:1.25rem;font-weight:900;margin-bottom:6px;">Bölüm ' + opts.currentLevel + ' Tamamlandı!</h3>' +
        '<p style="color:#e2e8f0;font-size:0.9rem;margin-bottom:16px;">' + opts.title + ' • <strong style="color:#facc15;">+' + opts.points + ' Puan</strong></p>' +
        '<button type="button" id="bk-next-lvl-btn" style="width:100%;padding:12px;border-radius:12px;border:none;background:#22c55e;color:#0f172a;font-weight:900;cursor:pointer;">▶️ Sonraki Bölüm (' + nextLvl + ')</button>' +
      '</div>';

    document.body.appendChild(modal);
    document.getElementById('bk-next-lvl-btn').onclick = () => {
      modal.remove();
      opts.onNextLevel(nextLvl);
    };
  }

  return { guncelle, bolumBitti, acBolumSecici };
})();
// ==================== ANA SAYFA GERİ BİLDİRİM & GİZLİLİK ŞERİDİ ====================
(function initHomeFooterFeedback() {
  window.addEventListener('DOMContentLoaded', () => {
    if (!bbIsHomePage() || document.getElementById('zeka-footer-feedback')) return;
    const footer = document.createElement('div');
    footer.id = 'zeka-footer-feedback';
    footer.style.cssText = 'order:9999 !important;width:100%;max-width:560px;margin:16px auto 26px;padding:12px;border-radius:16px;background:rgba(15,23,42,0.88);border:1px solid #334155;display:flex;gap:10px;font-size:0.78rem;';
    footer.innerHTML =
      '<button type="button" id="btn-zeka-feedback" style="flex:1;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#7dd3fc;padding:9px 12px;border-radius:10px;font-weight:800;cursor:pointer;">📩 Görüş & Öneri Bildir</button>' +
      '<button type="button" id="btn-zeka-privacy" style="flex:1;background:rgba(148,163,184,0.14);border:1px solid #475569;color:#cbd5e1;padding:9px 12px;border-radius:10px;font-weight:800;cursor:pointer;">🔒 Gizlilik Politikası</button>';
    document.body.appendChild(footer);

    document.getElementById('btn-zeka-privacy').onclick = () => {
      if (typeof window.showHubPrivacyModal === 'function') window.showHubPrivacyModal();
      else window.location.href = 'gizlilik.html';
    };
    document.getElementById('btn-zeka-feedback').onclick = async () => {
      const msg = prompt('Uygulama hakkındaki görüş, hata veya oyun önerinizi yazın:');
      if (!msg || !msg.trim()) return;
      try {
        const base = 'https://' + ['www', 'gstatic', 'com'].join('.') + '/firebasejs/10.12.2/';
        const { getApps } = await import(base + 'firebase-app.js');
        const fs = await import(base + 'firebase-firestore.js');
        const apps = getApps();
        if (apps.length) {
          const sender = (localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu').slice(0, 20);
          await fs.addDoc(fs.collection(fs.getFirestore(apps.at(0)), 'oneriler'), {
            gonderen: sender,
            mesaj: msg.trim().slice(0, 400),
            tarih: new Date().toLocaleString('tr-TR'),
            createdAt: Date.now()
          });
        }
      } catch (e) {}
      alert('🙏 Teşekkür ederiz! Geri bildiriminiz iletildi.');
    };
  });
})();

// ==================== ÇOKLU TEMA SEÇİCİ (SADECE ANA SAYFA) ====================
(function initThemeSwitcher() {
  const THEME_KEY = 'zeka_secili_tema_v1';
  const THEMES = {
    gece:    { name: '🌌 Gece Mavisi',   bg: '#0f172a', panel: '#1e293b', accent: '#38bdf8', text: '#f8fafc' },
    orman:   { name: '🌲 Zümrüt Orman',  bg: '#061c14', panel: '#0d2e22', accent: '#34d399', text: '#ecfdf5' },
    mor:     { name: '🔮 Kraliyet Moru', bg: '#160b28', panel: '#251342', accent: '#c084fc', text: '#faf5ff' },
    gokyuzu: { name: '🩵 Açık Gökyüzü',  bg: '#e0f2fe', panel: '#ffffff', accent: '#0284c7', text: '#0c4a6e' },
    krem:    { name: '📜 Sıcak Krem',    bg: '#fef9c3', panel: '#fffbeb', accent: '#d97706', text: '#451a03' },
    gunduz:  { name: '☀️ Saf Aydınlık',  bg: '#f8fafc', panel: '#ffffff', accent: '#2563eb', text: '#0f172a' }
  };

  function applyTheme(id) {
    const t = THEMES[id] || THEMES.gece;
    localStorage.setItem(THEME_KEY, id in THEMES ? id : 'gece');
    document.documentElement.style.setProperty('--bg', t.bg);
    document.documentElement.style.setProperty('--panel', t.panel);
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--text', t.text);
    let st = document.getElementById('zeka-dynamic-theme-style');
    if (!st) {
      st = document.createElement('style');
      st.id = 'zeka-dynamic-theme-style';
      document.head.appendChild(st);
    }
    st.textContent = 'body{background:' + t.bg + ' !important;color:' + t.text + ' !important;}';
    const btn = document.getElementById('zeka-theme-btn');
    if (btn) btn.innerHTML = '🎨 <span>' + (t.name.split(' ').at(1) || 'Tema') + '</span>';
  }

  const saved = localStorage.getItem(THEME_KEY);
  if (saved && THEMES[saved]) applyTheme(saved);

  window.addEventListener('DOMContentLoaded', () => {
    if (!bbIsHomePage() || document.getElementById('zeka-theme-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'zeka-theme-btn';
    btn.type = 'button';
    btn.style.cssText = 'position:fixed;left:10px;bottom:82px;z-index:9995;height:32px;padding:0 12px;border-radius:999px;border:1.5px solid #38bdf8;background:rgba(15,23,42,0.95);color:#f8fafc;font-weight:800;font-size:0.76rem;cursor:pointer;';

    const menu = document.createElement('div');
    menu.id = 'zeka-theme-menu';
    menu.style.cssText = 'position:fixed;left:10px;bottom:120px;z-index:9996;background:rgba(15,23,42,0.98);border:1.5px solid #38bdf8;border-radius:14px;padding:8px;display:none;flex-direction:column;gap:5px;min-width:175px;';

    Object.entries(THEMES).forEach(([id, info]) => {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.textContent = info.name;
      opt.style.cssText = 'text-align:left;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,255,255,0.12);background:' + info.bg + ';color:' + info.text + ';font-weight:800;font-size:0.8rem;cursor:pointer;';
      opt.onclick = () => { applyTheme(id); menu.style.display = 'none'; };
      menu.appendChild(opt);
    });

    btn.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
    };
    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && e.target !== btn) menu.style.display = 'none';
    });

    document.body.appendChild(btn);
    document.body.appendChild(menu);
    applyTheme(localStorage.getItem(THEME_KEY) || 'gece');
  });
})();

// ==================== UZAKTAN SÜRÜM KONTROLÜ & GÜNLÜK DUYURU ====================
(function initRemoteConfigModals() {
  const CURRENT_APP_VERSION = 10;
  const PLAY_STORE_URL = 'https://play.' + ['google', 'com'].join('.') + '/store/apps/details?id=com.bozkarga.hafizaoyunu';

  async function runChecks() {
    try {
      const base = 'https://' + ['www', 'gstatic', 'com'].join('.') + '/firebasejs/10.12.2/';
      const { getApps } = await import(base + 'firebase-app.js');
      const fs = await import(base + 'firebase-firestore.js');
      const apps = getApps();
      if (!apps.length) return;
      const snap = await fs.getDoc(fs.doc(fs.getFirestore(apps.at(0)), 'ayarlar', 'yayindaki_oyunlar'));
      if (!snap.exists()) return;
      const data = snap.data() || {};

      const isApp = Boolean(window.Capacitor) || location.search.includes('testupdate=1');
      if (isApp && Number(data.son_surum || 0) > CURRENT_APP_VERSION && !document.getElementById('zeka-update-modal')) {
        const m = document.createElement('div');
        m.id = 'zeka-update-modal';
        m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100009;display:flex;align-items:center;justify-content:center;padding:16px;';
        m.innerHTML =
          '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:20px;max-width:340px;width:100%;text-align:center;">' +
            '<div style="font-size:2.6rem;">🚀</div>' +
            '<h3 style="color:#facc15;margin:6px 0;">Yeni Güncelleme Hazır!</h3>' +
            '<p style="color:#cbd5e1;font-size:0.85rem;margin-bottom:14px;">' + (data.guncelleme_notu || 'Yeni özellikler ve iyileştirmeler yayında!') + '</p>' +
            '<a href="' + PLAY_STORE_URL + '" target="_blank" style="display:block;padding:11px;border-radius:12px;background:#22c55e;color:#0f172a;font-weight:900;text-decoration:none;margin-bottom:8px;">📲 Play Store\'dan Güncelle</a>' +
            '<button id="zeka-update-later" type="button" style="width:100%;padding:8px;border-radius:10px;border:1px solid #475569;background:transparent;color:#94a3b8;cursor:pointer;">Daha Sonra</button>' +
          '</div>';
        document.body.appendChild(m);
        document.getElementById('zeka-update-later').onclick = () => m.remove();
        return;
      }

      const today = new Date().toLocaleDateString('en-CA');
      if (data.duyuru_aktif === true && data.duyuru_metin && localStorage.getItem('bb_duyuru_gun') !== today && !document.getElementById('bb-daily-modal')) {
        const dModal = document.createElement('div');
        dModal.id = 'bb-daily-modal';
        dModal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;';
        dModal.innerHTML =
          '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #facc15;border-radius:20px;padding:20px;max-width:350px;width:100%;text-align:center;color:#f8fafc;">' +
            '<div style="font-size:2.4rem;">📣</div>' +
            '<h3 style="color:#facc15;margin:6px 0;">' + (data.duyuru_baslik || '📢 Günün Duyurusu') + '</h3>' +
            '<p style="color:#e2e8f0;font-size:0.86rem;line-height:1.45;margin-bottom:14px;white-space:pre-line;">' + data.duyuru_metin + '</p>' +
            '<button id="bb-duyuru-ok" type="button" style="width:100%;padding:11px;border-radius:12px;border:none;background:#facc15;color:#0f172a;font-weight:900;cursor:pointer;">✅ Anladım, Kapat</button>' +
          '</div>';
        document.body.appendChild(dModal);
        document.getElementById('bb-duyuru-ok').onclick = () => {
          localStorage.setItem('bb_duyuru_gun', today);
          dModal.remove();
        };
      }
    } catch (e) {}
  }

  setTimeout(runChecks, 2400);
})();
(function initWeeklyHubWidgets() {
    const LEAGUES = [
    { name: 'Bronz Lig', icon: '🥉', min: 0 },
    { name: 'Gümüş Lig', icon: '🥈', min: 1000 },
    { name: 'Altın Lig', icon: '🥇', min: 6000 },
    { name: 'Elmas Lig', icon: '💠', min: 15000 },
    { name: 'Haftanın Efsanesi', icon: '👑', min: 30000 }
  ];


  function getWeekKey() {
    const now = new Date();
    const d = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    const weekNo = Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
    return d.getUTCFullYear() + '-W' + String(weekNo).padStart(2, '0');
  }

  function getWeeklyPts() {
    const wkKey = 'bb_weekly_pts_' + getWeekKey();
    const saved = parseInt(localStorage.getItem(wkKey) || '', 10);
    if (!Number.isNaN(saved)) return saved;
    return parseInt(localStorage.getItem('zekaToplamPuan') || localStorage.getItem('zeka_toplam_puan') || '0', 10) || 0;
  }

  function getLeague(pts) {
    let cur = LEAGUES[0], next = null;
    for (let i = 0; i < LEAGUES.length; i++) {
      if (pts >= LEAGUES[i].min) {
        cur = LEAGUES[i];
        next = LEAGUES[i + 1] || null;
      }
    }
    return { cur, next };
  }

  function loadWeeklyClaims() {
    try {
      return JSON.parse(localStorage.getItem('bb_weekly_claims_' + getWeekKey()) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveWeeklyClaims(obj) {
    localStorage.setItem('bb_weekly_claims_' + getWeekKey(), JSON.stringify(obj));
  }

  window.bbOpenLeagueModal = function () {
    const old = document.getElementById('bb-league-modal');
    if (old) old.remove();
    const pts = getWeeklyPts();
    const { cur, next } = getLeague(pts);
    const remTxt = next
      ? 'Sonraki Lig (' + next.name + '): ' + (next.min - pts).toLocaleString('tr-TR') + ' P kaldı'
      : 'En üst haftalık ligdesin!';

    const rows = LEAGUES.map(l => {
      const active = l.name === cur.name;
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:11px;' +
        'border:1px solid ' + (active ? '#38bdf8' : '#334155') + ';background:' + (active ? 'rgba(56,189,248,0.16)' : 'rgba(15,23,42,0.55)') + ';">' +
          '<span style="font-weight:800;font-size:0.86rem;color:' + (active ? '#38bdf8' : '#e2e8f0') + ';">' + l.icon + ' ' + l.name + '</span>' +
          '<span style="font-weight:700;font-size:0.82rem;color:#94a3b8;">' + l.min.toLocaleString('tr-TR') + ' P</span>' +
        '</div>'
      );
    }).join('');

    const m = document.createElement('div');
    m.id = 'bb-league-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:100040;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML =
      '<div style="width:100%;max-width:360px;background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:18px;text-align:center;color:#f8fafc;">' +
        '<div style="font-size:2.4rem;">' + cur.icon + '</div>' +
        '<h3 style="color:#38bdf8;font-size:1.15rem;margin:4px 0;">' + cur.name + '</h3>' +
        '<div style="font-size:0.82rem;color:#cbd5e1;">Bu Haftaki Lig Puanınız: <b>' + pts.toLocaleString('tr-TR') + ' P</b></div>' +
        '<div style="font-size:0.78rem;color:#facc15;margin:3px 0 6px;">' + remTxt + '</div>' +
        '<div style="font-size:0.72rem;color:#94a3b8;margin-bottom:12px;">⌛ Her Pazar 00:00\'da yeni hafta başlar</div>' +
        '<div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px;">' + rows + '</div>' +
        '<button type="button" id="bb-league-ok" style="width:100%;padding:10px;border:none;border-radius:11px;background:#38bdf8;color:#0f172a;font-weight:900;cursor:pointer;">Tamam</button>' +
      '</div>';
    document.body.appendChild(m);
    document.getElementById('bb-league-ok').onclick = () => m.remove();
  };
  window.bbOpenWeeklyQuestsModal = function () {
    const old = document.getElementById('bb-wquest-modal');
    if (old) old.remove();
    const claims = loadWeeklyClaims();
    const items = [
      { id: 'arena1', icon: '🏆', title: 'Arena Şampiyonu', desc: 'Bilgi Yarışması Arenası\'nda 1. ol', done: Boolean(claims.arena1 || localStorage.getItem('bb_wq_arena1')), pts: 200 },
      { id: 'strat1', icon: '♟️', title: 'Strateji Ustası', desc: 'Strateji oyunlarında (Satranç/Dama/Tavla) maç kazan', done: Boolean(claims.strat1 || localStorage.getItem('bb_wq_strat1')), pts: 150 },
      { id: 'amiral1', icon: '🚢', title: 'Amiral Avcısı', desc: 'Amiral Battı\'da tüm rakip gemileri batır', done: Boolean(claims.amiral1 || localStorage.getItem('bb_wq_amiral1')), pts: 150 },
      { id: 'hafiza1', icon: '🧠', title: 'Keskin Hafıza', desc: 'Hafıza (Eşleşme) oyununda bir tur tamamla', done: Boolean(claims.hafiza1 || localStorage.getItem('bb_wq_hafiza1')), pts: 120 }
    ];

    const listHtml = items.map(q => {
      const taken = Boolean(claims[q.id]);
      const status = taken
        ? '<span style="color:#4ade80;font-weight:800;font-size:0.78rem;">✅ Alındı</span>'
        : q.done
          ? '<button type="button" data-wq="' + q.id + '" data-pts="' + q.pts + '" style="border:none;border-radius:8px;padding:5px 9px;background:#22c55e;color:#0f172a;font-weight:900;font-size:0.75rem;cursor:pointer;">+' + q.pts + ' P Al</button>'
          : '<span style="color:#94a3b8;font-weight:700;font-size:0.76rem;">Devam Ediyor</span>';
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-radius:11px;text-align:left;' +
        'border:1px solid ' + (taken ? '#22c55e' : '#334155') + ';background:rgba(15,23,42,0.6);">' +
          '<div><div style="font-weight:800;font-size:0.84rem;color:#f8fafc;">' + q.icon + ' ' + q.title + '</div>' +
          '<div style="font-size:0.73rem;color:#94a3b8;margin-top:2px;">' + q.desc + '</div></div>' +
          '<div style="white-space:nowrap;">' + status + '</div>' +
        '</div>'
      );
    }).join('');

    const m = document.createElement('div');
    m.id = 'bb-wquest-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:100040;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML =
      '<div style="width:100%;max-width:360px;background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #f59e0b;border-radius:20px;padding:18px;text-align:center;color:#f8fafc;">' +
        '<h3 style="color:#facc15;font-size:1.1rem;margin-bottom:4px;">🎯 Haftalık Hedef Görevler</h3>' +
        '<div style="font-size:0.74rem;color:#cbd5e1;margin-bottom:12px;">Her Pazar 00:00\'da yenilenir — görevleri tamamla, bonus puan kap!</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">' + listHtml + '</div>' +
        '<button type="button" id="bb-wq-close" style="width:100%;padding:10px;border:none;border-radius:11px;background:#334155;color:#f8fafc;font-weight:800;cursor:pointer;">Kapat</button>' +
      '</div>';
    document.body.appendChild(m);
    document.getElementById('bb-wq-close').onclick = () => m.remove();
    m.querySelectorAll('button[data-wq]').forEach(b => {
      b.onclick = () => {
        const c = loadWeeklyClaims();
        c[b.dataset.wq] = true;
        saveWeeklyClaims(c);
        if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(Number(b.dataset.pts) || 100);
        window.bbOpenWeeklyQuestsModal();
      };
    });
  };

  function mountButtons() {
    if (document.getElementById('hub-target-quest-btn') && document.getElementById('hub-rank-pill')) return;
    const pts = getWeeklyPts();
    const { cur } = getLeague(pts);

    const wrap = document.createElement('div');
    wrap.id = 'bb-left-weekly-stack';
    wrap.style.cssText = 'width:100%;max-width:560px;margin:6px auto 10px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;order:98;';

    const qBtn = document.createElement('button');
    qBtn.id = 'hub-target-quest-btn';
    qBtn.type = 'button';
    qBtn.textContent = '🎯 Haftalık Hedef';
    qBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;border:1.5px solid #f59e0b;background:rgba(15,23,42,0.94);color:#facc15;font-weight:800;font-size:0.78rem;cursor:pointer;';
    qBtn.onclick = window.bbOpenWeeklyQuestsModal;

    const rBtn = document.createElement('button');
    rBtn.id = 'hub-rank-pill';
    rBtn.type = 'button';
    rBtn.textContent = cur.icon + ' ' + cur.name + ' (' + pts + ' P)';
    rBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;border:1.5px solid #38bdf8;background:rgba(15,23,42,0.94);color:#38bdf8;font-weight:800;font-size:0.78rem;cursor:pointer;';
    rBtn.onclick = window.bbOpenLeagueModal;

    wrap.appendChild(qBtn);
    wrap.appendChild(rBtn);

    const themeBtn = document.getElementById('zeka-theme-btn');
    if (themeBtn && themeBtn.parentNode) {
      themeBtn.parentNode.insertBefore(wrap, themeBtn.nextSibling);
    } else if (document.body) {
      document.body.appendChild(wrap);
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountButtons);
  else mountButtons();
})();
(function enforceHomeOnlyWidgets() {
  const path = (location.pathname || '').toLowerCase();
  const isHome = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';

  const oldStyle = document.getElementById('bb-home-only-rules');
  if (oldStyle) oldStyle.remove();

  const st = document.createElement('style');
  st.id = 'bb-home-only-rules';
  if (!isHome) {
    st.textContent =
      '#zeka-rank-hub,#bb-left-weekly-stack,#hub-target-quest-btn,' +
      '#hub-rank-pill,#zeka-theme-btn,#zeka-theme-menu{display:none !important;visibility:hidden !important;}';
    document.head.appendChild(st);
    return;
  }
  document.head.appendChild(st);

  function mountHomeWeekly() {
    if (document.getElementById('hub-target-quest-btn') && document.getElementById('hub-rank-pill')) return;
    const pts = parseInt(localStorage.getItem('zekaToplamPuan') || localStorage.getItem('zeka_toplam_puan') || '0', 10) || 0;
    const ligler = Array.of(
      { name: 'Bronz Lig', icon: '🥉', min: 0 },
      { name: 'Gümüş Lig', icon: '🥈', min: 1000 },
      { name: 'Altın Lig', icon: '🥇', min: 6000 },
      { name: 'Elmas Lig', icon: '💠', min: 15000 },
      { name: 'Haftanın Efsanesi', icon: '👑', min: 30000 }
    );
    let cur = ligler[0];
    ligler.forEach(function (l) { if (pts >= l.min) cur = l; });

    const wrap = document.createElement('div');
    wrap.id = 'bb-left-weekly-stack';
    wrap.style.cssText = 'width:100%;max-width:560px;margin:8px auto 12px;display:flex;flex-direction:column;align-items:flex-start;gap:7px;order:98;';

    const qBtn = document.createElement('button');
    qBtn.id = 'hub-target-quest-btn';
    qBtn.type = 'button';
    qBtn.textContent = '🎯 Haftalık Hedef';
    qBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;border:1.5px solid #f59e0b;background:rgba(15,23,42,0.94);color:#facc15;font-weight:800;font-size:0.78rem;cursor:pointer;';
    qBtn.onclick = function () {
      if (typeof window.bbOpenWeeklyQuestsModal === 'function') window.bbOpenWeeklyQuestsModal();
    };

    const rBtn = document.createElement('button');
    rBtn.id = 'hub-rank-pill';
    rBtn.type = 'button';
    rBtn.textContent = cur.icon + ' ' + cur.name + ' (' + pts + ' P)';
    rBtn.style.cssText = 'display:inline-flex;align-items:center;gap:5px;padding:7px 13px;border-radius:999px;border:1.5px solid #38bdf8;background:rgba(15,23,42,0.94);color:#38bdf8;font-weight:800;font-size:0.78rem;cursor:pointer;';
    rBtn.onclick = function () {
      if (typeof window.bbOpenLeagueModal === 'function') window.bbOpenLeagueModal();
    };

    wrap.appendChild(qBtn);
    wrap.appendChild(rBtn);
    const themeBtn = document.getElementById('zeka-theme-btn');
    if (themeBtn && themeBtn.parentNode) themeBtn.parentNode.insertBefore(wrap, themeBtn.nextSibling);
    else if (document.body) document.body.appendChild(wrap);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountHomeWeekly);
  else mountHomeWeekly();
})();
(function dockWeeklyUnderTheme() {
  const path = (location.pathname || '').toLowerCase();
  const isHome = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';
  if (!isHome) return;

  function place() {
    const stack = document.getElementById('bb-left-weekly-stack');
    const themeBtn = document.getElementById('zeka-theme-btn');
    if (!stack || !themeBtn) return;

    const rect = themeBtn.getBoundingClientRect();
    if (!rect.width && !rect.height) return;

    const bottomGap = Math.max(12, Math.round(window.innerHeight - rect.top + 8));
    stack.style.position = 'fixed';
    stack.style.left = Math.max(10, Math.round(rect.left)) + 'px';
    stack.style.bottom = bottomGap + 'px';
    stack.style.width = 'auto';
    stack.style.maxWidth = 'none';
    stack.style.margin = '0';
    stack.style.zIndex = '9995';
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(place, 80));
  } else {
    setTimeout(place, 80);
  }
  window.addEventListener('resize', place);
})();
(function fixThemeButtonLabel() {
  const SABIT_ETIKET = '☀️🌙 Tema Seçimi';

  function uygula() {
    const btn = document.getElementById('zeka-theme-btn');
    if (!btn) return;
    if (btn.textContent.trim() !== SABIT_ETIKET) {
      btn.textContent = SABIT_ETIKET;
    }
    if (!btn.dataset.bbLabelLocked) {
      btn.dataset.bbLabelLocked = '1';
      const obs = new MutationObserver(() => {
        if (btn.textContent.trim() !== SABIT_ETIKET) {
          btn.textContent = SABIT_ETIKET;
        }
      });
      obs.observe(btn, { childList: true, characterData: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => setTimeout(uygula, 60));
  } else {
    setTimeout(uygula, 60);
  }
})();
(function initHomeLeftPanelToggle() {
  const path = (location.pathname || '').toLowerCase();
  const isHome = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';
  if (!isHome) return;

  const KEY = 'bb_home_left_hidden_v1';
  const st = document.createElement('style');
  st.textContent =
    'body.bb-left-hidden #zeka-theme-btn,' +
    'body.bb-left-hidden #zeka-theme-menu,' +
    'body.bb-left-hidden #bb-left-weekly-stack{display:none !important;}';
  document.head.appendChild(st);

  function mount() {
    if (document.getElementById('bb-left-toggle-btn')) return;
    const hidden = localStorage.getItem(KEY) === '1';
    document.body.classList.toggle('bb-left-hidden', hidden);

    const btn = document.createElement('button');
    btn.id = 'bb-left-toggle-btn';
    btn.type = 'button';
    btn.style.cssText =
      'position:fixed;left:10px;bottom:10px;z-index:9998;padding:6px 10px;' +
      'border-radius:999px;border:1px solid #475569;background:rgba(15,23,42,0.92);' +
      'color:#e2e8f0;font-size:0.72rem;font-weight:800;cursor:pointer;';

    function syncLabel() {
      const isHidden = document.body.classList.contains('bb-left-hidden');
      btn.textContent = isHidden ? '☰ Panel' : '✕ Gizle';
    }

    btn.onclick = function () {
      const next = !document.body.classList.contains('bb-left-hidden');
      document.body.classList.toggle('bb-left-hidden', next);
      localStorage.setItem(KEY, next ? '1' : '0');
      syncLabel();
    };

    syncLabel();
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
(function initGameHighScoreBar() {
  const full = (location.pathname + location.search).toLowerCase();
  const keys = Array.of('bozkarga', 'dino', 'blok', 'balon', 'top', 'yilan', 'tetris', 'galaksi', '2048');
  const gameKey = keys.find(function (k) { return full.indexOf(k) !== -1; });
  if (!gameKey) return;

  const LOCAL_KEY = 'bb_best_score_' + gameKey;

  function readBest() {
    try {
      const raw = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null');
      if (raw && typeof raw.score === 'number') return raw;
    } catch (e) {}
    return { name: localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu', score: 0 };
  }

  function renderBest(data) {
    let bar = document.getElementById('bb-best-score-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'bb-best-score-bar';
      bar.style.cssText =
        'width:100%;max-width:460px;margin:10px auto 6px;padding:8px 12px;' +
        'border-radius:12px;border:1px solid rgba(250,204,21,0.45);' +
        'background:rgba(15,23,42,0.9);color:#fde047;font-size:0.8rem;' +
        'font-weight:800;text-align:center;';
      const footer = document.getElementById('game-guide-footer');
      if (footer && footer.parentNode) footer.parentNode.insertBefore(bar, footer);
      else document.body.appendChild(bar);
    }
    bar.textContent = '🏆 En Yüksek: ' + data.name + ': ' + data.score.toLocaleString('tr-TR');
  }

  async function syncCloud(candidateScore) {
    let best = readBest();
    const myName = localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu';
    if (typeof candidateScore === 'number' && candidateScore > best.score) {
      best = { name: myName, score: candidateScore };
      localStorage.setItem(LOCAL_KEY, JSON.stringify(best));
    }
    renderBest(best);

    try {
      if (!window.db) return;
      const proto = 'https' + '://';
      const host = Array.of('www', 'gstatic', 'com').join('.');
      const fs = await import(proto + host + '/firebasejs/10.12.2/firebase-firestore.js');
      const ref = fs.doc(window.db, 'game_highscores', gameKey);
      const snap = await fs.getDoc(ref);
      const cloud = snap.exists() ? snap.data() : null;
      if (cloud && typeof cloud.score === 'number' && cloud.score > best.score) {
        best = { name: cloud.name || 'Oyuncu', score: cloud.score };
        localStorage.setItem(LOCAL_KEY, JSON.stringify(best));
        renderBest(best);
      } else if (best.score > (cloud && cloud.score ? cloud.score : 0)) {
        await fs.setDoc(ref, { name: best.name, score: best.score, updatedAt: Date.now() }, { merge: true });
      }
    } catch (e) {}
  }

  function hookScore() {
    syncCloud();
    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function' && !window.ZekaSistemi.puanEkle.bbHooked) {
      const orig = window.ZekaSistemi.puanEkle.bind(window.ZekaSistemi);
      const wrapped = function (pts) {
        const res = orig(pts);
        syncCloud(Number(pts) || 0);
        return res;
      };
      wrapped.bbHooked = true;
      window.ZekaSistemi.puanEkle = wrapped;
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(hookScore, 400); });
  else setTimeout(hookScore, 400);
})();
(function unifyKlasikDailyQuest() {
  const path = (location.pathname || '').toLowerCase();
  const search = (location.search || '').toLowerCase();
  const isKlasikPage = path.endsWith('/klasik.html') || path === 'klasik.html' ||
    Array.of('2048', 'mayin', 'yilan', 'tetris', 'galaksi', 'xox', 'dino').some(function (k) {
      return search.indexOf('oyun=' + k) !== -1;
    });
  if (!isKlasikPage) return;

  function markKlasikWin() {
    if (window.ZekaSistemi && typeof window.ZekaSistemi.gorevIlerlet === 'function') {
      try { window.ZekaSistemi.gorevIlerlet('klasikWins', 1); } catch (e) {}
    }
    const today = new Date();
    const dayKey = today.getFullYear() + '-' +
      String(today.getMonth() + 1).padStart(2, '0') + '-' +
      String(today.getDate()).padStart(2, '0');

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (!k) continue;
      try {
        const parsed = JSON.parse(localStorage.getItem(k) || 'null');
        if (parsed && typeof parsed === 'object' && 'klasikWins' in parsed) {
          parsed.klasikWins = Math.max(1, (Number(parsed.klasikWins) || 0) + 1);
          if (!parsed.date) parsed.date = dayKey;
          localStorage.setItem(k, JSON.stringify(parsed));
        }
      } catch (e) {}
    }
  }

  function attachHook() {
    if (!window.ZekaSistemi || typeof window.ZekaSistemi.puanEkle !== 'function') return;
    if (window.ZekaSistemi.puanEkle.bbKlasikQuestHooked) return;
    const orig = window.ZekaSistemi.puanEkle.bind(window.ZekaSistemi);
    const wrapped = function (pts) {
      const res = orig(pts);
      if (Number(pts) > 0) markKlasikWin();
      return res;
    };
    wrapped.bbKlasikQuestHooked = true;
    window.ZekaSistemi.puanEkle = wrapped;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(attachHook, 120); });
  } else {
    setTimeout(attachHook, 120);
  }
})();
(function fixWeeklyLeagueAndQuests() {
  function getSundayWeekKey() {
    const now = new Date();
    const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    return sunday.getFullYear() + '-' +
      String(sunday.getMonth() + 1).padStart(2, '0') + '-' +
      String(sunday.getDate()).padStart(2, '0');
  }

  const weekKey = getSundayWeekKey();
  const weeklyPtsKey = 'bb_weekly_pts_' + weekKey;
  const claimsKey = 'bb_weekly_claims_' + weekKey;
  const doneKey = 'bb_weekly_done_' + weekKey;

  const LIGLER = Array.of(
    { name: 'Bronz Lig', icon: '🥉', min: 0 },
    { name: 'Gümüş Lig', icon: '🥈', min: 1000 },
    { name: 'Altın Lig', icon: '🥇', min: 6000 },
    { name: 'Elmas Lig', icon: '💠', min: 15000 },
    { name: 'Haftanın Efsanesi', icon: '👑', min: 30000 }
  );

  function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (e) { return {}; }
  }

  function writeJson(key, obj) {
    localStorage.setItem(key, JSON.stringify(obj));
  }

  function getThisWeekPoints() {
    const val = parseInt(localStorage.getItem(weeklyPtsKey) || '0', 10);
    return Number.isNaN(val) || val < 0 ? 0 : val;
  }

  function getLeague(pts) {
    let cur = LIGLER[0];
    let next = null;
    for (let i = 0; i < LIGLER.length; i++) {
      if (pts >= LIGLER[i].min) {
        cur = LIGLER[i];
        next = LIGLER[i + 1] || null;
      }
    }
    return { cur, next };
  }

  function markQuestDone(qId) {
    if (!qId) return;
    const done = readJson(doneKey);
    done[qId] = true;
    writeJson(doneKey, done);
    localStorage.setItem('bb_wq_' + qId, weekKey);
  }

  function detectQuestByPage() {
    const full = (location.pathname + location.search).toLowerCase();
    if (full.indexOf('arena') !== -1) return 'arena1';
    if (full.indexOf('amiral') !== -1) return 'amiral1';
    if (full.indexOf('hafiza') !== -1) return 'hafiza1';
    if (full.indexOf('satranc') !== -1 || full.indexOf('dama') !== -1 || full.indexOf('tavla') !== -1) return 'strat1';
    return null;
  }

  function refreshPill() {
    const pill = document.getElementById('hub-rank-pill');
    if (!pill) return;
    const pts = getThisWeekPoints();
    const { cur } = getLeague(pts);
    pill.textContent = cur.icon + ' ' + cur.name + ' (' + pts.toLocaleString('tr-TR') + ' P)';
  }

  window.bbOpenLeagueModal = function () {
    const old = document.getElementById('bb-league-modal');
    if (old) old.remove();
    const pts = getThisWeekPoints();
    const { cur, next } = getLeague(pts);
    const remTxt = next
      ? 'Sonraki Lig (' + next.name + '): ' + (next.min - pts).toLocaleString('tr-TR') + ' P kaldı'
      : 'En üst haftalık ligdesin!';

    const rows = LIGLER.map(function (l) {
      const active = l.name === cur.name;
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-radius:11px;' +
        'border:1px solid ' + (active ? '#38bdf8' : '#334155') + ';background:' + (active ? 'rgba(56,189,248,0.16)' : 'rgba(15,23,42,0.55)') + ';">' +
          '<span style="font-weight:800;font-size:0.86rem;color:' + (active ? '#38bdf8' : '#e2e8f0') + ';">' + l.icon + ' ' + l.name + '</span>' +
          '<span style="font-weight:700;font-size:0.82rem;color:#94a3b8;">' + l.min.toLocaleString('tr-TR') + ' P</span>' +
        '</div>'
      );
    }).join('');

    const m = document.createElement('div');
    m.id = 'bb-league-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:100040;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML =
      '<div style="width:100%;max-width:360px;background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:18px;text-align:center;color:#f8fafc;">' +
        '<div style="font-size:2.4rem;">' + cur.icon + '</div>' +
        '<h3 style="color:#38bdf8;font-size:1.15rem;margin:4px 0;">' + cur.name + '</h3>' +
        '<div style="font-size:0.82rem;color:#cbd5e1;">Bu Haftaki Lig Puanınız: <b>' + pts.toLocaleString('tr-TR') + ' P</b></div>' +
        '<div style="font-size:0.78rem;color:#facc15;margin:3px 0 6px;">' + remTxt + '</div>' +
        '<div style="font-size:0.72rem;color:#94a3b8;margin-bottom:12px;">⌛ Her Pazar 00:00\'da yeni hafta başlar</div>' +
        '<div style="display:flex;flex-direction:column;gap:7px;margin-bottom:14px;">' + rows + '</div>' +
        '<button type="button" id="bb-league-ok" style="width:100%;padding:10px;border:none;border-radius:11px;background:#38bdf8;color:#0f172a;font-weight:900;cursor:pointer;">Tamam</button>' +
      '</div>';
    document.body.appendChild(m);
    document.getElementById('bb-league-ok').onclick = function () { m.remove(); };
  };

  window.bbOpenWeeklyQuestsModal = function () {
    const old = document.getElementById('bb-wquest-modal');
    if (old) old.remove();
    const claims = readJson(claimsKey);
    const doneMap = readJson(doneKey);
    const items = Array.of(
      { id: 'arena1', icon: '🏆', title: 'Arena Şampiyonu', desc: 'Bilgi Yarışması Arenası\'nda 1. ol', done: Boolean(doneMap.arena1 || localStorage.getItem('bb_wq_arena1') === weekKey), pts: 200 },
      { id: 'strat1', icon: '♟️', title: 'Strateji Ustası', desc: 'Strateji oyunlarında (Satranç/Dama/Tavla) maç kazan', done: Boolean(doneMap.strat1 || localStorage.getItem('bb_wq_strat1') === weekKey), pts: 150 },
      { id: 'amiral1', icon: '🚢', title: 'Amiral Avcısı', desc: 'Amiral Battı\'da tüm rakip gemileri batır', done: Boolean(doneMap.amiral1 || localStorage.getItem('bb_wq_amiral1') === weekKey), pts: 150 },
      { id: 'hafiza1', icon: '🧠', title: 'Keskin Hafıza', desc: 'Hafıza (Eşleşme) oyununda bir tur tamamla', done: Boolean(doneMap.hafiza1 || localStorage.getItem('bb_wq_hafiza1') === weekKey), pts: 120 }
    );

    const listHtml = items.map(function (q) {
      const taken = Boolean(claims[q.id]);
      const status = taken
        ? '<span style="color:#4ade80;font-weight:800;font-size:0.78rem;">✅ Alındı</span>'
        : q.done
          ? '<button type="button" data-wq="' + q.id + '" data-pts="' + q.pts + '" style="border:none;border-radius:8px;padding:5px 9px;background:#22c55e;color:#0f172a;font-weight:900;font-size:0.75rem;cursor:pointer;">+' + q.pts + ' P Al</button>'
          : '<span style="color:#94a3b8;font-weight:700;font-size:0.76rem;">Devam Ediyor</span>';
      return (
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-radius:11px;text-align:left;' +
        'border:1px solid ' + (taken ? '#22c55e' : '#334155') + ';background:rgba(15,23,42,0.6);">' +
          '<div><div style="font-weight:800;font-size:0.84rem;color:#f8fafc;">' + q.icon + ' ' + q.title + '</div>' +
          '<div style="font-size:0.73rem;color:#94a3b8;margin-top:2px;">' + q.desc + '</div></div>' +
          '<div style="white-space:nowrap;">' + status + '</div>' +
        '</div>'
      );
    }).join('');

    const m = document.createElement('div');
    m.id = 'bb-wquest-modal';
    m.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.85);z-index:100040;display:flex;align-items:center;justify-content:center;padding:16px;';
    m.innerHTML =
      '<div style="width:100%;max-width:360px;background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #f59e0b;border-radius:20px;padding:18px;text-align:center;color:#f8fafc;">' +
        '<h3 style="color:#facc15;font-size:1.1rem;margin-bottom:4px;">🎯 Haftalık Hedef Görevler</h3>' +
        '<div style="font-size:0.74rem;color:#cbd5e1;margin-bottom:12px;">Her Pazar 00:00\'da yenilenir — görevleri tamamla, bonus puan kap!</div>' +
        '<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:14px;">' + listHtml + '</div>' +
        '<button type="button" id="bb-wq-close" style="width:100%;padding:10px;border:none;border-radius:11px;background:#334155;color:#f8fafc;font-weight:800;cursor:pointer;">Kapat</button>' +
      '</div>';
    document.body.appendChild(m);
    document.getElementById('bb-wq-close').onclick = function () { m.remove(); };
    m.querySelectorAll('button[data-wq]').forEach(function (b) {
      b.onclick = function () {
        const c = readJson(claimsKey);
        c[b.dataset.wq] = true;
        writeJson(claimsKey, c);
        if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(Number(b.dataset.pts) || 100);
        refreshPill();
        window.bbOpenWeeklyQuestsModal();
      };
    });
  };

  const prevTargetQuest = window.completeTargetQuest;
  window.completeTargetQuest = function (qId) {
    if (qId === 'q_hafiza_win') markQuestDone('hafiza1');
    if (typeof prevTargetQuest === 'function') return prevTargetQuest(qId);
  };

  function hookWeeklyPoints() {
    refreshPill();
    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function' && !window.ZekaSistemi.puanEkle.bbWeeklyHooked) {
      const orig = window.ZekaSistemi.puanEkle.bind(window.ZekaSistemi);
      const wrapped = function (pts) {
        const amount = Number(pts) || 0;
        if (amount > 0) {
          localStorage.setItem(weeklyPtsKey, String(getThisWeekPoints() + amount));
          const pageQuest = detectQuestByPage();
          if (pageQuest) markQuestDone(pageQuest);
        }
        const res = orig(pts);
        refreshPill();
        return res;
      };
      wrapped.bbWeeklyHooked = true;
      window.ZekaSistemi.puanEkle = wrapped;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(hookWeeklyPoints, 150); });
  } else {
    setTimeout(hookWeeklyPoints, 150);
  }
})();
(function fixAmiralWeeklyQuest() {
  const now = new Date();
  const sunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
  const weekKey = sunday.getFullYear() + '-' +
    String(sunday.getMonth() + 1).padStart(2, '0') + '-' +
    String(sunday.getDate()).padStart(2, '0');
  const doneKey = 'bb_weekly_done_' + weekKey;

  function markAmiralDone() {
    try {
      const done = JSON.parse(localStorage.getItem(doneKey) || '{}') || {};
      done.amiral1 = true;
      localStorage.setItem(doneKey, JSON.stringify(done));
      localStorage.setItem('bb_wq_amiral1', weekKey);
    } catch (e) {}
  }

  function isAmiralContext() {
    const full = (location.pathname + location.search + ' ' + document.title).toLowerCase();
    if (full.indexOf('amiral') !== -1) return true;
    const text = (document.body ? document.body.innerText : '').toLowerCase();
    return text.indexOf('amiral batt') !== -1 || text.indexOf('rakip gemi') !== -1;
  }

  const prevTarget = window.completeTargetQuest;
  window.completeTargetQuest = function (qId) {
    if (String(qId || '').toLowerCase().indexOf('amiral') !== -1 || isAmiralContext()) {
      markAmiralDone();
    }
    if (typeof prevTarget === 'function') return prevTarget(qId);
  };

  function watchWinText() {
    if (!document.body || !isAmiralContext()) return;
    const obs = new MutationObserver(function () {
      const txt = (document.body.innerText || '').toLowerCase();
      if (
        txt.indexOf('tüm rakip gemi') !== -1 ||
        txt.indexOf('filo batırıldı') !== -1 ||
        (txt.indexOf('amiral') !== -1 && (txt.indexOf('kazandın') !== -1 || txt.indexOf('tebrikler') !== -1))
      ) {
        markAmiralDone();
      }
    });
    obs.observe(document.body, { childList: true, characterData: true, subtree: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watchWinText);
  else watchWinText();
})();
(function injectUniversalHowToPlay() {
  const path = (location.pathname || '').toLowerCase();
  const search = (location.search || '').toLowerCase();
  const isHome = path === '' || path === '/' || path.endsWith('/index.html') || path === 'index.html';
  if (isHome) return;

  const REHBERLER = {
    hafiza: {
      baslik: '❓ Eşleştirme (Hafıza) Nasıl Oynanır?',
      metin: 'Kapalı kartlardan ikisini açıp aynı çifti bul. Tek kişilikte en az hamleyle bitir; 2 kişilik, bot veya Online 1v1 modunda en çok çifti toplayan kazanır.'
    },
    kelime: {
      baslik: '❓ Kelime Oyunları Nasıl Oynanır?',
      metin: 'Verilen ipuçları ve harf haklarıyla doğru Türkçe kelimeleri tahmin et. Harf Çarkı, Kelime Arama ve İsim Şehir modlarında doğru kelimelerle puan ve seri topla.'
    },
    harfcarki: {
      baslik: '❓ Harf Çarkı Nasıl Oynanır?',
      metin: 'Çarktaki harfleri parmağını sürükleyerek birleştir ve üstteki kutulardaki gizli kelimeleri bul. Takılırsan harfleri karıştırabilir veya ipucu kullanabilirsin.'
    },
    kelimearama: {
      baslik: '❓ Kelime Arama Nasıl Oynanır?',
      metin: 'Listede verilen kelimeleri harf tablosunda yatay, dikey veya çapraz yönde sürükleyerek işaretle. Tüm kelimeleri bulduğunda bölüm tamamlanır.'
    },
    satranc: {
      baslik: '❓ Satranç Nasıl Oynanır?',
      metin: 'Taşına dokunup geçerli karelerden birine hamle yap ve rakip şahı mat et. Bot seviyesini değiştirebilir veya Online 1v1 modunda canlı rakiple oynayabilirsin.'
    },
    dama: {
      baslik: '❓ Dama Nasıl Oynanır?',
      metin: 'Taşlarını ileri ve yana sürerek rakip taşların üzerinden atlayıp topla. Son sıraya ulaşan taş dama olur ve uzun hatlarda hareket eder.'
    },
    tavla: {
      baslik: '❓ Tavla Nasıl Oynanır?',
      metin: 'Zarları atıp pullarını kendi evine taşı ve tüm pulları rakipten önce topla. Tek kalan pul kırılabilir; iki veya daha fazla pul kapı oluşturur.'
    },
    amiral: {
      baslik: '❓ Amiral Battı Nasıl Oynanır?',
      metin: 'Rakip ızgaradaki karelere dokunarak atış yap. İsabet aldığında geminin devamını yatay veya dikey yönde takip edip tüm filoyu batır.'
    },
    xox: {
      baslik: '❓ XOX Nasıl Oynanır?',
      metin: 'Sıran geldiğinde boş bir kareye işaretini koy. Yatay, dikey veya çaprazda üç işaretini art arda ilk dizen oyuncu turu kazanır.'
    },
    mayin: {
      baslik: '❓ Mayın Tarlası Nasıl Oynanır?',
      metin: 'Karelerdeki sayılar etrafındaki 8 komşuda toplam kaç mayın olduğunu gösterir. Mayınlı kareleri işaretle ve güvenli karelerin tamamını aç.'
    },
    '2048': {
      baslik: '❓ 2048 Nasıl Oynanır?',
      metin: 'Tahtayı dört yöne kaydırarak aynı sayıdaki kareleri birleştir ve ikiye katla. Tahta tamamen dolup hamle kalmadan 2048 karesine ulaş.'
    },
    yilan: {
      baslik: '❓ Yılan Nasıl Oynanır?',
      metin: 'Yön tuşlarıyla veya kaydırarak yılanı yemlere yönlendir. Her yemde yılan uzar ve puan artar; duvarlara ve kendi gövdene çarpmaktan kaçın.'
    },
    tetris: {
      baslik: '❓ Blok Yerleştirme (Tetris) Nasıl Oynanır?',
      metin: 'Düşen blokları döndürüp sağa sola kaydırarak yatay satırları boşluksuz doldur. Tamamlanan her satır silinir ve hız kademeli artar.'
    },
    galaksi: {
      baslik: '❓ Galaksi Savaşçısı Nasıl Oynanır?',
      metin: 'Gemini sağa sola hareket ettirip gelen düşman dalgalarını vur. Düşman atışlarından kaçarak dalgaları temizle ve en yüksek skoru yap.'
    },
    dino: {
      baslik: '❓ Dino Koşusu Nasıl Oynanır?',
      metin: 'Engeller yaklaşırken ekrana dokunarak zıpla ve hızlanan parkurda mümkün olduğunca uzun süre ilerleyerek yeni rekor kır.'
    },
    bozkarga: {
      baslik: '❓ Bozkarga Uçuşu Nasıl Oynanır?',
      metin: 'Ekrana dokunarak kanat çırp ve sütunların arasındaki boşluklardan çarpmadan geç. Geçtiğin her engel puanını artırır.'
    },
    matkare: {
      baslik: '❓ Matkare Nasıl Oynanır?',
      metin: 'Alttaki sayı havuzundan sayı seçip karelere yerleştir. Her satır ve sütunun kenardaki işlem hedefini aynı anda tuttur.'
    },
    carpantoplam: {
      baslik: '❓ Çarpan Toplam Nasıl Oynanır?',
      metin: 'Satır ve sütun hedeflerini sağlayacak sayı eşleşmelerini seçerek tahtadaki tüm hedefleri eksiksiz tamamla.'
    },
    mahjong: {
      baslik: '❓ Bozkarga Mahjong Nasıl Oynanır?',
      metin: 'Üstü açık ve en az bir yan kenarı serbest olan aynı taş çiftlerini eşleştirerek tahtadaki tüm taşları temizle.'
    },
    sayieslestir: {
      baslik: '❓ Sayı Eşleştir Nasıl Oynanır?',
      metin: 'Aynı olan ya da toplamı 10 eden iki sayıyı seçip eşleştir. Aralarında yalnızca temizlenmiş boş kareler bulunan çiftler birleşir.'
    },
    oklabirenti: {
      baslik: '❓ Ok Labirenti Nasıl Oynanır?',
      metin: 'Önünde başka bir ok engeli bulunmayan okları sırayla tahtadan dışarı çıkar. Tüm oklar çıktığında bölüm tamamlanır.'
    },
    okbulmaca: {
      baslik: '❓ Ok Bulmacası Nasıl Oynanır?',
      metin: 'Okların gösterdiği yönleri takip ederek yolu aç ve kilitli sıralamayı doğru hamlelerle çöz.'
    },
    susiralama: {
      baslik: '❓ Su Sıralama Nasıl Oynanır?',
      metin: 'Bir tüpe dokunup üstteki rengi boş ya da üst rengi aynı olan başka bir tüpe aktar. Her tüpte tek renk toplandığında bölüm biter.'
    },
    renkkoprusu: {
      baslik: '❓ Renk Köprüsü Nasıl Oynanır?',
      metin: 'Aynı renkteki noktaları çizgiler birbirini kesmeden birleştir ve tahtadaki tüm boş kareleri doldur.'
    },
    queens: {
      baslik: '❓ Kraliçeler (Queens) Nasıl Oynanır?',
      metin: 'Her satır, sütun ve renk bölgesine çapraz dahil komşu olmayacak şekilde 1 taç yerleştir. 1 dokunuş ×, 2. dokunuş taç koyar.'
    },
        milyonyolu: {
      baslik: '❓ Milyon Yolu Nasıl Oynanır?',
      metin: '15 soruluk ödül merdiveninde 50:50, Seyirci, Uzman ve Değiştir jokerlerini kullanarak 1.000.000 hedefine ulaş. 5. ve 10. sorular barajdır; istediğin an Çekil düğmesiyle kazandığın ödülü alabilirsin.'
    },
            cagrisim: {
      baslik: '❓ Çağrışım Zinciri Nasıl Oynanır?',
      metin: 'En üst ve en alt kelime açık gelir; ara satırlarda üstteki kelimeyle anlamlı tamlama veya deyim kuran kelimeyi ekli hâliyle yaz. Doğru bildiğinde bir sonraki satıra geçerken kökü ekranda kalır. İlk Harfi Aç ücretsizdir; sonraki tekli ve 3 Harf Aç ipuçları reklam kancasıyla çalışır.'
    },
    harfmerdiveni: {
      baslik: '❓ Harf Merdiveni Nasıl Oynanır?',
      metin: '4, 5 veya 6 harfli başlangıç kelimesinde tek bir harfe dokunup anlamlı yeni bir Türkçe kelime oluşturarak büyük yeşil kutudaki hedef kelimeye ulaş. Hamle hakkı sınırsızdır; önerilen en kısa hamlede (5–8 adım) bitirmek tam bonus kazandırır. İlk İpucu ücretsizdir; sonraki İpucu ve Adımı Aç reklam kancasıyla çalışır.'
    },
    anagramcaprazi: {
      baslik: '❓ Anagram Çaprazı Nasıl Oynanır?',
      metin: 'Çarktaki harfleri sürükleyerek birleştir ve kesişen çapraz bulmacadaki tüm anagram kelimeleri aç; sürüklerken önceki harfe geri dönerek son seçtiğin harfi bırakabilirsin. Bulmaca dışı geçerli kelimeler Bonus sayacına eklenir. Kare Aç, ilk Harfi Aç ücretsizdir; sonraki tekli ve +5 Harf ipuçları reklam kancasıyla çalışır.'
    },
    sifrelisoz: {
      baslik: '❓ Şifreli Söz Nasıl Oynanır?',
      metin: 'Kategori filtresi (Tümü, Atasözü, Deyim, Ortak Tema) veya bölüm seçiciyle bulmacanı aç. Her rakam bulmaca boyunca aynı Türkçe harfi temsil eder; açılışta 3–5 harf verilir. Tüm kutuları elle doldurup Kontrol Et düğmesine bas; 3 hata hakkın vardır ve çözülen bölümler ✓ ile işaretlenir.'
    },

            bilgicarki: {
      baslik: '❓ Bilgi Çarkı Nasıl Oynanır?',
      metin: 'Çarkı çevir ve ibrenin durduğu kategoriden gelen soruyu 25 saniyede yanıtla. 2X ve Şans dilimleri avantaj sağlar; doğru bildiğin kategorilerin tacı çark üzerinde altın kenarlıkla yanar. Kategorilerin yarısını tamamladığında +100, tamamını topladığında +300 büyük ödül puanı kazanırsın; canın azaldığında üstteki Can etiketine dokunarak +1 can alabilirsin.'
    },

    maskeliduello: {
      baslik: '❓ Maskeli Düello Nasıl Oynanır?',
      metin: 'Anonim rakibinle 3 set üzerinden yarış; her sette başkent, plaka ve hızlı genel kültür soruları gelir. 2 seti kazanan rakibin kimliğini görür ve 80 karakterlik kısa mesaj gönderebilir. Engelle düğmesi yalnızca oyun içi sohbeti kapatır, yeniden oynamanızı engellemez.'
    },
  futbol_halkasi: {
    baslik: 'Futbol Harf Halkası Nasıl Oynanır?',
    maddeler: [
      'Santra öncesi 180 veya 240 saniyeyi seçip Oyuna Başla tuşuna bas.',
      'Halkada altın çerçeveyle büyüyen harfle başlayan futbol sorusunu cevapla.',
      'Doğrular yeşil (+20 puan), yanlışlar kırmızı, pas geçtiklerin sarı olur.',
      'İlk tur bittiğinde sarı (pas) harfler süre bitmeden sırayla geri gelir.',
      'Arka arkaya 3 doğru Hat-Trick (+25 bonus) kazandırır; maçta 2 VAR ipucu hakkın vardır.'
    ]
  },

    naravcisi: {
      baslik: '❓ Nar Avcısı Nasıl Oynanır?',
      metin: 'Ok tuşları, WASD, ekran kaydırma veya alt yön düğmeleriyle Nar Canı’nı hareket ettirip tüm taneleri topla. Köz, Sis, Yosun ve Poyraz devriyelerinden kaç; köşelerdeki güç tohumunu yediğinde kısa süreliğine onları yakalayabilirsin. Bölüm içinde süreli çıkan Altın Arı (+250), Zümrüt Kurbağa (+400) ve Yakut Kelebek (+600) ekstra puan kazandırır.'
    },
  baloncuk_grup: {
    baslik: 'Baloncuk Grup Birleştirme Nasıl Oynanır?',
    maddeler: [
      'Ülke & Şehirler modunda haritada yeşil yanan ülkeye ait 4 şehri birleştir.',
      'Aynı gruptaki iki baloncuğu sürükleyip üst üste bırak veya sırayla dokun; baloncuklar iç içe geçip büyür (1/4 -> 2/4 -> 3/4).',
      'Dördüncü baloncuk eklendiğinde grup patlar ve +40 Zeka Puanı kazanırsın.',
      'Bir kıtadaki 4 ülkeyi veya Karışık 4\'lemelerdeki bir seriyi tamamladığında ekstra +100 Bonus Puan alırsın.',
      'Karışık 4\'lemeler modunda Gök Cisimleri, Çiçekler, Aile, Yemek, Bilim, Spor, Müzik ve Coğrafya gruplarını istediğin sırayla birleştir.'
    ]
  },


    arena: {
      baslik: '❓ Bilgi Yarışması Arenası Nasıl Oynanır?',
      metin: 'Süre dolmadan doğru şıkkı işaretleyerek puan topla. Hızlı ve art arda verilen doğru cevaplar sıralamada öne geçirir.'
    }
  };

  function findGuide() {
    const keySource = (path + ' ' + search + ' ' + (document.title || '')).toLowerCase();
    const keys = Object.keys(REHBERLER);
    for (let i = 0; i < keys.length; i++) {
      if (keySource.indexOf(keys[i]) !== -1) return REHBERLER[keys[i]];
    }
    return null;
  }

  function mount() {
    if (document.querySelector('details.kisa-rehber')) return;
    const guide = findGuide();
    if (!guide || !document.body) return;

    if (!document.getElementById('bb-kisa-rehber-style')) {
      const st = document.createElement('style');
      st.id = 'bb-kisa-rehber-style';
      st.textContent =
        'details.kisa-rehber{order:90 !important;width:100%;max-width:460px;margin:10px auto 6px;' +
        'background:rgba(15,23,42,0.72);border:1px solid #334155;border-radius:12px;' +
        'padding:8px 11px;font-size:0.76rem;color:#cbd5e1;text-align:left;line-height:1.45;box-sizing:border-box;}' +
        'details.kisa-rehber summary{font-weight:800;color:#38bdf8;cursor:pointer;list-style:none;}' +
        'details.kisa-rehber p{margin:6px 0 0;}';
      document.head.appendChild(st);
    }

    const details = document.createElement('details');
    details.className = 'kisa-rehber';
    details.innerHTML = '<summary>' + guide.baslik + '</summary><p>' + guide.metin + '</p>';

    const footer = document.getElementById('game-guide-footer');
    if (footer && footer.parentNode) footer.parentNode.insertBefore(details, footer);
    else document.body.appendChild(details);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
(function initUniqueNameAndRecordHolder() {
  const NAME_KEYS = Array.of('zeka_oyuncu_adi', 'zeka_kullanici_adi', 'hub_username', 'bb_player_name');

  function getDeviceUid() {
    let uid = localStorage.getItem('bb_player_uid');
    if (!uid) {
      uid = 'user_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      localStorage.setItem('bb_player_uid', uid);
    }
    return uid;
  }

  function getCurrentName() {
    for (let i = 0; i < NAME_KEYS.length; i++) {
      const val = (localStorage.getItem(NAME_KEYS[i]) || '').trim();
      if (val) return val;
    }
    return 'Oyuncu';
  }

  function saveLocalName(name) {
    NAME_KEYS.forEach(function (k) {
      localStorage.setItem(k, name);
    });
  }

  async function loadFirestore() {
    if (!window.db) return null;
    const proto = 'https' + '://';
    const host = Array.of('www', 'gstatic', 'com').join('.');
    const fs = await import(proto + host + '/firebasejs/10.12.2/firebase-firestore.js');
    return { db: window.db, fs: fs };
  }

  async function resolveUniqueName(rawName) {
    const clean = (rawName || '').trim().slice(0, 20) || 'Oyuncu';
    const uid = getDeviceUid();
    const conn = await loadFirestore();
    if (!conn) return clean;

        const currentLower = getCurrentName().trim().toLocaleLowerCase('tr-TR');
    const cleanLower = clean.toLocaleLowerCase('tr-TR');
    if (cleanLower === currentLower) return clean;

    const taken = new Set();
    try {
      const snaps = await conn.fs.getDocs(conn.fs.collection(conn.db, 'leaderboard'));
      snaps.forEach(function (d) {
        const data = d.data() || {};
        if (d.id === uid || data.uid === uid) return;
        const existing = String(data.name || data.ad || data.username || '').trim().toLocaleLowerCase('tr-TR');
        if (!existing) return;
        if (currentLower === cleanLower + '1' && existing === cleanLower) return;
        taken.add(existing);
      });
    } catch (e) {
      return clean;
    }


    if (!taken.has(clean.toLowerCase())) return clean;

    let n = 1;
    while (taken.has((clean + n).toLowerCase()) && n < 999) {
      n++;
    }
    return clean.slice(0, 24 - String(n).length) + n;
  }

  async function syncRenamedProfile(rawName) {
    const uid = getDeviceUid();
    const finalName = await resolveUniqueName(rawName);
    saveLocalName(finalName);

    const conn = await loadFirestore();
    if (conn) {
      try {
        const pts = parseInt(localStorage.getItem('zekaToplamPuan') || localStorage.getItem('zeka_toplam_puan') || '0', 10) || 0;
        const lbRef = conn.fs.doc(conn.db, 'leaderboard', uid);
        await conn.fs.setDoc(lbRef, {
          uid: uid,
          name: finalName,
          ad: finalName,
          username: finalName,
          score: pts,
          puan: pts,
          updatedAt: Date.now()
        }, { merge: true });

        const hsSnaps = await conn.fs.getDocs(conn.fs.collection(conn.db, 'game_highscores'));
        hsSnaps.forEach(function (docSnap) {
          const d = docSnap.data() || {};
          if (d.uid === uid) {
            conn.fs.updateDoc(docSnap.ref, { name: finalName }).catch(function () {});
          }
        });
      } catch (e) {}
    }

    decorateRecordLabels();
    return finalName;
  }

  function decorateRecordLabels() {
    const holder = getCurrentName();
    const targets = document.querySelectorAll('#bestRecordDisplay, #rec-max-sos, [id*="bestRecord"], [id*="rekor"]');
    targets.forEach(function (el) {
      if (!el || el.children.length > 0) return;
      const raw = (el.textContent || '').trim();
      if (!raw || raw === '-' || raw === '0' || raw.endsWith(': -')) return;

      const storeKey = 'bb_rec_holder_' + location.pathname + '_' + (el.id || 'rec');
      const savedOwner = localStorage.getItem(storeKey);
      const owner = savedOwner === el.dataset.bbPrevOwner || !savedOwner ? holder : savedOwner;
      localStorage.setItem(storeKey, owner);
      el.dataset.bbPrevOwner = owner;

      const baseText = raw.replace(/\s*\([^()]+\)\s*$/, '').trim();
      el.textContent = baseText + ' (' + owner + ')';
    });
  }

  const prevSetter = window.setZekaPlayerName;
  window.setZekaPlayerName = async function (optionalName) {
    let nextName = optionalName;
    if (!nextName && typeof prevSetter === 'function') {
      prevSetter();
      nextName = getCurrentName();
    }
    if (!nextName) return;
    const assigned = await syncRenamedProfile(nextName);
    if (assigned !== nextName.trim()) {
      alert('Bu kullanıcı adı kullanımda olduğu için "' + assigned + '" olarak ayarlandı.');
    }
    return assigned;
  };

  window.bbRenamePlayer = syncRenamedProfile;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(decorateRecordLabels, 250);
    });
  } else {
    setTimeout(decorateRecordLabels, 250);
  }
})();
(function mergeBestScoreIntoHud() {
  const full = (location.pathname + location.search).toLowerCase();
  const keys = Array.of('bozkarga', 'dino', 'blok', 'balon', 'top', 'yilan', 'tetris', 'galaksi', '2048');
  const gameKey = keys.find(function (k) { return full.indexOf(k) !== -1; });
  if (!gameKey) return;

  const LOCAL_KEY = 'bb_best_score_' + gameKey;
  const MY_BEST_KEY = 'bb_my_best_score_' + gameKey;

  const st = document.createElement('style');
  st.textContent =
    '#bb-best-score-bar{display:none !important;}' +
    '.bb-hud-rekor-cell{display:inline-flex;flex-direction:column;align-items:flex-end;line-height:1.15;text-align:right;}' +
    '.bb-hud-rekor-top{font-size:0.7rem;font-weight:800;color:#4ade80;white-space:nowrap;}' +
    '.bb-hud-rekor-sub{font-size:0.62rem;font-weight:700;color:#94a3b8;white-space:nowrap;}';
  document.head.appendChild(st);

  function getMyName() {
    return (
      localStorage.getItem('zeka_oyuncu_adi') ||
      localStorage.getItem('zeka_kullanici_adi') ||
      'Oyuncu'
    ).trim();
  }

  function parseNumber(txt) {
    const digits = String(txt || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  }

  function readGlobalBest() {
    try {
      const obj = JSON.parse(localStorage.getItem(LOCAL_KEY) || 'null');
      if (obj && typeof obj.score === 'number') return obj;
    } catch (e) {}
    return { name: getMyName(), score: 0 };
  }

  function findHudRecordEl() {
    const existing = document.querySelector('.bb-hud-rekor-cell');
    if (existing) return existing;

    const nodes = document.querySelectorAll('span, div, b, strong');
    for (let i = 0; i < nodes.length; i++) {
      const el = nodes[i];
      if (el.id === 'bb-best-score-bar' || el.closest('.bb-hud-rekor-cell')) continue;
      if (el.children.length > 0) continue;
      const t = (el.textContent || '').trim();
      if (/^rekor\s*[:\-]/i.test(t)) return el;
    }
    return null;
  }

  function updateHudCell(cloudBest) {
    const cell = findHudRecordEl();
    if (!cell) return;

    const rawHudNum = cell.classList.contains('bb-hud-rekor-cell') ? 0 : parseNumber(cell.textContent);
    const savedMyBest = parseInt(localStorage.getItem(MY_BEST_KEY) || '0', 10) || 0;
    const myBest = Math.max(savedMyBest, parseNumber(cell.dataset.bbPersonalBest), rawHudNum);
    if (myBest > 0) {
      cell.dataset.bbPersonalBest = String(myBest);
      localStorage.setItem(MY_BEST_KEY, String(myBest));
    }

    let topBest = readGlobalBest();
    if (cloudBest && typeof cloudBest.score === 'number' && cloudBest.score >= topBest.score) {
      topBest = cloudBest;
    }
    if (myBest > topBest.score) {
      topBest = { name: getMyName(), score: myBest };
      localStorage.setItem(LOCAL_KEY, JSON.stringify(topBest));
    }

    cell.classList.add('bb-hud-rekor-cell');
    cell.innerHTML =
      '<span class="bb-hud-rekor-top">Rekor: ' +
        topBest.score.toLocaleString('tr-TR') + ' (' + topBest.name + ')' +
      '</span>' +
      '<span class="bb-hud-rekor-sub">Senin: ' +
        myBest.toLocaleString('tr-TR') +
      '</span>';
  }

  async function syncAndRender() {
    updateHudCell(null);
    try {
      if (!window.db) return;
      const proto = 'https' + '://';
      const host = Array.of('www', 'gstatic', 'com').join('.');
      const fs = await import(proto + host + '/firebasejs/10.12.2/firebase-firestore.js');
      const ref = fs.doc(window.db, 'game_highscores', gameKey);
      const snap = await fs.getDoc(ref);
      const cloud = snap.exists() ? snap.data() : null;
      const local = readGlobalBest();

      if (local.score > (cloud && cloud.score ? cloud.score : 0)) {
        await fs.setDoc(ref, {
          uid: localStorage.getItem('bb_player_uid') || '',
          name: local.name,
          score: local.score,
          updatedAt: Date.now()
        }, { merge: true });
        updateHudCell(local);
      } else {
        updateHudCell(cloud);
      }
    } catch (e) {}
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(syncAndRender, 250); });
  } else {
    setTimeout(syncAndRender, 250);
  }
})();
(function loadRekorTakip() {
  const s = document.createElement('script');
  s.src = 'rekor-takip.js?v=1';
  document.head.appendChild(s);
})();
(function initGlobalQuestionReport() {
  const SELECTORS = [
    '#bc-qtext',
    '#arena-question',
    '#q-text',
    '#question-text',
    '#milyon-q',
    '#duel-q',
    '.bc-qtext',
    '.question-text',
    '.soru-metni',
    '[id*="qtext"]',
    '[id*="soru-text"]'
  ];

  const REASONS = [
    'Yanlış cevap',
    'Yazım hatası',
    'Hatalı şık',
    'Soru anlamsız'
  ];

  const sentSet = new Set();

  function getActiveGameId() {
    const file = (location.pathname.split('/').pop() || 'genel')
      .replace(/\.html$/i, '')
      .toLowerCase();
    return file || 'genel';
  }

  async function saveReport(payload) {
    const dedupKey = payload.oyun + '|' + payload.soru + '|' + payload.sebep;
    if (sentSet.has(dedupKey)) return true;
    sentSet.add(dedupKey);

    try {
      const localList = JSON.parse(localStorage.getItem('bb_soru_hatalari') || '[]');
      localList.push(payload);
      localStorage.setItem('bb_soru_hatalari', JSON.stringify(localList.slice(-100)));
    } catch (e) {}

    if (window.db) {
      try {
        const host = ['www', 'gstatic', 'com'].join('.');
        const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
        const fs = await import(modUrl);
        await fs.addDoc(fs.collection(window.db, 'soru_hatalari'), payload);
      } catch (e) {}
    }
    return true;
  }

  function openReportPopover(anchorBtn, questionText) {
    const old = document.getElementById('bb-report-popover');
    if (old) {
      old.remove();
      return;
    }

    const pop = document.createElement('div');
    pop.id = 'bb-report-popover';
    pop.style.cssText =
      'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99999;' +
      'width:min(90vw,310px);background:#0f172a;border:1.5px solid #f59e0b;border-radius:14px;' +
      'padding:12px;color:#f8fafc;box-shadow:0 18px 40px rgba(0,0,0,0.68);font-size:0.78rem;';

    const title = document.createElement('div');
    title.style.cssText = 'font-weight:900;color:#fde68a;margin-bottom:6px;';
    title.textContent = '🚩 Soru Hatası Bildir';
    pop.appendChild(title);

    const preview = document.createElement('div');
    preview.style.cssText =
      'font-size:0.72rem;color:#cbd5e1;background:rgba(30,41,59,0.8);padding:6px 8px;' +
      'border-radius:8px;margin-bottom:8px;max-height:54px;overflow:hidden;';
    preview.textContent = questionText.slice(0, 120);
    pop.appendChild(preview);

    const list = document.createElement('div');
    list.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;';

    REASONS.forEach(function (reason) {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = reason;
      b.style.cssText =
        'padding:7px 6px;border-radius:8px;border:1px solid #334155;background:#1e293b;' +
        'color:#f8fafc;font-weight:800;font-size:0.72rem;cursor:pointer;';
      b.onclick = async function () {
        b.disabled = true;
        await saveReport({
          oyun: getActiveGameId(),
          soru: questionText,
          sebep: reason,
          oyuncu: (localStorage.getItem('zeka_oyuncu_adi') || localStorage.getItem('zeka_kullanici_adi') || 'Oyuncu').trim(),
          createdAt: Date.now()
        });
        anchorBtn.textContent = '✓ Bildirildi';
        anchorBtn.style.borderColor = '#4ade80';
        anchorBtn.style.color = '#86efac';
        pop.remove();
      };
      list.appendChild(b);
    });
    pop.appendChild(list);

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.textContent = 'Vazgeç';
    closeBtn.style.cssText =
      'width:100%;padding:6px;border-radius:8px;border:1px solid #475569;' +
      'background:transparent;color:#94a3b8;font-weight:700;font-size:0.72rem;cursor:pointer;';
    closeBtn.onclick = function () { pop.remove(); };
    pop.appendChild(closeBtn);

    document.body.appendChild(pop);
  }

  function attachReportButtons() {
    SELECTORS.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        const text = (el.textContent || '').trim();
        if (text.length < 8) return;

        let btn = el.parentElement && el.parentElement.querySelector(':scope > .bb-q-report-btn');
        if (!btn) {
          btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'bb-q-report-btn';
          btn.style.cssText =
            'display:inline-flex;align-items:center;gap:3px;margin:4px 0 6px auto;float:right;' +
            'padding:2px 7px;border-radius:99px;border:1px solid rgba(245,158,11,0.45);' +
            'background:rgba(15,23,42,0.85);color:#fde68a;font-size:0.64rem;font-weight:800;cursor:pointer;';
          el.insertAdjacentElement('afterend', btn);
        }

        if (btn.dataset.qText !== text) {
          btn.dataset.qText = text;
          btn.textContent = '🚩 Hata Bildir';
          btn.style.borderColor = 'rgba(245,158,11,0.45)';
          btn.style.color = '#fde68a';
          btn.onclick = function () {
            openReportPopover(btn, text);
          };
        }
      });
    });
  }

  const obs = new MutationObserver(attachReportButtons);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      attachReportButtons();
      obs.observe(document.body, { childList: true, subtree: true, characterData: true });
    });
  } else {
    attachReportButtons();
    obs.observe(document.body, { childList: true, subtree: true, characterData: true });
  }
})();
(function initCentralHintManager() {
  const FREE_HINTS_PER_SESSION = 3;
  const HINT_BTN_SELECTORS = [
    '#cz-one-btn',
    '#cz-three-btn',
    '#hm-hint-btn',
    '#hm-step-btn',
    '#ac-one-btn',
    '#ac-five-btn',
    '#ss-hint-btn',
    '#bc-half-btn',
    '#bc-time-btn',
    '[id*="hint"]',
    '[id*="ipucu"]',
    '.hint-btn'
  ].join(',');

  const usedByGame = {};

  function getGameKey() {
    return (location.pathname.split('/').pop() || 'genel')
      .replace(/\.html$/i, '')
      .toLowerCase();
  }

  function getUsedCount() {
    const key = getGameKey();
    return usedByGame[key] || 0;
  }

  function incUsedCount() {
    const key = getGameKey();
    usedByGame[key] = getUsedCount() + 1;
    return usedByGame[key];
  }

  // Yeni oyunların kendi içinden çağırabileceği ortak yardımcı
  window.bbConsumeHintWithQuota = function (onGranted, onCancel) {
    const used = getUsedCount();
    if (used < FREE_HINTS_PER_SESSION) {
      incUsedCount();
      if (typeof onGranted === 'function') onGranted();
      return;
    }

    if (!window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      incUsedCount();
      if (typeof onGranted === 'function') onGranted();
      return;
    }

    window.gosterOdulluReklam(
      function onReward() {
        incUsedCount();
        if (typeof onGranted === 'function') onGranted();
      },
      function onAbort() {
        if (typeof onCancel === 'function') onCancel();
      }
    );
  };

  // Eski oyunlardaki ipucu düğmelerini capture fazında tek merkezden yakalar
  document.addEventListener('click', function (e) {
    const btn = e.target && e.target.closest ? e.target.closest(HINT_BTN_SELECTORS) : null;
    if (!btn || btn.disabled) return;

    if (btn.dataset.bbHintPass === '1') {
      delete btn.dataset.bbHintPass;
      return;
    }

    const used = getUsedCount();
    if (used < FREE_HINTS_PER_SESSION || !window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      incUsedCount();
      return;
    }

    e.preventDefault();
    e.stopImmediatePropagation();

    window.gosterOdulluReklam(
      function onReward() {
        incUsedCount();
        btn.dataset.bbHintPass = '1';
        btn.click();
      },
      function onAbort() {}
    );
  }, true);
})();
(function () {
  "use strict";

     function waitForWindowDb(cb, tries) {
    var left = typeof tries === "number" ? tries : 12;
    if (window.db) {
      cb(window.db);
      return;
    }
    if (left <= 0) {
      cb(null);
      return;
    }
    setTimeout(function () {
      waitForWindowDb(cb, left - 1);
    }, 250);
  }


  function detectGameId() {
    var file = (location.pathname.split("/").pop() || "genel").replace(/\.html?$/i, "");
    return file.slice(0, 40) || "genel";
  }

  function detectVisibleQuestion() {
    var selectors = ["#qLabel", "#soru-metni", "#soruMetni", "#question", ".soru-metni", ".question-text", "#geri-bildirim", "h2"];
    for (var i = 0; i < selectors.length; i++) {
      var el = document.querySelector(selectors[i]);
      var txt = el ? String(el.textContent || "").trim() : "";
      if (txt.length >= 5) {
        return txt.slice(0, 500);
      }
    }
    return (document.title || "Soru bildirimi").slice(0, 500);
  }

  function sendGlobalReport(payload, done) {
    var kayit = {
      oyun: String((payload && payload.oyun) || detectGameId()).slice(0, 40),
      soru: String((payload && payload.soru) || detectVisibleQuestion()).slice(0, 500),
      sebep: String((payload && payload.sebep) || "Hatalı soru bildirimi").slice(0, 60),
      createdAt: Date.now()
    };
    if (kayit.soru.length < 5) {
      kayit.soru = "Soru: " + kayit.soru;
    }
    if (kayit.sebep.length < 2) {
      kayit.sebep = "Diğer";
    }

       waitForWindowDb(async function (db) {
      if (!db) {
        done(false);
        return;
      }
      try {
        var host = ["www", "gstatic", "com"].join(".");
        var modUrl = ["https:/", host, "firebasejs", "10.12.2", "firebase-firestore.js"].join("/");
        var fs = await import(modUrl);
        await fs.addDoc(fs.collection(db, "soru_hatalari"), kayit);
        done(true);
      } catch (e) {
        done(false);
      }
    }, 12);

  }

  window.ZekaSistemi = window.ZekaSistemi || {};
  window.ZekaSistemi.soruHatasiBildir = function (payload, cb) {
    sendGlobalReport(payload, function (ok) {
      if (typeof cb === "function") cb(ok);
    });
  };

  function mountGlobalReportButton() {
    if (document.getElementById("bb-global-report-btn")) return;
    var path = location.pathname.split("/").pop() || "";
    if (!path || path === "index.html") return;

    var btn = document.createElement("button");
    btn.type = "button";
    btn.id = "bb-global-report-btn";
    btn.textContent = "⚑ Hata Bildir";
          btn.style.cssText =
      "position:fixed;right:12px;bottom:54px;z-index:9990;border:1px solid rgba(250,204,21,0.55);" +
      "background:rgba(15,23,42,0.92);color:#facc15;font-size:12px;font-weight:800;" +
      "padding:7px 11px;border-radius:999px;cursor:pointer;box-shadow:0 6px 18px rgba(0,0,0,0.45);";


    btn.addEventListener("click", function () {
      var soruMetni = detectVisibleQuestion();
      var sebep = window.prompt("Hata sebebini kısaca yaz (ör. Yanlış cevap, Yazım hatası):", "Yanlış cevap");
      if (sebep === null) return;
      btn.disabled = true;
      btn.textContent = "Gönderiliyor...";
      sendGlobalReport({ soru: soruMetni, sebep: sebep }, function (ok) {
        btn.disabled = false;
        btn.textContent = ok ? "✓ İletildi" : "⚑ Tekrar Dene";
        setTimeout(function () {
          btn.textContent = "⚑ Hata Bildir";
        }, 2200);
      });
    });

    document.body.appendChild(btn);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountGlobalReportButton);
  } else {
    mountGlobalReportButton();
  }
})();
(function () {
  "use strict";

  var AD_STATE_KEY = "bb_ad_state_v1";
  var ONLINE_GAMES = ["maskeliduello", "hizliduel"];
  var ONLINE_EVERY_N_MATCHES = 4;
  var DAILY_INTERSTITIAL_LIMIT = 3;
  var MIN_COOLDOWN_MS = 3 * 60 * 1000;

  function todayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function detectGameKey() {
    return (location.pathname.split("/").pop() || "genel").replace(/\.html?$/i, "").toLowerCase();
  }

  function readAdState() {
    var today = todayKey();
    try {
      var parsed = JSON.parse(localStorage.getItem(AD_STATE_KEY) || "{}");
      if (parsed.day !== today) {
        return { day: today, dailyShown: 0, lastShownAt: 0, matchCounts: {} };
      }
      parsed.matchCounts = parsed.matchCounts || {};
      return parsed;
    } catch (e) {
      return { day: today, dailyShown: 0, lastShownAt: 0, matchCounts: {} };
    }
  }

  function writeAdState(st) {
    try {
      localStorage.setItem(AD_STATE_KEY, JSON.stringify(st));
    } catch (e) {}
  }

  function triggerInterstitial(gameKey, done) {
    if (typeof window.bbShowInterstitial === "function") {
      try {
        window.bbShowInterstitial(gameKey, done);
        return;
      } catch (e) {}
    }
    if (typeof done === "function") done(false);
  }

  function triggerRewarded(gameKey, reason, onReward) {
    if (typeof window.bbShowRewarded === "function") {
      try {
        window.bbShowRewarded(gameKey, reason, onReward);
        return;
      } catch (e) {}
    }
    if (typeof onReward === "function") onReward(true);
  }

  window.ReklamKancasi = {
    oyunBitti: function (customGameKey, done) {
      var key = String(customGameKey || detectGameKey()).toLowerCase();
      var st = readAdState();
      var now = Date.now();
      st.matchCounts[key] = (st.matchCounts[key] || 0) + 1;

      var isOnline = ONLINE_GAMES.indexOf(key) !== -1;
      var shouldShow = isOnline
        ? (st.matchCounts[key] % ONLINE_EVERY_N_MATCHES === 0)
        : (st.dailyShown < DAILY_INTERSTITIAL_LIMIT && (now - (st.lastShownAt || 0)) >= MIN_COOLDOWN_MS);

      if (shouldShow) {
        st.dailyShown += 1;
        st.lastShownAt = now;
        writeAdState(st);
        triggerInterstitial(key, done);
        return;
      }

      writeAdState(st);
      if (typeof done === "function") done(false);
    },

    ipucuIste: function (reason, onReward, customGameKey) {
      var key = String(customGameKey || detectGameKey()).toLowerCase();
      triggerRewarded(key, String(reason || "ipucu"), onReward);
    }
  };
})();
