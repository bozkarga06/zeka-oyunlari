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
})();

(function () {
  if ('caches' in window) {
    caches.keys().then(names => names.forEach(name => caches.delete(name)));
  }
})();
// ==================== FIREBASE CANLI BULUT SIRALAMA MOTORU ====================
(async function initBrainBoxCloud() {
  try {
        const proto = "https" + "://";
    const host = "w" + "ww.gstatic.com";
    const base = proto + host + "/firebasejs/10.12.2/";
    const { initializeApp } = await import(base + "firebase-app.js");
    const { getFirestore, doc, setDoc, getDoc, collection, query, where, orderBy, limit, getDocs } = await import(base + 'firebase-firestore.js');


    const firebaseConfig = {
      apiKey: "AIzaSyDt-h4gIJxAqV4D64tVwjpIDVxaG04Udbw",
      authDomain: "brainbox-e6a17" + ".firebaseapp.com",
      projectId: "brainbox-e6a17",
      storageBucket: "brainbox-e6a17.firebasestorage.app",
      messagingSenderId: "613154470151",
      appId: "1:613154470151:web:cef7b50b6194c44c6c6da2"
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

    function getRankBadgeText(pts) {
      if (pts >= 25000) return '🏆 Efsane';
      if (pts >= 15000) return '👑 Büyük Usta';
      if (pts >= 9000) return '💎 Dahi';
      if (pts >= 5500) return '🎓 Usta';
      if (pts >= 3000) return '🧠 Bilgin';
      if (pts >= 1500) return '⚔️ Stratejist';
      if (pts >= 500) return '🧭 Kaşif';
      return '🌱 Çırak';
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
          const ref = doc(db, "leaderboard", uid);
          const snap = await getDoc(ref);

          if (!snap.exists()) {
            await setDoc(ref, {
              name: name,
              dayKey: dayKey,
              dailyScore: Math.max(addedPts, totalPts),
              weekKey: weekKey,
              weeklyScore: Math.max(addedPts, totalPts),
              monthKey: monthKey,
              monthlyScore: Math.max(addedPts, totalPts),
              totalScore: totalPts,
              updatedAt: Date.now()
            });
          } else {
            const data = snap.data();
            const newDaily = (data.dayKey === dayKey) ? (data.dailyScore || 0) + addedPts : addedPts;
            const newWeekly = (data.weekKey === weekKey) ? (data.weeklyScore || 0) + addedPts : addedPts;
            const newMonthly = (data.monthKey === monthKey) ? (data.monthlyScore || 0) + addedPts : addedPts;
            await setDoc(ref, {
              name: name,
              dayKey: dayKey,
              dailyScore: newDaily,
              weekKey: weekKey,
              weeklyScore: newWeekly,
              monthKey: monthKey,
              monthlyScore: newMonthly,
              totalScore: totalPts,
              updatedAt: Date.now()
            }, { merge: true });
          }
          if (typeof window.refreshOnlineLeaderboard === 'function') {
            window.refreshOnlineLeaderboard();
          }
        } catch (e) {
          console.warn("Bulut senkronizasyon uyarısı:", e);
        }
      },
          fetchLeaderboard: async function (period) {
        try {
          const { dayKey, weekKey, monthKey } = getPeriods();
          let q;
          if (period === 'daily') {
            q = query(collection(db, "leaderboard"), where("dayKey", "==", dayKey), limit(50));
          } else if (period === 'weekly') {
            q = query(collection(db, "leaderboard"), where("weekKey", "==", weekKey), limit(50));
          } else if (period === 'monthly') {
            q = query(collection(db, "leaderboard"), where("monthKey", "==", monthKey), limit(50));
          } else {
            q = query(collection(db, "leaderboard"), orderBy("totalScore", "desc"), limit(50));
          }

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
          console.error("Sıralama çekme hatası:", e);
          return null;
        }
      }
    };

    await window.BrainBoxCloud.syncScore(0);
  } catch (err) {
    console.warn("Firebase modül yükleme hatası:", err);
  }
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
      return `${months.at(now.getMonth())} ${now.getFullYear()} Sıralaması`;
    }
    return 'Tüm Zamanların En İyileri';
  }

  function injectLeaderboardStyles() {
    if (document.getElementById('zeka-lb-style')) return;
    const st = document.createElement('style');
    st.id = 'zeka-lb-style';
    st.textContent = `
      .zrh-lb-btn { background: rgba(56, 189, 248, 0.2); border: 1px solid #38bdf8; color: #bae6fd; padding: 5px 10px; border-radius: 9px; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
      .zrh-lb-panel { display: none; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.12); }
      .zrh-lb-panel.open { display: block; }
      .zrh-lb-tabs { display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-bottom: 8px; }
      .zrh-lb-tab { padding: 6px 4px; border-radius: 8px; border: 1px solid rgba(255, 255, 255, 0.14); background: rgba(30, 41, 59, 0.75); color: #cbd5e1; font-size: 0.78rem; font-weight: 700; cursor: pointer; }
      .zrh-lb-tab.active { background: linear-gradient(135deg, #0284c7, #2563eb); color: #fff; border-color: #7dd3fc; }
      .zrh-lb-list { display: flex; flex-direction: column; gap: 5px; max-height: 240px; overflow-y: auto; }
      .zrh-lb-row { display: flex; justify-content: space-between; align-items: center; padding: 6px 10px; border-radius: 9px; background: rgba(30, 41, 59, 0.78); font-size: 0.82rem; }
      .zrh-lb-row.me { background: rgba(16, 185, 129, 0.22); border: 1px solid #34d399; }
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
      listHtml = `<div style="text-align:center;padding:12px;color:#94a3b8;font-size:0.8rem;">⏳ Canlı sıralama yükleniyor...</div>`;
    } else if (liveRows.length === 0) {
      listHtml = `<div style="text-align:center;padding:12px;color:#94a3b8;font-size:0.8rem;">Henüz skor bulunamadı. Bir oyun bitir, ilk sıraya yerleş! 🚀</div>`;
    } else {
      const top10 = liveRows.slice(0, 10);
      listHtml = top10.map((row, idx) => `
        <div class="zrh-lb-row ${row.isMe ? 'me' : ''}">
          <div>
            <span class="zrh-lb-pos">${medals.at(idx) || (idx + 1) + '.'}</span>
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
              <strong>${meRow.name} (Sen)</strong>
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

(function () {
  const STORAGE_POINTS = 'zekaToplamPuan';
  const STORAGE_ALT_POINTS = 'zeka_toplam_puan';
  const STORAGE_QUESTS = 'zeka_gunluk_gorevler_v1';
  const STORAGE_PLAYER_NAME = 'zeka_oyuncu_adi';

  function getPlayerName() {
    return localStorage.getItem(STORAGE_PLAYER_NAME) || 'Oyuncu';
  }

  window.setZekaPlayerName = function () {
    const current = getPlayerName();
    const nextName = prompt('Oyuncu adınızı girin (Sıralamada görünecek):', current);
    if (nextName && nextName.trim()) {
      localStorage.setItem(STORAGE_PLAYER_NAME, nextName.trim().slice(0, 18));
      renderRankBar();
      if (window.BrainBoxCloud && typeof window.BrainBoxCloud.syncScore === 'function') {
        window.BrainBoxCloud.syncScore(0);
      }
    }
  };


  const RANKS = [
    { min: 0, title: 'Çırak', icon: '🌱' },
    { min: 500, title: 'Kaşif', icon: '🧭' },
    { min: 1500, title: 'Stratejist', icon: '⚔️' },
    { min: 3000, title: 'Bilgin', icon: '🧠' },
    { min: 5500, title: 'Usta', icon: '🎓' },
    { min: 9000, title: 'Dahi', icon: '💎' },
    { min: 15000, title: 'Büyük Usta', icon: '👑' },
    { min: 25000, title: 'Efsane', icon: '🏆' }
  ];

  function getTodayKey() {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function getPoints() {
    const p1 = parseInt(localStorage.getItem(STORAGE_POINTS) || '0', 10);
    const p2 = parseInt(localStorage.getItem(STORAGE_ALT_POINTS) || '0', 10);
    return Math.max(p1, p2);
  }

  function setPoints(val) {
    const clean = Math.max(0, Math.floor(val));
    localStorage.setItem(STORAGE_POINTS, String(clean));
    localStorage.setItem(STORAGE_ALT_POINTS, String(clean));
  }

  function getRankInfo(pts) {
    let current = RANKS.at(0);
    let next = null;
    for (let i = 0; i < RANKS.length; i++) {
      if (pts >= RANKS.at(i).min) {
        current = RANKS.at(i);
        next = RANKS.at(i + 1) || null;
      }
    }
    const pct = next
      ? Math.min(100, Math.round(((pts - current.min) / (next.min - current.min)) * 100))
      : 100;
    return { current, next, pct };
  }

    function loadDailyState() {
    const today = getTodayKey();
    let state = null;
    try {
      state = JSON.parse(localStorage.getItem(STORAGE_QUESTS) || 'null');
    } catch (e) {}

    if (!state || state.date !== today) {
      state = {
        date: today,
        klasikWins: 0,
        wordLogicWins: 0,
        dailyPts: 0,
        claimed: { q1: false, q2: false, q3: false }
      };
      saveDailyState(state);
    }
    if (typeof state.klasikWins !== 'number') state.klasikWins = 0;
    return state;
  }

  function saveDailyState(state) {
    localStorage.setItem(STORAGE_QUESTS, JSON.stringify(state));
  }

  function addPoints(amount, sourceType) {
    if (!amount || amount <= 0) return;
    const current = getPoints();
    setPoints(current + amount);

    const state = loadDailyState();
    state.dailyPts += amount;
    if (sourceType !== 'quest') {
      const page = location.pathname.toLowerCase();
      if (page.includes('klasik') || sourceType === 'klasik') {
        state.klasikWins += 1;
      }
      if (page.includes('kelime') || sourceType === 'wordlogic') {
        state.wordLogicWins += 1;
      }
    }
    saveDailyState(state);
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
      (qId === 'q3' && state.dailyPts >= 500);

    if (!ok) return;
    state.claimed[qId] = true;
    saveDailyState(state);
    addPoints(bonus, 'quest');
  }
  
  window.ZekaSistemi = {
    puanGetir: getPoints,
    puanEkle: function (pts) { addPoints(pts, 'game'); },
    gorevTopla: claimQuest
  };
  window.puanEkle = window.ZekaSistemi.puanEkle;

  function injectStyles() {
    if (document.getElementById('zeka-rank-style')) return;
    const st = document.createElement('style');
    st.id = 'zeka-rank-style';
    st.textContent = `
      #zeka-rank-hub {
        width: 100%;
        max-width: 680px;
        margin: 0 auto 10px;
        background: rgba(15, 23, 42, 0.92);
        border: 1px solid rgba(56, 189, 248, 0.28);
        border-radius: 14px;
        padding: 10px 14px;
        color: #f8fafc;
        font-family: system-ui, -apple-system, sans-serif;
        box-sizing: border-box;
      }
      #zeka-rank-hub * { box-sizing: border-box; }
      .zrh-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; }
      .zrh-rank { display: flex; align-items: center; gap: 8px; font-weight: 800; font-size: 0.92rem; }
      .zrh-badge { background: linear-gradient(135deg, #0284c7, #2563eb); padding: 3px 10px; border-radius: 999px; font-size: 0.8rem; }
      .zrh-pts { font-size: 0.85rem; color: #fde047; font-weight: 700; }
      .zrh-quest-btn { background: rgba(245, 158, 11, 0.2); border: 1px solid #f59e0b; color: #fde68a; padding: 5px 10px; border-radius: 9px; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
      .zrh-bar-wrap { width: 100%; height: 6px; background: rgba(255, 255, 255, 0.1); border-radius: 999px; overflow: hidden; margin-top: 8px; }
      .zrh-bar-fill { height: 100%; background: linear-gradient(90deg, #38bdf8, #22c55e); transition: width 0.35s ease; }
      .zrh-quests { display: none; margin-top: 10px; padding-top: 10px; border-top: 1px solid rgba(255, 255, 255, 0.1); flex-direction: column; gap: 7px; }
      .zrh-quests.open { display: flex; }
      .zrh-q-item { display: flex; justify-content: space-between; align-items: center; gap: 8px; background: rgba(30, 41, 59, 0.8); padding: 7px 10px; border-radius: 10px; font-size: 0.82rem; }
      .zrh-claim { border: none; border-radius: 8px; padding: 5px 10px; font-weight: 700; font-size: 0.78rem; cursor: pointer; background: #334155; color: #94a3b8; }
      .zrh-claim.ready { background: #16a34a; color: #fff; }
      .zrh-claim.done { background: rgba(34, 197, 94, 0.2); color: #86efac; cursor: default; }
    `;
    document.head.appendChild(st);
  }
  function renderRankBar() {
    injectStyles();
    let hub = document.getElementById('zeka-rank-hub');
    const wasOpen = hub && hub.querySelector('.zrh-quests')?.classList.contains('open');

    if (!hub) {
      hub = document.createElement('div');
      hub.id = 'zeka-rank-hub';
      const nav = document.querySelector('.hub-nav');
      if (nav && nav.parentNode) {
        nav.parentNode.insertBefore(hub, nav.nextSibling);
      } else if (document.body) {
        document.body.prepend(hub);
      }
    }

    const pts = getPoints();
    const { current, next, pct } = getRankInfo(pts);
    const state = loadDailyState();

        const quests = [
      { id: 'q1', text: `Klasik oyun tamamla (${Math.min(1, state.klasikWins)}/1)`, bonus: 100, ready: state.klasikWins >= 1, done: state.claimed.q1 },
      { id: 'q2', text: `Kelime veya Mantık oyunu çöz (${Math.min(1, state.wordLogicWins)}/1)`, bonus: 150, ready: state.wordLogicWins >= 1, done: state.claimed.q2 },
      { id: 'q3', text: `Bugün 500 puan topla (${Math.min(500, state.dailyPts)}/500)`, bonus: 200, ready: state.dailyPts >= 500, done: state.claimed.q3 }
    ];


    const readyCount = quests.filter(q => q.ready && !q.done).length;
    const nextText = next ? `Sonraki: ${next.icon} ${next.title} (${next.min.toLocaleString('tr-TR')})` : 'En Üst Rütbe!';

    hub.innerHTML = `
      <div class="zrh-top">
        <div class="zrh-rank">
          <button type="button" onclick="window.setZekaPlayerName()" title="İsmi Değiştir" style="background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.2);color:#fff;padding:3px 9px;border-radius:8px;font-weight:700;font-size:0.82rem;cursor:pointer;">
            👤 ${getPlayerName()} ✏️
          </button>
          <span class="zrh-badge">${current.icon} ${current.title}</span>
          <span class="zrh-pts">🏆 ${pts.toLocaleString('tr-TR')} Puan</span>
        </div>

        <div style="display:flex;align-items:center;gap:8px;">
          <span style="font-size:0.75rem;color:#94a3b8;">${nextText}</span>
          <button type="button" class="zrh-quest-btn" onclick="document.querySelector('#zeka-rank-hub .zrh-quests').classList.toggle('open')">
            📋 Görevler ${readyCount > 0 ? '(' + readyCount + ' Ödül!)' : ''}
          </button>
        </div>
      </div>
      <div class="zrh-bar-wrap"><div class="zrh-bar-fill" style="width:${pct}%"></div></div>
      <div class="zrh-quests ${wasOpen ? 'open' : ''}">
        ${quests.map(q => `
          <div class="zrh-q-item">
            <span>${q.done ? '✅' : '🎯'} ${q.text}</span>
            <button type="button" class="zrh-claim ${q.done ? 'done' : (q.ready ? 'ready' : '')}"
              ${q.done || !q.ready ? 'disabled' : ''}
              onclick="window.ZekaSistemi.gorevTopla('${q.id}', ${q.bonus})">
              ${q.done ? 'Alındı' : '+' + q.bonus + ' Puan'}
            </button>
          </div>
        `).join('')}
      </div>
    `;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', renderRankBar);
  } else {
    renderRankBar();
  }
})();

(function applyColorfulHubNav() {
  if (document.getElementById('zeka-colorful-nav-style')) return;
  const st = document.createElement('style');
  st.id = 'zeka-colorful-nav-style';
  st.textContent = `
    .hub-nav {
      background: linear-gradient(135deg, rgba(15, 23, 42, 0.96) 0%, rgba(30, 27, 75, 0.96) 50%, rgba(17, 24, 39, 0.96) 100%) !important;
      border: 1.5px solid rgba(167, 139, 250, 0.35) !important;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255, 255, 255, 0.12) !important;
      padding: 8px !important;
      border-radius: 18px !important;
      gap: 8px !important;
    }
    .hub-nav a, .hub-link {
      border-radius: 13px !important;
      font-weight: 800 !important;
      transition: all 0.25s ease !important;
      border: 1px solid rgba(255, 255, 255, 0.1) !important;
    }
    .hub-nav a:nth-child(1), .hub-link:nth-child(1) {
      background: linear-gradient(135deg, rgba(139, 92, 246, 0.22), rgba(236, 72, 153, 0.22)) !important;
      color: #f5d0fe !important;
    }
    .hub-nav a:nth-child(1).active, .hub-link:nth-child(1).active {
      background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
      color: #ffffff !important;
      border-color: #f9a8d4 !important;
      box-shadow: 0 4px 18px rgba(236, 72, 153, 0.5) !important;
    }
    .hub-nav a:nth-child(2), .hub-link:nth-child(2) {
      background: linear-gradient(135deg, rgba(16, 185, 129, 0.22), rgba(6, 182, 212, 0.22)) !important;
      color: #a7f3d0 !important;
    }
    .hub-nav a:nth-child(2).active, .hub-link:nth-child(2).active {
      background: linear-gradient(135deg, #10b981, #06b6d4) !important;
      color: #ffffff !important;
      border-color: #6ee7b7 !important;
      box-shadow: 0 4px 18px rgba(16, 185, 129, 0.5) !important;
    }
    .hub-nav a:nth-child(3), .hub-link:nth-child(3) {
      background: linear-gradient(135deg, rgba(249, 115, 22, 0.22), rgba(234, 179, 8, 0.22)) !important;
      color: #fde68a !important;
    }
    .hub-nav a:nth-child(3).active, .hub-link:nth-child(3).active {
      background: linear-gradient(135deg, #f97316, #eab308) !important;
      color: #ffffff !important;
      border-color: #fde047 !important;
      box-shadow: 0 4px 18px rgba(249, 115, 22, 0.5) !important;
    }
  `;
  document.head.appendChild(st);
})();


// ==================== GLOBAL SES AÇ / KAPA SİSTEMİ ====================
(function initGlobalMuteSystem() {
  const MUTE_KEY = 'zeka_global_muted';
  let isMuted = localStorage.getItem(MUTE_KEY) === 'true';

  window.ZekaSes = {
    sessizMi: () => isMuted,
    degistir: function () {
      isMuted = !isMuted;
      localStorage.setItem(MUTE_KEY, String(isMuted));
      if (typeof simonSoundOn !== 'undefined') simonSoundOn = !isMuted;
      updateMuteButton();
    }
  };

  const OrigAudioCtx = window.AudioContext || window.webkitAudioContext;
  if (OrigAudioCtx && !OrigAudioCtx._zekaWrapped) {
    const origConnect = AudioNode.prototype.connect;
    AudioNode.prototype.connect = function (dest, outIdx, inIdx) {
      if (dest && this.context && dest === this.context.destination) {
        if (!this.context._masterGain) {
          const mg = this.context.createGain();
          origConnect.call(mg, this.context.destination);
          this.context._masterGain = mg;
        }
        this.context._masterGain.gain.value = isMuted ? 0 : 1;
        return origConnect.call(this, this.context._masterGain, outIdx, inIdx);
      }
      return origConnect.apply(this, arguments);
    };
    OrigAudioCtx._zekaWrapped = true;
  }

  function updateMuteButton() {
    const btn = document.getElementById('zrh-mute-btn');
    if (!btn) return;
    btn.textContent = isMuted ? '🔇' : '🔊';
    btn.title = isMuted ? 'Sesi Aç' : 'Sesi Kapat';
    btn.style.opacity = isMuted ? '0.65' : '1';
  }

  function injectMuteButton() {
    const hub = document.getElementById('zeka-rank-hub');
    if (!hub || hub.querySelector('#zrh-mute-btn')) return;
    const questBtn = hub.querySelector('.zrh-quest-btn');
    if (!questBtn) return;

    const btn = document.createElement('button');
    btn.id = 'zrh-mute-btn';
    btn.type = 'button';
    btn.style.cssText = 'background:rgba(255,255,255,0.1);border:1px solid rgba(255,255,255,0.22);color:#fff;padding:5px 9px;border-radius:9px;font-size:0.82rem;cursor:pointer;';
    btn.onclick = () => window.ZekaSes.degistir();
    questBtn.parentNode.insertBefore(btn, questBtn);
    updateMuteButton();
  }

  const obs = new MutationObserver(injectMuteButton);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      injectMuteButton();
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    });
  } else {
    injectMuteButton();
    if (document.body) obs.observe(document.body, { childList: true, subtree: true });
  }
})();
// ==================== GÜNLÜK GİRİŞ SERİSİ (DAILY STREAK) ====================
(function initDailyStreak() {
  const STREAK_KEY = 'brainbox_daily_streak_v1';
  const DATE_KEY = 'brainbox_last_visit_date_v1';

  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  let streak = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);
  const lastVisit = localStorage.getItem(DATE_KEY);
  let bonusGiven = 0;

  if (lastVisit !== todayStr) {
    if (lastVisit === yesterdayStr) {
      streak = (streak || 1) + 1;
    } else {
      streak = 1;
    }
    localStorage.setItem(STREAK_KEY, String(streak));
    localStorage.setItem(DATE_KEY, todayStr);

    if (streak > 1) {
      bonusGiven = Math.min(250, streak * 25);
      if (typeof addGlobalPoints === 'function') {
        addGlobalPoints(bonusGiven);
      } else if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function') {
        window.ZekaSistemi.puanEkle(bonusGiven);
      }
    }
  }

  window._dailyStreakCount = streak;

  function updateStreakBadge() {
    const el = document.getElementById('streakDisplay');
    if (el) {
      el.textContent = `🔥 ${streak} Gün Seri`;
      el.title = `Her gün giriş yaparak serini büyüt! (Güncel seri: ${streak} gün)`;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateStreakBadge);
  } else {
    updateStreakBadge();
  }
  setTimeout(updateStreakBadge, 600);

  if (bonusGiven > 0) {
    setTimeout(() => {
      if (window.OyunEfekt && typeof window.OyunEfekt.bolumGecildi === 'function') {
        window.OyunEfekt.bolumGecildi(`🔥 ${streak}. Gün Serisi! +${bonusGiven} Günlük Giriş Puanı`);
      }
    }, 900);
  }
})();
// ==================== TÜM SAYFALAR İÇİN ORTAK MODERN KATEGORİ MENÜSÜ ====================
(function applyUnifiedHubNavDesign() {
  const style = document.createElement('style');
  style.id = 'unified-hub-nav-style';
  style.textContent = `
    .hub-nav {
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 8px !important;
      background: rgba(15, 23, 42, 0.92) !important;
      padding: 7px 10px !important;
      border-radius: 999px !important;
      border: 1px solid rgba(56, 189, 248, 0.25) !important;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.45) !important;
      margin: 10px auto 12px auto !important;
      width: fit-content !important;
      max-width: 96vw !important;
      flex-wrap: nowrap !important;
    }

    .hub-nav a,
    .hub-nav .hub-link {
      display: inline-flex !important;
      flex-direction: row !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 6px !important;
      padding: 7px 14px !important;
      border-radius: 999px !important;
      text-decoration: none !important;
      font-weight: 800 !important;
      font-size: 0.85rem !important;
      white-space: nowrap !important;
      transition: all 0.22s ease !important;
      border: 1.5px solid transparent !important;
      background: rgba(30, 41, 59, 0.65) !important;
      box-shadow: none !important;
      min-height: auto !important;
      flex: unset !important;
    }

    .hub-nav .nav-icon {
      font-size: 1rem !important;
      line-height: 1 !important;
    }

    /* 1. Sekme: Hafıza (Pembe / Mor Neon) */
    .hub-nav a:nth-child(1) {
      color: #f472b6 !important;
      border-color: rgba(244, 114, 182, 0.35) !important;
    }
    .hub-nav a:nth-child(1).active {
      background: linear-gradient(135deg, #db2777, #9333ea) !important;
      color: #ffffff !important;
      border-color: #f9a8d4 !important;
      box-shadow: 0 0 16px rgba(236, 72, 153, 0.6) !important;
    }

    /* 2. Sekme: Kelime (Turkuaz / Yeşil Neon) */
    .hub-nav a:nth-child(2) {
      color: #2dd4bf !important;
      border-color: rgba(45, 212, 191, 0.35) !important;
    }
    .hub-nav a:nth-child(2).active {
      background: linear-gradient(135deg, #0d9488, #0284c7) !important;
      color: #ffffff !important;
      border-color: #5eead4 !important;
      box-shadow: 0 0 16px rgba(20, 184, 166, 0.6) !important;
    }

    /* 3. Sekme: Klasik (Turuncu / Altın Neon) */
    .hub-nav a:nth-child(3) {
      color: #fbbf24 !important;
      border-color: rgba(251, 191, 36, 0.35) !important;
    }
    .hub-nav a:nth-child(3).active {
      background: linear-gradient(135deg, #d97706, #ea580c) !important;
      color: #ffffff !important;
      border-color: #fde68a !important;
      box-shadow: 0 0 16px rgba(245, 158, 11, 0.6) !important;
    }

    /* 4. Sekme: Satranç (Mavi / İndigo Neon) */
    .hub-nav a:nth-child(4) {
      color: #818cf8 !important;
      border-color: rgba(129, 140, 248, 0.35) !important;
    }
    .hub-nav a:nth-child(4).active {
      background: linear-gradient(135deg, #4f46e5, #2563eb) !important;
      color: #ffffff !important;
      border-color: #c7d2fe !important;
      box-shadow: 0 0 16px rgba(99, 102, 241, 0.6) !important;
    }

    .hub-nav a:hover {
      transform: translateY(-1px) !important;
      filter: brightness(1.15) !important;
    }

    /* Mobil ekranlarda taşmayı önleyen kompakt boyut */
    @media (max-width: 480px) {
      .hub-nav {
        gap: 5px !important;
        padding: 6px 7px !important;
      }
      .hub-nav a,
      .hub-nav .hub-link {
        padding: 6px 9px !important;
        font-size: 0.76rem !important;
        gap: 4px !important;
      }
    }
  `;
  document.head.appendChild(style);
})();
// ==================== 4. SEKMİYİ OTOMATİK "STRATEJİ" YAP ====================
(function renameFourthTabToStrategy() {
  function updateTab() {
    document.querySelectorAll('.hub-nav a:nth-child(4)').forEach(link => {
      link.innerHTML = '<span class="nav-icon">🎯</span><span>Strateji</span>';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', updateTab);
  } else {
    updateTab();
  }
})();
// ==================== 5. ANA KATEGORİ: ARENA (MOBİLDE TAŞMASIZ 5'Lİ MENÜ) ====================
(function injectFifthArenaTab() {
  const st = document.createElement('style');
  st.textContent = `
    .hub-nav a:nth-child(5) {
      color: #f43f5e !important;
      border-color: rgba(244, 63, 94, 0.38) !important;
    }
    .hub-nav a:nth-child(5).active {
      background: linear-gradient(135deg, #e11d48, #be123c) !important;
      color: #ffffff !important;
      border-color: #fda4af !important;
      box-shadow: 0 0 16px rgba(225, 29, 72, 0.6) !important;
    }
    @media (max-width: 520px) {
      .hub-nav {
        display: grid !important;
        grid-template-columns: repeat(5, 1fr) !important;
        width: 96vw !important;
        max-width: 96vw !important;
        gap: 4px !important;
        padding: 5px !important;
        border-radius: 16px !important;
      }
      .hub-nav a, .hub-nav .hub-link {
        flex-direction: column !important;
        padding: 6px 2px !important;
        font-size: 0.70rem !important;
        gap: 2px !important;
        border-radius: 11px !important;
      }
      .hub-nav .nav-icon {
        font-size: 1.05rem !important;
      }
    }
  `;
  document.head.appendChild(st);

  function addArenaLink() {
    document.querySelectorAll('.hub-nav').forEach(nav => {
      if (nav.querySelector('a[href="arena.html"]')) return;
      const a = document.createElement('a');
      a.href = 'arena.html';
      a.className = 'hub-link' + (location.pathname.toLowerCase().includes('arena.html') ? ' active' : '');
      a.innerHTML = '<span class="nav-icon">🏆</span><span>Arena</span>';
      nav.appendChild(a);
    });
  }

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
      const re = new RegExp(w, 'gi');
      out = out.replace(re, '***');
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
    if (box) {
      box.scrollTop = box.scrollHeight;
    }
  }



  function injectChatUI() {
    if (document.getElementById('zeka-chat-fab')) return;

    const st = document.createElement('style');
    st.textContent = `
      #zeka-chat-fab {
        position: fixed; right: 6px; top: 42%; z-index: 9990;
        height: 30px; padding: 0 10px;
        background: linear-gradient(135deg, rgba(2, 132, 199, 0.90), rgba(37, 99, 235, 0.90));
        color: #fff; border: 1.5px solid #7dd3fc; border-radius: 999px;
        font-weight: 800; font-size: 0.74rem; letter-spacing: 0.2px;
        box-shadow: 0 4px 14px rgba(2, 132, 199, 0.45); cursor: grab;
        display: inline-flex; align-items: center; justify-content: center; gap: 4px;
        touch-action: none; user-select: none; white-space: nowrap;
        transition: left 0.22s ease, right 0.22s ease, transform 0.15s ease;
      }
      #zeka-chat-fab.dragging {
        cursor: grabbing;
        transition: none;
        transform: scale(1.08);
      }
      @keyframes zekaChatPulse {
        0%   { transform: scale(1);    box-shadow: 0 0 0 0 rgba(244, 63, 94, 0.9); }
        50%  { transform: scale(1.1);  box-shadow: 0 0 18px 6px rgba(250, 204, 21, 0.85); }
        100% { transform: scale(1);    box-shadow: 0 0 0 0 rgba(244, 63, 94, 0); }
      }
      #zeka-chat-fab.has-unread {
        background: linear-gradient(135deg, #f43f5e, #f59e0b) !important;
        border: 1.5px solid #fef08a !important;
        animation: zekaChatPulse 1s infinite !important;
      }
      #zeka-chat-drawer {
        position: fixed; left: 50%; bottom: 16px; transform: translateX(-50%); z-index: 9991;
        width: 340px; max-width: 94vw; background: rgba(15, 23, 42, 0.97);
        border: 1.5px solid rgba(56, 189, 248, 0.45); border-radius: 16px;
        box-shadow: 0 16px 40px rgba(0,0,0,0.75); display: none;
        flex-direction: column; overflow: hidden; backdrop-filter: blur(8px);
      }
      #zeka-chat-drawer.open { display: flex; }
      #zeka-chat-msgs {
        height: 230px; overflow-y: auto; padding: 10px;
        display: flex; flex-direction: column; gap: 6px; font-size: 0.82rem;
      }
      .zchat-msg {
        background: rgba(30, 41, 59, 0.88); padding: 6px 9px; border-radius: 10px;
        color: #f1f5f9; line-height: 1.35; word-break: break-word;
      }
      .zchat-msg.invite {
        background: rgba(16, 185, 129, 0.2); border: 1px solid #34d399;
      }
    `;
    document.head.appendChild(st);

    const fab = document.createElement('button');
    fab.id = 'zeka-chat-fab';
    fab.type = 'button';
    fab.title = 'Sohbet (Sürükleyerek taşıyabilirsiniz)';
    fab.innerHTML = '💬 <span>Sohbet</span>';

    try {
      const savedPos = JSON.parse(localStorage.getItem('zeka_chat_fab_pos') || 'null');
      if (savedPos && typeof savedPos.top === 'number') {
        const clampedTop = Math.max(56, Math.min(window.innerHeight - 60, savedPos.top));
        fab.style.top = clampedTop + 'px';
        if (savedPos.side === 'left') {
          fab.style.left = '6px';
          fab.style.right = 'auto';
        } else {
          fab.style.right = '6px';
          fab.style.left = 'auto';
        }
      }
    } catch (e) {}

    const drawer = document.createElement('div');
    drawer.id = 'zeka-chat-drawer';
    drawer.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:rgba(30,41,59,0.95);border-bottom:1px solid rgba(255,255,255,0.1);">
        <strong style="color:#38bdf8;font-size:0.88rem;">💬 Oyuncu Sohbeti & Oda Davet</strong>
        <button id="zeka-chat-close" type="button" style="background:none;border:none;color:#94a3b8;font-size:1rem;cursor:pointer;">✖</button>
      </div>
      <div id="zeka-chat-msgs"><div style="color:#94a3b8;text-align:center;padding:16px;">Mesajlar yükleniyor...</div></div>
      <div style="padding:7px 8px;background:rgba(15,23,42,0.95);border-top:1px solid rgba(255,255,255,0.1);display:flex;flex-direction:column;gap:6px;">
        <button id="zeka-chat-invite-btn" type="button" style="width:100%;background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;border:none;padding:6px;border-radius:8px;font-weight:800;font-size:0.78rem;cursor:pointer;">📢 Aktif Oda Kodunu Sohbete Gönder</button>
        <form id="zeka-chat-form" style="display:flex;gap:5px;">
          <input id="zeka-chat-input" type="text" maxlength="120" placeholder="Mesaj yaz (örn: 4321 Arena gelin)..." style="flex:1;padding:7px 9px;border-radius:8px;border:1px solid #475569;background:#1e293b;color:#fff;font-size:0.82rem;">
          <button type="submit" style="background:#22c55e;color:#fff;border:none;padding:7px 11px;border-radius:8px;font-weight:800;cursor:pointer;">Gönder</button>
        </form>
      </div>
    `;

    document.body.appendChild(fab);
    document.body.appendChild(drawer);
    let startX = 0, startY = 0, origLeft = 0, origTop = 0, moved = false, pointerActive = false;

    fab.addEventListener('pointerdown', (e) => {
      pointerActive = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      const rect = fab.getBoundingClientRect();
      origLeft = rect.left;
      origTop = rect.top;
      fab.classList.add('dragging');
      if (fab.setPointerCapture) fab.setPointerCapture(e.pointerId);
    });

    fab.addEventListener('pointermove', (e) => {
      if (!pointerActive) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 6 || Math.abs(dy) > 6) moved = true;
      if (!moved) return;

      const newLeft = Math.max(4, Math.min(window.innerWidth - 48, origLeft + dx));
      const newTop = Math.max(52, Math.min(window.innerHeight - 56, origTop + dy));
      fab.style.left = newLeft + 'px';
      fab.style.right = 'auto';
      fab.style.top = newTop + 'px';
    });

    const endDrag = (e) => {
      if (!pointerActive) return;
      pointerActive = false;
      fab.classList.remove('dragging');
      if (fab.releasePointerCapture && e.pointerId !== undefined) {
        try { fab.releasePointerCapture(e.pointerId); } catch (err) {}
      }

      if (moved) {
        const rect = fab.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const side = centerX < window.innerWidth / 2 ? 'left' : 'right';
        if (side === 'left') {
          fab.style.left = '6px';
          fab.style.right = 'auto';
        } else {
          fab.style.right = '6px';
          fab.style.left = 'auto';
        }
        try {
          localStorage.setItem('zeka_chat_fab_pos', JSON.stringify({ side, top: Math.round(rect.top) }));
        } catch (err) {}
      } else {
        const opening = !drawer.classList.contains('open');
        drawer.classList.toggle('open');
        if (opening) {
          startListeningChat();
          requestAnimationFrame(markChatAsReadAndScroll);
          setTimeout(markChatAsReadAndScroll, 120);
          setTimeout(markChatAsReadAndScroll, 350);
        }
      }
    };

    fab.addEventListener('pointerup', endDrag);
    fab.addEventListener('pointercancel', endDrag);
        fab.addEventListener('click', () => {
      if (drawer.classList.contains('open')) {
        markChatAsReadAndScroll();
      }
    });


    document.getElementById('zeka-chat-close').onclick = () => drawer.classList.remove('open');

    document.getElementById('zeka-chat-form').onsubmit = async (e) => {
      e.preventDefault();
      const inp = document.getElementById('zeka-chat-input');
      const raw = inp.value;
      if (!raw || !raw.trim()) return;
      inp.value = '';
      await sendChatMessage(raw, false);
    };

    document.getElementById('zeka-chat-invite-btn').onclick = async () => {
      const pageText = document.body.innerText || '';
      const match = pageText.match(/Oda Kodu:\s*([A-Z0-9]{4})/i);
      const code = match ? match[1] : prompt('Paylaşmak istediğiniz 4 haneli Oda Kodunu girin (örn: 4321):');
      if (!code || !code.trim()) return;
      const pageName = location.pathname.includes('arena') ? '🏆 Bilgi Arena'
        : location.pathname.includes('satranc') ? '🎯 Strateji (Satranç/Dama/Tavla/Amiral)'
        : location.pathname.includes('klasik') ? '🎮 XOX' : '🧠 Hafıza';
      await sendChatMessage(`🚀 ${code.trim().toUpperCase()} nolu ${pageName} odasına rakip bekleniyor! Gelin!`, true);
    };
  }

  async function getFirestoreChatRefs() {
    const proto = 'https' + '://';
    const host = 'www.' + 'gstatic.com';
    const base = proto + host + '/firebasejs/10.12.2/';
    const { getApps } = await import(base + 'firebase-app.js');
    const fs = await import(base + 'firebase-firestore.js');
    const apps = getApps();
    if (!apps.length) return null;
    return { db: fs.getFirestore(apps[0]), fs };
  }

    async function sendChatMessage(rawText, isInvite) {
    if (Date.now() - lastSentAt < 2000) return;
    const text = cleanText(rawText);
    if (!text) return;
    lastSentAt = Date.now();

    try {
      const refObj = await getFirestoreChatRefs();
      if (!refObj) return;
      const { db, fs } = refObj;
      const sender = (localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu').slice(0, 20);
      await fs.addDoc(fs.collection(db, 'global_chat'), {
        sender,
        text,
        isInvite: Boolean(isInvite),
        createdAt: Date.now()
      });

      // Sohbet 1000 mesajı aşarsa en eski fazlalıkları arka planda temizle
      try {
        const countQ = fs.query(fs.collection(db, 'global_chat'), fs.orderBy('createdAt', 'desc'), fs.limit(1050));
        const countSnap = await fs.getDocs(countQ);
        if (countSnap.size > 1000) {
          let i = 0;
          countSnap.forEach(d => {
            i++;
            if (i > 1000) fs.deleteDoc(d.ref).catch(() => {});
          });
        }
      } catch (cleanErr) {}
    } catch (e) {
      console.warn('Sohbet gönderim uyarısı:', e);
    }
  }


  async function startListeningChat() {
    if (chatUnsub) return;
    try {
      const refObj = await getFirestoreChatRefs();
      if (!refObj) return;
      const { db, fs } = refObj;
      const q = fs.query(fs.collection(db, 'global_chat'), fs.orderBy('createdAt', 'desc'), fs.limit(25));
           chatUnsub = fs.onSnapshot(q, (snap) => {
        const box = document.getElementById('zeka-chat-msgs');
        if (!box) return;
        const list = [];
        snap.forEach(d => list.push({ id: d.id, ...d.data() }));
        list.reverse();

        if (list.length === 0) {
          box.innerHTML = '<div style="color:#94a3b8;text-align:center;padding:16px;">Henüz mesaj yok. İlk mesajı sen yaz! 👋</div>';
          return;
        }

        const myName = (localStorage.getItem('zeka_oyuncu_adi') || localStorage.getItem('zeka_kullanici_adi') || '').trim();
        const hiddenMsgs = JSON.parse(localStorage.getItem('zeka_hidden_chat_ids') || '[]');
        const visibleList = list.filter(m => !hiddenMsgs.includes(m.id));

        box.innerHTML = visibleList.map(m => {
          const safeSender = String(m.sender || 'Oyuncu').replace(/</g, '&lt;');
          const safeText = String(m.text || '').replace(/</g, '&lt;');
          const isOwn = myName && m.sender === myName;
          return `
            <div class="zchat-msg ${m.isInvite ? 'invite' : ''}" style="display:flex;justify-content:space-between;align-items:flex-start;gap:6px;">
              <div><strong style="color:#38bdf8;">${safeSender}:</strong> <span>${safeText}</span></div>
              ${!isOwn ? `<button type="button" data-hide-msg="${m.id}" title="Mesajı Gizle / Şikayet Et" style="background:none;border:none;color:#94a3b8;font-size:0.78rem;cursor:pointer;padding:0 2px;flex-shrink:0;">🚫</button>` : ''}
            </div>
          `;
        }).join('');

                box.querySelectorAll('button[data-hide-msg]').forEach(btn => {
          btn.onclick = async () => {
            const msgId = btn.getAttribute('data-hide-msg');
            if (!confirm('Bu mesajı gizlemek ve uygunsuz içerik olarak bildirmek istiyor musunuz?')) return;

            const msgRow = btn.closest('.zchat-msg');
            const msgText = msgRow ? msgRow.innerText.replace('🚫', '').trim() : '';

            // 1. Kullanıcının ekranından anında gizle
            const cur = JSON.parse(localStorage.getItem('zeka_hidden_chat_ids') || '[]');
            if (!cur.includes(msgId)) cur.push(msgId);
            localStorage.setItem('zeka_hidden_chat_ids', JSON.stringify(cur.slice(-100)));
            if (msgRow) msgRow.remove();
            if (window.OyunEfekt) window.OyunEfekt.tikla();

            // 2. Firebase Firestore'daki "sikayetler" koleksiyonuna kaydet
            try {
              const refObj = await getFirestoreChatRefs();
              if (refObj) {
                const { db, fs } = refObj;
                const reporter = (localStorage.getItem('zeka_oyuncu_adi') || localStorage.getItem('zeka_kullanici_adi') || 'Oyuncu').slice(0, 20);
                await fs.addDoc(fs.collection(db, 'sikayetler'), {
                  mesajId: msgId,
                  mesajIcerik: msgText.slice(0, 200),
                  bildiren: reporter,
                  tarih: new Date().toLocaleString('tr-TR'),
                  createdAt: Date.now()
                });
              }
            } catch (e) {}
          };
        });


        const lastMsg = list[list.length - 1];
        latestMsgId = lastMsg.id;
        const isFromMe = myName && lastMsg.sender === myName;

        const drawerEl = document.getElementById('zeka-chat-drawer');
        const fabEl = document.getElementById('zeka-chat-fab');
        const isDrawerOpen = drawerEl && drawerEl.classList.contains('open');
        const lastSeenTs = parseInt(localStorage.getItem('zeka_chat_last_seen_ts') || '0', 10);
        const msgTs = Number(lastMsg.createdAt || 0);

        if (isDrawerOpen || isFromMe || !lastSeenMsgId || (lastSeenTs > 0 && msgTs <= lastSeenTs)) {
          lastSeenMsgId = latestMsgId;
          localStorage.setItem('zeka_chat_last_seen_id', lastSeenMsgId);
          if (isDrawerOpen) {
            requestAnimationFrame(markChatAsReadAndScroll);
          }
        } else if (latestMsgId !== lastSeenMsgId) {
          if (fabEl && !fabEl.classList.contains('has-unread')) {
            fabEl.classList.add('has-unread');
            fabEl.innerHTML = '🔴 <span>Yeni Mesaj!</span>';
            if (window.OyunEfekt && typeof window.OyunEfekt.tikla === 'function') {
              window.OyunEfekt.tikla();
            }
          }
        }
      });

    } catch (e) {}
  }

  function bootGlobalChat() {
    injectChatUI();
    const waitFb = setInterval(() => {
      if (chatUnsub) {
        clearInterval(waitFb);
        return;
      }
      startListeningChat();
    }, 1500);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootGlobalChat);
  else bootGlobalChat();
})();


  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addArenaLink);
  else addArenaLink();
})();
// ==================== SOHBET & INPUT YAZARKEN OYUN KLAVYESİNİ KORU ====================
(function guardGameKeyboardOnInputs() {
  window.addEventListener('keydown', function (e) {
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA' || active.isContentEditable)) {
      e.stopImmediatePropagation();
    }
  }, true); // Capture fazında yakalayarak arka plandaki tüm oyun klavye dinleyicilerini durdurur
})();
// ==========================================
// 📖 MERKEZİ OYUN KURALLARI & KULLANIM KILAVUZU (TÜM 22 OYUN)
// ==========================================
(function initGameGuides() {
  const GUIDES = {
    hafiza: {
      title: '🧠 Hafıza (Eşleşme) Oyunları',
      rules: [
        'Kart Eşleştirme: Kapalı kartlardan ikisini açarak aynı görsele sahip çiftleri en az hamlede bulun.',
        '20 Farklı Tema: Ülke bayrakları, hayvanlar, uzay, sporlar ve daha fazlasıyla 12, 16 veya 24 kartlık tahtalarda oynayın.',
        'Oyun Modları: Tek Kişilik, Zamana Karşı, 2 Kişilik (1v1) veya Botlara (Acemi, Normal, Usta) karşı yarışabilirsiniz.'
      ]
    },
    kelime: {
      title: '🔤 Kelime & Mantık Oyunları Rehberi',
      rules: [
        'Kelime Avı (Wordle): 5-6 harfli gizli kelimeyi tahmin edin. Yeşil kutu harfin doğru yerde, sarı kutu kelimede olup yerinin yanlış olduğunu gösterir.',
        'Anagram & Adam Asmaca: Karışık harflerden anlamlı kelimeler türetin veya ipucuna göre harf seçerek adam asılmadan kelimeyi tamamlayın.',
        'Şifre Kırma & Simon Says: Gizli renk/sayı kombinasyonunu ipuçlarıyla çözün veya yanıp sönen renk/ses sırasını hafızanızda tutup tekrarlayın.',
        'Hanoi Kuleleri & Queens/Zip: Diskleri büyük disk küçük diskin üzerine gelmeyecek şekilde hedef kuleye taşıyın; Queens’te her bölgeye tek vezir yerleştirin.'
      ]
    },
    klasik: {
      title: '🎮 Klasik & Arcade Oyunları Rehberi',
      rules: [
        '2048 & Mayın Tarlası: Aynı sayıları birleştirip 2048’e ulaşın; Mayın Tarlası’nda komşu sayılara bakarak tuzaklara bayrak koyun.',
        'Sudoku & XOX: 9x9 tabloda 1-9 rakamlarını tekrarsız dizin; XOX’ta 3 işareti yatay, dikey veya çapraz hizalayın.',
        'Yılan, Tetris & Galaksi Savaşçısı: Engellere çarpmadan yemleri toplayın, bloklarla tam satır oluşturun veya uzay geminizle düşman filosunu yok edin.',
        'Dino Koşusu: Kaktüs ve engellerin üzerinden zıplayarak en uzun mesafeye ulaşın.'
      ]
    },
    satranc: {
      title: '🎯 Strateji & Masa Oyunları Rehberi',
      rules: [
        '♟️ Satranç & Türk Daması: Rakip şahı mat edin veya Dama’da taşları ileri/yana doğru rakip taşların üzerinden atlayarak toplayın.',
        '🎲 Tavla & Amiral Battı: Tavla’da 15 pulunuzu iç sahanıza toplayıp kırın; Amiral Battı’da rakibin gizli filosunu koordinat tahminiyle batırın.',
        '🌐 Online 1v1: Mod seçiciden Online 1v1 seçerek 4 haneli oda koduyla arkadaşınızla yarışabilirsiniz.'
      ]
    },
    arena: {
      title: '🏆 Bilgi Yarışması Arenası (5 Kişilik Canlı Düello)',
      rules: [
        'Canlı Yarışma: 5 oyuncunun aynı anda katıldığı 10 soruluk genel kültür ve zeka düellosudur.',
        '50:50 Jokeri & Hız Bonusu: Her maçta 1 kez 50:50 jokerini kullanabilirsiniz. Soruyu ne kadar hızlı bilirseniz o kadar yüksek puan alırsınız.',
        'Ödüller: Yarışma sonunda 1. olan +150, 2. olan +100, 3. olan +60 Zeka Puanı kazanır.'
      ]
    },
    sos: {
      title: '⭕ Geniş Ekran SOS (10x10 - 22x22)',
      rules: [
        'Amaç: Sıranız geldiğinde boş bir kareye "S" veya "O" harfi koyarak yatay, dikey veya çapraz olarak "SOS" kelimesini oluşturun.',
        'Ekstra Hamle: SOS yaptığınızda o kelimenin üzerine çizgi çekilir, 1 puan alırsınız ve sıra sizde kalır (tekrar hamle yaparsınız).',
        'Tahta Boyutu: 18x18 dev tahtanın yanı sıra 10x10, 14x14 veya 22x22 seçenekleriyle Yapay Zeka ya da 2 Kişilik oynayabilirsiniz.'
      ]
    },
    isimsehir: {
      title: '📓 İsim Şehir Hayvan Ülke',
      rules: [
        'Kurallar: Seçilen harfle başlayan geçerli bir İsim, Türkiye İli, Hayvan, Bitki, Eşya ve Ülke yazıp süre dolmadan kontrol edin.',
        'Doğrulama & Puanlama: Şehir hanesinde sadece Türkiye’nin 81 ili, Ülke hanesinde ise gerçek dünya ülkeleri kabul edilir. Bilge AI ile aynı cevabı yazarsanız 5, farklı doğru cevap yazarsanız 10 puan kazanırsınız.'
      ]
    },
    mangala: {
      title: '🪵 Türk Mangalası',
      rules: [
        'Dağıtım Kuralı: Kendi sıranızdaki bir kuyudan aldığınız taşları saat yönünün tersine (sağa doğru) her kuyuya birer tane bırakın. Kuyuda tek taş varsa doğrudan sağdaki kuyuya kaydırılır.',
        'Tekrar Oynama & Taş Alma: Son taş kendi hazinenize gelirse tekrar oynarsınız. Son taş rakip kuyuyu çift yaparsa o kuyudaki tüm taşları; kendi boş kuyunuza gelirse karşı kuyudaki taşlarla birlikte hazinenize alırsınız.'
      ]
    },
    plaka: {
      title: '🚘 Plaka & İlçe Bilgi Yarışması',
      rules: [
        '3 Oyun Modu: Üst ayar çubuğundan "Plaka → İl", "İl → Plaka" veya "120 İlçe → İl" modlarından birini seçebilirsiniz.',
        'Jokerler & Süre: Her soru için 10 saniyeniz vardır. Tur boyunca 1 kez %50 (iki yanlış şıkkı eler) ve 1 kez Çift Cevap jokerini kullanabilirsiniz.'
      ]
    },
    harita: {
      title: '🗺️ Gerçek Siyasi Harita Oyunu',
      rules: [
        'Konum Bulma: İsimsiz siyasi haritada turuncu sınırlarla işaretlenen Türkiye ilini veya dünya ülkesini 12 saniye içinde 4 şıktan tahmin edin.',
        'Yakınlaştırma (Zoom): Harita sağ altındaki +, − ve ⟲ butonlarıyla işaretlenen bölgeye yakınlaşarak sınırları detaylı inceleyebilirsiniz.'
      ]
    },
    yeniBulmacalar: {
      title: '🧩 Yeni Zeka & Bulmaca Oyunları Rehberi',
      rules: [
        '✖️ Çarpan Toplam & 🧮 Matematik Kare: Satır ve sütunlardaki hedef toplam/çarpım değerlerini sağlayacak doğru sayıları ızgaraya yerleştirin.',
        '🀄 Bozkarga Mahjong & 🔟 Sayı Eşleştir: Üzeri açık olan aynı taş çiftlerini eşleştirin; Sayı Eşleştir’de aynı veya toplamı 10 eden komşu sayıları temizleyin.',
        '🏹 Ok Labirenti & 🧭 Ok Bulmacası: Okların gösterdiği yönü takip ederek birbirini engellemeden tüm okları labirentten dışarı çıkarın.',
        '🧪 Su Sıralama & 🌈 Renk Köprüsü: Tüplerdeki sıvıları her tüpte tek renk kalacak şekilde aktarın; Renk Köprüsü’nde aynı renk noktaları çizgiler kesişmeden birleştirin.',
        '🔍 Kelime Arama & 🎡 Harf Çarkı: Harf tablosundaki gizli kelimeleri bulun veya çarktaki harfleri birleştirerek bulmacadaki tüm kelimeleri doldurun.',
        '🐦‍⬛ Bozkarga Uçuşu & ⚡ Kim Daha Hızlı?: Bozkarga ile engellere çarpmadan uçun; Kim Daha Hızlı düellosunda 60 saniyede rakibinizden hızlı tepki verin.'
      ]
    }
  };
  function getCurrentGuideKey() {
    const path = window.location.pathname.toLowerCase();
    if (path.includes('sos')) return 'sos';
    if (path.includes('isimsehir')) return 'isimsehir';
    if (path.includes('mangala')) return 'mangala';
    if (path.includes('plaka')) return 'plaka';
    if (path.includes('harita')) return 'harita';
    if (path.includes('kelime')) return 'kelime';
    if (path.includes('klasik')) return 'klasik';
    if (path.includes('satranc')) return 'satranc';
    if (path.includes('arena')) return 'arena';
    if (
      path.includes('carpan') || path.includes('bozkarga') || path.includes('mahjong') ||
      path.includes('oklabirenti') || path.includes('okpuzzle') || path.includes('matkare') ||
      path.includes('kelimeara') || path.includes('sayiesles') || path.includes('susiralama') ||
      path.includes('harfcarki') || path.includes('renkkoprusu') || path.includes('hizliduel')
    ) {
      return 'yeniBulmacalar';
    }
    return 'hafiza';
  }

  function showAllGuidesModal() {
    const old = document.getElementById('all-guides-modal');
    if (old) old.remove();

    const sectionsHtml = Object.values(GUIDES).map(function(g) {
      return (
        '<div style="background:rgba(15,23,42,0.88); border:1px solid rgba(56,189,248,0.28); border-radius:12px; padding:12px; margin-bottom:10px;">' +
          '<div style="font-weight:800; color:#38bdf8; font-size:0.95rem; margin-bottom:6px;">' + g.title + '</div>' +
          '<ul style="margin:0; padding-left:18px; color:#e2e8f0; font-size:0.82rem; line-height:1.55;">' +
            g.rules.map(function(r) { return '<li style="margin-bottom:5px;">' + r + '</li>'; }).join('') +
          '</ul>' +
        '</div>'
      );
    }).join('');

    const modal = document.createElement('div');
    modal.id = 'all-guides-modal';
    modal.style.cssText = 'position:fixed; inset:0; background:rgba(2,6,23,0.88); z-index:2147483646; display:flex; align-items:center; justify-content:center; padding:14px; backdrop-filter:blur(4px);';
    modal.innerHTML =
      '<div style="background:linear-gradient(145deg,#1e293b,#0f172a); border:2px solid #38bdf8; border-radius:20px; padding:18px; max-width:540px; width:100%; max-height:85vh; display:flex; flex-direction:column; box-shadow:0 20px 50px rgba(0,0,0,0.8);">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; border-bottom:1px solid rgba(255,255,255,0.1); padding-bottom:8px;">' +
          '<h2 style="color:#facc15; font-size:1.15rem; font-weight:900; margin:0;">📚 Tüm Oyunlar Kullanım Kılavuzu</h2>' +
          '<button id="close-guide-modal" type="button" style="background:#ef4444; color:#fff; border:none; border-radius:8px; padding:5px 10px; font-weight:800; cursor:pointer;">✖ Kapat</button>' +
        '</div>' +
        '<div style="overflow-y:auto; padding-right:4px; text-align:left;">' +
          '<div style="background:rgba(250,204,21,0.12); border:1px solid rgba(250,204,21,0.35); border-radius:12px; padding:10px; margin-bottom:12px; font-size:0.82rem; color:#fef08a; line-height:1.45;">' +
            '<strong>💡 Puan & Rütbe Sistemi:</strong> Tüm oyunlardan kazandığınız puanlar tek profilde birleşir. Üst menüdeki <strong>Sıralama</strong> ve <strong>Görevler</strong> butonlarından günlük hedeflerinizi ve liderlik tablosunu takip edebilirsiniz.' +
          '</div>' +
          sectionsHtml +
        '</div>' +
      '</div>';

    document.body.appendChild(modal);
    document.getElementById('close-guide-modal').onclick = function() { modal.remove(); };
    modal.onclick = function(e) { if (e.target === modal) modal.remove(); };
  }

  window.addEventListener('DOMContentLoaded', function() {
    let box = document.getElementById('game-guide-footer');
    if (box && box.dataset.guideLoaded === '1') return;

    if (!box) {
      box = document.createElement('div');
      box.id = 'game-guide-footer';
      box.style.cssText = 'width:100%; max-width:540px; margin:18px auto 10px; padding:0 6px;';
      document.body.appendChild(box);
    }

    box.dataset.guideLoaded = '1';
    const current = GUIDES[getCurrentGuideKey()];

    box.innerHTML =
      '<details style="background:rgba(15,23,42,0.88); border:1px solid rgba(56,189,248,0.35); border-radius:14px; padding:10px 14px; color:#f8fafc; text-align:left; box-shadow:0 6px 20px rgba(0,0,0,0.35);">' +
        '<summary style="cursor:pointer; font-weight:800; font-size:0.9rem; color:#38bdf8; list-style:none; display:flex; justify-content:space-between; align-items:center;">' +
          '<span>📖 Nasıl Oynanır & Oyun Kuralları</span>' +
          '<span style="font-size:0.75rem; background:rgba(56,189,248,0.18); padding:2px 8px; border-radius:999px;">Aç / Kapat ▾</span>' +
        '</summary>' +
        '<div style="margin-top:10px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.1);">' +
          '<div style="font-weight:800; color:#fde047; font-size:0.88rem; margin-bottom:6px;">' + current.title + '</div>' +
          '<ul style="margin:0 0 12px 0; padding-left:18px; color:#cbd5e1; font-size:0.82rem; line-height:1.55;">' +
            current.rules.map(function(r) { return '<li style="margin-bottom:5px;">' + r + '</li>'; }).join('') +
          '</ul>' +
          '<button id="open-full-guide-btn" type="button" style="width:100%; background:linear-gradient(135deg,#0284c7,#2563eb); color:#fff; border:none; padding:9px; border-radius:10px; font-weight:800; font-size:0.83rem; cursor:pointer;">' +
            '📚 Tüm Oyunların Kullanım Kılavuzunu Göster' +
          '</button>' +
        '</div>' +
      '</details>';

    const fullBtn = document.getElementById('open-full-guide-btn');
    if (fullBtn) fullBtn.onclick = showAllGuidesModal;
  });
})();


// ==========================================
// 📱 MOBİL DENEYİM PAKETİ (OFFLINE, GERİ TUŞU, SES/TİTREŞİM)
// ==========================================
(function initMobileExperiencePack() {
  // 1. GLOBAL SES & TİTREŞİM AYARI
  let soundEnabled = localStorage.getItem('hub_sound_enabled') !== 'false';
  let vibEnabled = localStorage.getItem('hub_vib_enabled') !== 'false';

  // Mevcut OyunEfekt sistemini global ayara bağla
  function applyAudioSettings() {
    localStorage.setItem('hub_sound_enabled', String(soundEnabled));
    localStorage.setItem('hub_vib_enabled', String(vibEnabled));

    if (window.OyunEfekt) {
      if (!window.OyunEfekt._origPatched) {
        window.OyunEfekt._origPatched = true;
        const methods = ['tikla', 'basari', 'hata', 'kazan', 'kart'];
        methods.forEach(m => {
          if (typeof window.OyunEfekt[m] === 'function') {
            const origFn = window.OyunEfekt[m].bind(window.OyunEfekt);
            window.OyunEfekt[m] = function (...args) {
              if (localStorage.getItem('hub_sound_enabled') === 'false') return;
              return origFn(...args);
            };
          }
        });
      }
    }

    // Titreşim API'sini global ayara bağla
    if (navigator.vibrate && !navigator._vibPatched) {
      navigator._vibPatched = true;
      const origVibrate = navigator.vibrate.bind(navigator);
      navigator.vibrate = function (pattern) {
        if (localStorage.getItem('hub_vib_enabled') === 'false') return false;
        return origVibrate(pattern);
      };
    }
  }

  // 2. İNTERNET BAĞLANTISI (OFFLINE / ONLINE) ŞERİDİ
  function setupNetworkBanner() {
    const banner = document.createElement('div');
    banner.id = 'hub-network-banner';
    banner.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 100002;
      text-align: center;
      font-size: 0.8rem;
      font-weight: 800;
      padding: 6px 12px;
      transition: transform 0.3s ease, background 0.3s ease;
      transform: translateY(-100%);
      box-shadow: 0 4px 12px rgba(0,0,0,0.4);
    `;
    document.body.appendChild(banner);

    function updateOnlineStatus(isInitial) {
      if (!navigator.onLine) {
        banner.style.background = '#b91c1c';
        banner.style.color = '#ffffff';
        banner.textContent = '📡 Çevrimdışı Moddasınız — Botlara karşı oynamaya devam edebilirsiniz.';
        banner.style.transform = 'translateY(0)';
      } else if (!isInitial) {
        banner.style.background = '#15803d';
        banner.style.color = '#ffffff';
        banner.textContent = '🟢 İnternet Bağlantısı Yenilendi!';
        banner.style.transform = 'translateY(0)';
        setTimeout(() => {
          if (navigator.onLine) banner.style.transform = 'translateY(-100%)';
        }, 2800);
      }
    }

    window.addEventListener('offline', () => updateOnlineStatus(false));
    window.addEventListener('online', () => updateOnlineStatus(false));
    updateOnlineStatus(true);
  }

   // 3. ANDROID (CAPACITOR) & WEB GERİ TUŞU KORUMASI (EN ÜST KATMAN SÜRÜMÜ)
  function setupBackButtonGuard() {
    if (window.__hubBackGuardInstalled) return;
    window.__hubBackGuardInstalled = true;

    const handleBackAction = () => {
      // 1. Açık olan sohbet/menü pencereleri varsa önce onları kapat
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

      // 2. Onay penceresi zaten açıksa kapat
      const existingModal = document.getElementById('hub-exit-modal');
      if (existingModal) {
        existingModal.remove();
        return;
      }

      const path = window.location.pathname.toLowerCase();
      const isHome = path.endsWith('index.html') || path === '/' || path.endsWith('/');

      // 3. Maksimum z-index (2147483647) ile onay penceresini en üste çiz
      const modal = document.createElement('div');
      modal.id = 'hub-exit-modal';
      modal.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;background:rgba(2,6,23,0.9);z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
      modal.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:22px 18px;max-width:330px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.9);position:relative;z-index:2147483647;">' +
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
        if (capApp && typeof capApp.exitApp === 'function') {
          capApp.exitApp();
        } else if (navigator.app && typeof navigator.app.exitApp === 'function') {
          navigator.app.exitApp();
        } else {
          window.history.go(-2);
        }
      };
    };

    // Capacitor donanım geri tuşu dinleyicisi
    let tries = 0;
    const capTimer = setInterval(() => {
      tries++;
      const capApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (capApp && typeof capApp.addListener === 'function') {
        clearInterval(capTimer);
        capApp.addListener('backButton', () => handleBackAction());
      } else if (tries > 25) {
        clearInterval(capTimer);
      }
    }, 250);

    // WebView / Tarayıcı geri tuşu koruması
    setTimeout(() => {
      window.history.pushState({ hubGuard: true }, '', window.location.href);
    }, 450);

    window.addEventListener('popstate', () => {
      handleBackAction();
    });
  }

  // Sayfa DOMContentLoaded beklemeden hemen korumayı başlat
  setupBackButtonGuard();

  window.addEventListener('DOMContentLoaded', () => {
    applyAudioSettings();
    setupNetworkBanner();
    setupBackButtonGuard();
    setTimeout(applyAudioSettings, 500);

    // 4. ÇEVRİMDIŞI (OFFLINE) ÇALIŞMA DESTEĞİNİ BAŞLAT
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  });
})();

// ==========================================
// 🔒 PLAY STORE HAZIRLIK: AYARLAR (SES/TİTREŞİM) & GİZLİLİK POLİTİKASI
// ==========================================
(function initPlayStoreSettingsAndPrivacy() {
  function showPrivacyPolicyModal() {
    const old = document.getElementById('hub-privacy-modal');
    if (old) old.remove();

    const modal = document.createElement('div');
    modal.id = 'hub-privacy-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100006;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:20px 16px;max-width:500px;width:100%;max-height:82vh;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(0,0,0,0.85);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px;">
          <h3 style="color:#facc15;font-size:1.1rem;font-weight:900;margin:0;">🔒 Gizlilik Politikası & Kullanım Koşulları</h3>
          <button id="close-privacy-modal" type="button" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer;">✖ Kapat</button>
        </div>
        <div style="overflow-y:auto;text-align:left;color:#cbd5e1;font-size:0.82rem;line-height:1.55;padding-right:4px;">
          <p style="margin-bottom:8px;"><strong>1. Toplanan Veriler:</strong> Uygulamamız kullanıcıların yalnızca kendi belirledikleri takma adları (oyuncu adı), oyun içi puanları ve liderlik tablosu sıralama verilerini işler. T.C. kimlik numarası, e-posta, telefon numarası veya konum bilgisi talep edilmez.</p>
          <p style="margin-bottom:8px;"><strong>2. Yerel Depolama (Local Storage):</strong> Ses/titreşim tercihleri, günlük giriş serisi, kazanılan rütbeler ve çözülen soru geçmişi yalnızca cihazınızın yerel hafızasında saklanır.</p>
          <p style="margin-bottom:8px;"><strong>3. Çevrimiçi Oyun ve Veritabanı Güvenliği:</strong> Online 1v1 ve Arena düello odaları yalnızca anlık eşleşme ve skor senkronizasyonu amacıyla güvenli bulut altyapısı üzerinden geçici olarak tutulur.</p>
          <p style="margin-bottom:8px;"><strong>4. Çocukların Gizliliği:</strong> Uygulama tüm yaş gruplarına uygun zeka ve strateji oyunları içerir; zararlı veya kişisel veri toplayan üçüncü taraf içerikler barındırmaz.</p>
          <p style="margin-bottom:0;color:#94a3b8;font-size:0.76rem;">Sürüm: 1.2.0 • Tüm hakları saklıdır.</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('close-privacy-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }

  window.showHubPrivacyModal = showPrivacyPolicyModal;

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      const guideFooter = document.getElementById('game-guide-footer');
      if (!guideFooter || document.getElementById('hub-unified-settings-bar')) return;

      let soundOn = localStorage.getItem('hub_sound_enabled') !== 'false';
      let vibOn = localStorage.getItem('hub_vib_enabled') !== 'false';

      const bar = document.createElement('div');
      bar.id = 'hub-unified-settings-bar';
      bar.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:8px;background:rgba(15,23,42,0.9);border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:8px 10px;margin-top:8px;';

      bar.innerHTML = `
        <button id="unified-sound-btn" type="button" style="width:100%;background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:8px 10px;border-radius:8px;font-size:0.8rem;font-weight:800;cursor:pointer;">
          ${soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı'}
        </button>
        <button id="unified-vib-btn" type="button" style="width:100%;background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:8px 10px;border-radius:8px;font-size:0.8rem;font-weight:800;cursor:pointer;">
          ${vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı'}
        </button>
      `;

      guideFooter.appendChild(bar);

      document.getElementById('unified-sound-btn').onclick = () => {
        soundOn = !soundOn;
        localStorage.setItem('hub_sound_enabled', String(soundOn));
        document.getElementById('unified-sound-btn').textContent = soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
        if (soundOn && window.OyunEfekt) window.OyunEfekt.tikla();
      };

      document.getElementById('unified-vib-btn').onclick = () => {
        vibOn = !vibOn;
        localStorage.setItem('hub_vib_enabled', String(vibOn));
        document.getElementById('unified-vib-btn').textContent = vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı';
        if (vibOn && navigator.vibrate) navigator.vibrate(40);
      };
    }, 300);
  });
})();

// ==========================================
// 🟢 GERÇEK CANLI OYUNCU SAYACI & 🔒 PLAY STORE AYARLAR/GİZLİLİK
// ==========================================
(function initRealPresenceAndPlayStoreBar() {
  // 1. GERÇEK CANLI AKTİF KULLANICI SAYACI (FIREBASE FIRESTORE)
     async function startRealLivePresence() {
    for (let i = 0; i < 20; i++) {
      if (window.db) break;
      await new Promise(r => setTimeout(r, 250));
    }
    const fbDb = window.db;
    if (!fbDb) return;

    const pill = document.querySelector('.arena-live-pill');
    let sessionUid = sessionStorage.getItem('hub_live_uid');
    if (!sessionUid) {
      sessionUid = 'u_' + Math.random().toString(36).slice(2, 10) + '_' + Date.now();
      sessionStorage.setItem('hub_live_uid', sessionUid);
    }

            let fbFns = null;
    try {
      const hostName = ['www', 'gstatic', 'com'].join('.');
      const modUrl = 'https://' + hostName + '/firebasejs/10.12.2/firebase-firestore.js';
      fbFns = await import(modUrl);
    } catch (e) {
      return;
    }



    const { doc, setDoc, deleteDoc, collection, query, where, onSnapshot } = fbFns;
    const myPresenceRef = doc(fbDb, 'online_presence', sessionUid);

    const pingPresence = () => {
      if (!navigator.onLine) return;
      setDoc(myPresenceRef, { lastSeen: Date.now() }, { merge: true }).catch(() => {});
    };

    pingPresence();
    const heartbeat = setInterval(pingPresence, 45000);

    window.addEventListener('beforeunload', () => {
      clearInterval(heartbeat);
      deleteDoc(myPresenceRef).catch(() => {});
    });

       // Tüm sayfalarda ortak canlı aktif oyuncu sayacı
    const cutoff = Date.now() - 120000;
    const q = query(collection(fbDb, 'online_presence'), where('lastSeen', '>=', cutoff));
    onSnapshot(q, (snap) => {
      const realCount = Math.max(1, snap.size);
      if (pill) {
        pill.innerHTML = `<span class="arena-pulse-dot"></span> 5 KİŞİLİK ARENA • 🟢 ${realCount} Aktif`;
      }
      let globalBadge = document.getElementById('hub-global-online-badge');
      if (!globalBadge) {
        globalBadge = document.createElement('div');
        globalBadge.id = 'hub-global-online-badge';
        globalBadge.style.cssText = 'position:fixed;bottom:12px;right:12px;z-index:99990;background:rgba(15,23,42,0.9);border:1px solid rgba(74,222,128,0.4);color:#4ade80;padding:5px 10px;border-radius:999px;font-size:0.75rem;font-weight:800;box-shadow:0 4px 12px rgba(0,0,0,0.4);backdrop-filter:blur(4px);';
        document.body.appendChild(globalBadge);
      }
      globalBadge.textContent = `🟢 ${realCount} Çevrimiçi`;
    }, () => {});
  }
// ==========================================
// 💬 TÜM ONLINE OYUNLAR İÇİN EVRENSEL EMOJİ TEPKİ SİSTEMİ
// ==========================================
(function initGlobalOnlineReactions() {
  const REACTIONS = [
    { label: '👏 Tebrikler', text: '👏 Tebrikler!' },
    { label: '⚡ Hızlısın', text: '⚡ Çok Hızlısın!' },
    { label: '😅 Şanslıydın', text: '😅 Şanslıydın!' },
    { label: '🔥 Efsane', text: '🔥 Efsane Hamle!' },
    { label: '🤝 İyi Oyun', text: '🤝 İyi Oyundu!' }
  ];

  let lastReactionId = '';
  let cooldown = false;

  function showReactionToast(sender, text) {
    const old = document.getElementById('hub-global-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.id = 'hub-global-toast';
    toast.style.cssText = `
      position: fixed;
      top: 15%;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #0f172a, #1e293b);
      border: 2px solid #facc15;
      color: #ffffff;
      padding: 9px 18px;
      border-radius: 999px;
      font-size: 0.92rem;
      font-weight: 900;
      z-index: 100015;
      box-shadow: 0 12px 28px rgba(0,0,0,0.75);
      pointer-events: none;
      white-space: nowrap;
      animation: hubToastAnim 2.5s ease forwards;
    `;
    toast.innerHTML = `
      <style>
        @keyframes hubToastAnim {
          0% { opacity: 0; transform: translate(-50%, 12px) scale(0.9); }
          15% { opacity: 1; transform: translate(-50%, 0) scale(1.04); }
          85% { opacity: 1; transform: translate(-50%, 0) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -14px) scale(0.95); }
        }
      </style>
      <span style="color:#38bdf8;">${sender}:</span> ${text}
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2600);
  }

    function getPlayerNickname() {
    const keys = ['zeka_kullanici_adi', 'zeka_oyuncu_adi', 'hub_username', 'bb_player_name'];
    for (const k of keys) {
      const val = (localStorage.getItem(k) || '').trim();
      if (val && val !== 'Oyuncu 1' && val !== 'Misafir') return val;
    }
    const profEl = document.querySelector('#hub-profile-name, .profile-name');
    if (profEl && profEl.textContent.trim()) return profEl.textContent.trim();
    return 'Oyuncu';
  }


  function detectActiveRoomInfo() {
    // 1. Online.js tarafından atanan global oda değişkenlerini kontrol et (Hızlı Eşleş dahil)
    const globalRoom = window._activeOnlineRoomId || window.currentRoomId || window.activeRoomCode || sessionStorage.getItem('active_online_room');
    if (globalRoom) return String(globalRoom).trim().toUpperCase();

    // 2. Oda kodu giriş kutularına bak
    const inputs = document.querySelectorAll('input[id*="room"], input[id*="code"], input[placeholder*="Kod"], input[placeholder*="Oda"]');
    for (const el of inputs) {
      const val = (el.value || '').trim().toUpperCase();
      if (/^[A-Z0-9]{4,8}$/.test(val)) return val;
    }

    // 3. Ekrandaki durum metinlerinden oda kodunu yakala
    const statusEls = document.querySelectorAll('[id*="online-status"], [id*="room-info"], #onlineStatus, #roomStatus, .online-panel');
    for (const st of statusEls) {
      const txt = (st.textContent || '').toUpperCase();
      const codeMatch = txt.match(/(?:KODU?|ODA|ROOM)[\s:]*([A-Z0-9]{4,8})/) || txt.match(/\b(R\d{3,5}|\d{4,6})\b/);
      if (codeMatch) return codeMatch[1];
    }

    return null;
  }

  async function initEmojiBar() {
    const path = window.location.pathname.toLowerCase();
    const isHome = path.endsWith('index.html') || path === '/' || path.endsWith('/zeka-oyunlari/') || path.endsWith('/zeka-oyunlari');
    if (path.includes('arena') || isHome) return;

    const guideFooter = document.getElementById('game-guide-footer');
    if (!guideFooter || document.getElementById('hub-universal-emoji-bar')) return;

    const bar = document.createElement('div');
    bar.id = 'hub-universal-emoji-bar';
    bar.style.cssText = 'display:flex;justify-content:center;gap:5px;flex-wrap:wrap;background:rgba(15,23,42,0.88);border:1px solid rgba(250,204,21,0.3);border-radius:12px;padding:7px;margin:8px auto;width:100%;max-width:560px;order:10;';

    bar.innerHTML = REACTIONS.map(r => `
      <button type="button" class="hub-uni-react" data-text="${r.text}" style="background:#1e293b;border:1px solid rgba(148,163,184,0.35);color:#f8fafc;padding:5px 9px;border-radius:999px;font-size:0.74rem;font-weight:800;cursor:pointer;">
        ${r.label}
      </button>
    `).join('');

    guideFooter.parentNode.insertBefore(bar, guideFooter);

    const mySession = sessionStorage.getItem('hub_live_uid') || ('u_' + Math.random().toString(36).slice(2, 8));
    sessionStorage.setItem('hub_live_uid', mySession);

    // Buton tıklamalarını hemen bağla (Firestore bağlantısı gecikse bile çalışır)
    bar.querySelectorAll('.hub-uni-react').forEach(btn => {
      btn.onclick = async () => {
        if (cooldown) return;
        cooldown = true;
        setTimeout(() => { cooldown = false; }, 2000);

        const text = btn.dataset.text;
        const senderName = getPlayerNickname();
        showReactionToast(senderName, text);
        if (window.OyunEfekt) window.OyunEfekt.tikla();

        const activeRoom = detectActiveRoomInfo();
        if (activeRoom && window.db && window.fbSetDoc && window.fbDoc) {
          const reactId = mySession + '_' + Date.now();
          lastReactionId = reactId;
          await window.fbSetDoc(window.fbDoc(window.db, 'online_presence', 'react_' + activeRoom), {
            id: reactId,
            senderUid: mySession,
            senderName: senderName,
            text: text,
            ts: Date.now()
          }).catch(() => {});
        }
      };
    });

    // Firebase modülünü güvenli şekilde yükle ve karşı tarafın tepkilerini canlı dinle
    for (let i = 0; i < 20; i++) {
      if (window.db) break;
      await new Promise(r => setTimeout(r, 250));
    }
    if (!window.db) return;

    try {
      const modUrl = ['https://', 'www.gstatic.com', '/firebasejs/10.12.2/firebase-firestore.js'].join('');
      const fbFns = await import(modUrl);
      window.fbDoc = fbFns.doc;
      window.fbSetDoc = fbFns.setDoc;
      const onSnapshot = fbFns.onSnapshot;

      let unsubRoomReact = null;
      let watchedRoom = null;

      setInterval(() => {
        const activeRoom = detectActiveRoomInfo();
        if (activeRoom && activeRoom !== watchedRoom) {
          watchedRoom = activeRoom;
          if (unsubRoomReact) unsubRoomReact();
          unsubRoomReact = onSnapshot(window.fbDoc(window.db, 'online_presence', 'react_' + activeRoom), (snap) => {
            if (!snap.exists()) return;
            const d = snap.data();
            if (d.id && d.id !== lastReactionId) {
              lastReactionId = d.id;
              if (d.senderUid !== mySession && (Date.now() - (d.ts || 0) < 12000)) {
                showReactionToast(d.senderName, d.text);
              }
            }
          }, () => {});
        }
      }, 1500);
    } catch (e) {}
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(initEmojiBar, 400);
  });
})();

  


  // 2. GİZLİLİK POLİTİKASI PENCERESİ
  function showPrivacyPolicyModal() {
    const old = document.getElementById('hub-privacy-modal');
    if (old) old.remove();

    const modal = document.createElement('div');
    modal.id = 'hub-privacy-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100006;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:20px;padding:20px 16px;max-width:500px;width:100%;max-height:82vh;display:flex;flex-direction:column;box-shadow:0 20px 50px rgba(0,0,0,0.85);">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;border-bottom:1px solid rgba(255,255,255,0.12);padding-bottom:8px;">
          <h3 style="color:#facc15;font-size:1.1rem;font-weight:900;margin:0;">🔒 Gizlilik Politikası & Kullanım Koşulları</h3>
          <button id="close-privacy-modal" type="button" style="background:#ef4444;color:#fff;border:none;border-radius:8px;padding:5px 10px;font-weight:800;cursor:pointer;">✖ Kapat</button>
        </div>
        <div style="overflow-y:auto;text-align:left;color:#cbd5e1;font-size:0.82rem;line-height:1.55;padding-right:4px;">
          <p style="margin-bottom:8px;"><strong>1. Toplanan Veriler:</strong> Uygulamamız kullanıcıların yalnızca kendi belirledikleri takma adları (oyuncu adı), oyun içi puanları ve liderlik tablosu sıralama verilerini işler. T.C. kimlik numarası, e-posta, telefon numarası veya konum bilgisi talep edilmez.</p>
          <p style="margin-bottom:8px;"><strong>2. Yerel Depolama (Local Storage):</strong> Ses/titreşim tercihleri, günlük giriş serisi, kazanılan rütbeler ve çözülen soru geçmişi yalnızca cihazınızın yerel hafızasında saklanır.</p>
          <p style="margin-bottom:8px;"><strong>3. Çevrimiçi Oyun ve Veritabanı Güvenliği:</strong> Online 1v1 ve Arena düello odaları yalnızca anlık eşleşme ve skor senkronizasyonu amacıyla güvenli bulut altyapısı üzerinden geçici olarak tutulur.</p>
          <p style="margin-bottom:8px;"><strong>4. Çocukların Gizliliği:</strong> Uygulama tüm yaş gruplarına uygun zeka ve strateji oyunları içerir; zararlı veya kişisel veri toplayan üçüncü taraf içerikler barındırmaz.</p>
          <p style="margin-bottom:0;color:#94a3b8;font-size:0.76rem;">Sürüm: 1.0.0 • Tüm hakları saklıdır.</p>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('close-privacy-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }

  // 3. TEK MERKEZDE SES, TİTREŞİM VE GİZLİLİK ÇUBUĞU
window.addEventListener('DOMContentLoaded', () => {
  // Orijinal titreşim fonksiyonunu sakla ve ayara göre kontrol et
  const _origVibrate = navigator.vibrate ? navigator.vibrate.bind(navigator) : null;
  window.hubTitresim = function (pattern = 40) {
    const vibEnabled = localStorage.getItem('hub_vib_enabled') !== 'false';
    if (vibEnabled && _origVibrate) {
      try { _origVibrate(pattern); } catch (e) {}
    }
  };

  // Oyun içindeki tüm navigator.vibrate çağrılarını merkezi ayara bağla
  if (_origVibrate) {
    navigator.vibrate = function (pattern) {
      if (localStorage.getItem('hub_vib_enabled') === 'false') return false;
      try { return _origVibrate(pattern); } catch (e) { return false; }
    };
  }

  setTimeout(() => {
    if (typeof startRealLivePresence === 'function') startRealLivePresence();

    // Üstteki sıralama yanındaki eski ses simgesini gizle
    document.querySelectorAll('button, span, div').forEach(el => {
      if (el.children.length === 0 && (el.textContent.trim() === '🔊' || el.textContent.trim() === '🔇')) {
        if (!el.closest('#hub-unified-settings-bar')) {
          el.style.display = 'none';
        }
      }
    });

    const guideFooter = document.getElementById('game-guide-footer');
    if (!guideFooter || document.getElementById('hub-unified-settings-bar')) return;

    document.body.style.paddingBottom = '86px';

    let soundOn = localStorage.getItem('hub_sound_enabled') !== 'false';
    let vibOn = localStorage.getItem('hub_vib_enabled') !== 'false';

    const bar = document.createElement('div');
    bar.id = 'hub-unified-settings-bar';
    bar.style.cssText = 'display:grid;grid-template-columns:1fr 1fr 1.15fr;gap:6px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.3);border-radius:12px;padding:7px;margin-top:8px;';

    bar.innerHTML = `
      <button id="unified-sound-btn" type="button" style="background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">
        ${soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı'}
      </button>
      <button id="unified-vib-btn" type="button" style="background:#1e293b;border:1px solid #475569;color:#f8fafc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">
        ${vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı'}
      </button>
      <button id="unified-privacy-btn" type="button" style="background:rgba(56,189,248,0.15);border:1px solid rgba(56,189,248,0.4);color:#7dd3fc;padding:7px 4px;border-radius:8px;font-size:0.75rem;font-weight:800;cursor:pointer;white-space:nowrap;">
        🔒 Gizlilik Politikası
      </button>
    `;

    guideFooter.appendChild(bar);

    document.getElementById('unified-sound-btn').onclick = () => {
      soundOn = !soundOn;
      localStorage.setItem('hub_sound_enabled', String(soundOn));
      document.getElementById('unified-sound-btn').textContent = soundOn ? '🔊 Ses: Açık' : '🔇 Ses: Kapalı';
      if (soundOn && window.OyunEfekt && window.OyunEfekt.tikla) window.OyunEfekt.tikla();
    };

    document.getElementById('unified-vib-btn').onclick = () => {
      vibOn = !vibOn;
      localStorage.setItem('hub_vib_enabled', String(vibOn));
      document.getElementById('unified-vib-btn').textContent = vibOn ? '📳 Titreşim: Açık' : '📴 Titreşim: Kapalı';
      if (vibOn) window.hubTitresim(60);
    };

        if (typeof showPrivacyPolicyModal === 'function') {
      document.getElementById('unified-privacy-btn').onclick = showPrivacyPolicyModal;
    }
  }, 350);
});
// ==========================================
// 🏆 HAFTALIK LİG SİSTEMİ (PAZAR 00:00 SIFIRLAMALI) & GÜNLÜK GİRİŞ ÖDÜLÜ
// ==========================================
(function initRankAndDailyReward() {
  const WEEKLY_LEAGUES = [
    { min: 0, title: 'Bronz Lig', icon: '🥉', color: '#cbd5e1' },
    { min: 1000, title: 'Gümüş Lig', icon: '🥈', color: '#38bdf8' },
    { min: 2500, title: 'Altın Lig', icon: '🥇', color: '#facc15' },
    { min: 6000, title: 'Elmas Lig', icon: '💠', color: '#4ade80' },
    { min: 12000, title: 'Haftanın Efsanesi', icon: '👑', color: '#f43f5e' }
  ];

  // Pazar 00:00'da yeni haftaya geçen benzersiz hafta anahtarı üretir
  function getSundayWeekId() {
    const now = new Date();
    const startOfSunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const y = startOfSunday.getFullYear();
    const m = String(startOfSunday.getMonth() + 1).padStart(2, '0');
    const d = String(startOfSunday.getDate()).padStart(2, '0');
    return `hub_weekly_pts_${y}_${m}_${d}`;
  }

  function getWeeklyPoints() {
    const key = getSundayWeekId();
    return Math.max(0, parseInt(localStorage.getItem(key) || '0', 10));
  }

  function addWeeklyPoints(pts) {
    if (!pts || pts <= 0) return;
    const key = getSundayWeekId();
    const cur = getWeeklyPoints();
    localStorage.setItem(key, String(cur + pts));
    refreshLeagueBadge();
  }

  // Kazanılan tüm oyun puanlarını haftalık lige de otomatik ekle
  function hookWeeklyPoints() {
    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function' && !window.ZekaSistemi._weeklyPatched) {
      window.ZekaSistemi._weeklyPatched = true;
      const origFn = window.ZekaSistemi.puanEkle.bind(window.ZekaSistemi);
      window.ZekaSistemi.puanEkle = function (pts) {
        addWeeklyPoints(pts);
        return origFn(pts);
      };
    }
  }

  function getLeagueInfo(pts) {
    let current = WEEKLY_LEAGUES[0];
    let next = null;
    for (let i = 0; i < WEEKLY_LEAGUES.length; i++) {
      if (pts >= WEEKLY_LEAGUES[i].min) {
        current = WEEKLY_LEAGUES[i];
        next = WEEKLY_LEAGUES[i + 1] || null;
      }
    }
    return { current, next };
  }

  function showRankModal() {
    const old = document.getElementById('hub-rank-modal');
    if (old) old.remove();

    const pts = getWeeklyPoints();
    const { current, next } = getLeagueInfo(pts);

    const listHtml = WEEKLY_LEAGUES.map(r => {
      const unlocked = pts >= r.min;
      return `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:${r.title === current.title ? 'rgba(56,189,248,0.22)' : 'rgba(15,23,42,0.85)'};border:1px solid ${unlocked ? r.color : 'rgba(255,255,255,0.1)'};margin-bottom:6px;font-size:0.85rem;opacity:${unlocked ? '1' : '0.55'};">
          <span><strong style="margin-right:6px;">${r.icon}</strong><strong style="color:${r.color};">${r.title}</strong></span>
          <span style="color:#94a3b8;font-weight:700;">${r.min.toLocaleString('tr-TR')} P</span>
        </div>
      `;
    }).join('');

    const modal = document.createElement('div');
    modal.id = 'hub-rank-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:100004;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid ${current.color};border-radius:20px;padding:20px 16px;max-width:350px;width:100%;text-align:center;box-shadow:0 18px 45px rgba(0,0,0,0.8);">
        <div style="font-size:2.6rem;margin-bottom:4px;">${current.icon}</div>
        <h3 style="color:${current.color};font-size:1.18rem;font-weight:900;margin-bottom:2px;">${current.title}</h3>
        <p style="color:#cbd5e1;font-size:0.82rem;margin-bottom:12px;">
          Bu Haftaki Lig Puanınız: <strong style="color:#fff;">${pts.toLocaleString('tr-TR')} P</strong>
          ${next ? `<br><span style="color:#facc15;">Sonraki Lig (${next.title}): ${(next.min - pts).toLocaleString('tr-TR')} P kaldı</span>` : '<br><span style="color:#4ade80;">Zirvedesiniz!</span>'}
          <br><span style="font-size:0.74rem;color:#94a3b8;">⏳ Her Pazar 00:00'da yeni hafta başlar</span>
        </p>
        <div style="text-align:left;margin-bottom:14px;">${listHtml}</div>
        <button id="close-rank-modal" type="button" style="width:100%;padding:10px;border-radius:10px;border:none;background:#38bdf8;color:#0f172a;font-weight:900;cursor:pointer;">Tamam</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('close-rank-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };
  }

  function refreshLeagueBadge() {
    const oldPill = document.getElementById('hub-rank-pill');
    if (oldPill) oldPill.remove();

    const pts = getWeeklyPoints();
    const { current } = getLeagueInfo(pts);

    const pill = document.createElement('button');
    pill.id = 'hub-rank-pill';
    pill.type = 'button';
    pill.style.cssText = `
      position: fixed;
      bottom: 12px;
      left: 12px;
      z-index: 99990;
      background: rgba(15, 23, 42, 0.92);
      border: 1.5px solid ${current.color};
      color: ${current.color};
      padding: 6px 11px;
      border-radius: 999px;
      font-size: 0.76rem;
      font-weight: 800;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(0,0,0,0.45);
      backdrop-filter: blur(4px);
    `;
    pill.innerHTML = `${current.icon} ${current.title} (${pts} P)`;
    pill.onclick = showRankModal;
    document.body.appendChild(pill);
  }

  function checkDailyReward() {
    const todayStr = new Date().toISOString().slice(0, 10);
    const lastClaim = localStorage.getItem('hub_daily_reward_date');
    if (lastClaim === todayStr) return;

    let streak = parseInt(localStorage.getItem('hub_daily_streak') || '0', 10) + 1;
    const bonus = Math.min(250, 50 + (streak - 1) * 25);

    setTimeout(() => {
      if (document.getElementById('hub-daily-modal')) return;
      const modal = document.createElement('div');
      modal.id = 'hub-daily-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:100005;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
      modal.innerHTML = `
        <div style="background:linear-gradient(145deg,#31102f,#0f172a);border:2px solid #facc15;border-radius:22px;padding:24px 18px;max-width:340px;width:100%;text-align:center;box-shadow:0 0 35px rgba(250,204,21,0.4);">
          <div style="font-size:3.5rem;margin-bottom:6px;">🎁</div>
          <h3 style="color:#facc15;font-size:1.25rem;font-weight:900;margin-bottom:4px;">Günlük Giriş Ödülü!</h3>
          <p style="color:#cbd5e1;font-size:0.86rem;margin-bottom:10px;">Giriş Serisi: <strong style="color:#4ade80;">${streak}. Gün</strong></p>
          <div style="background:rgba(250,204,21,0.16);border:1px solid #facc15;border-radius:12px;padding:10px;margin-bottom:16px;font-size:1.1rem;font-weight:900;color:#fde047;">
            +${bonus} Zeka Puanı
          </div>
          <button id="claim-daily-btn" type="button" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#facc15,#f59e0b);color:#0f172a;font-weight:900;font-size:0.95rem;cursor:pointer;">🎉 Ödülü Al</button>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById('claim-daily-btn').onclick = () => {
        localStorage.setItem('hub_daily_reward_date', todayStr);
        localStorage.setItem('hub_daily_streak', String(streak));
        if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(bonus);
        if (window.OyunEfekt) window.OyunEfekt.basari();
        modal.remove();
        refreshLeagueBadge();
      };
    }, 900);
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      hookWeeklyPoints();
      refreshLeagueBadge();
      checkDailyReward();
    }, 450);
  });
})();
// ==========================================
// 🎯 HAFTALIK HEDEF GÖREVLER (PAZAR 00:00 YENİLENİR)
// ==========================================
(function initTargetQuests() {
  const QUEST_DEFS = [
    { id: 'q_arena_win', icon: '🏆', title: 'Arena Şampiyonu', desc: 'Bilgi Yarışması Arenası’nda 1. ol', reward: 150 },
    { id: 'q_strat_win', icon: '♟️', title: 'Strateji Ustası', desc: 'Strateji oyunlarında (Satranç/Dama/Tavla) maç kazan', reward: 120 },
    { id: 'q_amiral_win', icon: '🚢', title: 'Amiral Avcısı', desc: 'Amiral Battı’da tüm rakip gemileri batır', reward: 100 },
    { id: 'q_hafiza_win', icon: '🧠', title: 'Keskin Hafıza', desc: 'Hafıza (Eşleşme) oyununda bir tur tamamla', reward: 80 }
  ];

  // Pazar 00:00'da sıfırlanan hafta anahtarı
  function getSundayQuestKey() {
    const now = new Date();
    const startOfSunday = new Date(now.getFullYear(), now.getMonth(), now.getDate() - now.getDay());
    const y = startOfSunday.getFullYear();
    const m = String(startOfSunday.getMonth() + 1).padStart(2, '0');
    const d = String(startOfSunday.getDate()).padStart(2, '0');
    return `hub_quests_${y}_${m}_${d}`;
  }

  function loadQuestState() {
    try {
      return JSON.parse(localStorage.getItem(getSundayQuestKey()) || '{}');
    } catch (e) {
      return {};
    }
  }

  function saveQuestState(st) {
    localStorage.setItem(getSundayQuestKey(), JSON.stringify(st));
  }

  window.completeTargetQuest = function (questId) {
    const st = loadQuestState();
    if (!st[questId]) {
      st[questId] = { done: true, claimed: false };
      saveQuestState(st);
      updateQuestBadge();
    }
  };

   function hookGameWins() {
    const path = window.location.pathname.toLowerCase();

    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function' && !window.ZekaSistemi._questPatched) {
      window.ZekaSistemi._questPatched = true;
      const origPuanEkle = window.ZekaSistemi.puanEkle.bind(window.ZekaSistemi);
      window.ZekaSistemi.puanEkle = function (pts) {
        // Günlük giriş ödülü veya görev ödülü alınırken görevleri tetikleme
        if (!window._skipQuestHook) {
          if (path.includes('arena') && pts >= 150) {
            window.completeTargetQuest('q_arena_win');
          } else if (path.includes('satranc') && pts >= 100) {
            if (document.getElementById('amiral-status')) window.completeTargetQuest('q_amiral_win');
            else window.completeTargetQuest('q_strat_win');
          } else if (path.includes('hafiza')) {
            // Sadece gerçek hafiza.html sayfasında oyun kazanılınca tetikle
            if (pts >= 20) window.completeTargetQuest('q_hafiza_win');
          }
        }
        return origPuanEkle(pts);
      };
    }
  }


  function updateQuestBadge() {
    const btn = document.getElementById('hub-target-quest-btn');
    if (!btn) return;
    const st = loadQuestState();
    const claimable = QUEST_DEFS.filter(q => st[q.id]?.done && !st[q.id]?.claimed).length;
    btn.innerHTML = claimable > 0
      ? `🎯 Haftalık Hedef <span style="background:#ef4444;color:#fff;padding:1px 6px;border-radius:999px;font-size:0.72rem;margin-left:3px;">${claimable}</span>`
      : '🎯 Haftalık Hedef';
  }

  function openQuestModal() {
    const old = document.getElementById('hub-quest-modal');
    if (old) old.remove();

    const st = loadQuestState();
    const rowsHtml = QUEST_DEFS.map(q => {
      const info = st[q.id] || { done: false, claimed: false };
      let actionHtml = `<span style="font-size:0.75rem;color:#94a3b8;font-weight:700;">Devam Ediyor</span>`;
      if (info.claimed) {
        actionHtml = `<span style="font-size:0.76rem;color:#4ade80;font-weight:800;">✅ Alındı</span>`;
      } else if (info.done) {
        actionHtml = `<button type="button" class="claim-tq-btn" data-qid="${q.id}" style="background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;border:none;padding:6px 10px;border-radius:8px;font-weight:900;font-size:0.76rem;cursor:pointer;">🎁 +${q.reward} P Al</button>`;
      }

      return `
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px;border-radius:12px;background:rgba(15,23,42,0.88);border:1px solid ${info.done ? '#4ade80' : 'rgba(56,189,248,0.25)'};margin-bottom:8px;text-align:left;">
          <div>
            <div style="font-weight:800;color:#f8fafc;font-size:0.88rem;">${q.icon} ${q.title}</div>
            <div style="font-size:0.76rem;color:#94a3b8;">${q.desc}</div>
          </div>
          <div style="flex-shrink:0;">${actionHtml}</div>
        </div>
      `;
    }).join('');

    const modal = document.createElement('div');
    modal.id = 'hub-quest-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:100004;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #f59e0b;border-radius:20px;padding:20px 16px;max-width:380px;width:100%;text-align:center;box-shadow:0 18px 45px rgba(0,0,0,0.8);">
        <h3 style="color:#facc15;font-size:1.18rem;font-weight:900;margin-bottom:4px;">🎯 Haftalık Hedef Görevler</h3>
        <p style="color:#cbd5e1;font-size:0.8rem;margin-bottom:14px;">Her Pazar 00:00'da yenilenir — görevleri tamamla, bonus puan kap!</p>
        <div>${rowsHtml}</div>
        <button id="close-tq-modal" type="button" style="width:100%;margin-top:8px;padding:10px;border-radius:10px;border:none;background:#334155;color:#f8fafc;font-weight:800;cursor:pointer;">Kapat</button>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('close-tq-modal').onclick = () => modal.remove();
    modal.onclick = (e) => { if (e.target === modal) modal.remove(); };

    document.querySelectorAll('.claim-tq-btn').forEach(btn => {
      btn.onclick = () => {
        const qid = btn.dataset.qid;
        const qObj = QUEST_DEFS.find(x => x.id === qid);
        const cur = loadQuestState();
        if (qObj && cur[qid]?.done && !cur[qid]?.claimed) {
          cur[qid].claimed = true;
          saveQuestState(cur);
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(qObj.reward);
          if (window.OyunEfekt) window.OyunEfekt.basari();
          updateQuestBadge();
          openQuestModal();
        }
      };
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(hookGameWins, 650);

    if (!document.getElementById('hub-target-quest-btn')) {
      const btn = document.createElement('button');
      btn.id = 'hub-target-quest-btn';
      btn.type = 'button';
      btn.style.cssText = `
        position: fixed;
        bottom: 48px;
        left: 12px;
        z-index: 99990;
        background: rgba(15, 23, 42, 0.92);
        border: 1.5px solid #f59e0b;
        color: #fde047;
        padding: 5px 11px;
        border-radius: 999px;
        font-size: 0.76rem;
        font-weight: 800;
        cursor: pointer;
        box-shadow: 0 6px 18px rgba(0,0,0,0.45);
        backdrop-filter: blur(4px);
      `;
      btn.onclick = openQuestModal;
      document.body.appendChild(btn);
      updateQuestBadge();
    }
  });
})();

  
  // ==========================================
// 💾 OYUN İLERLEME KAYDI & DEVAM ET SİSTEMİ
// ==========================================
(function initGameProgressSaver() {
  window.OyunKayit = {
    kaydet(oyunAdi, bolum) {
      const mevcut = Number(localStorage.getItem('hub_save_' + oyunAdi) || 1);
      if (bolum > mevcut) {
        localStorage.setItem('hub_save_' + oyunAdi, String(bolum));
      }
      this.butonlariGuncelle();
    },
    getir(oyunAdi) {
      return Math.max(1, Number(localStorage.getItem('hub_save_' + oyunAdi) || 1));
    },
    butonlariGuncelle() {
      // 1. BOUNCE DEVAM ET BUTONU
      const bnPanel = document.querySelector('#panel-bounce .panel-header');
      const bnKayit = this.getir('bounce');
      if (bnPanel) {
        let btn = document.getElementById('bn-continue-btn');
        if (bnKayit > 1) {
          if (!btn) {
            btn = document.createElement('button');
            btn.id = 'bn-continue-btn';
            btn.type = 'button';
            btn.className = 'action-btn';
            btn.style.cssText = 'background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;font-weight:800;';
            bnPanel.appendChild(btn);
          }
          btn.textContent = `▶️ Devam Et (Bölüm ${bnKayit})`;
          btn.onclick = () => {
            if (typeof bnLevel !== 'undefined' && typeof buildBounceLevel === 'function') {
              cancelAnimationFrame(bnAnimId);
              bnLevel = bnKayit;
              bnLives = 3;
              bnRunning = true;
              buildBounceLevel(bnLevel);
              loopBounceGame();
            }
          };
        }
      }

      // 2. GALAKSİ SAVAŞÇISI DEVAM ET BUTONU
      const gxPanel = document.querySelector('#panel-galaxy .panel-header');
      const gxKayit = this.getir('galaxy');
      if (gxPanel) {
        let btn = document.getElementById('gx-continue-btn');
        if (gxKayit > 1) {
          if (!btn) {
            btn = document.createElement('button');
            btn.id = 'gx-continue-btn';
            btn.type = 'button';
            btn.className = 'action-btn';
            btn.style.cssText = 'background:linear-gradient(135deg,#16a34a,#15803d);color:#fff;font-weight:800;';
            gxPanel.appendChild(btn);
          }
          btn.textContent = `▶️ Devam Et (Bölüm ${gxKayit})`;
          btn.onclick = () => {
            if (typeof gxLevel !== 'undefined' && typeof startNewGalaxyGame === 'function') {
              startNewGalaxyGame();
              gxLevel = gxKayit;
              if (typeof spawnGalaxyWave === 'function') spawnGalaxyWave(gxLevel);
              if (typeof updateGalaxyHud === 'function') updateGalaxyHud();
            }
          };
        }
      }
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => window.OyunKayit.butonlariGuncelle(), 400);
  });
})();

  window.addEventListener('DOMContentLoaded', () => {
    const p = window.location.pathname.toLowerCase();
    const isHome = p.endsWith('index.html') || p === '/' || p.endsWith('/zeka-oyunlari/') || p.endsWith('/zeka-oyunlari');
    if (!isHome) return;

    setTimeout(() => {
      document.querySelectorAll('div, section').forEach(el => {
        const txt = el.textContent || '';
        if (txt.includes('Tebrikler') && txt.includes('Hızlısın') && txt.includes('Şanslıydın') && el.offsetHeight < 95) {
          el.remove();
        }
        if ((txt.includes('Nasıl Oynanır') || (txt.includes('Ses:') && txt.includes('Gizlilik Politikası'))) && el.offsetHeight < 115) {
          el.style.order = '6';
          el.style.width = '100%';
          el.style.maxWidth = '560px';
          el.style.margin = '6px auto';
        }
      });
    }, 350);
  });

    // ==================== TÜM SAYFALAR İÇİN OTOMATİK DÜZENLEYİCİ ====================
  (function autoArrangeHubBars() {
    function arrange() {
      const p = window.location.pathname.toLowerCase();
      const isHome = p.endsWith('index.html') || p === '/' || p.endsWith('/zeka-oyunlari/') || p.endsWith('/zeka-oyunlari');

      document.querySelectorAll('div, section').forEach(el => {
        const txt = el.textContent || '';
        const isReaction = txt.includes('Tebrikler') && txt.includes('Hızlısın') && txt.includes('Şanslıydın') && el.offsetHeight < 95;
        const isFooterBar = (txt.includes('Nasıl Oynanır') || (txt.includes('Ses:') && txt.includes('Gizlilik Politikası'))) && el.offsetHeight < 115;

        if (isReaction) {
          if (isHome) {
            el.remove(); // Ana sayfada hızlı emojileri tamamen kaldır
          } else {
            el.style.order = '10'; // Oyun sayfalarında oyun tahtasının altına al
            el.style.width = '100%';
            el.style.maxWidth = '560px';
            el.style.margin = '8px auto';
          }
        }

        if (isFooterBar) {
          el.style.order = '11'; // Kurallar ve Ses/Gizlilik çubuğunu her sayfada en alta al
          el.style.width = '100%';
          el.style.maxWidth = '560px';
          el.style.margin = '6px auto';
        }
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      document.body.style.paddingBottom = '90px';
      arrange();
      setTimeout(arrange, 300);
      setTimeout(arrange, 850);
    });
  })();
  // ==================== ÜST MENÜ HAFIZA DÜZELTİCİ & OTOMATİK OYUN SEÇİCİ ====================
  (function initNavAndAutoGameSelect() {
    function fixTopNav() {
      // 1. Tüm sayfalarda Hafıza linkini index.html yerine hafiza.html yap
      document.querySelectorAll('a[href="index.html"], a[href="./index.html"], a[href="hafiza.html"]').forEach(a => {
  if (a.textContent.includes('Hafıza') || a.textContent.includes('Eşleştirme')) {
    a.setAttribute('href', 'hafiza.html');
    a.innerHTML = a.innerHTML.replace('Hafıza Oyunu', 'Eşleştirme').replace('Hafıza', 'Eşleştirme');
    if (window.location.pathname.toLowerCase().includes('hafiza.html')) {
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  }
});


      // 2. Üst menüye Vitrin (Ana Sayfa) dönüş linki ekle (henüz yoksa)
      const navContainer = document.querySelector('.hub-nav, .nav-tabs, nav');
      if (navContainer && !navContainer.querySelector('a[data-vitrin="1"]')) {
        const firstLink = navContainer.querySelector('a');
        if (firstLink) {
          const homeLink = firstLink.cloneNode(true);
          homeLink.setAttribute('href', 'index.html');
          homeLink.setAttribute('data-vitrin', '1');
          homeLink.classList.remove('active');
          const p = window.location.pathname.toLowerCase();
          if (p.endsWith('index.html') || p === '/' || p.endsWith('/zeka-oyunlari/') || p.endsWith('/zeka-oyunlari')) {
            homeLink.classList.add('active');
          }
          homeLink.innerHTML = '🏠 Vitrin';
          navContainer.insertBefore(homeLink, firstLink);
        }
      }
    }

    function autoSelectRequestedGame() {
      const params = new URLSearchParams(window.location.search);
      const targetGame = (params.get('oyun') || '').toLowerCase();
      if (!targetGame) return;

      const keywordMap = {
        wordle: ['kelime avı', 'wordle'],
        anagram: ['anagram'],
        queens: ['queens'],
        zip: ['sayı yolu', 'zip'],
        satranc: ['satranç'],
        dama: ['dama'],
        tavla: ['tavla'],
        amiral: ['amiral'],
        galaksi: ['galaksi', 'uzay'],
        bounce: ['bounce'],
        dino: ['dino'],
        xox: ['xox']
      };

      const keys = keywordMap[targetGame] || [targetGame];
      const selects = Array.from(document.querySelectorAll('select'));

      for (const sel of selects) {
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

    window.addEventListener('DOMContentLoaded', () => {
      fixTopNav();
      setTimeout(fixTopNav, 300);
      setTimeout(autoSelectRequestedGame, 250);
      setTimeout(autoSelectRequestedGame, 650);
    });
  })();
  // ==================== SOHBET AÇIKKEN YÜZEN BALONLARI GİZLE & ÇİFT VİTRİNİ ÖNLE ====================
  (function initChatOverlayAndNavFix() {
    function syncFloatingPillsWithChat() {
      // 1. Çift Vitrin linki varsa ikincisini temizle
      const vitrinLinks = Array.from(document.querySelectorAll('a[href="index.html"], a[href="./index.html"]'))
        .filter(a => a.textContent.includes('Vitrin'));
      if (vitrinLinks.length > 1) {
        vitrinLinks.slice(1).forEach(el => el.remove());
      }

      // 2. Oyuncu Sohbeti penceresi ekranda açık mı kontrol et
      const chatOpen = Array.from(document.querySelectorAll('div, section')).some(el => {
        if (!el.textContent || !el.textContent.includes('Oyuncu Sohbeti')) return false;
        const st = window.getComputedStyle(el);
        return st.display !== 'none' && st.visibility !== 'hidden' && el.offsetHeight > 120;
      });

      // Sohbet açıkken alt köşe balonlarını gizle, kapanınca geri getir
      const pillIds = ['hub-rank-pill', 'hub-target-quest-btn'];
      pillIds.forEach(id => {
        const pill = document.getElementById(id);
        if (pill) pill.style.display = chatOpen ? 'none' : 'inline-block';
      });

      document.querySelectorAll('button, div').forEach(el => {
        const txt = (el.textContent || '').trim();
        if ((txt.includes('Çevrimiçi') || txt.includes('Haftalık Hedef') || txt.includes('Lig (')) && el.offsetHeight < 50) {
          const st = window.getComputedStyle(el);
          if (st.position === 'fixed') {
            el.style.display = chatOpen ? 'none' : '';
          }
        }
      });
    }

    setInterval(syncFloatingPillsWithChat, 350);
  })();
  // ==================== TÜM SAYFALARDA "🏠 ANA SAYFA" BUTONU EKLEME ====================
  (function ensureHomeNavButton() {
    function injectHomeBtn() {
      const navs = document.querySelectorAll('.hub-nav, .nav-tabs, nav');
      navs.forEach(nav => {
        // Eski gizli veya çift vitrin linklerini temizle
        nav.querySelectorAll('a[data-vitrin="1"]').forEach(el => el.remove());

        
        // Zaten Ana Sayfa veya Anasayfa linki varsa tekrar ekleme
        const hasExistingHome = Array.from(nav.querySelectorAll('a')).some(a =>
          a.getAttribute('href')?.includes('index.html') ||
          a.textContent.toLowerCase().includes('ana sayfa') ||
          a.textContent.toLowerCase().includes('anasayfa')
        );
        if (hasExistingHome) return;


        const sampleLink = nav.querySelector('a');
        if (!sampleLink) return;

        const homeA = document.createElement('a');
        homeA.href = 'index.html';
        homeA.setAttribute('data-home-btn', '1');
        homeA.className = sampleLink.className.replace(/\bactive\b/g, '').trim();

        const p = window.location.pathname.toLowerCase();
        if (p.endsWith('index.html') || p === '/' || p.endsWith('/zeka-oyunlari/') || p.endsWith('/zeka-oyunlari')) {
          homeA.classList.add('active');
        }

        homeA.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;';
        homeA.innerHTML = '🏠 Ana Sayfa';
        nav.insertBefore(homeA, nav.firstChild);
      });
    }

    window.addEventListener('DOMContentLoaded', () => {
      injectHomeBtn();
      setTimeout(injectHomeBtn, 300);
      setTimeout(injectHomeBtn, 800);
    });
  })();
if (window.ZekaSistemi && typeof window.ZekaSistemi.sesCal !== 'function') {
  window.ZekaSistemi.sesCal = function () {
    if (window.OyunEfekt && typeof window.OyunEfekt.tikla === 'function') window.OyunEfekt.tikla();
  };
}
  // ==================== 6 BULMACA OYUNU İÇİN MERKEZİ BÖLÜM & ZAFER SİSTEMİ ====================
  window.BozkargaBolumSistemi = (function () {
    function acBolumSecici(opts) {
      const old = document.getElementById('bk-level-modal');
      if (old) old.remove();

      const maxUnlocked = parseInt(localStorage.getItem(opts.storageKey + '_max') || String(opts.currentLevel), 10);
      const modal = document.createElement('div');
      modal.id = 'bk-level-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100030;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';

      let gridHtml = '';
      for (let i = 1; i <= opts.maxLevel; i++) {
        const isCurrent = i === opts.currentLevel;
        const isDone = i < maxUnlocked;
        const isUnlocked = i <= maxUnlocked;
        const bg = isCurrent ? '#0284c7' : isDone ? 'rgba(34,197,94,0.22)' : isUnlocked ? '#1e293b' : 'rgba(15,23,42,0.5)';
        const border = isCurrent ? '#7dd3fc' : isDone ? '#22c55e' : isUnlocked ? '#475569' : '#1e293b';
        const color = isCurrent ? '#fff' : isDone ? '#4ade80' : isUnlocked ? '#f8fafc' : '#475569';

        gridHtml += `<button type="button" data-lvl="${i}" ${!isUnlocked ? 'disabled' : ''}
          style="aspect-ratio:1/1;border-radius:10px;border:1.5px solid ${border};background:${bg};color:${color};font-weight:900;font-size:0.85rem;cursor:${isUnlocked ? 'pointer' : 'not-allowed'};">
          ${isUnlocked ? i : '🔒'}
        </button>`;
      }

      modal.innerHTML = `
        <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:22px;padding:18px;max-width:400px;width:100%;max-height:82vh;display:flex;flex-direction:column;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
            <h3 style="color:#38bdf8;font-size:1.05rem;font-weight:900;">📋 Bölüm Seçin (1 - ${opts.maxLevel})</h3>
            <button type="button" id="bk-lvl-close" style="background:#334155;border:none;color:#fff;width:30px;height:30px;border-radius:8px;font-weight:900;cursor:pointer;">✕</button>
          </div>
          <div style="overflow-y:auto;display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:4px;">
            ${gridHtml}
          </div>
        </div>
      `;

      document.body.appendChild(modal);
      document.getElementById('bk-lvl-close').onclick = () => modal.remove();
      modal.querySelectorAll('button[data-lvl]').forEach(btn => {
        btn.onclick = () => {
          const secilen = parseInt(btn.dataset.lvl, 10);
          modal.remove();
          if (window.OyunEfekt) window.OyunEfekt.tikla();
          opts.onSelectLevel(secilen);
        };
      });
    }

    function guncelle(opts) {
      const prevMax = parseInt(localStorage.getItem(opts.storageKey + '_max') || '1', 10);
      const maxUnlocked = Math.max(prevMax, opts.currentLevel);
      localStorage.setItem(opts.storageKey + '_max', String(maxUnlocked));

      // Üstteki Bölüm yazısını tıklanabilir butona dönüştür
      const lvlEl = document.getElementById(opts.levelElId);
      if (lvlEl) {
        lvlEl.style.cursor = 'pointer';
        lvlEl.style.textDecoration = 'underline dotted';
        lvlEl.title = 'Bölüm seçmek için dokunun';
        lvlEl.innerHTML = `Bölüm: ${opts.currentLevel} / ${opts.maxLevel} ▾`;
        lvlEl.onclick = () => acBolumSecici(opts);
      }

      // Eski bir bölüm oynanıyorsa "Kaldığın Yerden Devam Et" butonu göster
      const wrapEl = document.querySelector(opts.wrapSelector);
      if (!wrapEl) return;

      let resumeBar = document.getElementById('bk-resume-banner');
      if (opts.currentLevel < maxUnlocked) {
        if (!resumeBar) {
          resumeBar = document.createElement('div');
          resumeBar.id = 'bk-resume-banner';
          resumeBar.style.cssText = 'margin-bottom:8px;';
          wrapEl.insertBefore(resumeBar, wrapEl.children[1] || null);
        }
        resumeBar.innerHTML = `
          <button type="button" id="bk-resume-go" style="width:100%;padding:8px 12px;border-radius:10px;border:1.5px solid #22c55e;background:rgba(34,197,94,0.18);color:#4ade80;font-weight:900;font-size:0.82rem;cursor:pointer;">
            ▶️ Kaldığın Yerden Devam Et (Bölüm ${maxUnlocked})
          </button>
        `;
        document.getElementById('bk-resume-go').onclick = () => {
          if (window.OyunEfekt) window.OyunEfekt.tikla();
          opts.onSelectLevel(maxUnlocked);
        };
      } else if (resumeBar) {
        resumeBar.remove();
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
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100035;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
      modal.innerHTML = `
        <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #22c55e;border-radius:22px;padding:24px 18px;max-width:350px;width:100%;text-align:center;box-shadow:0 0 35px rgba(34,197,94,0.45);">
          <div style="font-size:3rem;margin-bottom:6px;">🏆</div>
          <h3 style="color:#4ade80;font-size:1.3rem;font-weight:900;margin-bottom:6px;">Bölüm ${opts.currentLevel} Tamamlandı!</h3>
          <p style="color:#e2e8f0;font-size:0.9rem;margin-bottom:16px;">${opts.title} • <strong style="color:#facc15;">+${opts.points} Zeka Puanı</strong></p>
          <div style="display:flex;flex-direction:column;gap:8px;">
            <button type="button" id="bk-next-lvl-btn" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-weight:900;font-size:0.98rem;cursor:pointer;">▶️ Sonraki Bölüm (${nextLvl})</button>
            <button type="button" id="bk-open-list-btn" style="width:100%;padding:9px;border-radius:11px;border:1px solid #475569;background:#1e293b;color:#cbd5e1;font-weight:800;font-size:0.84rem;cursor:pointer;">📋 Tüm Bölümler</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      document.getElementById('bk-next-lvl-btn').onclick = () => {
        modal.remove();
        opts.onNextLevel(nextLvl);
      };
      document.getElementById('bk-open-list-btn').onclick = () => {
        modal.remove();
        acBolumSecici({
          storageKey: opts.storageKey,
          currentLevel: opts.currentLevel,
          maxLevel: opts.maxLevel,
          onSelectLevel: opts.onNextLevel
        });
      };
    }

    return { guncelle, bolumBitti, acBolumSecici };
  })();
     // ==================== ANA SAYFA GERİ BİLDİRİM & GİZLİLİK ŞERİDİ ====================
  (function initFooterFeedback() {
    function renderFooterBar() {
      const isHome = location.pathname.endsWith('index.html') ||
                     location.pathname === '/' ||
                     location.pathname.endsWith('/');
      if (!isHome) return;

      // Üstteki eski Gizlilik Politikasını gizle, Ses ve Titreşim butonlarını şeride tam yay
      document.querySelectorAll('a[href*="gizlilik"]').forEach(el => {
        if (!el.closest('#zeka-footer-feedback')) {
          const parentBar = el.parentElement;
          el.remove();
          if (parentBar) {
            parentBar.style.justifyContent = 'space-between';
            parentBar.querySelectorAll('button').forEach(b => {
              b.style.flex = '1';
              b.style.justifyContent = 'center';
            });
          }
        }
      });

      const oldFooter = document.getElementById('zeka-footer-feedback');
      if (oldFooter) oldFooter.remove();

      const footer = document.createElement('div');
      footer.id = 'zeka-footer-feedback';
      footer.style.cssText = 'order:9999 !important;width:100%;max-width:560px;margin:18px auto 28px;padding:12px;border-radius:16px;background:rgba(15,23,42,0.85);border:1px solid #334155;display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap;font-size:0.78rem;';
           footer.innerHTML = `
        <button type="button" id="btn-zeka-feedback" style="flex:1;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#7dd3fc;padding:8px 12px;border-radius:10px;font-weight:800;cursor:pointer;">📩 Görüş & Öneri Bildir</button>
        <button type="button" id="btn-zeka-privacy" style="flex:1;background:rgba(148,163,184,0.14);border:1px solid #475569;color:#cbd5e1;padding:8px 12px;border-radius:10px;font-weight:800;cursor:pointer;">🔒 Gizlilik Politikası</button>
      `;
      document.body.appendChild(footer);

      document.getElementById('btn-zeka-privacy').onclick = () => {
        if (typeof window.showHubPrivacyModal === 'function') window.showHubPrivacyModal();
        else window.location.href = 'gizlilik.html';
      };


      document.getElementById('btn-zeka-feedback').onclick = async () => {
        const msg = prompt('Uygulama hakkındaki görüş, hata veya oyun önerinizi yazın:');
        if (!msg || !msg.trim()) return;

        try {
          const proto = 'https' + '://';
          const host = 'www.' + 'gstatic.com';
          const base = proto + host + '/firebasejs/10.12.2/';
          const { getApps } = await import(base + 'firebase-app.js');
          const fs = await import(base + 'firebase-firestore.js');
          const apps = getApps();
          if (apps.length) {
            const db = fs.getFirestore(apps[0]);
            const sender = (localStorage.getItem('zeka_oyuncu_adi') || localStorage.getItem('zeka_kullanici_adi') || 'Oyuncu').slice(0, 20);
            await fs.addDoc(fs.collection(db, 'oneriler'), {
              gonderen: sender,
              mesaj: msg.trim().slice(0, 400),
              tarih: new Date().toLocaleString('tr-TR'),
              createdAt: Date.now()
            });
          }
        } catch (e) {}

        alert('🙏 Teşekkür ederiz! Geri bildiriminiz geliştirici ekibine iletildi.');
        if (window.OyunEfekt) window.OyunEfekt.basari();
      };
    }

    if (document.readyState === 'complete') {
      renderFooterBar();
    } else {
      window.addEventListener('load', renderFooterBar);
    }
  })();
  // ==================== 30 GÜNLÜK ESKİ ODA & OTURUM OTOMATİK TEMİZLEYİCİ ====================
  (function initMonthlyFirebaseCleaner() {
    const CLEAN_KEY = 'zeka_fb_last_30d_clean';
    const ONE_DAY_MS = 24 * 60 * 60 * 1000;
    const THIRTY_DAYS_MS = 30 * ONE_DAY_MS;

    async function runCleanup() {
      const lastRun = parseInt(localStorage.getItem(CLEAN_KEY) || '0', 10);
      if (Date.now() - lastRun < ONE_DAY_MS) return;

      try {
        const proto = 'https' + '://';
        const host = 'www.' + 'gstatic.com';
        const base = proto + host + '/firebasejs/10.12.2/';
        const { getApps } = await import(base + 'firebase-app.js');
        const fs = await import(base + 'firebase-firestore.js');
        const apps = getApps();
        if (!apps.length) return;

        const db = fs.getFirestore(apps[0]);
        const cutoff = Date.now() - THIRTY_DAYS_MS;
        const collectionsToClean = ['arena_rooms', 'chess_rooms', 'online_presence'];

        for (const colName of collectionsToClean) {
          try {
            const snap = await fs.getDocs(fs.query(fs.collection(db, colName), fs.limit(100)));
            snap.forEach(docSnap => {
              const data = docSnap.data() || {};
              const ts = Number(data.createdAt || data.updatedAt || data.lastSeen || 0);
              if (ts > 0 && ts < cutoff) {
                fs.deleteDoc(docSnap.ref).catch(() => {});
              }
            });
          } catch (e) {}
        }

        localStorage.setItem(CLEAN_KEY, String(Date.now()));
      } catch (e) {}
    }

    setTimeout(runCleanup, 6000);
  })();
 // ==================== UZAKTAN SÜRÜM & GÜNCELLEME BİLDİRİMİ ====================
(function initRemoteUpdateCheck() {
  const CURRENT_APP_VERSION = 7;
    const PLAY_STORE_URL = 'https://play.' + 'google.com' + '/store/apps/details?id=com.bozkarga.hafizaoyunu';

  async function checkAppUpdate() {
    const isApp = Boolean(window.Capacitor) || location.search.includes('testupdate=1');
    if (!isApp) return;

    try {
      const proto = 'https' + '://';
      const host = 'www.' + 'gstatic.com';
      const base = proto + host + '/firebasejs/10.12.2/';
      const { getApps } = await import(base + 'firebase-app.js');
      const fs = await import(base + 'firebase-firestore.js');
      if (!getApps().length) return;

      const db = fs.getFirestore(getApps()[0]);
      const snap = await fs.getDoc(fs.doc(db, 'ayarlar', 'yayindaki_oyunlar'));
      if (!snap.exists()) return;

      const data = snap.data() || {};
      const latestVer = Number(data.son_surum || 0);
      const updateNote = data.guncelleme_notu || 'Yeni oyunlar, iyileştirilmiş performans ve canlı düello özellikleri eklendi!';

      if (latestVer > CURRENT_APP_VERSION && !document.getElementById('zeka-update-modal')) {
        const modal = document.createElement('div');
        modal.id = 'zeka-update-modal';
        modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100009;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
        modal.innerHTML = `
          <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #38bdf8;border-radius:22px;padding:22px 18px;max-width:340px;width:100%;text-align:center;box-shadow:0 20px 50px rgba(0,0,0,0.85);">
            <div style="font-size:2.8rem;margin-bottom:6px;">🚀</div>
            <h3 style="color:#facc15;font-size:1.2rem;font-weight:900;margin-bottom:8px;">Yeni Güncelleme Hazır!</h3>
            <p style="color:#cbd5e1;font-size:0.86rem;line-height:1.45;margin-bottom:16px;">${updateNote}</p>
            <div style="display:flex;flex-direction:column;gap:8px;">
              <a href="${PLAY_STORE_URL}" target="_blank" style="display:block;padding:12px;border-radius:12px;background:linear-gradient(135deg,#22c55e,#16a34a);color:#0f172a;font-weight:900;text-decoration:none;font-size:0.95rem;">📲 Play Store'dan Güncelle</a>
              <button id="zeka-update-later" type="button" style="padding:9px;border-radius:10px;border:1px solid #475569;background:transparent;color:#94a3b8;font-weight:700;font-size:0.8rem;cursor:pointer;">Daha Sonra Hatırlat</button>
            </div>
          </div>
        `;
        document.body.appendChild(modal);
        document.getElementById('zeka-update-later').onclick = () => modal.remove();
      }
    } catch (e) {}
  }

  setTimeout(checkAppUpdate, 3500);
})();

// ==================== ÇOKLU TEMA SEÇİCİ (CİHAZ HAFIZASINDA KALICI) ====================
(function initGlobalThemeSwitcher() {
  const THEME_KEY = 'zeka_secili_tema_v1';
    const THEMES = {
    gece:   { name: '🌌 Gece Mavisi',   bg: '#0f172a', panel: '#1e293b', accent: '#38bdf8', text: '#f8fafc', isLight: false },
    orman:  { name: '🌲 Zümrüt Orman',  bg: '#061c14', panel: '#0d2e22', accent: '#34d399', text: '#ecfdf5', isLight: false },
    mor:    { name: '🔮 Kraliyet Moru', bg: '#160b28', panel: '#251342', accent: '#c084fc', text: '#faf5ff', isLight: false },
    gokyuzu:{ name: '🩵 Açık Gökyüzü',  bg: '#e0f2fe', panel: '#ffffff', accent: '#0284c7', text: '#0c4a6e', isLight: true },
    krem:   { name: '📜 Sıcak Krem',    bg: '#fef9c3', panel: '#fffbeb', accent: '#d97706', text: '#451a03', isLight: true },
    gunduz: { name: '☀️ Saf Aydınlık',  bg: '#f8fafc', panel: '#ffffff', accent: '#2563eb', text: '#0f172a', isLight: true }
  };

  function applyTheme(themeId) {
    const t = THEMES[themeId] || THEMES.gece;
    localStorage.setItem(THEME_KEY, themeId in THEMES ? themeId : 'gece');

    document.documentElement.style.setProperty('--bg', t.bg);
    document.documentElement.style.setProperty('--panel', t.panel);
    document.documentElement.style.setProperty('--accent', t.accent);
    document.documentElement.style.setProperty('--text', t.text);

    if (document.body) {
      document.body.style.backgroundColor = t.bg;
      document.body.style.color = t.text;
    }

    let styleEl = document.getElementById('zeka-dynamic-theme-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'zeka-dynamic-theme-style';
      document.head.appendChild(styleEl);
    }

           styleEl.textContent = `
      body { background: ${t.bg} !important; color: ${t.text} !important; transition: background 0.25s ease, color 0.25s ease; }
      .hub-nav { background: ${t.isLight ? 'rgba(255,255,255,0.95)' : t.panel} !important; border-color: ${t.accent}66 !important; }
      .hub-link { color: ${t.isLight ? t.text : '#cbd5e1'} !important; }
      .game-tile, .hub-card, .game-panel, .ws-sort-wrap, .hc-wrap, .rk-wrap, .hd-wrap, .ok-wrap, .mj-wrap, .mp-wrap, .sp-wrap, .ka-wrap {
        background: ${t.isLight ? t.panel : `linear-gradient(145deg, ${t.panel}, ${t.bg})`} !important;
        border-color: ${t.accent}88 !important;
        color: ${t.text} !important;
      }
      ${t.isLight ? `
        h1, h2, h3, strong, .hub-card-title, .tile-title { color: ${t.text} !important; }
        .hub-card p, .hub-card-desc, .hub-card-sub, .tile-sub { color: ${t.text}cc !important; }
        #zeka-profil-bar, .zeka-profil-bar, #zeka-footer-feedback, #hub-unified-settings-bar {
          background: ${t.panel} !important;
          border-color: ${t.accent}66 !important;
          color: ${t.text} !important;
        }
      ` : ''}
    `;

    const btn = document.getElementById('zeka-theme-btn');
    if (btn) btn.innerHTML = `🎨 <span>${t.name.split(' ')[1]}</span>`;
  }


  function injectThemeUI() {
    if (!document.body || document.getElementById('zeka-theme-btn')) return;

    const btn = document.createElement('button');
    btn.id = 'zeka-theme-btn';
    btn.type = 'button';
    btn.title = 'Tema Değiştir';
    btn.style.cssText = 'position:fixed;left:10px;bottom:78px;z-index:9995;height:32px;padding:0 12px;border-radius:999px;border:1.5px solid #38bdf8;background:rgba(15,23,42,0.95);color:#f8fafc;font-weight:800;font-size:0.76rem;display:inline-flex;align-items:center;gap:5px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,0.55);';

    const menu = document.createElement('div');
    menu.id = 'zeka-theme-menu';
    menu.style.cssText = 'position:fixed;left:10px;bottom:116px;z-index:9996;background:rgba(15,23,42,0.98);border:1.5px solid #38bdf8;border-radius:14px;padding:8px;display:none;flex-direction:column;gap:5px;min-width:175px;box-shadow:0 12px 30px rgba(0,0,0,0.8);backdrop-filter:blur(6px);';

    Object.entries(THEMES).forEach(([id, info]) => {
      const opt = document.createElement('button');
      opt.type = 'button';
      opt.textContent = info.name;
      opt.style.cssText = `text-align:left;padding:8px 10px;border-radius:9px;border:1px solid rgba(255,255,255,0.12);background:${info.bg};color:${info.text};font-weight:800;font-size:0.8rem;cursor:pointer;`;
      opt.onclick = () => {
        applyTheme(id);
        menu.style.display = 'none';
        if (window.OyunEfekt) window.OyunEfekt.tikla();
      };
      menu.appendChild(opt);
    });

    btn.onclick = (e) => {
      e.stopPropagation();
      menu.style.display = menu.style.display === 'flex' ? 'none' : 'flex';
      if (window.OyunEfekt) window.OyunEfekt.tikla();
    };

    document.addEventListener('click', (e) => {
      if (!menu.contains(e.target) && e.target !== btn) menu.style.display = 'none';
    });

    document.body.appendChild(btn);
    document.body.appendChild(menu);

    const saved = localStorage.getItem(THEME_KEY) || 'gece';
    applyTheme(saved);
  }

  const initialSaved = localStorage.getItem(THEME_KEY);
  if (initialSaved && THEMES[initialSaved]) applyTheme(initialSaved);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectThemeUI);
  } else {
    injectThemeUI();
  }
})();

})();
// ==================== ANA SAYFADAN GELEN ?oyun=... PARAMETRESİNİ OTOMATİK AÇ ====================
(function autoSelectSubGameFromUrl() {
  const params = new URLSearchParams(window.location.search);
  const targetGame = (params.get('oyun') || '').toLowerCase();
  if (!targetGame) return;

  const MAP = {
    kelime: ['kelime avı', 'wordle'],
    anagram: ['anagram'],
    sudoku: ['sudoku'],
    adam: ['adam asmaca'],
    sifre: ['şifre kırma'],
    hanoi: ['hanoi'],
    simon: ['simon'],
    '2048': ['2048'],
    mayin: ['mayın'],
    yilan: ['yılan', 'snake'],
    tetris: ['tetris'],
    galaksi: ['galaksi'],
    xox: ['xox', 'tic-tac'],
    queens: ['queens'],
    dino: ['dinozor', 'dino'],

  };

  const keywords = MAP[targetGame] || [targetGame];
  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      document.querySelectorAll('select option').forEach(opt => {
        const txt = (opt.textContent || '').toLocaleLowerCase('tr-TR');
        if (keywords.some(k => txt.includes(k))) {
          const sel = opt.parentElement;
          sel.value = opt.value;
          sel.dispatchEvent(new Event('change', { bubbles: true }));
        }
      });
    }, 250);
  });
})();
// ==================== KESİN ARAYÜZ & TEMA & ALT ŞERİT GARANTİSİ ====================
(function ensureAllHubWidgets() {
  function bootWidgets() {
    if (!document.body) return;

    // 1. Alt Geri Bildirim & Gizlilik Şeridi (Sadece Ana Sayfada)
    const isHome = location.pathname.endsWith('index.html') ||
                   location.pathname === '/' ||
                   location.pathname.endsWith('/');
    if (isHome && !document.getElementById('zeka-footer-feedback')) {
      const footer = document.createElement('div');
      footer.id = 'zeka-footer-feedback';
      footer.style.cssText = 'order:9999 !important;width:100%;max-width:560px;margin:14px auto 24px;padding:12px;border-radius:16px;background:rgba(15,23,42,0.88);border:1px solid #334155;display:flex;justify-content:center;align-items:center;gap:10px;font-size:0.78rem;';
      footer.innerHTML = `
        <button type="button" id="btn-zeka-feedback" style="flex:1;background:rgba(56,189,248,0.16);border:1px solid #38bdf8;color:#7dd3fc;padding:9px 12px;border-radius:10px;font-weight:800;cursor:pointer;">📩 Görüş & Öneri Bildir</button>
        <button type="button" id="btn-zeka-privacy" style="flex:1;background:rgba(148,163,184,0.14);border:1px solid #475569;color:#cbd5e1;padding:9px 12px;border-radius:10px;font-weight:800;cursor:pointer;">🔒 Gizlilik Politikası</button>
      `;
      document.body.appendChild(footer);

      document.getElementById('btn-zeka-privacy').onclick = () => {
        if (typeof window.showHubPrivacyModal === 'function') window.showHubPrivacyModal();
        else window.location.href = 'gizlilik.html';
      };

      document.getElementById('btn-zeka-feedback').onclick = async () => {
        const msg = prompt('Uygulama hakkındaki görüş, hata veya oyun önerinizi yazın:');
        if (!msg || !msg.trim()) return;
        try {
          const proto = 'https' + '://';
          const host = 'www.' + 'gstatic.com';
          const base = proto + host + '/firebasejs/10.12.2/';
          const { getApps } = await import(base + 'firebase-app.js');
          const fs = await import(base + 'firebase-firestore.js');
          if (getApps().length) {
            const db = fs.getFirestore(getApps()[0]);
            const sender = (localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu').slice(0, 20);
            await fs.addDoc(fs.collection(db, 'oneriler'), {
              gonderen: sender,
              mesaj: msg.trim().slice(0, 400),
              tarih: new Date().toLocaleString('tr-TR'),
              createdAt: Date.now()
            });
          }
        } catch (e) {}
        alert('🙏 Teşekkür ederiz! Geri bildiriminiz geliştirici ekibine iletildi.');
      };
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootWidgets);
  } else {
    bootWidgets();
  }
})();
// ==================== GÜNLÜK DUYURU PENCERESİ (GÜNDE 1 DEFA) ====================
(function initDailyAnnouncement() {
  async function checkDailyAnnouncement() {
    try {
      const bugun = new Date().toLocaleDateString('en-CA'); // Örn: 2026-12-16
      const sonGorulenGun = localStorage.getItem('bb_duyuru_gun');
      if (sonGorulenGun === bugun) return;

      const u1 = 'https://www.';
      const u2 = 'gstatic.c' + 'om/firebasejs/10.12.2/';
      const { getApps } = await import(u1 + u2 + 'firebase-app.js');
      const fs = await import(u1 + u2 + 'firebase-firestore.js');
      if (!getApps().length) return;

      const db = fs.getFirestore(getApps()[0]);
      const snap = await fs.getDoc(fs.doc(db, 'ayarlar', 'yayindaki_oyunlar'));
      if (!snap.exists()) return;

      const data = snap.data() || {};
      if (data.duyuru_aktif !== true) return;

      const baslik = data.duyuru_baslik || '📢 Günün Duyurusu';
      const mesaj = data.duyuru_metin || '';
      if (!mesaj) return;

      // Eğer aynı anda güncelleme penceresi açıksa çakışmasın
      if (document.getElementById('zeka-update-modal') || document.getElementById('bb-daily-modal')) return;

      const modal = document.createElement('div');
      modal.id = 'bb-daily-modal';
      modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);z-index:2147483645;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(4px);';
      modal.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #facc15;border-radius:22px;padding:22px 18px;max-width:360px;width:100%;text-align:center;color:#f8fafc;box-shadow:0 20px 50px rgba(0,0,0,0.85);position:relative;">' +
          '<button id="bb-duyuru-x" type="button" aria-label="Kapat" style="position:absolute;top:12px;right:12px;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,0.2);background:#334155;color:#f8fafc;font-weight:900;font-size:0.95rem;cursor:pointer;">✖</button>' +
          '<div style="font-size:2.6rem;margin-bottom:6px;">📣</div>' +
          '<h3 style="color:#facc15;font-size:1.18rem;font-weight:900;margin-bottom:10px;padding:0 20px;">' + baslik + '</h3>' +
          '<p style="color:#e2e8f0;font-size:0.88rem;line-height:1.5;margin-bottom:18px;white-space:pre-line;">' + mesaj + '</p>' +
          '<button id="bb-duyuru-ok" type="button" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#facc15,#eab308);color:#0f172a;font-weight:900;font-size:0.95rem;cursor:pointer;">✅ Anladım, Kapat</button>' +
        '</div>';

      document.body.appendChild(modal);

      const kapatVeKaydet = function () {
        localStorage.setItem('bb_duyuru_gun', bugun);
        modal.remove();
      };

      document.getElementById('bb-duyuru-x').onclick = kapatVeKaydet;
      document.getElementById('bb-duyuru-ok').onclick = kapatVeKaydet;
    } catch (e) {}
  }

  setTimeout(checkDailyAnnouncement, 2200);
})();
(function keepHubWidgetsOnHomeOnly() {
  function isHomePage() {
    const p = (window.location.pathname || '').toLowerCase();
    return p === '' || p === '/' || p.endsWith('/index.html') || p === 'index.html';
  }

  function hideInGamePanels() {
    if (isHomePage()) return;

    const selectors = [
      '#tema-secici', '#tema-panel', '.tema-panel', '[id*="tema"]',
      '#haftalik-hedef', '.haftalik-hedef', '[id*="haftalik"]',
      '#haftalik-lig', '.haftalik-lig', '[id*="lig-tablo"]'
    ];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        if (el.id === 'zeka-profil-bar' || el.classList.contains('hub-nav')) return;
        el.style.display = 'none';
      });
    });

    const keywords = ['haftalık hedef', 'haftalık lig', 'tema seç'];
    document.querySelectorAll('section, div').forEach(function (el) {
      if (el.children.length > 14 || el.id === 'zeka-profil-bar' || el.classList.contains('hub-nav')) return;
      const txt = (el.textContent || '').trim().toLocaleLowerCase('tr-TR');
      if (txt.length > 0 && txt.length < 260 && keywords.some(function (k) { return txt.includes(k); })) {
        if (!el.closest('#all-guides-modal') && !el.closest('#game-guide-footer')) {
          el.style.display = 'none';
        }
      }
    });
  }

  window.addEventListener('DOMContentLoaded', function () {
    hideInGamePanels();
    setTimeout(hideInGamePanels, 350);
    setTimeout(hideInGamePanels, 900);
  });
})();
(function fixTapHighlightAndFloatingWidgets() {
  const style = document.createElement('style');
  style.textContent =
    '*, *::before, *::after, canvas, button, a, div {' +
      '-webkit-tap-highlight-color: transparent !important;' +
      '-webkit-touch-callout: none !important;' +
      'outline: none !important;' +
    '}';
  document.head.appendChild(style);

  const p = (window.location.pathname || '').toLowerCase();
  const isHome = p === '' || p === '/' || p.endsWith('/index.html') || p === 'index.html';
  if (isHome) return;

  const hideLabels = new Array('gece', 'gündüz', 'haftalık hedef', 'haftanın efsanesi');
  function cleanFloating() {
    document.querySelectorAll('button, a, div, span').forEach(function (el) {
      if (el.children.length > 2) return;
      const t = (el.textContent || '').trim().toLocaleLowerCase('tr-TR');
      if (hideLabels.some(function (lbl) { return t === lbl || t.startsWith(lbl + ' ('); })) {
        el.style.setProperty('display', 'none', 'important');
      }
    });
  }
  window.addEventListener('DOMContentLoaded', cleanFloating);
  setTimeout(cleanFloating, 300);
  setTimeout(cleanFloating, 900);
})();

