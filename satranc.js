// satranc.js - Sabit Kareli Turnuva Tahtası, SVG Taşlar, 3 Zorluklu Bot ve Online (Oda + Rastgele Eşleşme)
(function () {
  const PIECE_VALUES = { P: 10, N: 30, B: 30, R: 50, Q: 90, K: 900 };

        function getPieceSvg(code) {
    if (!code) return '';
    const isW = code[0] === 'w';
    const type = code[1];

    const fill = isW ? '#ffffff' : '#000000';
    const stroke = isW ? '#b45309' : '#ffffff';
    const detail = isW ? '#d97706' : '#9ca3af';
    const sWidth = isW ? '2.2' : '1.4';

    const baseAttr = `fill="${fill}" stroke="${stroke}" stroke-width="${sWidth}" stroke-linejoin="round" stroke-linecap="round"`;

    const shapes = {
      P: `
        <circle cx="22.5" cy="14.5" r="5.2" ${baseAttr}/>
        <path d="M16.5 22.5h12l-1.5 2.5h-9z" ${baseAttr}/>
        <path d="M14.5 34h16l-2.8-9h-10.4z" ${baseAttr}/>
        <rect x="11.5" y="34" width="22" height="4.5" rx="2" ${baseAttr}/>
      `,
      R: `
        <path d="M12 10h4.2v4h3.8v-4h5v4h3.8v-4H33v7.5H12z" ${baseAttr}/>
        <path d="M14.5 17.5h16l-1.8 15.5H16.3z" ${baseAttr}/>
        <path d="M15 22h15" fill="none" stroke="${detail}" stroke-width="1.6"/>
        <rect x="11.5" y="33" width="22" height="5" rx="2" ${baseAttr}/>
      `,
      N: `
        <path d="M14 34h18v4.5H12v-4.5l3.5-8.5-4.5-3.2 3.2-8.3 6.8-3.5 2.5 3.2 5.5 1.8-2.2 6.5-5.5 1.2 2.7 6.8z" ${baseAttr}/>
        <circle cx="19.5" cy="14.8" r="1.6" fill="${stroke}" stroke="none"/>
        <path d="M23.5 13c2.5 2.5 3.5 6 2.5 10" fill="none" stroke="${detail}" stroke-width="1.6"/>
        <rect x="11.5" y="34" width="22" height="4.5" rx="2" ${baseAttr}/>
      `,
      B: `
        <circle cx="22.5" cy="8.2" r="2.5" ${baseAttr}/>
        <path d="M22.5 11c-5.5 4.2-7.2 10.5-5 16.5h10c2.2-6 0.5-12.3-5-16.5z" ${baseAttr}/>
        <path d="M19.5 17.5l6 5" fill="none" stroke="${detail}" stroke-width="2"/>
        <path d="M15.5 28h14l-1 5h-12z" ${baseAttr}/>
        <rect x="11.5" y="33" width="22" height="5" rx="2" ${baseAttr}/>
      `,
      Q: `
        <circle cx="10" cy="13.5" r="2.2" ${baseAttr}/>
        <circle cx="16.2" cy="10.2" r="2.2" ${baseAttr}/>
        <circle cx="22.5" cy="9" r="2.2" ${baseAttr}/>
        <circle cx="28.8" cy="10.2" r="2.2" ${baseAttr}/>
        <circle cx="35" cy="13.5" r="2.2" ${baseAttr}/>
        <path d="M11 16.2l3.5 16.8h16l3.5-16.8-6 6.8-5.5-8.2-5.5 8.2z" ${baseAttr}/>
        <path d="M14.5 28.5h16" fill="none" stroke="${detail}" stroke-width="1.6"/>
        <rect x="11.5" y="33" width="22" height="5" rx="2" ${baseAttr}/>
      `,
      K: `
        <path d="M22.5 4.5v7M18.8 8h7.4" fill="none" stroke="${stroke}" stroke-width="2.8" stroke-linecap="round"/>
        <path d="M14 18.5c0-4.2 3.8-6.5 8.5-6.5s8.5 2.3 8.5 6.5l-2.5 14.5h-12z" ${baseAttr}/>
        <path d="M22.5 12v21M15.5 27.5h14" fill="none" stroke="${detail}" stroke-width="1.6"/>
        <rect x="11.5" y="33" width="22" height="5" rx="2" ${baseAttr}/>
      `
    };

    return `<svg viewBox="0 0 45 45" style="width:86%; height:86%; display:block; filter:drop-shadow(0 2px 3px rgba(0,0,0,0.55)); pointer-events:none;">
      ${shapes[type] || ''}
    </svg>`;
  }




  let board = [];
  let turn = 'w';
  let selected = null;
  let validMoves = [];
  let gameOver = false;
  let mode = 'bot-medium';
  let lastMove = null;
  let movedFlags = { wK: false, wRa: false, wRh: false, bK: false, bRa: false, bRh: false };


  let db = null, firestoreFns = null;
  let onlineRoomId = null, myColor = 'w', onlineUnsub = null;
  let myUid = 'chess_' + Math.random().toString(36).slice(2, 10);

  async function ensureFirebase() {
    if (db && firestoreFns) return true;
    try {
      const proto = 'https' + '://';
      const host = 'www.' + 'gstatic.com';
      const base = proto + host + '/firebasejs/10.12.2/';
      const { getApps } = await import(base + 'firebase-app.js');
      const fs = await import(base + 'firebase-firestore.js');
      const apps = getApps();
      if (apps.length > 0) {
        db = fs.getFirestore(apps[0]);
        firestoreFns = fs;
        return true;
      }
    } catch (e) {}
    return false;
  }

  function createInitialBoard() {
    return [
      ['bR','bN','bB','bQ','bK','bB','bN','bR'],
      ['bP','bP','bP','bP','bP','bP','bP','bP'],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['','','','','','','',''],
      ['wP','wP','wP','wP','wP','wP','wP','wP'],
      ['wR','wN','wB','wQ','wK','wB','wN','wR']
    ];
  }
    function initChessGame(containerId = 'panel-chess') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:440px; margin:0 auto; padding:6px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <select id="chess-mode-select" style="flex:1; min-width:170px; padding:9px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta</option>
            <option value="bot-hard">🧠 Bot - Zor</option>
            <option value="pvp">👥 Yan Yana 2 Kişilik</option>
            <option value="online">🌐 Online 1v1</option>
          </select>
          <button id="chess-reset-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:9px 14px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni Oyun</button>
        </div>

        <div id="chess-online-box" style="display:none; background:rgba(15,23,42,0.9); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:10px; margin-bottom:10px;">
          <button id="chess-random-match" type="button" style="width:100%; background:linear-gradient(135deg,#f59e0b,#d97706); color:#fff; border:none; padding:9px; border-radius:9px; font-weight:800; font-size:0.92rem; cursor:pointer; margin-bottom:8px;">⚡ Rastgele Rakip Bul</button>
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:6px;">
            <button id="chess-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="chess-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:105px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="chess-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="chess-online-status" style="font-size:0.84rem; color:#38bdf8; font-weight:bold;">Rastgele eşleşin veya oda kodu kullanın.</div>
        </div>

        <div id="chess-status" style="font-size:1rem; font-weight:800; color:#facc15; margin-bottom:6px;">Sıra: ⚪ Beyaz (Siz)</div>

        <!-- Üst Oyuncu Alınan Taşlar & Avantaj Çubuğu -->
        <div id="chess-bar-top" style="max-width:368px; min-height:26px; margin:0 auto 4px; padding:3px 8px; background:rgba(15,23,42,0.8); border-radius:8px; border:1px solid rgba(148,163,184,0.2); display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; color:#cbd5e1;"></div>

        <div id="chess-board" style="display:grid; grid-template-columns:repeat(8, minmax(0, 1fr)); grid-template-rows:repeat(8, minmax(0, 1fr)); width:100%; max-width:368px; aspect-ratio:1/1; margin:0 auto; border:4px solid #334155; border-radius:10px; overflow:hidden; box-shadow:0 10px 25px rgba(0,0,0,0.5); touch-action:manipulation;"></div>

        <!-- Alt Oyuncu Alınan Taşlar & Avantaj Çubuğu -->
        <div id="chess-bar-bottom" style="max-width:368px; min-height:26px; margin:4px auto 0; padding:3px 8px; background:rgba(15,23,42,0.8); border-radius:8px; border:1px solid rgba(148,163,184,0.2); display:flex; justify-content:space-between; align-items:center; font-size:0.78rem; color:#cbd5e1;"></div>
      </div>
    `;

    const modeSel = document.getElementById('chess-mode-select');
    modeSel.value = mode;
    modeSel.onchange = () => {
      mode = modeSel.value;
      document.getElementById('chess-online-box').style.display = mode === 'online' ? 'block' : 'none';
      if (mode !== 'online' && onlineUnsub) {
        onlineUnsub();
        onlineUnsub = null;
        onlineRoomId = null;
      }
      resetChessBoard();
    };

    let resetConfirmTimer = null;
    const resetBtn = document.getElementById('chess-reset-btn');
    resetBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (resetBtn.dataset.confirm !== '1') {
        resetBtn.dataset.confirm = '1';
        resetBtn.textContent = '✅ Onayla';
        resetBtn.style.background = '#dc2626';
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetBtn.dataset.confirm = '0';
          resetBtn.textContent = '🔄 Yeni Oyun';
          resetBtn.style.background = '#22c55e';
        }, 5000);
        return;
      }
      clearTimeout(resetConfirmTimer);
      resetBtn.dataset.confirm = '0';
      resetBtn.textContent = '🔄 Yeni Oyun';
      resetBtn.style.background = '#22c55e';
      if (mode === 'online' && onlineRoomId) resetOnlineChessRoom();
      else resetChessBoard();
    };

    document.getElementById('chess-random-match').onclick = findRandomChessMatch;
    document.getElementById('chess-create-room').onclick = createOnlineChessRoom;
    document.getElementById('chess-join-room').onclick = () => {
      const code = (document.getElementById('chess-room-input').value || '').trim();
      if (code.length === 4) joinOnlineChessRoom(code);
    };

    resetChessBoard();
  }

  function resetChessBoard() {
    board = createInitialBoard();
    turn = 'w';
    selected = null;
    validMoves = [];
    gameOver = false;
    lastMove = null;
    movedFlags = { wK: false, wRa: false, wRh: false, bK: false, bRa: false, bRh: false };
    renderChessBoard();
    updateChessStatus();
  }


  function updateChessCapturedBars(flip) {
    const topBar = document.getElementById('chess-bar-top');
    const botBar = document.getElementById('chess-bar-bottom');
    if (!topBar || !botBar) return;

    const initialCounts = {
      wP: 8, wN: 2, wB: 2, wR: 2, wQ: 1,
      bP: 8, bN: 2, bB: 2, bR: 2, bQ: 1
    };
    const currentCounts = {
      wP: 0, wN: 0, wB: 0, wR: 0, wQ: 0,
      bP: 0, bN: 0, bB: 0, bR: 0, bQ: 0
    };

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (p && currentCounts[p] !== undefined) currentCounts[p]++;
      }
    }

    const stdPoints = { P: 1, N: 3, B: 3, R: 5, Q: 9 };
    const order = ['Q', 'R', 'B', 'N', 'P'];

    const capturedByWhite = [];
    const capturedByBlack = [];
    let whiteGain = 0;
    let blackGain = 0;

    order.forEach(type => {
      const missingB = Math.max(0, initialCounts['b' + type] - currentCounts['b' + type]);
      for (let i = 0; i < missingB; i++) {
        capturedByWhite.push('b' + type);
        whiteGain += stdPoints[type];
      }
      const missingW = Math.max(0, initialCounts['w' + type] - currentCounts['w' + type]);
      for (let i = 0; i < missingW; i++) {
        capturedByBlack.push('w' + type);
        blackGain += stdPoints[type];
      }
    });

    const diff = whiteGain - blackGain;

    function renderBarHtml(label, capturedList, adv) {
      const iconsHtml = capturedList.length > 0
        ? capturedList.map(code => `<span style="display:inline-flex; width:18px; height:18px; margin-right:-3px;">${getPieceSvg(code)}</span>`).join('')
        : '<span style="color:#64748b; font-size:0.74rem;">Alınan taş yok</span>';
      const advBadge = adv > 0
        ? `<span style="background:#16a34a; color:#fff; padding:1px 6px; border-radius:6px; font-weight:800; font-size:0.75rem;">+${adv}</span>`
        : '';
      return `
        <div style="display:flex; align-items:center; gap:6px; overflow:hidden;">
          <span style="font-weight:800; color:#94a3b8;">${label}</span>
          <div style="display:flex; align-items:center;">${iconsHtml}</div>
        </div>
        <div>${advBadge}</div>
      `;
    }

    const whiteHtml = renderBarHtml('⚪ Beyaz:', capturedByWhite, diff > 0 ? diff : 0);
    const blackHtml = renderBarHtml('⚫ Siyah:', capturedByBlack, diff < 0 ? -diff : 0);

    topBar.innerHTML = flip ? whiteHtml : blackHtml;
    botBar.innerHTML = flip ? blackHtml : whiteHtml;
  }

  function renderChessBoard() {
    const grid = document.getElementById('chess-board');
    if (!grid) return;
    grid.innerHTML = '';

    const flip = (mode === 'online' && myColor === 'b');
    updateChessCapturedBars(flip);
    const files = ['a','b','c','d','e','f','g','h'];

    for (let i = 0; i < 64; i++) {
      const visRow = Math.floor(i / 8);
      const visCol = i % 8;
      const r = flip ? 7 - visRow : visRow;
      const c = flip ? 7 - visCol : visCol;
      const piece = board[r][c];
      const isLight = (r + c) % 2 === 0;
      const isSel = selected && selected.r === r && selected.c === c;
      const isTarget = validMoves.some(m => m.r === r && m.c === c);
      const isLast = lastMove && ((lastMove.fr === r && lastMove.fc === c) || (lastMove.tr === r && lastMove.tc === c));

      let bg = isLight ? '#ebecd0' : '#739552';
      if (isLast) bg = isLight ? '#f5f682' : '#b9ca43';
      if (isSel) bg = '#38bdf8';

      const cell = document.createElement('div');
      cell.style.cssText = `
        width:100%; height:100%; aspect-ratio:1/1; background:${bg};
        display:flex; align-items:center; justify-content:center;
        cursor:pointer; position:relative; user-select:none; overflow:hidden;
      `;

      const coordColor = isLight ? '#739552' : '#ebecd0';
      if (visCol === 0) {
        const rankLbl = document.createElement('span');
        rankLbl.textContent = String(8 - r);
        rankLbl.style.cssText = `position:absolute; top:2px; left:3px; font-size:9px; font-weight:800; color:${coordColor}; pointer-events:none;`;
        cell.appendChild(rankLbl);
      }
      if (visRow === 7) {
        const fileLbl = document.createElement('span');
        fileLbl.textContent = files[c];
        fileLbl.style.cssText = `position:absolute; bottom:1px; right:3px; font-size:9px; font-weight:800; color:${coordColor}; pointer-events:none;`;
        cell.appendChild(fileLbl);
      }

      if (piece) {
        cell.insertAdjacentHTML('beforeend', getPieceSvg(piece));
      }

      if (isTarget) {
        const dot = document.createElement('div');
        dot.style.cssText = piece
          ? 'position:absolute; inset:3px; border:3px solid rgba(15,23,42,0.55); border-radius:50%; pointer-events:none;'
          : 'width:30%; height:30%; background:rgba(15,23,42,0.35); border-radius:50%; pointer-events:none;';
        cell.appendChild(dot);
      }

      cell.onclick = () => onChessCellClick(r, c);
      grid.appendChild(cell);
    }
  }

  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }


  function getPseudoMoves(b, r, c) {
    const piece = b[r][c];
    if (!piece) return [];
    const color = piece[0];
    const type = piece[1];
    const moves = [];

    const addIfValid = (nr, nc) => {
      if (!inBounds(nr, nc)) return false;
      const target = b[nr][nc];
      if (!target) {
        moves.push({ r: nr, c: nc });
        return true;
      }
      if (target[0] !== color) moves.push({ r: nr, c: nc });
      return false;
    };

    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      if (inBounds(r + dir, c) && !b[r + dir][c]) {
        moves.push({ r: r + dir, c });
        if (r === startRow && !b[r + dir * 2][c]) moves.push({ r: r + dir * 2, c });
      }
      for (const dc of [-1, 1]) {
        const nr = r + dir, nc = c + dc;
        if (inBounds(nr, nc) && b[nr][nc] && b[nr][nc][0] !== color) moves.push({ r: nr, c: nc });
      }
    } else if (type === 'N') {
      [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]].forEach(([dr, dc]) => addIfValid(r + dr, c + dc));
    } else if (type === 'K') {
      for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
          if (dr !== 0 || dc !== 0) addIfValid(r + dr, c + dc);
        }
      }
    } else {
      const dirs = [];
      if (type === 'R' || type === 'Q') dirs.push([-1,0],[1,0],[0,-1],[0,1]);
      if (type === 'B' || type === 'Q') dirs.push([-1,-1],[-1,1],[1,-1],[1,1]);
      dirs.forEach(([dr, dc]) => {
        let nr = r + dr, nc = c + dc;
        while (addIfValid(nr, nc)) { nr += dr; nc += dc; }
      });
    }
    return moves;
  }

  function cloneBoard(b) {
    return b.map(row => row.slice());
  }

  function isKingInCheck(b, color) {
    let kr = -1, kc = -1;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (b[r][c] === color + 'K') { kr = r; kc = c; break; }
      }
    }
    if (kr === -1) return true;
    const opp = color === 'w' ? 'b' : 'w';
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (b[r][c].startsWith(opp) && getPseudoMoves(b, r, c).some(m => m.r === kr && m.c === kc)) return true;
      }
    }
    return false;
  }

    function applyMoveToBoard(b, fr, fc, tr, tc) {
    const nb = cloneBoard(b);
    let piece = nb[fr][fc];
    if (piece === 'wP' && tr === 0) piece = 'wQ';
    if (piece === 'bP' && tr === 7) piece = 'bQ';

    // Rok hamlesi ise kaleyi de şahın yanına taşı
    if (piece && piece[1] === 'K' && Math.abs(tc - fc) === 2) {
      if (tc === 6) { // Kısa rok (O-O)
        nb[fr][5] = nb[fr][7];
        nb[fr][7] = '';
      } else if (tc === 2) { // Uzun rok (O-O-O)
        nb[fr][3] = nb[fr][0];
        nb[fr][0] = '';
      }
    }

    nb[tr][tc] = piece;
    nb[fr][fc] = '';
    return nb;
  }

  function getLegalMoves(b, r, c) {
    const piece = b[r][c];
    if (!piece) return [];
    const color = piece[0];
    const legal = getPseudoMoves(b, r, c).filter(m => !isKingInCheck(applyMoveToBoard(b, r, c, m.r, m.c), color));

    // Şah seçildiyse Kısa Rok (O-O) ve Uzun Rok (O-O-O) kontrollerini ekle
    if (piece[1] === 'K' && b === board) {
      const homeRow = color === 'w' ? 7 : 0;
      const kingMoved = color === 'w' ? movedFlags.wK : movedFlags.bK;

      if (!kingMoved && r === homeRow && c === 4 && !isKingInCheck(b, color)) {
        // 1. Kısa Rok (Şah kanadı: g1 / g8)
        const rookHMoved = color === 'w' ? movedFlags.wRh : movedFlags.bRh;
        if (!rookHMoved && b[homeRow][7] === color + 'R' && !b[homeRow][5] && !b[homeRow][6]) {
          const passSafe = !isKingInCheck(applyMoveToBoard(b, homeRow, 4, homeRow, 5), color);
          const destSafe = !isKingInCheck(applyMoveToBoard(b, homeRow, 4, homeRow, 6), color);
          if (passSafe && destSafe) {
            legal.push({ r: homeRow, c: 6 });
          }
        }

        // 2. Uzun Rok (Vezir kanadı: c1 / c8)
        const rookAMoved = color === 'w' ? movedFlags.wRa : movedFlags.bRa;
        if (!rookAMoved && b[homeRow][0] === color + 'R' && !b[homeRow][1] && !b[homeRow][2] && !b[homeRow][3]) {
          const passSafe = !isKingInCheck(applyMoveToBoard(b, homeRow, 4, homeRow, 3), color);
          const destSafe = !isKingInCheck(applyMoveToBoard(b, homeRow, 4, homeRow, 2), color);
          if (passSafe && destSafe) {
            legal.push({ r: homeRow, c: 2 });
          }
        }
      }
    }

    return legal;
  }


  function getAllLegalMoves(b, color) {
    const all = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (b[r][c].startsWith(color)) {
          getLegalMoves(b, r, c).forEach(m => all.push({ fr: r, fc: c, tr: m.r, tc: m.c }));
        }
      }
    }
    return all;
  }

   function showChessEndModal(type, title, subtitle) {
    const old = document.getElementById('chess-end-modal');
    if (old) old.remove();

    const isWin = type === 'win';
    const isLose = type === 'lose';
    const borderColor = isWin ? '#4ade80' : (isLose ? '#f87171' : '#facc15');
    const icon = isWin ? '🏆' : (isLose ? '💔' : '🤝');

    const modal = document.createElement('div');
    modal.id = 'chess-end-modal';
    modal.style.cssText = `
      position: fixed; inset: 0; background: rgba(2, 6, 23, 0.84);
      display: flex; align-items: center; justify-content: center;
      z-index: 99999; padding: 16px; backdrop-filter: blur(4px);
    `;

    modal.innerHTML = `
      <div style="
        background: linear-gradient(145deg, #1e293b, #0f172a);
        border: 2px solid ${borderColor}; border-radius: 22px;
        padding: 24px 20px; max-width: 340px; width: 100%;
        text-align: center; box-shadow: 0 20px 45px rgba(0,0,0,0.7);
      ">
        <div style="font-size: 3.2rem; margin-bottom: 8px;">${icon}</div>
        <h2 style="color: ${borderColor}; font-size: 1.5rem; font-weight: 800; margin-bottom: 8px;">${title}</h2>
        <p style="color: #cbd5e1; font-size: 0.95rem; line-height: 1.45; margin-bottom: 18px;">${subtitle}</p>
        <div style="display: flex; gap: 10px;">
          <button id="chess-modal-new" type="button" style="
            flex: 1; padding: 11px; border-radius: 11px; border: none;
            background: #22c55e; color: #fff; font-weight: 800; font-size: 0.92rem; cursor: pointer;
          ">🔄 Yeni Oyun</button>
          <button id="chess-modal-close" type="button" style="
            flex: 1; padding: 11px; border-radius: 11px; border: 1px solid rgba(255,255,255,0.2);
            background: #334155; color: #e2e8f0; font-weight: 800; font-size: 0.92rem; cursor: pointer;
          ">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('chess-modal-close').onclick = () => modal.remove();
    document.getElementById('chess-modal-new').onclick = () => {
      modal.remove();
      if (mode === 'online' && onlineRoomId) resetOnlineChessRoom();
      else resetChessBoard();
    };
  }

  function updateChessStatus() {
    const st = document.getElementById('chess-status');
    if (!st) return;

    const allMoves = getAllLegalMoves(board, turn);
    const inCheck = isKingInCheck(board, turn);

    if (allMoves.length === 0) {
      gameOver = true;
      if (inCheck) {
        const winnerColor = turn === 'w' ? 'b' : 'w';
        const winnerLabel = winnerColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah';
        st.textContent = `🏆 ${winnerLabel} Kazandı (Şah Mat)!`;
        st.style.color = '#4ade80';

        let resultType = 'win';
        let modalTitle = '🏆 Tebrikler, Kazandınız!';
        let modalSub = `${winnerLabel} şah mat ile oyunu kazandı!`;

        if (mode.startsWith('bot')) {
          if (winnerColor === 'w') {
            modalTitle = '🏆 Şah Mat! Kazandınız!';
            modalSub = 'Rakip şahı mat ederek zafer kazandınız! (+100 Puan)';
            if (window.OyunEfekt) window.OyunEfekt.basari();
            if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
          } else {
            resultType = 'lose';
            modalTitle = '💔 Maalesef Kaybettiniz';
            modalSub = 'Rakip şahınızı mat etti. Yeni oyunla rövanşı alabilirsiniz!';
            if (window.OyunEfekt) window.OyunEfekt.hata();
          }
        } else if (mode === 'online') {
          if (winnerColor === myColor) {
            modalTitle = '🏆 Tebrikler, Kazandınız!';
            modalSub = 'Online rakibinizi şah mat ettiniz! (+100 Puan)';
            if (window.OyunEfekt) window.OyunEfekt.basari();
            if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
          } else {
            resultType = 'lose';
            modalTitle = '💔 Oyunu Kaybettiniz';
            modalSub = 'Rakibiniz şah mat ile maçı kazandı.';
            if (window.OyunEfekt) window.OyunEfekt.hata();
          }
        } else {
          if (window.OyunEfekt) window.OyunEfekt.basari();
        }

        setTimeout(() => showChessEndModal(resultType, modalTitle, modalSub), 300);
      } else {
        st.textContent = '🤝 Oyun Pat (Berabere)!';
        st.style.color = '#facc15';
        setTimeout(() => showChessEndModal('draw', '🤝 Oyun Pat (Berabere)', 'Yapılacak geçerli hamle kalmadı.'), 300);
      }
      return;
    }

    const checkWarn = inCheck ? ' ⚠️ ŞAH!' : '';
    st.style.color = inCheck ? '#f87171' : '#facc15';

    if (mode === 'online') {
      const myTurn = turn === myColor;
      st.textContent = myTurn ? `🟢 Sıra Sizde (${myColor === 'w' ? 'Beyaz' : 'Siyah'})${checkWarn}` : `⏳ Rakip Düşünüyor...${checkWarn}`;
    } else if (mode.startsWith('bot')) {
      st.textContent = turn === 'w' ? `Sıra: ⚪ Beyaz (Siz)${checkWarn}` : `🤖 Bot Düşünüyor...${checkWarn}`;
    } else {
      st.textContent = `Sıra: ${turn === 'w' ? '⚪ Beyaz' : '⚫ Siyah'}${checkWarn}`;
    }
  }


    async function onChessCellClick(r, c) {
    if (gameOver) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;

    // Aynı taşa 2. kez tıklandıysa seçimi iptal et ve hareket noktalarını kapat
    if (selected && selected.r === r && selected.c === c) {
      selected = null;
      validMoves = [];
      if (window.OyunEfekt) window.OyunEfekt.tikla();
      renderChessBoard();
      return;
    }

    const clickedPiece = board[r][c];
    const moveTarget = validMoves.find(m => m.r === r && m.c === c);

    if (selected && moveTarget) {
      const fr = selected.r, fc = selected.c;
      selected = null;
      validMoves = [];

      if (mode === 'online') {
        await sendOnlineChessMove(fr, fc, r, c);
        return;
      }

      executeChessMove(fr, fc, r, c);
      if (!gameOver && mode.startsWith('bot') && turn === 'b') {
        setTimeout(playChessBot, 350);
      }
      return;
    }

    if (clickedPiece && clickedPiece.startsWith(turn)) {
      selected = { r, c };
      validMoves = getLegalMoves(board, r, c);
      if (window.OyunEfekt) window.OyunEfekt.tikla();
    } else {
      selected = null;
      validMoves = [];
    }
    renderChessBoard();
  }


  function executeChessMove(fr, fc, tr, tc) {
    const captured = board[tr][tc];
        // Şah veya kale hareket ettiyse (veya kale yenildiyse) ilgili rok hakkını kapat
    if (fr === 7 && fc === 4) movedFlags.wK = true;
    if ((fr === 7 && fc === 0) || (tr === 7 && tc === 0)) movedFlags.wRa = true;
    if ((fr === 7 && fc === 7) || (tr === 7 && tc === 7)) movedFlags.wRh = true;
    if (fr === 0 && fc === 4) movedFlags.bK = true;
    if ((fr === 0 && fc === 0) || (tr === 0 && tc === 0)) movedFlags.bRa = true;
    if ((fr === 0 && fc === 7) || (tr === 0 && tc === 7)) movedFlags.bRh = true;

    board = applyMoveToBoard(board, fr, fc, tr, tc);
    lastMove = { fr, fc, tr, tc };
    turn = turn === 'w' ? 'b' : 'w';
    if (window.OyunEfekt) {
      if (captured) window.OyunEfekt.basari();
      else window.OyunEfekt.tikla();
    }
    renderChessBoard();
    updateChessStatus();
  }
  function evaluateBoard(b) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = b[r][c];
        if (!p) continue;
        const val = PIECE_VALUES[p[1]] || 0;
        const centerBonus = (r >= 2 && r <= 5 && c >= 2 && c <= 5) ? 2 : 0;
        score += p[0] === 'b' ? (val + centerBonus) : -(val + centerBonus);
      }
    }
    return score;
  }

  function playChessBot() {
    if (gameOver || turn !== 'b') return;
    const moves = getAllLegalMoves(board, 'b');
    if (moves.length === 0) return;

    let chosen = moves[0];
    if (mode === 'bot-easy') {
      chosen = moves[Math.floor(Math.random() * moves.length)];
    } else if (mode === 'bot-medium') {
      let best = -Infinity;
      moves.sort(() => Math.random() - 0.5).forEach(m => {
        const sc = evaluateBoard(applyMoveToBoard(board, m.fr, m.fc, m.tr, m.tc));
        if (sc > best) { best = sc; chosen = m; }
      });
    } else {
      let bestScore = -Infinity;
      moves.sort(() => Math.random() - 0.5).forEach(m => {
        const sc = chessMinimax(applyMoveToBoard(board, m.fr, m.fc, m.tr, m.tc), 1, -Infinity, Infinity, false);
        if (sc > bestScore) { bestScore = sc; chosen = m; }
      });
    }
    executeChessMove(chosen.fr, chosen.fc, chosen.tr, chosen.tc);
  }

  function chessMinimax(b, depth, alpha, beta, isMax) {
    if (depth === 0) return evaluateBoard(b);
    const color = isMax ? 'b' : 'w';
    const moves = getAllLegalMoves(b, color);
    if (moves.length === 0) return isKingInCheck(b, color) ? (isMax ? -9999 : 9999) : 0;

    if (isMax) {
      let maxEval = -Infinity;
      for (const m of moves) {
        maxEval = Math.max(maxEval, chessMinimax(applyMoveToBoard(b, m.fr, m.fc, m.tr, m.tc), depth - 1, alpha, beta, false));
        alpha = Math.max(alpha, maxEval);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const m of moves) {
        minEval = Math.min(minEval, chessMinimax(applyMoveToBoard(b, m.fr, m.fc, m.tr, m.tc), depth - 1, alpha, beta, true));
        beta = Math.min(beta, minEval);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }

  async function findRandomChessMatch() {
    const ok = await ensureFirebase();
    const st = document.getElementById('chess-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı.';
      return;
    }
    if (onlineUnsub) onlineUnsub();

    st.textContent = '🔍 Rakip aranıyor...';
    const { collection, query, where, getDocs, doc, setDoc, updateDoc } = firestoreFns;

    try {
      const q = query(collection(db, 'chess_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let joinedCode = null;

      snap.forEach(d => {
        const data = d.data();
        if (!joinedCode && data.hostUid !== myUid && (Date.now() - (data.createdAt || 0) < 120000)) {
          joinedCode = d.id;
        }
      });

      if (joinedCode) {
        onlineRoomId = joinedCode;
        myColor = 'b';
        await updateDoc(doc(db, 'chess_rooms', joinedCode), { status: 'playing', guestUid: myUid });
        st.textContent = `⚡ Rakip Bulundu! (Oda: ${joinedCode} • Siz: ⚫ Siyah)`;
        listenOnlineChessRoom(joinedCode);
      } else {
        const code = 'R' + String(Math.floor(100 + Math.random() * 900));
        onlineRoomId = code;
        myColor = 'w';
        await setDoc(doc(db, 'chess_rooms', code), {
          boardJson: JSON.stringify(createInitialBoard()),
          turn: 'w',
          lastMove: null,
          status: 'waiting',
          isPublic: true,
          hostUid: myUid,
          createdAt: Date.now()
        });
        st.textContent = '⏳ Açık lobi kuruldu, rastgele rakip bekleniyor...';
        listenOnlineChessRoom(code);
      }
    } catch (err) {
      st.textContent = '⚠️ Eşleşme sırasında hata oluştu, oda kodu ile deneyin.';
    }
  }

   const ONLINE_TURN_LIMIT_SEC = 45;
  let onlineTurnTimer = null;

  function stopOnlineChessTimer() {
    if (onlineTurnTimer) {
      clearInterval(onlineTurnTimer);
      onlineTurnTimer = null;
    }
  }

  function startOnlineChessTimer(turnStartedAt, activeTurn, roomStatus) {
    stopOnlineChessTimer();
    if (mode !== 'online' || roomStatus !== 'playing' || gameOver) return;

    const tick = () => {
      if (mode !== 'online' || gameOver) {
        stopOnlineChessTimer();
        return;
      }
      const elapsed = Math.floor((Date.now() - turnStartedAt) / 1000);
      const left = Math.max(0, ONLINE_TURN_LIMIT_SEC - elapsed);

      const st = document.getElementById('chess-status');
      if (st) {
        const isMyTurn = activeTurn === myColor;
        const baseText = isMyTurn
          ? `Sıra: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'} (Siz)`
          : `⏳ Rakibin Hamlesi Bekleniyor...`;
        const timerColor = left <= 10 ? '#f87171' : '#38bdf8';
        st.innerHTML = `${baseText} <span style="margin-left:8px; padding:2px 8px; border-radius:8px; background:rgba(15,23,42,0.9); border:1px solid ${timerColor}; color:${timerColor}; font-size:0.88rem;">⏱️ ${left}s</span>`;
      }

      if (left <= 0) {
        stopOnlineChessTimer();
        gameOver = true;
        const iLostOnTime = (activeTurn === myColor);
        if (iLostOnTime) {
          if (window.OyunEfekt) window.OyunEfekt.hata();
          showChessEndModal('lose', '⌛ Süreniz Doldu!', '45 saniye içinde hamle yapmadığınız için oyunu hükmen kaybettiniz.');
        } else {
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(120);
          showChessEndModal('win', '🏆 Rakibin Süresi Doldu!', 'Rakibiniz 45 saniye içinde hamle yapmadı. Hükmen kazandınız! (+120 Puan)');
        }
      }
    };

    tick();
    onlineTurnTimer = setInterval(tick, 500);
  }

  async function createOnlineChessRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('chess-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı.';
      return;
    }
    if (onlineUnsub) onlineUnsub();
    stopOnlineChessTimer();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code;
    myColor = 'w';

    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'chess_rooms', code), {
      boardJson: JSON.stringify(createInitialBoard()),
      turn: 'w',
      lastMove: null,
      status: 'waiting',
      isPublic: false,
      hostUid: myUid,
      turnStartedAt: Date.now(),
      createdAt: Date.now()
    });

    st.innerHTML = `🔑 Oda Kodu: <span style="font-size:1.1rem; color:#4ade80;">${code}</span> (Rakip bekleniyor...)`;
    listenOnlineChessRoom(code);
  }

  async function joinOnlineChessRoom(code) {
    const ok = await ensureFirebase();
    const st = document.getElementById('chess-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı.';
      return;
    }
    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'chess_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      st.textContent = '❌ Oda bulunamadı!';
      return;
    }
    if (onlineUnsub) onlineUnsub();
    stopOnlineChessTimer();

    onlineRoomId = code;
    myColor = 'b';
    await updateDoc(ref, {
      status: 'playing',
      guestUid: myUid,
      turnStartedAt: Date.now()
    });
    st.textContent = '🟢 Odaya Katıldınız! (Siz: ⚫ Siyah)';
    listenOnlineChessRoom(code);
  }

  function listenOnlineChessRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    const ref = doc(db, 'chess_rooms', code);
    onlineUnsub = onSnapshot(ref, (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const st = document.getElementById('chess-online-status');
      if (data.status === 'playing' && st) {
        st.textContent = `🟢 Online Satranç Aktif! (Siz: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'})`;
      }
      if (data.boardJson) board = JSON.parse(data.boardJson);
      turn = data.turn || 'w';
      lastMove = data.lastMove || null;
      selected = null;
      validMoves = [];
      gameOver = false;
      renderChessBoard();
      updateChessStatus();

      if (data.status === 'playing' && !gameOver) {
        const startedAt = typeof data.turnStartedAt === 'number' ? data.turnStartedAt : Date.now();
        startOnlineChessTimer(startedAt, turn, data.status);
      } else {
        stopOnlineChessTimer();
      }
    });
  }

  async function sendOnlineChessMove(fr, fc, tr, tc) {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineChessTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'chess_rooms', onlineRoomId), {
      boardJson: JSON.stringify(applyMoveToBoard(board, fr, fc, tr, tc)),
      turn: myColor === 'w' ? 'b' : 'w',
      lastMove: { fr, fc, tr, tc },
      turnStartedAt: Date.now()
    });
  }

  async function resetOnlineChessRoom() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineChessTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'chess_rooms', onlineRoomId), {
      boardJson: JSON.stringify(createInitialBoard()),
      turn: 'w',
      lastMove: null,
      turnStartedAt: Date.now()
    });
  }

  window.initChessGame = initChessGame;
})();
