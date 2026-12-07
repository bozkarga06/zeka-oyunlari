// zip.js - LinkedIn Tarzı Sayı Yolu (Zip) + Günün Bulmacası, Seri & Akıllı İpucu
(function () {
  let size = 5;
  let isDailyMode = false;
  let numbersMap = {};
  let solutionPath = []; // Doğru Hamiltonian yolun tamamı (ipucu için)
  let maxNum = 6;
  let path = [];
  let isDragging = false;
  let seconds = 0, timer = null, solved = false;

  // Tarih bazlı deterministik PRNG (Günün Bulmacası için)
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

  function getDailyStats() {
    try {
      return JSON.parse(localStorage.getItem('zeka_zip_daily') || '{}');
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
    localStorage.setItem('zeka_zip_daily', JSON.stringify(updated));
    return updated;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  }

  function generateHamiltonianPath(n, rng = Math.random) {
    const total = n * n;
    const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];

    for (let attempt = 0; attempt < 80; attempt++) {
      const visited = Array.from({ length: n }, () => Array(n).fill(false));
      const startR = Math.floor(rng() * n);
      const startC = Math.floor(rng() * n);
      const res = [{ r: startR, c: startC }];
      visited[startR][startC] = true;

      function dfs(r, c) {
        if (res.length === total) return true;
        const neighbors = [];
        for (const [dr, dc] of dirs) {
          const nr = r + dr, nc = c + dc;
          if (nr >= 0 && nr < n && nc >= 0 && nc < n && !visited[nr][nc]) {
            let deg = 0;
            for (const [ddr, ddc] of dirs) {
              const nnr = nr + ddr, nnc = nc + ddc;
              if (nnr >= 0 && nnr < n && nnc >= 0 && nnc < n && !visited[nnr][nnc]) deg++;
            }
            neighbors.push({ r: nr, c: nc, deg, rnd: rng() });
          }
        }
        neighbors.sort((a, b) => (a.deg - b.deg) || (a.rnd - b.rnd));

        for (const nb of neighbors) {
          visited[nb.r][nb.c] = true;
          res.push({ r: nb.r, c: nb.c });
          if (dfs(nb.r, nb.c)) return true;
          res.pop();
          visited[nb.r][nb.c] = false;
        }
        return false;
      }

      if (dfs(startR, startC)) return res;
    }

    const fallback = [];
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        fallback.push({ r, c: r % 2 === 0 ? c : (n - 1 - c) });
      }
    }
    return fallback;
  }

  function buildZipPuzzle(n, seedStr = null) {
    const rng = createRng(seedStr);
    const fullPath = generateHamiltonianPath(n, rng);
    const total = fullPath.length;
    const checkpointCount = n === 5 ? 6 : 8;
    const map = {};

    for (let i = 0; i < checkpointCount; i++) {
      const idx = i === checkpointCount - 1
        ? total - 1
        : Math.round((i / (checkpointCount - 1)) * (total - 1));
      const pt = fullPath[idx];
      map[`${pt.r},${pt.c}`] = i + 1;
    }

    return {
      map,
      fullPath,
      maxNum: checkpointCount,
      start: fullPath[0]
    };
  }

  function initZipGame(containerId = 'panel-zip') {
    const container = document.getElementById(containerId);
    if (!container) return;

    const stats = getDailyStats();
    const today = getTodayKey();
    const isTodayDone = stats.lastWinDate === today;
    const streakCount = stats.streak || 0;

    container.innerHTML = `
      <div style="max-width:420px; margin:0 auto; padding:6px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px; background:rgba(15,23,42,0.85); padding:8px 10px; border-radius:10px; border:1px solid rgba(56,189,248,0.35);">
          <button id="zip-daily-btn" type="button" style="background:${isTodayDone ? '#16a34a' : 'linear-gradient(135deg,#0284c7,#2563eb)'}; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:800; font-size:0.8rem; cursor:pointer;">
            ${isTodayDone ? '✅ Günün Bulmacası Çözüldü' : '📅 Günün Bulmacası (6×6)'}
          </button>
          <span id="zip-streak-badge" style="font-size:0.82rem; font-weight:800; color:#fbbf24;">
            🔥 Seri: ${streakCount} Gün
          </span>
        </div>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:5px; margin-bottom:8px;">
          <select id="zip-size-select" style="flex:1; padding:8px 8px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold; font-size:0.82rem;">
            <option value="5" selected>🟢 Kolay (5×5)</option>
            <option value="6">🟡 Orta (6×6)</option>
          </select>
          <span id="zip-timer" style="background:rgba(15,23,42,0.85); padding:8px 9px; border-radius:10px; font-weight:800; color:#fde047; font-size:0.84rem;">⏱️ 00:00</span>
          <button id="zip-undo-btn" type="button" style="background:#f59e0b; color:#0f172a; border:none; padding:8px 9px; border-radius:10px; font-weight:800; cursor:pointer; font-size:0.82rem;" title="Son Adımı Geri Al">↩️</button>
          <button id="zip-hint-btn" type="button" style="background:#8b5cf6; color:#fff; border:none; padding:8px 9px; border-radius:10px; font-weight:800; cursor:pointer; font-size:0.82rem;" title="Sonraki 3 Adımı Göster">💡</button>
          <button id="zip-new-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:8px 9px; border-radius:10px; font-weight:800; cursor:pointer; font-size:0.82rem;">🔄</button>
        </div>

        <p style="font-size:0.8rem; color:#cbd5e1; margin-bottom:8px; line-height:1.35;">
          <strong>1</strong>'den başlayıp tüm rakamları sırayla birleştirin. <strong>Tahtada hiç boş kare kalmamalı!</strong> <em>(Parmağınızla sürükleyin veya dokunun)</em>
        </p>

        <div id="zip-board" style="display:grid; width:100%; max-width:345px; aspect-ratio:1/1; margin:0 auto 10px; border:3px solid #38bdf8; border-radius:12px; overflow:hidden; background:#0f172a; box-shadow:0 10px 25px rgba(0,0,0,0.5); user-select:none; touch-action:none;"></div>
        <div id="zip-status" style="font-size:0.88rem; font-weight:800; color:#38bdf8; min-height:22px;"></div>
      </div>
    `;

    const sel = document.getElementById('zip-size-select');
    sel.onchange = () => {
      isDailyMode = false;
      size = parseInt(sel.value, 10);
      startNewZip();
    };

    document.getElementById('zip-daily-btn').onclick = () => {
      isDailyMode = true;
      size = 6;
      sel.value = '6';
      startNewZip();
    };

    document.getElementById('zip-new-btn').onclick = () => {
      isDailyMode = false;
      startNewZip();
    };

    document.getElementById('zip-undo-btn').onclick = () => {
      if (!solved && path.length > 1) {
        path.pop();
        if (window.OyunEfekt) window.OyunEfekt.tikla();
        renderZipBoard();
      }
    };

    document.getElementById('zip-hint-btn').onclick = useZipHint;

    window.addEventListener('pointerup', () => { isDragging = false; });
    startNewZip();
  }
  function useZipHint() {
    if (solved || !solutionPath.length) return;

    // Oyuncunun mevcut yolunun doğru çözümle örtüştüğü en son noktayı bul
    let matchCount = 0;
    for (let i = 0; i < path.length; i++) {
      if (path[i].r === solutionPath[i].r && path[i].c === solutionPath[i].c) {
        matchCount++;
      } else {
        break;
      }
    }

    // Yanlış yola sapıldıysa doğru noktaya geri sar ve sonraki 3 adımı otomatik ekle
    const newPath = solutionPath.slice(0, matchCount);
    const targetLen = Math.min(solutionPath.length, matchCount + 3);
    for (let i = matchCount; i < targetLen; i++) {
      newPath.push({ r: solutionPath[i].r, c: solutionPath[i].c });
    }

    path = newPath;
    if (window.OyunEfekt) window.OyunEfekt.tikla();
    renderZipBoard();
  }

  function startNewZip() {
    clearInterval(timer);
    seconds = 0;
    solved = false;

    const seed = isDailyMode ? `zip-daily-${getTodayKey()}` : null;
    const puz = buildZipPuzzle(size, seed);
    numbersMap = puz.map;
    solutionPath = puz.fullPath;
    maxNum = puz.maxNum;
    path = [puz.start];

    const timerEl = document.getElementById('zip-timer');
    if (timerEl) timerEl.textContent = '⏱️ 00:00';

    timer = setInterval(() => {
      if (solved) return;
      seconds++;
      const el = document.getElementById('zip-timer');
      if (el) el.textContent = `⏱️ ${formatTime(seconds)}`;
    }, 1000);

    renderZipBoard();
  }

  function getNextExpectedNumber() {
    let highestVisited = 1;
    for (const pt of path) {
      const val = numbersMap[`${pt.r},${pt.c}`];
      if (val && val > highestVisited) highestVisited = val;
    }
    return highestVisited + 1;
  }

  function tryStepTo(r, c) {
    if (solved) return;
    const last = path[path.length - 1];
    if (last.r === r && last.c === c) return;

    if (path.length >= 2) {
      const prev = path[path.length - 2];
      if (prev.r === r && prev.c === c) {
        path.pop();
        if (window.OyunEfekt) window.OyunEfekt.tikla();
        renderZipBoard();
        return;
      }
    }

    const isNeighbor = (Math.abs(last.r - r) + Math.abs(last.c - c)) === 1;
    if (!isNeighbor) return;

    if (path.some(p => p.r === r && p.c === c)) return;

    const cellNum = numbersMap[`${r},${c}`];
    const expected = getNextExpectedNumber();
    if (cellNum && cellNum !== expected) return;

    path.push({ r, c });
    if (window.OyunEfekt) window.OyunEfekt.tikla();
    renderZipBoard();
  }

  function renderZipBoard() {
    const grid = document.getElementById('zip-board');
    if (!grid) return;
    grid.style.gridTemplateColumns = `repeat(${size}, minmax(0, 1fr))`;
    grid.innerHTML = '';

    const totalCells = size * size;
    const lastPt = path[path.length - 1];
    const lastNum = numbersMap[`${lastPt.r},${lastPt.c}`];
    const st = document.getElementById('zip-status');

    if (path.length === totalCells && lastNum === maxNum && !solved) {
      solved = true;
      clearInterval(timer);

      let pts = size === 5 ? 80 : 120;
      let winMsg = `🏆 Harika! Süre: ${formatTime(seconds)} (+${pts} Puan)`;

      if (isDailyMode) {
        const alreadyDone = getDailyStats().lastWinDate === getTodayKey();
        const updatedStats = recordDailyWin(seconds);
        if (!alreadyDone) pts += 150;
        winMsg = `🎉 Günün Bulmacası Tamamlandı! (${formatTime(seconds)}) • 🔥 ${updatedStats.streak} Günlük Seri! (+${pts} Puan)`;

        const dailyBtn = document.getElementById('zip-daily-btn');
        if (dailyBtn) {
          dailyBtn.style.background = '#16a34a';
          dailyBtn.textContent = '✅ Günün Bulmacası Çözüldü';
        }
        const streakBadge = document.getElementById('zip-streak-badge');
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
      st.textContent = `${prefix}Kare: ${path.length}/${totalCells} • Sıradaki Sayı: ${getNextExpectedNumber()}`;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const pathIdx = path.findIndex(p => p.r === r && p.c === c);
        const inPath = pathIdx !== -1;
        const isHead = pathIdx === path.length - 1;
        const num = numbersMap[`${r},${c}`];

        const prev = pathIdx > 0 ? path[pathIdx - 1] : null;
        const next = (inPath && pathIdx < path.length - 1) ? path[pathIdx + 1] : null;

        const cell = document.createElement('div');
        cell.dataset.r = String(r);
        cell.dataset.c = String(c);
        cell.style.cssText = `
          width:100%; height:100%; aspect-ratio:1/1;
          background:${inPath ? 'rgba(14, 165, 233, 0.25)' : '#1e293b'};
          border:1px solid rgba(148, 163, 184, 0.22);
          display:flex; align-items:center; justify-content:center;
          position:relative; cursor:pointer;
        `;

        if (inPath) {
          const dot = document.createElement('div');
          dot.style.cssText = `
            width:${num ? '72%' : '46%'}; height:${num ? '72%' : '46%'};
            border-radius:50%;
            background:${isHead ? '#22c55e' : '#0284c7'};
            border:${num ? '2.5px solid #ffffff' : 'none'};
            box-shadow:${isHead ? '0 0 12px #22c55e' : 'none'};
            display:flex; align-items:center; justify-content:center;
            color:#ffffff; font-weight:900; font-size:0.95rem; z-index:2; pointer-events:none;
          `;
          if (num) dot.textContent = String(num);
          cell.appendChild(dot);

          [prev, next].forEach(nb => {
            if (!nb) return;
            const bar = document.createElement('div');
            const dr = nb.r - r, dc = nb.c - c;
            if (dr === -1) bar.style.cssText = 'position:absolute;top:0;left:36%;width:28%;height:50%;background:#0284c7;z-index:1;pointer-events:none;';
            if (dr === 1) bar.style.cssText = 'position:absolute;bottom:0;left:36%;width:28%;height:50%;background:#0284c7;z-index:1;pointer-events:none;';
            if (dc === -1) bar.style.cssText = 'position:absolute;left:0;top:36%;width:50%;height:28%;background:#0284c7;z-index:1;pointer-events:none;';
            if (dc === 1) bar.style.cssText = 'position:absolute;right:0;top:36%;width:50%;height:28%;background:#0284c7;z-index:1;pointer-events:none;';
            cell.appendChild(bar);
          });
        } else if (num) {
          const badge = document.createElement('div');
          badge.style.cssText = 'width:68%; height:68%; border-radius:50%; background:#0f172a; border:2px solid #38bdf8; color:#f8fafc; font-weight:900; font-size:0.95rem; display:flex; align-items:center; justify-content:center; pointer-events:none;';
          badge.textContent = String(num);
          cell.appendChild(badge);
        }

        cell.onpointerdown = (e) => {
          e.preventDefault();
          isDragging = true;
          tryStepTo(r, c);
        };
        cell.onpointerenter = () => {
          if (isDragging) tryStepTo(r, c);
        };

        grid.appendChild(cell);
      }
    }

    grid.ontouchmove = (e) => {
      if (solved || !e.touches || !e.touches[0]) return;
      const touch = e.touches[0];
      const target = document.elementFromPoint(touch.clientX, touch.clientY);
      if (target && target.dataset && target.dataset.r !== undefined) {
        tryStepTo(parseInt(target.dataset.r, 10), parseInt(target.dataset.c, 10));
      }
    };
  }

  window.initZipGame = initZipGame;
})();
