// queens.js - LinkedIn Tarzı Renkli Bölge Kraliçeler (Queens) Mantık Bulmacası
(function () {
  const REGION_COLORS = [
    '#ef4444', '#3b82f6', '#22c55e', '#f59e0b',
    '#a855f7', '#06b6d4', '#ec4899', '#84cc16'
  ];

  let size = 6;
  let regions = []; // size x size renk bölge indeksi (0..size-1)
  let marks = [];   // 0: boş, 1: '×', 2: '👑'
  let seconds = 0, timer = null, solved = false;

  // Çözümü %100 garantili N-Queens dizilimi ve etrafına organik renk bölgeleri üret
  function generateQueensLevel(n) {
    let cols = [];
    function backtrack(row) {
      if (row === n) return true;
      const order = Array.from({ length: n }, (_, i) => i).sort(() => Math.random() - 0.5);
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

    // Her kraliçeyi kendi renk bölgesinin çekirdeği yap ve komşu karelere yay
    const reg = Array.from({ length: n }, () => Array(n).fill(-1));
    const frontier = [];
    for (let r = 0; r < n; r++) {
      reg[r][cols[r]] = r;
      frontier.push({ r, c: cols[r], id: r });
    }

    while (frontier.length > 0) {
      const idx = Math.floor(Math.random() * frontier.length);
      const cur = frontier.splice(idx, 1)[0];
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]].sort(() => Math.random() - 0.5);
      for (const [dr, dc] of dirs) {
        const nr = cur.r + dr, nc = cur.c + dc;
        if (nr >= 0 && nr < n && nc >= 0 && nc < n && reg[nr][nc] === -1) {
          reg[nr][nc] = cur.id;
          frontier.push({ r: nr, c: nc, id: cur.id });
        }
      }
    }
    return reg;
  }

  function initQueensGame(containerId = 'panel-queens') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:420px; margin:0 auto; padding:6px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
          <select id="qn-size-select" style="flex:1; padding:8px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="6" selected>🟢 Kolay (6×6 Bölge)</option>
            <option value="7">🟡 Orta (7×7 Bölge)</option>
            <option value="8">🔴 Zor (8×8 Bölge)</option>
          </select>
          <span id="qn-timer" style="background:rgba(15,23,42,0.85); padding:8px 12px; border-radius:10px; font-weight:800; color:#fde047;">⏱️ 00:00</span>
          <button id="qn-new-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:8px 12px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni</button>
        </div>

        <p style="font-size:0.8rem; color:#cbd5e1; margin-bottom:8px; line-height:1.35;">
          Her <strong>satır, sütun ve renk bölgesine</strong> 1 adet <strong>👑</strong> koyun. Kraliçeler çapraz dahil komşu olamaz! <em>(1 Tık: × | 2 Tık: 👑)</em>
        </p>

        <div id="qn-board" style="display:grid; width:100%; max-width:350px; aspect-ratio:1/1; margin:0 auto 10px; border:3px solid #f8fafc; border-radius:10px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.5); user-select:none; touch-action:manipulation;"></div>
        <div id="qn-status" style="font-size:0.88rem; font-weight:800; color:#38bdf8; min-height:22px;"></div>
      </div>
    `;

    const sel = document.getElementById('qn-size-select');
    sel.onchange = () => { size = parseInt(sel.value, 10); startNewQueens(); };
    document.getElementById('qn-new-btn').onclick = startNewQueens;
    startNewQueens();
  }

  function startNewQueens() {
    clearInterval(timer);
    seconds = 0;
    solved = false;
    regions = generateQueensLevel(size);
    marks = Array.from({ length: size }, () => Array(size).fill(0));
    document.getElementById('qn-status').textContent = '';
    timer = setInterval(() => {
      if (solved) return;
      seconds++;
      const m = String(Math.floor(seconds / 60)).padStart(2, '0');
      const s = String(seconds % 60).padStart(2, '0');
      const el = document.getElementById('qn-timer');
      if (el) el.textContent = `⏱️ ${m}:${s}`;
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
      const pts = size * 15;
      if (window.OyunEfekt) window.OyunEfekt.basari();
      if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(pts);
      if (st) {
        st.style.color = '#4ade80';
        st.textContent = `🏆 Tebrikler! Tüm Kraliçeler Yerleşti! (+${pts} Puan)`;
      }
    } else if (st && !solved) {
      st.style.color = '#38bdf8';
      st.textContent = `Yerleştirilen Kraliçe: ${queenCount} / ${size}`;
    }

    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const regId = regions[r][c];
        const val = marks[r][c];
        const isErr = conflicts.has(`${r},${c}`);

        // Farklı renk bölgeleri arasına kalın siyah sınır çiz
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
