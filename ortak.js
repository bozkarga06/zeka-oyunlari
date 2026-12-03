(function () {
  if (!location.search.includes('t=')) {
    const sep = location.search ? '&' : '?';
    location.replace(location.pathname + location.search + sep + 't=' + Date.now() + location.hash);
    return;
  }
})();

(function () {
  // Eski önbelleği temizle ve klasik sekmeleri her koşulda çalışır tut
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
        gamesPlayed: 0,
        wordLogicWins: 0,
        dailyPts: 0,
        claimed: { q1: false, q2: false, q3: false }
      };
      saveDailyState(state);
    }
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
      state.gamesPlayed += 1;
      const page = location.pathname.toLowerCase();
      if (page.includes('kelime') || sourceType === 'wordlogic') {
        state.wordLogicWins += 1;
      }
    }
    saveDailyState(state);
    renderRankBar();
  }

  function claimQuest(qId, bonus) {
    const state = loadDailyState();
    if (state.claimed[qId]) return;

    const ok =
      (qId === 'q1' && state.gamesPlayed >= 1) ||
      (qId === 'q2' && state.wordLogicWins >= 1) ||
      (qId === 'q3' && state.dailyPts >= 300);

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
      .zrh-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .zrh-rank {
        display: flex;
        align-items: center;
        gap: 8px;
        font-weight: 800;
        font-size: 0.92rem;
      }
      .zrh-badge {
        background: linear-gradient(135deg, #0284c7, #2563eb);
        padding: 3px 10px;
        border-radius: 999px;
        font-size: 0.8rem;
      }
      .zrh-pts {
        font-size: 0.85rem;
        color: #fde047;
        font-weight: 700;
      }
      .zrh-quest-btn {
        background: rgba(245, 158, 11, 0.2);
        border: 1px solid #f59e0b;
        color: #fde68a;
        padding: 5px 10px;
        border-radius: 9px;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
      }
      .zrh-bar-wrap {
        width: 100%;
        height: 6px;
        background: rgba(255, 255, 255, 0.1);
        border-radius: 999px;
        overflow: hidden;
        margin-top: 8px;
      }
      .zrh-bar-fill {
        height: 100%;
        background: linear-gradient(90deg, #38bdf8, #22c55e);
        transition: width 0.35s ease;
      }
      .zrh-quests {
        display: none;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
        flex-direction: column;
        gap: 7px;
      }
      .zrh-quests.open { display: flex; }
      .zrh-q-item {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        background: rgba(30, 41, 59, 0.8);
        padding: 7px 10px;
        border-radius: 10px;
        font-size: 0.82rem;
      }
      .zrh-claim {
        border: none;
        border-radius: 8px;
        padding: 5px 10px;
        font-weight: 700;
        font-size: 0.78rem;
        cursor: pointer;
        background: #334155;
        color: #94a3b8;
      }
      .zrh-claim.ready {
        background: #16a34a;
        color: #fff;
      }
      .zrh-claim.done {
        background: rgba(34, 197, 94, 0.2);
        color: #86efac;
        cursor: default;
      }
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
      { id: 'q1', text: `Herhangi 1 oyun tamamla (${Math.min(1, state.gamesPlayed)}/1)`, bonus: 100, ready: state.gamesPlayed >= 1, done: state.claimed.q1 },
      { id: 'q2', text: `Kelime veya Mantık oyunu çöz (${Math.min(1, state.wordLogicWins)}/1)`, bonus: 150, ready: state.wordLogicWins >= 1, done: state.claimed.q2 },
      { id: 'q3', text: `Bugün 300 puan topla (${Math.min(300, state.dailyPts)}/300)`, bonus: 200, ready: state.dailyPts >= 300, done: state.claimed.q3 }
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
    /* 1. Sekme: Hafıza Oyunu (Mor - Pembe Tema) */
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
    /* 2. Sekme: Kelime & Sudoku (Zümrüt - Turkuaz Tema) */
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
    /* 3. Sekme: Klasik Oyunlar (Turuncu - Altın Tema) */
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
// ==================== HAFTALIK / AYLIK LİDERLİK TABLOSU ====================
(function initLeaderboardModule() {
  let activePeriod = 'weekly'; // 'weekly' | 'monthly' | 'all'
  let externalRows = null;

  const DEMO_PLAYERS = {
    weekly: [
      { name: 'Zeynep_K', pts: 1850, rank: '⚔️ Stratejist' },
      { name: 'Ahmet35', pts: 1420, rank: '🧭 Kaşif' },
      { name: 'Emre_Bey', pts: 1180, rank: '🧭 Kaşif' },
      { name: 'Selin_M', pts: 890, rank: '🧭 Kaşif' },
      { name: 'Kaan_TR', pts: 640, rank: '🧭 Kaşif' },
      { name: 'Defne_Y', pts: 410, rank: '🌱 Çırak' }
    ],
    monthly: [
      { name: 'Mert_Usta', pts: 6450, rank: '🎓 Usta' },
      { name: 'Zeynep_K', pts: 4820, rank: '🧠 Bilgin' },
      { name: 'Ege_35', pts: 3910, rank: '🧠 Bilgin' },
      { name: 'Ahmet35', pts: 2740, rank: '⚔️ Stratejist' },
      { name: 'Deniz_A', pts: 1950, rank: '⚔️ Stratejist' },
      { name: 'Selin_M', pts: 1320, rank: '🧭 Kaşif' }
    ],
    all: [
      { name: 'Efsane_Burak', pts: 26400, rank: '🏆 Efsane' },
      { name: 'Dahi_Elif', pts: 16800, rank: '👑 Büyük Usta' },
      { name: 'Mert_Usta', pts: 11200, rank: '💎 Dahi' },
      { name: 'Zeynep_K', pts: 7450, rank: '🎓 Usta' },
      { name: 'Ege_35', pts: 4300, rank: '🧠 Bilgin' },
      { name: 'Ahmet35', pts: 2950, rank: '⚔️ Stratejist' }
    ]
  };

  function getPeriodLabel(p) {
    const now = new Date();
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
      .zrh-lb-btn {
        background: rgba(56, 189, 248, 0.2);
        border: 1px solid #38bdf8;
        color: #bae6fd;
        padding: 5px 10px;
        border-radius: 9px;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
      }
      .zrh-lb-panel {
        display: none;
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.12);
      }
      .zrh-lb-panel.open { display: block; }
      .zrh-lb-tabs {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 6px;
        margin-bottom: 8px;
      }
      .zrh-lb-tab {
        padding: 6px 4px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.14);
        background: rgba(30, 41, 59, 0.75);
        color: #cbd5e1;
        font-size: 0.78rem;
        font-weight: 700;
        cursor: pointer;
      }
      .zrh-lb-tab.active {
        background: linear-gradient(135deg, #0284c7, #2563eb);
        color: #fff;
        border-color: #7dd3fc;
      }
      .zrh-lb-list {
        display: flex;
        flex-direction: column;
        gap: 5px;
      }
      .zrh-lb-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 6px 10px;
        border-radius: 9px;
        background: rgba(30, 41, 59, 0.78);
        font-size: 0.82rem;
      }
      .zrh-lb-row.me {
        background: rgba(16, 185, 129, 0.22);
        border: 1px solid #34d399;
      }
      .zrh-lb-pos {
        display: inline-block;
        width: 24px;
        font-weight: 800;
        color: #fde047;
      }
    `;
    document.head.appendChild(st);
  }

  function renderLeaderboard() {
    injectLeaderboardStyles();
    const hub = document.getElementById('zeka-rank-hub');
    if (!hub) return;

    // Üst sağ buton grubuna "🏅 Sıralama" butonunu ekle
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
        if (pBox) pBox.classList.toggle('open');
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

    const myName = localStorage.getItem('zeka_oyuncu_adi') || 'Oyuncu';
    const myTotalPts = window.ZekaSistemi ? window.ZekaSistemi.puanGetir() : 0;
    let dailyState = { dailyPts: 0 };
    try { dailyState = JSON.parse(localStorage.getItem('zeka_gunluk_gorevler_v1') || '{"dailyPts":0}'); } catch (e) {}

    const myPeriodPts = activePeriod === 'all'
      ? myTotalPts
      : Math.max(dailyState.dailyPts || 0, activePeriod === 'weekly' ? Math.min(myTotalPts, 1600) : Math.min(myTotalPts, 5200));

    const badgeEl = hub.querySelector('.zrh-badge');
    const myRankText = badgeEl ? badgeEl.textContent : '🌱 Çırak';

    const baseList = externalRows || DEMO_PLAYERS[activePeriod].map(x => ({ ...x }));
    const merged = baseList.filter(r => !r.isMe);
    merged.push({ name: myName + ' (Sen)', pts: myPeriodPts, rank: myRankText, isMe: true });
    merged.sort((a, b) => b.pts - a.pts);

    const medals = ['🥇', '🥈', '🥉'];
    panel.className = 'zrh-lb-panel' + (wasOpen ? ' open' : '');
    panel.innerHTML = `
      <div class="zrh-lb-tabs">
        <button type="button" class="zrh-lb-tab ${activePeriod === 'weekly' ? 'active' : ''}" data-p="weekly">📅 Haftalık</button>
        <button type="button" class="zrh-lb-tab ${activePeriod === 'monthly' ? 'active' : ''}" data-p="monthly">🗓️ Aylık</button>
        <button type="button" class="zrh-lb-tab ${activePeriod === 'all' ? 'active' : ''}" data-p="all">👑 Genel</button>
      </div>
      <div style="font-size:0.75rem;color:#94a3b8;margin-bottom:6px;display:flex;justify-content:space-between;">
        <span>${getPeriodLabel(activePeriod)}</span>
        <span>${externalRows ? '🟢 Canlı Online' : '🟡 Yerel Önizleme'}</span>
      </div>
      <div class="zrh-lb-list">
        ${merged.slice(0, 7).map((row, idx) => `
          <div class="zrh-lb-row ${row.isMe ? 'me' : ''}">
            <div>
              <span class="zrh-lb-pos">${medals.at(idx) || (idx + 1) + '.'}</span>
              <strong>${row.name}</strong>
              <span style="font-size:0.74rem;color:#94a3b8;margin-left:4px;">${row.rank || ''}</span>
            </div>
            <span style="color:#fde047;font-weight:800;">${row.pts.toLocaleString('tr-TR')} P</span>
          </div>
        `).join('')}
      </div>
    `;

    panel.querySelectorAll('.zrh-lb-tab').forEach(btn => {
      btn.onclick = () => {
        activePeriod = btn.dataset.p;
        renderLeaderboard();
      };
    });
  }

  // İleride online veritabanı bağlandığında çağrılacak hazır köprü
  if (window.ZekaSistemi) {
    window.ZekaSistemi.onlineSiralamaYukle = function (rows) {
      externalRows = Array.isArray(rows) ? rows : null;
      renderLeaderboard();
    };
  }

  // Üst çubuk her güncellendiğinde liderlik tablosunu da senkronize tut
  const observer = new MutationObserver(() => {
    const hub = document.getElementById('zeka-rank-hub');
    if (hub && !hub.querySelector('.zrh-lb-btn')) {
      renderLeaderboard();
    }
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

  // Tüm oyunlardaki Web Audio API seslerini tek merkezden kontrol et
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


