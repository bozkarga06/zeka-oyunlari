// xox.js - Bot (3 Zorluk), 2 Kişilik ve Firebase Online 1v1 XOX Oyunu
(function () {
  let board = Array(9).fill('');
  let currentTurn = 'X';
  let gameOver = false;
  let mode = 'bot-medium';
  let scores = { X: 0, O: 0, draw: 0 };

  let db = null, firestoreFns = null;
  let onlineRoomId = null, mySymbol = 'X', onlineUnsub = null;
  let myUid = 'xox_' + Math.random().toString(36).slice(2, 10);

      const WIN_LINES = [
    new Array(0, 1, 2),
    new Array(3, 4, 5),
    new Array(6, 7, 8),
    new Array(0, 3, 6),
    new Array(1, 4, 7),
    new Array(2, 5, 8),
    new Array(0, 4, 8),
    new Array(2, 4, 6)
  ];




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

  function initXoxGame(containerId = 'panel-xox') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:420px; margin:0 auto; padding:10px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:12px; flex-wrap:wrap;">
          <select id="xox-mode-select" style="flex:1; min-width:170px; padding:9px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta</option>
            <option value="bot-hard">🧠 Bot - İmkansız</option>
            <option value="pvp">👥 Yan Yana 2 Kişilik</option>
            <option value="online">🌐 Online 1v1 (Oda Kodu)</option>
          </select>
          <button id="xox-reset-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:9px 14px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni El</button>
        </div>

        <div id="xox-online-box" style="display:none; background:rgba(15,23,42,0.85); border:1px solid rgba(56,189,248,0.35); border-radius:12px; padding:10px; margin-bottom:12px;">
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:8px;">
            <button id="xox-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="xox-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:110px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="xox-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 12px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="xox-online-status" style="font-size:0.85rem; color:#38bdf8; font-weight:bold;">Oda kurun veya arkadaşınızın kodunu girin.</div>
        </div>

        <div style="display:flex; justify-content:space-around; background:rgba(15,23,42,0.75); padding:8px; border-radius:12px; margin-bottom:10px; font-weight:bold; font-size:0.9rem;">
          <span style="color:#38bdf8;">❌ X: <span id="xox-score-x">0</span></span>
          <span style="color:#94a3b8;">🤝 Berabere: <span id="xox-score-d">0</span></span>
          <span style="color:#f43f5e;">⭕ O: <span id="xox-score-o">0</span></span>
        </div>

        <div id="xox-status" style="font-size:1.05rem; font-weight:800; color:#facc15; margin-bottom:12px;">Sıra: ❌ (Siz)</div>
        <div id="xox-grid" style="display:grid; grid-template-columns:repeat(3, 1fr); gap:10px; max-width:300px; margin:0 auto;"></div>
      </div>
    `;

    const modeSel = document.getElementById('xox-mode-select');
    modeSel.value = mode;
    modeSel.onchange = () => {
      mode = modeSel.value;
      const onlineBox = document.getElementById('xox-online-box');
      onlineBox.style.display = mode === 'online' ? 'block' : 'none';
      if (mode !== 'online' && onlineUnsub) {
        onlineUnsub();
        onlineUnsub = null;
        onlineRoomId = null;
      }
      resetXoxBoard();
    };

    document.getElementById('xox-reset-btn').onclick = () => {
      if (mode === 'online' && onlineRoomId) resetOnlineXoxRoom();
      else resetXoxBoard();
    };

    document.getElementById('xox-create-room').onclick = createOnlineXoxRoom;
    document.getElementById('xox-join-room').onclick = () => {
      const code = (document.getElementById('xox-room-input').value || '').trim();
      if (code.length === 4) joinOnlineXoxRoom(code);
    };

    renderXoxGrid();
    updateXoxStatus();
  }

  function resetXoxBoard() {
    board = Array(9).fill('');
    currentTurn = 'X';
    gameOver = false;
    renderXoxGrid();
    updateXoxStatus();
  }

  function renderXoxGrid(winLine = []) {
    const grid = document.getElementById('xox-grid');
    if (!grid) return;
    grid.innerHTML = '';

    for (let i = 0; i < 9; i++) {
      const cell = document.createElement('button');
      cell.type = 'button';
      const isWinCell = winLine.includes(i);
      cell.style.cssText = `
        aspect-ratio: 1; border-radius: 14px; font-size: 2.4rem; font-weight: 900;
        border: 2px solid ${isWinCell ? '#4ade80' : 'rgba(56,189,248,0.35)'};
        background: ${isWinCell ? 'rgba(34,197,94,0.25)' : '#0f172a'};
        color: ${board[i] === 'X' ? '#38bdf8' : '#f43f5e'};
        cursor: pointer; display: flex; align-items: center; justify-content: center;
        transition: transform 0.12s;
      `;
      cell.textContent = board[i] === 'X' ? '❌' : (board[i] === 'O' ? '⭕' : '');
      cell.onclick = () => handleXoxCellClick(i);
      grid.appendChild(cell);
    }
  }
  function checkWinner(b) {
    for (const line of WIN_LINES) {
      const [a, c, d] = line;
      if (b[a] && b[a] === b[c] && b[a] === b[d]) {
        return { winner: b[a], line };
      }
    }
    if (b.every(cell => cell !== '')) return { winner: 'draw', line: [] };
    return null;
  }

  function updateXoxStatus(winResult = null) {
    const st = document.getElementById('xox-status');
    if (!st) return;

    if (winResult) {
      if (winResult.winner === 'draw') {
        st.textContent = '🤝 Oyun Berabere!';
        st.style.color = '#facc15';
      } else {
        const icon = winResult.winner === 'X' ? '❌' : '⭕';
        st.textContent = `🏆 Kazanan: ${icon} (${winResult.winner})!`;
        st.style.color = '#4ade80';
      }
      return;
    }

    st.style.color = '#facc15';
    if (mode === 'online') {
      const isMyTurn = currentTurn === mySymbol;
      st.textContent = isMyTurn ? `🟢 Sıra Sizde (${mySymbol})` : `⏳ Rakip Bekleniyor (${currentTurn})...`;
    } else if (mode.startsWith('bot')) {
      st.textContent = currentTurn === 'X' ? 'Sıra: ❌ (Siz)' : '🤖 Bot Düşünüyor...';
    } else {
      st.textContent = `Sıra: ${currentTurn === 'X' ? '❌ Oyuncu 1' : '⭕ Oyuncu 2'}`;
    }
  }

  async function handleXoxCellClick(idx) {
    if (gameOver || board[idx] !== '') return;
    if (mode.startsWith('bot') && currentTurn !== 'X') return;
    if (mode === 'online') {
      if (!onlineRoomId || currentTurn !== mySymbol) return;
      await sendOnlineXoxMove(idx);
      return;
    }

    makeMove(idx, currentTurn);

    if (!gameOver && mode.startsWith('bot') && currentTurn === 'O') {
      setTimeout(playBotMove, 360);
    }
  }

  function makeMove(idx, symbol) {
    board[idx] = symbol;
    if (window.OyunEfekt) window.OyunEfekt.tikla();

    const res = checkWinner(board);
    if (res) {
      gameOver = true;
      if (res.winner === 'X') {
        scores.X++;
        if (window.OyunEfekt) window.OyunEfekt.basari();
        if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(25);
      } else if (res.winner === 'O') {
        scores.O++;
        if (mode.startsWith('bot') && window.OyunEfekt) window.OyunEfekt.hata();
        else if (window.OyunEfekt) window.OyunEfekt.basari();
      } else {
        scores.draw++;
      }
      document.getElementById('xox-score-x').textContent = scores.X;
      document.getElementById('xox-score-o').textContent = scores.O;
      document.getElementById('xox-score-d').textContent = scores.draw;
      renderXoxGrid(res.line);
      updateXoxStatus(res);
      return;
    }

    currentTurn = currentTurn === 'X' ? 'O' : 'X';
    renderXoxGrid();
    updateXoxStatus();
  }

  function playBotMove() {
    if (gameOver) return;
    const emptyIndices = board.map((v, i) => v === '' ? i : -1).filter(i => i !== -1);
    if (emptyIndices.length === 0) return;

    let chosen = -1;
    if (mode === 'bot-easy') {
      chosen = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    } else if (mode === 'bot-medium') {
      chosen = Math.random() < 0.55 ? getBestMinimaxMove() : emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
    } else {
      chosen = getBestMinimaxMove();
    }

    if (chosen !== -1) makeMove(chosen, 'O');
  }

  function getBestMinimaxMove() {
    let bestScore = -Infinity;
    let move = -1;
    for (let i = 0; i < 9; i++) {
      if (board[i] === '') {
        board[i] = 'O';
        const score = minimax(board, 0, false);
        board[i] = '';
        if (score > bestScore) {
          bestScore = score;
          move = i;
        }
      }
    }
    return move;
  }

  function minimax(b, depth, isMaximizing) {
    const res = checkWinner(b);
    if (res) {
      if (res.winner === 'O') return 10 - depth;
      if (res.winner === 'X') return depth - 10;
      return 0;
    }

    if (isMaximizing) {
      let best = -Infinity;
      for (let i = 0; i < 9; i++) {
        if (b[i] === '') {
          b[i] = 'O';
          best = Math.max(best, minimax(b, depth + 1, false));
          b[i] = '';
        }
      }
      return best;
    } else {
      let best = Infinity;
      for (let i = 0; i < 9; i++) {
        if (b[i] === '') {
          b[i] = 'X';
          best = Math.min(best, minimax(b, depth + 1, true));
          b[i] = '';
        }
      }
      return best;
    }
  }

  async function createOnlineXoxRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('xox-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı. İnternetinizi kontrol edin.';
      return;
    }
    if (onlineUnsub) onlineUnsub();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code;
    mySymbol = 'X';
    board = Array(9).fill('');
    currentTurn = 'X';
    gameOver = false;

    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'xox_rooms', code), {
      board: board,
      turn: 'X',
      status: 'waiting',
      hostUid: myUid,
      createdAt: Date.now()
    });

    st.innerHTML = `🔑 Oda Kodu: <span style="font-size:1.1rem; color:#4ade80;">${code}</span> (Rakip bekleniyor...)`;
    listenOnlineXoxRoom(code);
  }

  async function joinOnlineXoxRoom(code) {
    const ok = await ensureFirebase();
    const st = document.getElementById('xox-online-status');
    if (!ok) {
      st.textContent = '⚠️ Online bağlantı kurulamadı.';
      return;
    }
    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'xox_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      st.textContent = '❌ Oda bulunamadı!';
      return;
    }
    if (onlineUnsub) onlineUnsub();

    onlineRoomId = code;
    mySymbol = 'O';
    await updateDoc(ref, { status: 'playing' });
    st.innerHTML = `🟢 Odaya Katıldınız! (Siz: ⭕ O)`;
    listenOnlineXoxRoom(code);
  }

  function listenOnlineXoxRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    const ref = doc(db, 'xox_rooms', code);
    onlineUnsub = onSnapshot(ref, (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const st = document.getElementById('xox-online-status');
      if (data.status === 'playing' && st) {
        st.textContent = `🟢 Online Maç Aktif! (Oda: ${code} • Siz: ${mySymbol})`;
      }
      board = Array.isArray(data.board) ? data.board : Array(9).fill('');
      currentTurn = data.turn || 'X';
      const res = checkWinner(board);
      gameOver = !!res;
      renderXoxGrid(res ? res.line : []);
      updateXoxStatus(res);
    });
  }

  async function sendOnlineXoxMove(idx) {
    if (!db || !firestoreFns || !onlineRoomId) return;
    const { doc, updateDoc } = firestoreFns;
    const nextBoard = [...board];
    nextBoard[idx] = mySymbol;
    const nextTurn = mySymbol === 'X' ? 'O' : 'X';
    await updateDoc(doc(db, 'xox_rooms', onlineRoomId), {
      board: nextBoard,
      turn: nextTurn
    });
  }

  async function resetOnlineXoxRoom() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'xox_rooms', onlineRoomId), {
      board: Array(9).fill(''),
      turn: 'X'
    });
  }

  window.initXoxGame = initXoxGame;
})();
