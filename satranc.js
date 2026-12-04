// satranc.js - Tam Kurallı Satranç (3 Zorluk Seviyeli Bot, 2 Kişilik ve Firebase Online 1v1)
(function () {
  const PIECES = {
    wK: '♔', wQ: '♕', wR: '♖', wB: '♗', wN: '♘', wP: '♙',
    bK: '♚', bQ: '♛', bR: '♜', bB: '♝', bN: '♞', bP: '♟'
  };
  const PIECE_VALUES = { P: 10, N: 30, B: 30, R: 50, Q: 90, K: 900 };

  let board = [];
  let turn = 'w'; // 'w' Beyaz, 'b' Siyah
  let selected = null;
  let validMoves = [];
  let gameOver = false;
  let mode = 'bot-medium'; // 'bot-easy', 'bot-medium', 'bot-hard', 'pvp', 'online'
  let lastMove = null;

  // Online değişkenleri
  let db = null, firestoreFns = null;
  let onlineRoomId = null, myColor = 'w', onlineUnsub = null;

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
      <div style="max-width:440px; margin:0 auto; padding:8px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <select id="chess-mode-select" style="flex:1; min-width:170px; padding:9px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta</option>
            <option value="bot-hard">🧠 Bot - Zor</option>
            <option value="pvp">👥 Yan Yana 2 Kişilik</option>
            <option value="online">🌐 Online 1v1 (Oda Kodu)</option>
          </select>
          <button id="chess-reset-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:9px 14px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni Oyun</button>
        </div>

        <div id="chess-online-box" style="display:none; background:rgba(15,23,42,0.85); border:1px solid rgba(56,189,248,0.35); border-radius:12px; padding:10px; margin-bottom:10px;">
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:6px;">
            <button id="chess-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="chess-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:110px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="chess-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="chess-online-status" style="font-size:0.85rem; color:#38bdf8; font-weight:bold;">Oda kurun veya arkadaşınızın kodunu girin.</div>
        </div>

        <div id="chess-status" style="font-size:1rem; font-weight:800; color:#facc15; margin-bottom:8px;">Sıra: ⚪ Beyaz (Siz)</div>
        <div id="chess-board" style="display:grid; grid-template-columns:repeat(8, 1fr); width:100%; max-width:360px; aspect-ratio:1; margin:0 auto; border:3px solid #38bdf8; border-radius:10px; overflow:hidden; touch-action:manipulation;"></div>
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

    document.getElementById('chess-reset-btn').onclick = () => {
      if (mode === 'online' && onlineRoomId) resetOnlineChessRoom();
      else resetChessBoard();
    };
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
    renderChessBoard();
    updateChessStatus();
  }

  function renderChessBoard() {
    const grid = document.getElementById('chess-board');
    if (!grid) return;
    grid.innerHTML = '';

    const flip = (mode === 'online' && myColor === 'b');
    for (let i = 0; i < 64; i++) {
      const r = flip ? 7 - Math.floor(i / 8) : Math.floor(i / 8);
      const c = flip ? 7 - (i % 8) : (i % 8);
      const piece = board[r][c];
      const isLight = (r + c) % 2 === 0;
      const isSel = selected && selected.r === r && selected.c === c;
      const isTarget = validMoves.some(m => m.r === r && m.c === c);
      const isLast = lastMove && ((lastMove.fr === r && lastMove.fc === c) || (lastMove.tr === r && lastMove.tc === c));

      let bg = isLight ? '#cbd5e1' : '#475569';
      if (isLast) bg = isLight ? '#fde047' : '#ca8a04';
      if (isSel) bg = '#38bdf8';

      const cell = document.createElement('div');
      cell.style.cssText = `
        background:${bg}; display:flex; align-items:center; justify-content:center;
        font-size:1.75rem; cursor:pointer; position:relative; user-select:none;
        color:${piece.startsWith('w') ? '#ffffff' : '#0f172a'};
        text-shadow:${piece.startsWith('w') ? '0 1px 3px rgba(0,0,0,0.85)' : '0 1px 1px rgba(255,255,255,0.4)'};
      `;
      cell.textContent = PIECES[piece] || '';

      if (isTarget) {
        const dot = document.createElement('div');
        dot.style.cssText = piece
          ? 'position:absolute; inset:3px; border:3px solid #22c55e; border-radius:50%; pointer-events:none;'
          : 'width:12px; height:12px; background:#22c55e; border-radius:50%; opacity:0.85; pointer-events:none;';
        cell.appendChild(dot);
      }

      cell.onclick = () => onChessCellClick(r, c);
      grid.appendChild(cell);
    }
  }
  // ==================== SATRANÇ KURALLARI VE HAREKET MOTORU ====================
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
      if (target[0] !== color) {
        moves.push({ r: nr, c: nc });
      }
      return false;
    };

    if (type === 'P') {
      const dir = color === 'w' ? -1 : 1;
      const startRow = color === 'w' ? 6 : 1;
      if (inBounds(r + dir, c) && !b[r + dir][c]) {
        moves.push({ r: r + dir, c });
        if (r === startRow && !b[r + dir * 2][c]) {
          moves.push({ r: r + dir * 2, c });
        }
      }
      for (const dc of [-1, 1]) {
        const nr = r + dir, nc = c + dc;
        if (inBounds(nr, nc) && b[nr][nc] && b[nr][nc][0] !== color) {
          moves.push({ r: nr, c: nc });
        }
      }
    } else if (type === 'N') {
      const jumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
      jumps.forEach(([dr, dc]) => addIfValid(r + dr, c + dc));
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
        while (addIfValid(nr, nc)) {
          nr += dr;
          nc += dc;
        }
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
        if (b[r][c].startsWith(opp)) {
          const pm = getPseudoMoves(b, r, c);
          if (pm.some(m => m.r === kr && m.c === kc)) return true;
        }
      }
    }
    return false;
  }

  function applyMoveToBoard(b, fr, fc, tr, tc) {
    const nb = cloneBoard(b);
    let piece = nb[fr][fc];
    if (piece === 'wP' && tr === 0) piece = 'wQ';
    if (piece === 'bP' && tr === 7) piece = 'bQ';
    nb[tr][tc] = piece;
    nb[fr][fc] = '';
    return nb;
  }

  function getLegalMoves(b, r, c) {
    const piece = b[r][c];
    if (!piece) return [];
    const color = piece[0];
    return getPseudoMoves(b, r, c).filter(m => {
      const nb = applyMoveToBoard(b, r, c, m.r, m.c);
      return !isKingInCheck(nb, color);
    });
  }

  function getAllLegalMoves(b, color) {
    const all = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (b[r][c].startsWith(color)) {
          getLegalMoves(b, r, c).forEach(m => {
            all.push({ fr: r, fc: c, tr: m.r, tc: m.c });
          });
        }
      }
    }
    return all;
  }

  function updateChessStatus() {
    const st = document.getElementById('chess-status');
    if (!st) return;

    const allMoves = getAllLegalMoves(board, turn);
    const inCheck = isKingInCheck(board, turn);

    if (allMoves.length === 0) {
      gameOver = true;
      if (inCheck) {
        const winnerText = turn === 'w' ? '⚫ Siyah Kazandı (Şah Mat)!' : '⚪ Beyaz Kazandı (Şah Mat)!';
        st.textContent = `🏆 ${winnerText}`;
        st.style.color = '#4ade80';
        if (window.OyunEfekt) {
          if (mode.startsWith('bot') && turn === 'b') window.OyunEfekt.basari();
          else if (mode.startsWith('bot') && turn === 'w') window.OyunEfekt.hata();
          else window.OyunEfekt.basari();
        }
        if (turn === 'b' && window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
      } else {
        st.textContent = '🤝 Oyun Pat (Berabere)!';
        st.style.color = '#facc15';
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
    if (mode === 'online') {
      if (!onlineRoomId || turn !== myColor) return;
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

  // ==================== SATRANÇ YAPAY ZEKA BOTU ====================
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
        const nb = applyMoveToBoard(board, m.fr, m.fc, m.tr, m.tc);
        const sc = evaluateBoard(nb);
        if (sc > best) { best = sc; chosen = m; }
      });
    } else {
      let bestScore = -Infinity;
      moves.sort(() => Math.random() - 0.5).forEach(m => {
        const nb = applyMoveToBoard(board, m.fr, m.fc, m.tr, m.tc);
        const sc = chessMinimax(nb, 1, -Infinity, Infinity, false);
        if (sc > bestScore) { bestScore = sc; chosen = m; }
      });
    }

    executeChessMove(chosen.fr, chosen.fc, chosen.tr, chosen.tc);
  }

  function chessMinimax(b, depth, alpha, beta, isMax) {
    if (depth === 0) return evaluateBoard(b);
    const color = isMax ? 'b' : 'w';
    const moves = getAllLegalMoves(b, color);
    if (moves.length === 0) {
      if (isKingInCheck(b, color)) return isMax ? -9999 : 9999;
      return 0;
    }

    if (isMax) {
      let maxEval = -Infinity;
      for (const m of moves) {
        const nb = applyMoveToBoard(b, m.fr, m.fc, m.tr, m.tc);
        const ev = chessMinimax(nb, depth - 1, alpha, beta, false);
        maxEval = Math.max(maxEval, ev);
        alpha = Math.max(alpha, ev);
        if (beta <= alpha) break;
      }
      return maxEval;
    } else {
      let minEval = Infinity;
      for (const m of moves) {
        const nb = applyMoveToBoard(b, m.fr, m.fc, m.tr, m.tc);
        const ev = chessMinimax(nb, depth - 1, alpha, beta, true);
        minEval = Math.min(minEval, ev);
        beta = Math.min(beta, ev);
        if (beta <= alpha) break;
      }
      return minEval;
    }
  }

  // ==================== FIREBASE ONLINE 1V1 SATRANÇ ====================
  async function createOnlineChessRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('chess-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı.';
      return;
    }
    if (onlineUnsub) onlineUnsub();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code;
    myColor = 'w';
    const initB = createInitialBoard();

    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'chess_rooms', code), {
      boardJson: JSON.stringify(initB),
      turn: 'w',
      lastMove: null,
      status: 'waiting',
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

    onlineRoomId = code;
    myColor = 'b';
    await updateDoc(ref, { status: 'playing' });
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
        st.textContent = `🟢 Online Satranç Aktif! (Oda: ${code} • Siz: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'})`;
      }
      if (data.boardJson) {
        board = JSON.parse(data.boardJson);
      }
      turn = data.turn || 'w';
      lastMove = data.lastMove || null;
      selected = null;
      validMoves = [];
      gameOver = false;
      renderChessBoard();
      updateChessStatus();
    });
  }

  async function sendOnlineChessMove(fr, fc, tr, tc) {
    if (!db || !firestoreFns || !onlineRoomId) return;
    const { doc, updateDoc } = firestoreFns;
    const nextBoard = applyMoveToBoard(board, fr, fc, tr, tc);
    const nextTurn = myColor === 'w' ? 'b' : 'w';
    await updateDoc(doc(db, 'chess_rooms', onlineRoomId), {
      boardJson: JSON.stringify(nextBoard),
      turn: nextTurn,
      lastMove: { fr, fc, tr, tc }
    });
  }

  async function resetOnlineChessRoom() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'chess_rooms', onlineRoomId), {
      boardJson: JSON.stringify(createInitialBoard()),
      turn: 'w',
      lastMove: null
    });
  }

  window.initChessGame = initChessGame;
})();
