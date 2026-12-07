// queens.js - LinkedIn Tarzı Renkli Bölge Kraliçeler (Queens) + Günün Bulmacası & Seri Takibi
(function () {
  const REGION_COLORS = [
    '#ef4444', '#3b82f6', '#22c55e', '#f59e0b',
    '#a855f7', '#06b6d4', '#ec4899', '#84cc16'
  ];

  let size = 6;
  let isDailyMode = false;
  let regions = [];      // size x size renk bölge indeksi (0..size-1)
  let solutionCols = []; // Doğru çözümün sütun indeksleri (ipucu için)
  let marks = [];        // 0: boş, 1: '×', 2: '👑'
  let seconds = 0, timer = null, solved = false;

  // Tarih bazlı deterministik PRNG (Günün Bulmacası için herkes aynı tahtayı görür)
  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function createRng(seedStr) {
    if (!seedStr) return Math.random;
    let h = 2166136261 >>> 0;
    for (let i = 0; i < seedStr.length; i++) {
      h ^= seedStr.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6D2B79F5;
      let t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleWithRng(arr, rng) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  // Günlük seri ve çözüm durumu yönetimi
  function getDailyStats() {
    try {
      return JSON.parse(localStorage.getItem('zeka_queens_daily') || '{}');
    } catch (e) {
      return {};
    }
  }

  function recordDailyWin(elapsedSec) {
    const today = getTodayKey();
    const stats = getDailyStats();
    if (stats.lastWinDate === today) return stats;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yKey = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

    const newStreak = (stats.lastWinDate === yKey) ? (stats.streak || 0) + 1 : 1;
    const updated = {
      lastWinDate: today,
      streak: newStreak,
      bestDailySec: elapsedSec
    };
    localStorage.setItem('zeka_queens_daily', JSON.stringify(updated));
    return updated;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  // Çözümü %100 garantili N-Queens dizilimi ve organik renk bölgeleri üret
  function generateQueensLevel(n, seedStr = null) {
    const rng = createRng(seedStr);
    let cols = [];
    function backtrack(row) {
      if (row === n) return true;
      const order = shuffleWithRng(Array.from({ length: n }, (_, i) => i), rng);
      for (const c of order) {
        let ok = true;
        for (let r = 0; r < row; r++) {
          const prevC = cols[r];
          if (prevC === c) { ok = false; break; }
          if (Math.abs(r - row) <= 1 && Math.abs(prevC - c) <= 1) { ok = false; break; }
        }
        if (ok) {
          cols.push(c);
          if (backtrack(row + 1)) return true;
          cols.pop();
        }
      }
      return false;
    }
    backtrack(0);

    const reg = Array.from({ length: n }, () => Array(n).fill(-1));
    const frontier = [];
    for (let r = 0; r < n; r++) {
      reg[r][cols[r]] = r;
      frontier.push({ r, c: cols[r], id: r });
    }

    while (frontier.length > 0) {
      const idx = Math.floor(rng() * frontier.length);
      const cur = frontier.splice(idx, 1)[0];
      const dirs = shuffleWithRng([[-1, 0], [1, 0], [0, -1], [0, 1]], rng);
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr, nc = cur.c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && reg[nr][nc] === -1) {
          reg[nr][nc] = cur.id;
          frontier.push({ r: nr, c: nc, id: cur.id });
        }
      }
    }
    return { regions: reg, solutionCols: cols };
  }

  function initQueensGame(containerId = 'panel-queens') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const stats = getDailyStats();
    const today = getTodayKey();
    const isTodayDone = stats.lastWinDate === today;
    const streakCount = stats.streak || 0;

    container.innerHTML = `
      <div style="max-width:420px; margin:0 auto; padding:6px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px; background:rgba(15,23,42,0.85); padding:8px 10px; border-radius:10px; border:1px solid rgba(250,204,21,0.35);">
          <button id="qn-daily-btn" type="button" style="background:${isTodayDone ? '#16a34a' : 'linear-gradient(135deg,#f59e0b,#d97706)'}; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:800; font-size:0.8rem; cursor:pointer;">
            ${isTodayDone ? '✅ Günün Bulmacası Çözüldü' : '📅 Günün Bulmacası (7×7)'}
          </button>
          <span id="qn-streak-badge" style="font-size:0.82rem; font-weight:800; color:#fbbf24;">
            🔥 Seri: ${streakCount} Gün
          </span>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
          <select id="qn-size-select" style="flex:1; padding:8px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="6" selected>🟢 Kolay (6×6)</option>
            <option value="7">🟡 Orta (7×7)</option>
            <option value="8">🔴 Zor (8×8)</option>
          </select>
          <span id="qn-timer" style="background:rgba(15,23,42,0.85); padding:8px 10px; border-radius:10px; font-weight:800; color:#fde047; font-size:0.88rem;">⏱️ 00:00</span>
          <button id="qn-hint-btn" type="button" style="background:#8b5cf6; color:#fff; border:none; padding:8px 10px; border-radius:10px; font-weight:bold; cursor:pointer;" title="1 Doğru Kraliçe Göster">💡 İpucu</button>
          <button id="qn-new-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:8px 10px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni</button>
        </div>

        <p style="font-size:0.8rem; color:#cbd5e1; margin-bottom:8px; line-height:1.35;">
          Her <strong>satır, sütun ve renk bölgesine</strong> 1 adet <strong>👑</strong> koyun. Kraliçeler çapraz dahil komşu olamaz! <em>(1 Tık: × | 2 Tık: 👑)</em>
        </p>

        <div id="qn-board" style="display:grid; width:100%; max-width:350px; aspect-ratio:1/1; margin:0 auto 10px; border:3px solid #f8fafc; border-radius:10px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.5); user-select:none; touch-action:manipulation;"></div>
        <div id="qn-status" style="font-size:0.88rem; font-weight:800; color:#38bdf8; min-height:22px;"></div>
      </div>
    `;

    const sel = document.getElementById('qn-size-select');
    sel.onchange = () => {
      isDailyMode = false;
      size = parseInt(sel.value, 10);
      startNewQueens();
    };

    document.getElementById('qn-daily-btn').onclick = () => {
      isDailyMode = true;
      size = 7;
      sel.value = '7';
      startNewQueens();
    };

    document.getElementById('qn-hint-btn').onclick = useQueensHint;
    document.getElementById('qn-new-btn').onclick = () => {
      isDailyMode = false;
      startNewQueens();
    };

    startNewQueens();
  }
  function useQueensHint() {
    if (solved || !solutionCols.length) return;
    // Önce yanlış yerleştirilmiş bir kraliçe varsa temizle
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (marks[r][c] === 2 && solutionCols[r] !== c) {
          marks[r][c] = 0;
        }
      }
    }
    // Henüz yerleştirilmemiş ilk doğru kraliçeyi bul ve yerleştir
    for (let r = 0; r < size; r++) {
      const targetC = solutionCols[r];
      if (marks[r][targetC] !== 2) {
        marks[r][targetC] = 2;
        // Satır, sütun ve komşulara otomatik × koy
        for (let i = 0; i < size; i++) {
          if (i !== targetC && marks[r][i] === 0) marks[r][i] = 1;
          if (i !== r && marks[i][targetC] === 0) marks[i][targetC] = 1;
        }
        for (let dr = -1; dr <= 1; dr++) {
          for (let dc = -1; dc <= 1; dc++) {
            const nr = r + dr, nc = targetC + dc;
            if (nr >= 0 && nr < size && nc >= 0 && nc < size && !(dr === 0 && dc === 0) && marks[nr][nc] === 0) {
              marks[nr][nc] = 1;
            }
          }
        }
        if (window.OyunEfekt) window.OyunEfekt.tikla();
        renderQueensBoard();
        return;
      }
    }
  }

  function startNewQueens() {
    clearInterval(timer);
    seconds = 0;
    solved = false;

    const seed = isDailyMode ? `queens-daily-${getTodayKey()}` : null;
    const generated = generateQueensLevel(size, seed);
    regions = generated.regions;
    solutionCols = generated.solutionCols;
    marks = Array.from({ length: size }, () => Array(size).fill(0));

    const timerEl = document.getElementById('qn-timer');
    if (timerEl) timerEl.textContent = '⏱️ 00:00';

    const st = document.getElementById('qn-status');
    if (st) {
      st.style.color = isDailyMode ? '#fbbf24' : '#38bdf8';
      st.textContent = isDailyMode ? `📅 Günün Bulmacası (${getTodayKey()}) Başladı!` : '';
    }

    timer = setInterval(() => {
      if (solved) return;
      seconds++;
      const el = document.getElementById('qn-timer');
      if (el) el.textContent = `⏱️ ${formatTime(seconds)}`;
    }, 1000);

    renderQueensBoard();
  }

  function getConflictSet() {
    const conflicts = new Set();
    const queens = [];
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (marks[r][c] === 2) queens.push({ r, c, reg: regions[r][c] });
      }
    }
    for (let i = 0; i < queens.length; i++) {
      for (let j = i + 1; j < queens.length; j++) {
        const a = queens[i], b = queens[j];
        const sameRow = a.r === b.r;
        const sameCol = a.c === b.c;
        const sameReg = a.reg === b.reg;
        const touching = Math.abs(a.r - b.r) <= 1 && Math.abs(a.c - b.c) <= 1;
        if (sameRow || sameCol || sameReg || touching) {
          conflicts.add(`${a.r},${a.c}`);
          conflicts.add(`${b.r},${b.c}`);
        }
      }
    }
    return { conflicts, queenCount: queens.length };
  }

  function renderQueensBoard() {
    const grid = document.getElementById('qn-board');
    if (!grid) return;
    grid.style.gridTemplateColumns = `repeat(${size}, minmax(0, 1fr))`;
    grid.innerHTML = '';

    const { conflicts, queenCount } = getConflictSet();
    const st = document.getElementById('qn-status');

    if (conflicts.size > 0 && st) {
      st.style.color = '#f87171';
      st.textContent = '⚠️ Kural İhlali: Kırmızı işaretli kraliçeler çakışıyor!';
    } else if (queenCount === size && !solved) {
      solved = true;
      clearInterval(timer);

      let pts = size * 15;
      let winMsg = `🏆 Tebrikler! Süre: ${formatTime(seconds)} (+${pts} Puan)`;

      if (isDailyMode) {
        const alreadyDone = getDailyStats().lastWinDate === getTodayKey();
        const updatedStats = recordDailyWin(seconds);
        if (!alreadyDone) pts += 150;
        winMsg = `🎉 Günün Bulmacası Tamamlandı! (${formatTime(seconds)}) • 🔥 ${updatedStats.streak} Günlük Seri! (+${pts} Puan)`;

        const dailyBtn = document.getElementById('qn-daily-btn');
        if (dailyBtn) {
          dailyBtn.style.background = '#16a34a';
          dailyBtn.textContent = '✅ Günün Bulmacası Çözüldü';
        }
        const streakBadge = document.getElementById('qn-streak-badge');
        if (streakBadge) streakBadge.textContent = `🔥 Seri: ${updatedStats.streak} Gün`;
      }

      if (window.OyunEfekt) window.OyunEfekt.basari();
      if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(pts);
      if (st) {
        st.style.color = '#4ade80';
        st.textContent = winMsg;
      }
    } else if (st && !solved) {
      st.style.color = isDailyMode ? '#fbbf24' : '#38bdf8';
      const prefix = isDailyMode ? '📅 Günlük • ' : '';
      st.textContent = `${prefix}Yerleştirilen Kraliçe: ${queenCount} / ${size}`;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const regId = regions[r][c];
        const val = marks[r][c];
        const isErr = conflicts.has(`${r},${c}`);

        const bTop = (r === 0 || regions[r - 1][c] !== regId) ? '2.5px solid #0f172a' : '1px solid rgba(15,23,42,0.25)';
        const bLeft = (c === 0 || regions[r][c - 1] !== regId) ? '2.5px solid #0f172a' : '1px solid rgba(15,23,42,0.25)';

        const cell = document.createElement('div');
        cell.style.cssText = `
          width:100%; height:100%; aspect-ratio:1/1;
          background:${isErr ? '#dc2626' : REGION_COLORS[regId % REGION_COLORS.length]};
          border-top:${bTop}; border-left:${bLeft};
          display:flex; align-items:center; justify-content:center;
          font-size:${val === 2 ? '1.35rem' : '1rem'}; font-weight:900;
          color:#0f172a; cursor:pointer;
        `;
        cell.textContent = val === 1 ? '×' : (val === 2 ? '👑' : '');
        cell.onclick = () => {
          if (solved) return;
          marks[r][c] = (marks[r][c] + 1) % 3;
          if (window.OyunEfekt) window.OyunEfekt.tikla();
          renderQueensBoard();
        };
        grid.appendChild(cell);
      }
    }
  }

  window.initQueensGame = initQueensGame;
})();
