// dama.js - Türk Daması (Zorunlu Yeme, Zincirleme Yeme, Dama Taşı, Bot & Online 1v1)
(function () {
  let board = [];
  let turn = 'w'; // 'w': Beyaz (Alt), 'b': Siyah (Üst)
  let selected = null;
  let validMoves = [];
  let mustContinueFrom = null;
  let gameOver = false;
  let mode = 'bot-medium';
  let lastMove = null;

  let db = null, firestoreFns = null;
  let onlineRoomId = null, myColor = 'w', onlineUnsub = null;
  let myUid = 'dama_' + Math.random().toString(36).slice(2, 10);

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

  function createInitialDamaBoard() {
    const b = Array.from({ length: 8 }, () => Array(8).fill(''));
    const blackRows = new Array(1, 2);
    const whiteRows = new Array(5, 6);
    blackRows.forEach(r => {
      for (let c = 0; c < 8; c++) b[r][c] = 'b';
    });
    whiteRows.forEach(r => {
      for (let c = 0; c < 8; c++) b[r][c] = 'w';
    });
    return b;
  }

    function initDamaGame(containerId = 'panel-dama') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:440px; margin:0 auto; padding:6px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:10px; flex-wrap:wrap;">
          <select id="dama-mode-select" style="flex:1; min-width:170px; padding:9px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta</option>
            <option value="pvp">👥 Yan Yana 2 Kişilik</option>
            <option value="online">🌐 Online 1v1</option>
          </select>
          <button id="dama-reset-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:9px 14px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni Oyun</button>
        </div>

        <div id="dama-online-box" style="display:none; background:rgba(15,23,42,0.9); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:10px; margin-bottom:10px;">
          <button id="dama-random-match" type="button" style="width:100%; background:linear-gradient(135deg,#f59e0b,#d97706); color:#fff; border:none; padding:9px; border-radius:9px; font-weight:800; font-size:0.92rem; cursor:pointer; margin-bottom:8px;">⚡ Rastgele Rakip Bul</button>
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:6px;">
            <button id="dama-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="dama-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:105px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="dama-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="dama-online-status" style="font-size:0.84rem; color:#38bdf8; font-weight:bold;">Rastgele eşleşin veya oda kodu kullanın.</div>
        </div>

        <div id="dama-status" style="font-size:1rem; font-weight:800; color:#facc15; margin-bottom:6px;">Sıra: ⚪ Beyaz (Siz)</div>

        <!-- Üst Oyuncu Taş & Dama Sayacı -->
        <div id="dama-bar-top" style="max-width:368px; min-height:26px; margin:0 auto 4px; padding:3px 10px; background:rgba(15,23,42,0.82); border-radius:8px; border:1px solid rgba(148,163,184,0.22); display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:#cbd5e1;"></div>

        <div id="dama-board" style="display:grid; grid-template-columns:repeat(8, minmax(0, 1fr)); grid-template-rows:repeat(8, minmax(0, 1fr)); width:100%; max-width:368px; aspect-ratio:1/1; margin:0 auto; border:5px solid #451a03; border-radius:10px; overflow:hidden; box-shadow:0 12px 28px rgba(0,0,0,0.55); touch-action:manipulation;"></div>

        <!-- Alt Oyuncu Taş & Dama Sayacı -->
        <div id="dama-bar-bottom" style="max-width:368px; min-height:26px; margin:4px auto 0; padding:3px 10px; background:rgba(15,23,42,0.82); border-radius:8px; border:1px solid rgba(148,163,184,0.22); display:flex; justify-content:space-between; align-items:center; font-size:0.8rem; color:#cbd5e1;"></div>
      </div>
    `;

    const modeSel = document.getElementById('dama-mode-select');
    modeSel.value = mode;
    modeSel.onchange = () => {
      mode = modeSel.value;
      document.getElementById('dama-online-box').style.display = mode === 'online' ? 'block' : 'none';
      if (mode !== 'online' && onlineUnsub) {
        onlineUnsub();
        onlineUnsub = null;
        onlineRoomId = null;
      }
      resetDamaBoard();
    };

    let resetConfirmTimer = null;
    const resetBtn = document.getElementById('dama-reset-btn');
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
      if (mode === 'online' && onlineRoomId) resetOnlineDamaRoom();
      else resetDamaBoard();
    };

    document.getElementById('dama-random-match').onclick = findRandomDamaMatch;
    document.getElementById('dama-create-room').onclick = createOnlineDamaRoom;
    document.getElementById('dama-join-room').onclick = () => {
      const code = (document.getElementById('dama-room-input').value || '').trim();
      if (code.length === 4) joinOnlineDamaRoom(code);
    };

    resetDamaBoard();
  }


  function resetDamaBoard() {
    board = createInitialDamaBoard();
    turn = 'w';
    selected = null;
    validMoves = [];
    mustContinueFrom = null;
    gameOver = false;
    lastMove = null;
    renderDamaBoard();
    updateDamaStatus();
  }
  function inBounds(r, c) {
    return r >= 0 && r < 8 && c >= 0 && c < 8;
  }

  function getPieceMoves(b, r, c) {
    const p = b[r][c];
    if (!p) return { captures: [], normals: [] };
    const color = p[0];
    const isKing = p.length === 2;
    const opp = color === 'w' ? 'b' : 'w';
    const captures = [];
    const normals = [];

    if (!isKing) {
      const forward = color === 'w' ? -1 : 1;
      const dirs = [[forward, 0], [0, -1], [0, 1]];

      dirs.forEach(([dr, dc]) => {
        const nr = r + dr, nc = c + dc;
        if (!inBounds(nr, nc)) return;
        if (!b[nr][nc]) {
          normals.push({ fr: r, fc: c, tr: nr, tc: nc, captured: null });
        } else if (b[nr][nc].startsWith(opp)) {
          const jr = nr + dr, jc = nc + dc;
          if (inBounds(jr, jc) && !b[jr][jc]) {
            captures.push({ fr: r, fc: c, tr: jr, tc: jc, captured: { r: nr, c: nc } });
          }
        }
      });
    } else {
      const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
      dirs.forEach(([dr, dc]) => {
        let nr = r + dr, nc = c + dc;
        let foundEnemy = null;
        while (inBounds(nr, nc)) {
          const cell = b[nr][nc];
          if (!foundEnemy) {
            if (!cell) {
              normals.push({ fr: r, fc: c, tr: nr, tc: nc, captured: null });
            } else if (cell.startsWith(opp)) {
              foundEnemy = { r: nr, c: nc };
            } else {
              break;
            }
          } else {
            if (!cell) {
              captures.push({ fr: r, fc: c, tr: nr, tc: nc, captured: foundEnemy });
            } else {
              break;
            }
          }
          nr += dr;
          nc += dc;
        }
      });
    }
    return { captures, normals };
  }

  function getLegalDamaMoves(b, color, forcedPos = null) {
    let allCaptures = [];
    let allNormals = [];

    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        if (forcedPos && (forcedPos.r !== r || forcedPos.c !== c)) continue;
        if (b[r][c] && b[r][c].startsWith(color)) {
          const res = getPieceMoves(b, r, c);
          allCaptures.push(...res.captures);
          if (!forcedPos) allNormals.push(...res.normals);
        }
      }
    }
    return allCaptures.length > 0 ? allCaptures : allNormals;
  }

    function updateDamaCounters(flip) {
    const topBar = document.getElementById('dama-bar-top');
    const botBar = document.getElementById('dama-bar-bottom');
    if (!topBar || !botBar) return;

    let wCount = 0, wKings = 0, bCount = 0, bKings = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        if (p[0] === 'w') {
          wCount++;
          if (p.length === 2) wKings++;
        } else {
          bCount++;
          if (p.length === 2) bKings++;
        }
      }
    }

    const diff = wCount - bCount;
    const renderSide = (icon, name, count, kings, adv) => {
      const kingTag = kings > 0 ? `<span style="color:#facc15; margin-left:4px;">(👑 ${kings})</span>` : '';
      const advBadge = adv > 0
        ? `<span style="background:#16a34a; color:#fff; padding:1px 6px; border-radius:6px; font-weight:800; font-size:0.75rem;">+${adv} Taş</span>`
        : '';
      return `
        <div style="font-weight:800;">
          <span>${icon} ${name}:</span>
          <span style="color:#38bdf8;">${count} Taş</span>${kingTag}
        </div>
        <div>${advBadge}</div>
      `;
    };

    const whiteHtml = renderSide('⚪', 'Beyaz', wCount, wKings, diff > 0 ? diff : 0);
    const blackHtml = renderSide('⚫', 'Siyah', bCount, bKings, diff < 0 ? -diff : 0);

    topBar.innerHTML = flip ? whiteHtml : blackHtml;
    botBar.innerHTML = flip ? blackHtml : whiteHtml;
  }

    function updateDamaCounters(flip) {
    const topBar = document.getElementById('dama-bar-top');
    const botBar = document.getElementById('dama-bar-bottom');
    if (!topBar || !botBar) return;

    let wCount = 0, wKings = 0, bCount = 0, bKings = 0;
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const p = board[r][c];
        if (!p) continue;
        if (p[0] === 'w') {
          wCount++;
          if (p.length === 2) wKings++;
        } else {
          bCount++;
          if (p.length === 2) bKings++;
        }
      }
    }

    const diff = wCount - bCount;
    const renderSide = (icon, name, count, kings, adv) => {
      const kingTag = kings > 0 ? `<span style="color:#facc15; margin-left:4px;">(👑 ${kings})</span>` : '';
      const advBadge = adv > 0
        ? `<span style="background:#16a34a; color:#fff; padding:1px 6px; border-radius:6px; font-weight:800; font-size:0.75rem;">+${adv} Taş</span>`
        : '';
      return `
        <div style="font-weight:800;">
          <span>${icon} ${name}:</span>
          <span style="color:#38bdf8;">${count} Taş</span>${kingTag}
        </div>
        <div>${advBadge}</div>
      `;
    };

    const whiteHtml = renderSide('⚪', 'Beyaz', wCount, wKings, diff > 0 ? diff : 0);
    const blackHtml = renderSide('⚫', 'Siyah', bCount, bKings, diff < 0 ? -diff : 0);

    topBar.innerHTML = flip ? whiteHtml : blackHtml;
    botBar.innerHTML = flip ? blackHtml : whiteHtml;
  }

  function renderDamaBoard() {
    const grid = document.getElementById('dama-board');
    if (!grid) return;
    grid.innerHTML = '';

    const flip = (mode === 'online' && myColor === 'b');
    updateDamaCounters(flip);

    // Zorunlu yeme hamlesi olan taşları tespit et
    const legalNow = !gameOver ? getLegalDamaMoves(board, turn, mustContinueFrom) : [];
    const mustCaptureSet = new Set(
      legalNow.filter(m => m.captured).map(m => `${m.fr},${m.fc}`)
    );

    // Durum çubuğunda zorunlu yeme uyarısını göster
    if (!gameOver && mustCaptureSet.size > 0) {
      const st = document.getElementById('dama-status');
      if (st && !(mode.startsWith('bot') && turn === 'b')) {
        st.style.color = '#fbbf24';
        st.textContent = turn === 'w'
          ? '⚠️ Sıra: ⚪ Beyaz — Taş Yeme Zorunludur!'
          : '⚠️ Sıra: ⚫ Siyah — Taş Yeme Zorunludur!';
      }
    }

    for (let i = 0; i < 64; i++) {
      const visRow = Math.floor(i / 8);
      const visCol = i % 8;
      const r = flip ? 7 - visRow : visRow;
      const c = flip ? 7 - visCol : visCol;
      const piece = board[r][c];
      const isLight = (r + c) % 2 === 0;
      const isSel = selected && selected.r === r && selected.c === c;
      const isTarget = validMoves.some(m => m.tr === r && m.tc === c);
      const isLast = lastMove && ((lastMove.fr === r && lastMove.fc === c) || (lastMove.tr === r && lastMove.tc === c));
      const isForcedCapture = mustCaptureSet.has(`${r},${c}`);

      let bg = isLight ? '#f5deb3' : '#8b5a2b';
      if (isLast) bg = isLight ? '#fde047' : '#ca8a04';
      if (isSel) bg = '#38bdf8';

      const cell = document.createElement('div');
      cell.style.cssText = `
        width:100%; height:100%; aspect-ratio:1/1; background:${bg};
        display:flex; align-items:center; justify-content:center;
        cursor:pointer; position:relative; user-select:none;
        box-shadow: inset 0 0 0 0.5px rgba(0,0,0,0.18);
      `;

      if (piece) {
        const isW = piece[0] === 'w';
        const isKing = piece.length === 2;
        const borderCol = isForcedCapture
          ? '#ef4444'
          : (isW ? '#1e293b' : '#f8fafc');
        const glowStyle = isForcedCapture
          ? '0 0 12px rgba(239, 68, 68, 0.95), 0 4px 6px rgba(0,0,0,0.55)'
          : `0 4px 6px rgba(0,0,0,0.55), inset 0 0 0 3px ${isW ? 'rgba(148,163,184,0.35)' : 'rgba(255,255,255,0.15)'}`;

        const stone = document.createElement('div');
        stone.style.cssText = `
          width:78%; height:78%; border-radius:50%;
          background:${isW
            ? 'radial-gradient(circle at 32% 30%, #ffffff 0%, #f1f5f9 65%, #cbd5e1 100%)'
            : 'radial-gradient(circle at 32% 30%, #334155 0%, #0f172a 70%, #020617 100%)'};
          border:3px solid ${borderCol};
          box-shadow: ${glowStyle};
          display:flex; align-items:center; justify-content:center;
          font-size:1.05rem; font-weight:900; color:${isW ? '#d97706' : '#facc15'};
          pointer-events:none;
        `;
        if (isKing) stone.textContent = '👑';
        cell.appendChild(stone);
      }

      if (isTarget) {
        const dot = document.createElement('div');
        dot.style.cssText = 'width:36%; height:36%; border-radius:50%; background:#10b981; border:2.5px solid #ffffff; box-shadow:0 2px 6px rgba(0,0,0,0.45); pointer-events:none;';
        cell.appendChild(dot);
      }

      cell.onclick = () => onDamaCellClick(r, c);
      grid.appendChild(cell);
    }
  }


  function showDamaEndModal(type, title, subtitle) {
    const old = document.getElementById('dama-end-modal');
    if (old) old.remove();

    const isWin = type === 'win';
    const borderColor = isWin ? '#4ade80' : '#f87171';
    const icon = isWin ? '🏆' : '💔';

    const modal = document.createElement('div');
    modal.id = 'dama-end-modal';
    modal.style.cssText = `
      position: fixed; inset: 0; background: rgba(2, 6, 23, 0.84);
      display: flex; align-items: center; justify-content: center;
      z-index: 99999; padding: 16px; backdrop-filter: blur(4px);
    `;

    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a); border:2px solid ${borderColor}; border-radius:22px; padding:24px 20px; max-width:340px; width:100%; text-align:center; box-shadow:0 20px 45px rgba(0,0,0,0.7);">
        <div style="font-size:3.2rem; margin-bottom:8px;">${icon}</div>
        <h2 style="color:${borderColor}; font-size:1.5rem; font-weight:800; margin-bottom:8px;">${title}</h2>
        <p style="color:#cbd5e1; font-size:0.95rem; line-height:1.45; margin-bottom:18px;">${subtitle}</p>
        <div style="display:flex; gap:10px;">
          <button id="dama-modal-new" type="button" style="flex:1; padding:11px; border-radius:11px; border:none; background:#22c55e; color:#fff; font-weight:800; cursor:pointer;">🔄 Yeni Oyun</button>
          <button id="dama-modal-close" type="button" style="flex:1; padding:11px; border-radius:11px; border:1px solid rgba(255,255,255,0.2); background:#334155; color:#e2e8f0; font-weight:800; cursor:pointer;">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('dama-modal-close').onclick = () => modal.remove();
    document.getElementById('dama-modal-new').onclick = () => {
      modal.remove();
      if (mode === 'online' && onlineRoomId) resetOnlineDamaRoom();
      else resetDamaBoard();
    };
  }

  function updateDamaStatus() {
    const st = document.getElementById('dama-status');
    if (!st) return;

    const moves = getLegalDamaMoves(board, turn, mustContinueFrom);
    if (moves.length === 0) {
      gameOver = true;
      const winnerColor = turn === 'w' ? 'b' : 'w';
      const winnerText = winnerColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah';
      st.textContent = `🏆 ${winnerText} Kazandı!`;
      st.style.color = '#4ade80';

      let type = 'win', title = '🏆 Tebrikler, Kazandınız!', sub = `${winnerText} rakibin tüm taşlarını alarak kazandı!`;
      if (mode.startsWith('bot')) {
        if (winnerColor === 'w') {
          sub = 'Harika bir taktikle Türk Daması maçını kazandınız! (+100 Puan)';
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
        } else {
          type = 'lose'; title = '💔 Maalesef Kaybettiniz'; sub = 'Rakip tüm taşlarınızı topladı.';
          if (window.OyunEfekt) window.OyunEfekt.hata();
        }
      } else if (mode === 'online') {
        if (winnerColor === myColor) {
          sub = 'Online rakibinizi mağlup ettiniz! (+100 Puan)';
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
        } else {
          type = 'lose'; title = '💔 Oyunu Kaybettiniz'; sub = 'Rakibiniz oyunu kazandı.';
          if (window.OyunEfekt) window.OyunEfekt.hata();
        }
      }
      setTimeout(() => showDamaEndModal(type, title, sub), 300);
      return;
    }

    const mustEat = moves[0].captured !== null;
    const eatNote = mustEat ? ' ⚡ (Yeme Zorunlu!)' : '';
    st.style.color = mustEat ? '#fbbf24' : '#facc15';

    if (mode === 'online') {
      st.textContent = turn === myColor ? `🟢 Sıra Sizde${eatNote}` : `⏳ Rakip Düşünüyor...`;
    } else if (mode.startsWith('bot')) {
      st.textContent = turn === 'w' ? `Sıra: ⚪ Beyaz (Siz)${eatNote}` : `🤖 Bot Düşünüyor...`;
    } else {
      st.textContent = `Sıra: ${turn === 'w' ? '⚪ Beyaz' : '⚫ Siyah'}${eatNote}`;
    }
  }

  async function onDamaCellClick(r, c) {
    if (gameOver) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;

    if (!mustContinueFrom && selected && selected.r === r && selected.c === c) {
      selected = null;
      validMoves = [];
      if (window.OyunEfekt) window.OyunEfekt.tikla();
      renderDamaBoard();
      return;
    }

    const chosenMove = validMoves.find(m => m.tr === r && m.tc === c);
    if (selected && chosenMove) {
      await applyDamaMove(chosenMove);
      return;
    }

    if (board[r][c] && board[r][c].startsWith(turn)) {
      if (mustContinueFrom && (mustContinueFrom.r !== r || mustContinueFrom.c !== c)) return;
      const allMoves = getLegalDamaMoves(board, turn, mustContinueFrom);
      const pieceMoves = allMoves.filter(m => m.fr === r && m.fc === c);
      if (pieceMoves.length > 0) {
        selected = { r, c };
        validMoves = pieceMoves;
        if (window.OyunEfekt) window.OyunEfekt.tikla();
      }
    } else if (!mustContinueFrom) {
      selected = null;
      validMoves = [];
    }
    renderDamaBoard();
  }

  async function applyDamaMove(move) {
    let piece = board[move.fr][move.fc];
    board[move.fr][move.fc] = '';
    if (move.captured) {
      board[move.captured.r][move.captured.c] = '';
      if (window.OyunEfekt) window.OyunEfekt.basari();
    } else if (window.OyunEfekt) {
      window.OyunEfekt.tikla();
    }

    if (piece === 'w' && move.tr === 0) piece = 'wK';
    if (piece === 'b' && move.tr === 7) piece = 'bK';
    board[move.tr][move.tc] = piece;
    lastMove = { fr: move.fr, fc: move.fc, tr: move.tr, tc: move.tc };

    let chainCaptures = [];
    if (move.captured) {
      chainCaptures = getPieceMoves(board, move.tr, move.tc).captures;
    }

    if (chainCaptures.length > 0) {
      mustContinueFrom = { r: move.tr, c: move.tc };
      selected = { r: move.tr, c: move.tc };
      validMoves = chainCaptures;
    } else {
      mustContinueFrom = null;
      selected = null;
      validMoves = [];
      turn = turn === 'w' ? 'b' : 'w';
    }

    if (mode === 'online') {
      await syncOnlineDamaState();
    }

    renderDamaBoard();
    updateDamaStatus();

    if (!gameOver && mode.startsWith('bot') && turn === 'b') {
      setTimeout(playDamaBot, 380);
    }
  }
  function playDamaBot() {
    if (gameOver || turn !== 'b') return;
    const moves = getLegalDamaMoves(board, 'b', mustContinueFrom);
    if (moves.length === 0) return;

    let chosen = moves[Math.floor(Math.random() * moves.length)];
    if (mode === 'bot-medium') {
      const kingMove = moves.find(m => m.tr === 7);
      if (kingMove) chosen = kingMove;
    }
    applyDamaMove(chosen);
  }

  // ==================== ONLINE 1v1 (FIREBASE: dama_rooms) ====================
  async function findRandomDamaMatch() {
    const ok = await ensureFirebase();
    const st = document.getElementById('dama-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();

    st.textContent = '🔍 Rakip aranıyor...';
    const { collection, query, where, getDocs, doc, setDoc, updateDoc } = firestoreFns;
    try {
      const q = query(collection(db, 'dama_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let joinedCode = null;
      snap.forEach(d => {
        const data = d.data();
        if (!joinedCode && data.hostUid !== myUid && (Date.now() - (data.createdAt || 0) < 120000)) joinedCode = d.id;
      });

      if (joinedCode) {
        onlineRoomId = joinedCode; myColor = 'b';
        await updateDoc(doc(db, 'dama_rooms', joinedCode), { status: 'playing', guestUid: myUid });
        st.textContent = `⚡ Rakip Bulundu! (Oda: ${joinedCode} • Siz: ⚫ Siyah)`;
        listenOnlineDamaRoom(joinedCode);
      } else {
        const code = 'D' + String(Math.floor(100 + Math.random() * 900));
        onlineRoomId = code; myColor = 'w';
        await setDoc(doc(db, 'dama_rooms', code), {
          boardJson: JSON.stringify(createInitialDamaBoard()), turn: 'w', lastMove: null,
          status: 'waiting', isPublic: true, hostUid: myUid, createdAt: Date.now()
        });
        st.textContent = '⏳ Açık lobi kuruldu, rastgele rakip bekleniyor...';
        listenOnlineDamaRoom(code);
      }
    } catch (e) { st.textContent = '⚠️ Eşleşme hatası, oda kodu kullanın.'; }
  }

    const ONLINE_DAMA_TURN_SEC = 45;
  let onlineDamaTimer = null;

  function stopOnlineDamaTimer() {
    if (onlineDamaTimer) {
      clearInterval(onlineDamaTimer);
      onlineDamaTimer = null;
    }
  }

  function startOnlineDamaTimer(turnStartedAt, activeTurn, roomStatus) {
    stopOnlineDamaTimer();
    if (mode !== 'online' || roomStatus !== 'playing' || gameOver) return;

    const tick = () => {
      if (mode !== 'online' || gameOver) {
        stopOnlineDamaTimer();
        return;
      }
      const elapsed = Math.floor((Date.now() - turnStartedAt) / 1000);
      const left = Math.max(0, ONLINE_DAMA_TURN_SEC - elapsed);

      const st = document.getElementById('dama-status');
      if (st) {
        const isMyTurn = activeTurn === myColor;
        const baseText = isMyTurn
          ? `Sıra: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'} (Siz)`
          : `⏳ Rakibin Hamlesi Bekleniyor...`;
        const timerColor = left <= 10 ? '#f87171' : '#38bdf8';
        st.innerHTML = `${baseText} <span style="margin-left:8px; padding:2px 8px; border-radius:8px; background:rgba(15,23,42,0.9); border:1px solid ${timerColor}; color:${timerColor}; font-size:0.88rem;">⏱️ ${left}s</span>`;
      }

      if (left <= 0) {
        stopOnlineDamaTimer();
        gameOver = true;
        const iLostOnTime = (activeTurn === myColor);
        if (iLostOnTime) {
          if (window.OyunEfekt) window.OyunEfekt.hata();
          showDamaEndModal('lose', '⌛ Süreniz Doldu!', '45 saniye içinde hamle yapmadığınız için oyunu hükmen kaybettiniz.');
        } else {
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
          showDamaEndModal('win', '🏆 Rakibin Süresi Doldu!', 'Rakibiniz 45 saniye içinde hamle yapmadı. Hükmen kazandınız! (+100 Puan)');
        }
      }
    };

    tick();
    onlineDamaTimer = setInterval(tick, 500);
  }

  async function createOnlineDamaRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('dama-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineDamaTimer();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code; myColor = 'w';
    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'dama_rooms', code), {
      boardJson: JSON.stringify(createInitialDamaBoard()), turn: 'w', lastMove: null,
      status: 'waiting', isPublic: false, hostUid: myUid, turnStartedAt: Date.now(), createdAt: Date.now()
    });
    st.innerHTML = `🔑 Oda Kodu: <span style="font-size:1.1rem; color:#4ade80;">${code}</span> (Rakip bekleniyor...)`;
    listenOnlineDamaRoom(code);
  }

  async function joinOnlineDamaRoom(code) {
    const ok = await ensureFirebase();
    const st = document.getElementById('dama-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'dama_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { st.textContent = '❌ Oda bulunamadı!'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineDamaTimer();

    onlineRoomId = code; myColor = 'b';
    await updateDoc(ref, { status: 'playing', guestUid: myUid, turnStartedAt: Date.now() });
    st.textContent = '🟢 Odaya Katıldınız! (Siz: ⚫ Siyah)';
    listenOnlineDamaRoom(code);
  }

  function listenOnlineDamaRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    onlineUnsub = onSnapshot(doc(db, 'dama_rooms', code), (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const st = document.getElementById('dama-online-status');
      if (data.status === 'playing' && st) st.textContent = `🟢 Online Türk Daması Aktif! (Siz: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'})`;
      if (data.boardJson) board = JSON.parse(data.boardJson);
      turn = data.turn || 'w';
      lastMove = data.lastMove || null;
      mustContinueFrom = null; selected = null; validMoves = []; gameOver = false;
      renderDamaBoard(); updateDamaStatus();

      if (data.status === 'playing' && !gameOver) {
        const startedAt = typeof data.turnStartedAt === 'number' ? data.turnStartedAt : Date.now();
        startOnlineDamaTimer(startedAt, turn, data.status);
      } else {
        stopOnlineDamaTimer();
      }
    });
  }

  async function syncOnlineDamaState() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineDamaTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'dama_rooms', onlineRoomId), {
      boardJson: JSON.stringify(board), turn, lastMove, turnStartedAt: Date.now()
    });
  }

  async function resetOnlineDamaRoom() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineDamaTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'dama_rooms', onlineRoomId), {
      boardJson: JSON.stringify(createInitialDamaBoard()), turn: 'w', lastMove: null, turnStartedAt: Date.now()
    });
  }

  window.initDamaGame = initDamaGame;
})();
