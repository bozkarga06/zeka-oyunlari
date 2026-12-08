// amiral.js - Amiral Battı (Otomatik/Manuel Dizilim, Akıllı Avcı Bot & Online 1v1)
(function () {
  // 8x8 Deniz Izgarası | Gemiler: Amiral(4), Kruvazör(3), Muhrip(3), Denizaltı(2), Hücumbot(2)
  const SIZE = 8;
  const SHIP_DEFS = [
    { id: 'A', name: 'Amiral Gemisi', len: 4 },
    { id: 'K', name: 'Kruvazör', len: 3 },
    { id: 'M', name: 'Muhrip', len: 3 },
    { id: 'D', name: 'Denizaltı', len: 2 },
    { id: 'H', name: 'Hücumbot', len: 2 }
  ];

  let myGrid = [];      // 8x8: '' | 'A' | 'K' | 'M' | 'D' | 'H'
  let myShots = [];     // Rakibin bana attığı atışlar: '' | 'miss' | 'hit'
  let enemyGrid = [];   // Rakibin gemileri (Bot modunda yerel, Online modda Firestore'dan)
  let enemyShots = [];  // Benim rakibe attığım atışlar: '' | 'miss' | 'hit'
  let turn = 'w';       // 'w' = Kurucu / Oyuncu 1, 'b' = Katılan / Bot
  let phase = 'setup';  // 'setup' | 'battle' | 'over'
  let mode = 'bot-medium';

  // Bot avcı hafızası (İsabet edince komşu kareleri tarar)
  let botTargets = [];

  // Online değişkenleri
  let db = null, firestoreFns = null;
  let onlineRoomId = null, myRole = 'w', onlineUnsub = null;
  let myUid = 'amiral_' + Math.random().toString(36).slice(2, 10);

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

  function createEmptyGrid() {
    return Array.from({ length: SIZE }, () => Array(SIZE).fill(''));
  }

    function generateRandomFleet() {
    while (true) {
      const grid = createEmptyGrid();
      let placedCount = 0;

      for (const ship of SHIP_DEFS) {
        let placed = false;
        let tries = 0;

        while (!placed && tries < 200) {
          tries++;
          const horiz = Math.random() < 0.5;
          const r = Math.floor(Math.random() * (horiz ? SIZE : SIZE - ship.len + 1));
          const c = Math.floor(Math.random() * (horiz ? SIZE - ship.len + 1 : SIZE));
          let ok = true;

          for (let i = 0; i < ship.len; i++) {
            const nr = horiz ? r : r + i;
            const nc = horiz ? c + i : c;

            // Hedef kare ve etrafındaki 8 komşu kare tamamen boş olmalı
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const checkR = nr + dr;
                const checkC = nc + dc;
                if (checkR >= 0 && checkR < SIZE && checkC >= 0 && checkC < SIZE) {
                  if (grid[checkR][checkC] !== '') {
                    ok = false;
                    break;
                  }
                }
              }
              if (!ok) break;
            }
            if (!ok) break;
          }

          if (ok) {
            for (let i = 0; i < ship.len; i++) {
              const nr = horiz ? r : r + i;
              const nc = horiz ? c + i : c;
              grid[nr][nc] = ship.id;
            }
            placed = true;
            placedCount++;
          }
        }

        // Eğer bir gemi 200 denemede yerleşemediyse döngüyü kır ve sıfırdan tahta kur
        if (!placed) break;
      }

      // Tüm gemiler eksiksiz yerleştiyse tahtayı döndür
      if (placedCount === SHIP_DEFS.length) {
        return grid;
      }
    }
  }


    function initAmiralGame(containerId = 'panel-amiral') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:460px; margin:0 auto; padding:4px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
          <select id="amiral-mode-select" style="flex:1; min-width:165px; padding:8px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta (Avcı)</option>
            <option value="online">🌐 Online 1v1</option>
          </select>
          <button id="amiral-shuffle-btn" type="button" style="background:#0284c7; color:#fff; border:none; padding:8px 11px; border-radius:10px; font-weight:bold; cursor:pointer;">🔀 Filoyu Karıştır</button>
          <button id="amiral-start-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:8px 12px; border-radius:10px; font-weight:bold; cursor:pointer;">🚀 Yeni Savaş</button>
        </div>

        <div id="amiral-online-box" style="display:none; background:rgba(15,23,42,0.9); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:10px; margin-bottom:8px;">
          <button id="amiral-random-match" type="button" style="width:100%; background:linear-gradient(135deg,#f59e0b,#d97706); color:#fff; border:none; padding:9px; border-radius:9px; font-weight:800; font-size:0.9rem; cursor:pointer; margin-bottom:8px;">⚡ Rastgele Rakip Bul</button>
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:6px;">
            <button id="amiral-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="amiral-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:105px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="amiral-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="amiral-online-status" style="font-size:0.83rem; color:#38bdf8; font-weight:bold;">Filonuzu karıştırıp rakip bulun!</div>
        </div>

        <div id="amiral-status" style="font-size:0.96rem; font-weight:800; color:#facc15; margin-bottom:6px;">Filonuzu inceleyin ve "Yeni Savaş"a basın!</div>

        <!-- Rakip Filo Durumu Rozetleri -->
        <div id="amiral-enemy-fleet-bar" style="display:flex; justify-content:center; flex-wrap:wrap; gap:4px; margin-bottom:6px;"></div>

        <!-- Radar (Rakip Suları) -->
        <div style="margin-bottom:10px;">
          <div style="font-size:0.82rem; font-weight:800; color:#38bdf8; margin-bottom:4px;">🎯 RAKİP SULAR (Ateş Etmek İçin Kareye Dokunun)</div>
          <div id="amiral-enemy-board" style="display:grid; grid-template-columns:repeat(8, minmax(0, 1fr)); width:100%; max-width:320px; aspect-ratio:1/1; margin:0 auto; border:3px solid #0284c7; border-radius:10px; overflow:hidden; background:#0c4a6e; box-shadow:0 8px 20px rgba(0,0,0,0.45); touch-action:manipulation;"></div>
        </div>

        <!-- Kendi Filom -->
        <div>
          <div style="font-size:0.8rem; font-weight:800; color:#94a3b8; margin-bottom:4px;">🛡️ KENDİ FİLOM (<span id="amiral-my-hp">14</span>/14 Gemi Parçası Sağlam)</div>
          <div id="amiral-my-board" style="display:grid; grid-template-columns:repeat(8, minmax(0, 1fr)); width:100%; max-width:256px; aspect-ratio:1/1; margin:0 auto; border:2px solid #475569; border-radius:8px; overflow:hidden; background:#0f172a;"></div>
        </div>
      </div>
    `;

            const modeSel = document.getElementById('amiral-mode-select');
    modeSel.value = mode;
    modeSel.onchange = () => {
      mode = modeSel.value;
      document.getElementById('amiral-online-box').style.display = mode === 'online' ? 'block' : 'none';
      if (mode !== 'online' && onlineUnsub) {
        onlineUnsub();
        onlineUnsub = null;
        onlineRoomId = null;
      }
      resetAmiralSetup();
    };

    document.getElementById('amiral-shuffle-btn').onclick = () => {
      if (phase === 'battle' && mode === 'online') return;
      resetAmiralSetup();
      if (window.OyunEfekt) window.OyunEfekt.tikla();
    };

    let startConfirmTimer = null;
    const startBtn = document.getElementById('amiral-start-btn');
    startBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();
      const hasAnyShot = enemyShots.some(row => row.some(cell => cell !== ''));
      if (phase === 'battle' && hasAnyShot && startBtn.dataset.confirm !== '1') {
        startBtn.dataset.confirm = '1';
        startBtn.textContent = '✅ Onayla';
        startBtn.style.background = '#dc2626';
        clearTimeout(startConfirmTimer);
        startConfirmTimer = setTimeout(() => {
          startBtn.dataset.confirm = '0';
          startBtn.textContent = '🚀 Yeni Savaş';
          startBtn.style.background = '#22c55e';
        }, 5000);
        return;
      }
      clearTimeout(startConfirmTimer);
      startBtn.dataset.confirm = '0';
      startBtn.textContent = '🚀 Yeni Savaş';
      startBtn.style.background = '#22c55e';
      startAmiralBattle();
    };

    document.getElementById('amiral-random-match').onclick = findRandomAmiralMatch;
    document.getElementById('amiral-create-room').onclick = createOnlineAmiralRoom;
    document.getElementById('amiral-join-room').onclick = () => {
      const code = (document.getElementById('amiral-room-input').value || '').trim();
      if (code.length === 4) joinOnlineAmiralRoom(code);
    };

    resetAmiralSetup();
  }

  function resetAmiralSetup() {
    myGrid = generateRandomFleet();
    myShots = createEmptyGrid();
    enemyGrid = generateRandomFleet();
    enemyShots = createEmptyGrid();
    botTargets = [];
    turn = 'w';
    phase = mode === 'online' ? 'setup' : 'battle';

    const st = document.getElementById('amiral-status');
    if (st) {
      st.style.color = '#facc15';
      st.textContent = mode === 'online'
        ? 'Filonuzu karıştırın, ardından Rastgele Rakip Bul veya Oda Kur!'
        : '🎯 Savaş Başladı! Rakip sulara ateş edin!';
    }
    renderAmiralBoards();
  }


  function startAmiralBattle() {
    if (mode === 'online') {
      findRandomAmiralMatch();
      return;
    }
    resetAmiralSetup();
    if (window.OyunEfekt) window.OyunEfekt.basari();
  }
  function countRemainingShipCells(grid, shotsGrid) {
    let rem = 0;
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (grid[r][c] !== '' && shotsGrid[r][c] !== 'hit') rem++;
      }
    }
    return rem;
  }

  function isShipSunk(grid, shotsGrid, shipId) {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        if (grid[r][c] === shipId && shotsGrid[r][c] !== 'hit') return false;
      }
    }
    return true;
  }

    function markSunkShipPerimeter(grid, shotsGrid) {
    SHIP_DEFS.forEach(ship => {
      if (!isShipSunk(grid, shotsGrid, ship.id)) return;
      for (let r = 0; r < SIZE; r++) {
        for (let c = 0; c < SIZE; c++) {
          if (grid[r][c] === ship.id) {
            for (let dr = -1; dr <= 1; dr++) {
              for (let dc = -1; dc <= 1; dc++) {
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < SIZE && nc >= 0 && nc < SIZE && shotsGrid[nr][nc] === '') {
                  shotsGrid[nr][nc] = 'miss';
                }
              }
            }
          }
        }
      }
    });
  }

  function renderAmiralBoards() {
    const enemyEl = document.getElementById('amiral-enemy-board');
    const myEl = document.getElementById('amiral-my-board');
    const hpEl = document.getElementById('amiral-my-hp');
    const fleetBar = document.getElementById('amiral-enemy-fleet-bar');
    if (!enemyEl || !myEl) return;

    // Batırılan gemilerin etrafındaki imkansız suları otomatik işaretle
    if (enemyGrid.length > 0 && enemyShots.length > 0) {
      markSunkShipPerimeter(enemyGrid, enemyShots);
    }
    if (myGrid.length > 0 && myShots.length > 0) {
      markSunkShipPerimeter(myGrid, myShots);
    }

    if (hpEl) hpEl.textContent = String(countRemainingShipCells(myGrid, myShots));

    // Rakip filo durum rozetlerini güncelle
    if (fleetBar) {
      fleetBar.innerHTML = SHIP_DEFS.map(ship => {
        const sunk = enemyGrid.length > 0 && isShipSunk(enemyGrid, enemyShots, ship.id);
        return `
          <span style="
            padding: 2px 7px; border-radius: 7px; font-size: 0.72rem; font-weight: 800;
            background: ${sunk ? 'rgba(220, 38, 38, 0.25)' : 'rgba(15, 23, 42, 0.85)'};
            border: 1px solid ${sunk ? '#f87171' : 'rgba(56, 189, 248, 0.35)'};
            color: ${sunk ? '#fca5a5' : '#bae6fd'};
            text-decoration: ${sunk ? 'line-through' : 'none'};
          ">
            ${sunk ? '💥' : '🚢'} ${ship.name} (${ship.len})
          </span>
        `;
      }).join('');
    }

    // 1. Rakip Suları (Ateş Tahtası)
    enemyEl.innerHTML = '';
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const shot = enemyShots[r][c];
        const cell = document.createElement('div');
        let bg = '#0369a1';
        let content = '';
        if (shot === 'miss') {
          bg = '#0c4a6e';
          content = '⚪';
        } else if (shot === 'hit') {
          bg = '#dc2626';
          content = '🔥';
        }

        cell.style.cssText = `
          width:100%; height:100%; aspect-ratio:1/1; background:${bg};
          border:1px solid rgba(56,189,248,0.28);
          display:flex; align-items:center; justify-content:center;
          font-size:1rem; cursor:${shot === '' && phase === 'battle' ? 'pointer' : 'default'};
          user-select:none;
        `;
        cell.textContent = content;
        cell.onclick = () => onEnemyCellFire(r, c);
        enemyEl.appendChild(cell);
      }
    }

    // 2. Kendi Filom
    myEl.innerHTML = '';
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        const ship = myGrid[r][c];
        const shot = myShots[r][c];
        const cell = document.createElement('div');
        let bg = ship ? '#475569' : '#0f172a';
        let content = ship ? '🚢' : '';

        if (shot === 'miss') {
          bg = '#1e293b';
          content = '•';
        } else if (shot === 'hit') {
          bg = '#b91c1c';
          content = '💥';
        }

        cell.style.cssText = `
          width:100%; height:100%; aspect-ratio:1/1; background:${bg};
          border:1px solid rgba(148,163,184,0.22);
          display:flex; align-items:center; justify-content:center;
          font-size:0.75rem; color:#94a3b8; user-select:none;
        `;
        cell.textContent = content;
        myEl.appendChild(cell);
      }
    }
  }


  function showAmiralEndModal(type, title, subtitle) {
    const old = document.getElementById('amiral-end-modal');
    if (old) old.remove();

    const isWin = type === 'win';
    const borderColor = isWin ? '#4ade80' : '#f87171';
    const icon = isWin ? '🏆' : '💔';

    const modal = document.createElement('div');
    modal.id = 'amiral-end-modal';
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
          <button id="amiral-modal-new" type="button" style="flex:1; padding:11px; border-radius:11px; border:none; background:#22c55e; color:#fff; font-weight:800; cursor:pointer;">🔄 Yeni Savaş</button>
          <button id="amiral-modal-close" type="button" style="flex:1; padding:11px; border-radius:11px; border:1px solid rgba(255,255,255,0.2); background:#334155; color:#e2e8f0; font-weight:800; cursor:pointer;">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('amiral-modal-close').onclick = () => modal.remove();
    document.getElementById('amiral-modal-new').onclick = () => {
      modal.remove();
      resetAmiralSetup();
    };
  }

  async function onEnemyCellFire(r, c) {
    if (phase !== 'battle') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myRole)) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (enemyShots[r][c] !== '') return;

    const st = document.getElementById('amiral-status');
    const hitShipId = enemyGrid[r][c];

    if (hitShipId !== '') {
      enemyShots[r][c] = 'hit';
      if (window.OyunEfekt) window.OyunEfekt.basari();

      const sunk = isShipSunk(enemyGrid, enemyShots, hitShipId);
      const shipObj = SHIP_DEFS.find(s => s.id === hitShipId);
      if (st) {
        st.style.color = '#4ade80';
        st.textContent = sunk
          ? `💥 TAM İSABET! Rakibin ${shipObj ? shipObj.name : 'Gemisi'} BATIRILDI! Tekrar ateş edin!`
          : '🔥 İSABET! Sıra sizde, bir atış daha yapın!';
      }

      if (countRemainingShipCells(enemyGrid, enemyShots) === 0) {
        phase = 'over';
        if (mode === 'online') await syncOnlineAmiralState();
        renderAmiralBoards();
        if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
        setTimeout(() => showAmiralEndModal('win', '🏆 Zafer! Tüm Filo Batırıldı!', 'Rakip donanmayı tamamen imha ettiniz! (+100 Puan)'), 300);
        return;
      }

      if (mode === 'online') await syncOnlineAmiralState();
      renderAmiralBoards();
    } else {
      enemyShots[r][c] = 'miss';
      if (window.OyunEfekt) window.OyunEfekt.tikla();
      turn = (turn === 'w') ? 'b' : 'w';
      if (st) {
        st.style.color = '#facc15';
        st.textContent = mode === 'online' ? '💦 Karavana! Sıra rakibe geçti...' : '💦 Karavana! Bot ateş ediyor...';
      }
      if (mode === 'online') await syncOnlineAmiralState();
      renderAmiralBoards();

      if (mode.startsWith('bot') && turn === 'b') {
        setTimeout(playAmiralBotTurn, 550);
      }
    }
  }

  function playAmiralBotTurn() {
    if (phase !== 'battle' || turn !== 'b') return;
    let r = 0, c = 0;

    // Avcı Modu (bot-medium): Daha önce isabet eden karenin komşularına ateş et
    if (mode === 'bot-medium') {
      while (botTargets.length > 0) {
        const cand = botTargets.shift();
        if (cand.r >= 0 && cand.r < SIZE && cand.c >= 0 && cand.c < SIZE && myShots[cand.r][cand.c] === '') {
          r = cand.r;
          c = cand.c;
          break;
        }
      }
    }

    if (myShots[r][c] !== '') {
      const empties = [];
      for (let rr = 0; rr < SIZE; rr++) {
        for (let cc = 0; cc < SIZE; cc++) {
          if (myShots[rr][cc] === '') empties.push({ r: rr, c: cc });
        }
      }
      if (empties.length === 0) return;
      const pick = empties[Math.floor(Math.random() * empties.length)];
      r = pick.r;
      c = pick.c;
    }

    const st = document.getElementById('amiral-status');
    if (myGrid[r][c] !== '') {
      myShots[r][c] = 'hit';
      if (window.OyunEfekt) window.OyunEfekt.hata();
      botTargets.push({ r: r - 1, c }, { r: r + 1, c }, { r, c: c - 1 }, { r, c: c + 1 });

      if (countRemainingShipCells(myGrid, myShots) === 0) {
        phase = 'over';
        renderAmiralBoards();
        setTimeout(() => showAmiralEndModal('lose', '💔 Filonuz Batırıldı!', 'Rakip tüm gemilerinizi imha etti. Yeni savaşla rövanşı alın!'), 300);
        return;
      }

      if (st) {
        st.style.color = '#f87171';
        st.textContent = '💥 Rakip geminizi vurdu! Tekrar ateş ediyor...';
      }
      renderAmiralBoards();
      setTimeout(playAmiralBotTurn, 600);
    } else {
      myShots[r][c] = 'miss';
      turn = 'w';
      if (st) {
        st.style.color = '#4ade80';
        st.textContent = '🎯 Rakip karavana attı! Sıra sizde, ateş edin!';
      }
      renderAmiralBoards();
    }
  }
   // ==================== ONLINE 1v1 (FIREBASE: amiral_rooms) ====================
  const ONLINE_AMIRAL_TURN_SEC = 45;
  let onlineAmiralTimer = null;

  function stopOnlineAmiralTimer() {
    if (onlineAmiralTimer) {
      clearInterval(onlineAmiralTimer);
      onlineAmiralTimer = null;
    }
  }

  function startOnlineAmiralTimer(turnStartedAt, activeTurn, roomStatus) {
    stopOnlineAmiralTimer();
    if (mode !== 'online' || roomStatus !== 'playing' || phase !== 'battle') return;

    const tick = () => {
      if (mode !== 'online' || phase !== 'battle') {
        stopOnlineAmiralTimer();
        return;
      }
      const elapsed = Math.floor((Date.now() - turnStartedAt) / 1000);
      const left = Math.max(0, ONLINE_AMIRAL_TURN_SEC - elapsed);

      const st = document.getElementById('amiral-status');
      if (st) {
        const isMyTurn = activeTurn === myRole;
        const baseText = isMyTurn
          ? '🎯 Sıra Sizde! Ateş Edin!'
          : '⏳ Rakibin Atışı Bekleniyor...';
        const timerColor = left <= 10 ? '#f87171' : '#38bdf8';
        st.innerHTML = `${baseText} <span style="margin-left:8px; padding:2px 8px; border-radius:8px; background:rgba(15,23,42,0.9); border:1px solid ${timerColor}; color:${timerColor}; font-size:0.86rem;">⏱️ ${left}s</span>`;
      }

      if (left <= 0) {
        stopOnlineAmiralTimer();
        phase = 'over';
        const iLostOnTime = (activeTurn === myRole);
        if (iLostOnTime) {
          if (window.OyunEfekt) window.OyunEfekt.hata();
          showAmiralEndModal('lose', '⌛ Süreniz Doldu!', '45 saniye içinde atış yapmadığınız için savaşı hükmen kaybettiniz.');
        } else {
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(100);
          showAmiralEndModal('win', '🏆 Rakibin Süresi Doldu!', 'Rakibiniz 45 saniye içinde atış yapmadı. Hükmen kazandınız! (+100 Puan)');
        }
      }
    };

    tick();
    onlineAmiralTimer = setInterval(tick, 500);
  }

  async function findRandomAmiralMatch() {
    const ok = await ensureFirebase();
    const st = document.getElementById('amiral-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineAmiralTimer();

    st.textContent = '🔍 Denizde rakip aranıyor...';
    const { collection, query, where, getDocs, doc, setDoc, updateDoc } = firestoreFns;
    try {
      const q = query(collection(db, 'amiral_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let joinedCode = null;
      snap.forEach(d => {
        const data = d.data();
        if (!joinedCode && data.hostUid !== myUid && (Date.now() - (data.createdAt || 0) < 120000)) joinedCode = d.id;
      });

      if (joinedCode) {
        onlineRoomId = joinedCode; myRole = 'b';
        await updateDoc(doc(db, 'amiral_rooms', joinedCode), {
          status: 'playing', guestUid: myUid, gridB: JSON.stringify(myGrid), turnStartedAt: Date.now()
        });
        st.textContent = `⚡ Rakip Bulundu! (Oda: ${joinedCode})`;
        listenOnlineAmiralRoom(joinedCode);
      } else {
        const code = 'A' + String(Math.floor(100 + Math.random() * 900));
        onlineRoomId = code; myRole = 'w';
        await setDoc(doc(db, 'amiral_rooms', code), {
          gridA: JSON.stringify(myGrid), shotsA: JSON.stringify(createEmptyGrid()),
          gridB: '', shotsB: JSON.stringify(createEmptyGrid()),
          turn: 'w', status: 'waiting', isPublic: true, hostUid: myUid, turnStartedAt: Date.now(), createdAt: Date.now()
        });
        st.textContent = '⏳ Açık lobi kuruldu, rakip bekleniyor...';
        listenOnlineAmiralRoom(code);
      }
    } catch (e) { st.textContent = '⚠️ Eşleşme hatası, oda kodu kullanın.'; }
  }

  async function createOnlineAmiralRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('amiral-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineAmiralTimer();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code; myRole = 'w';
    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'amiral_rooms', code), {
      gridA: JSON.stringify(myGrid), shotsA: JSON.stringify(createEmptyGrid()),
      gridB: '', shotsB: JSON.stringify(createEmptyGrid()),
      turn: 'w', status: 'waiting', isPublic: false, hostUid: myUid, turnStartedAt: Date.now(), createdAt: Date.now()
    });
    st.innerHTML = `🔑 Oda Kodu: <span style="font-size:1.1rem; color:#4ade80;">${code}</span> (Rakip bekleniyor...)`;
    listenOnlineAmiralRoom(code);
  }

  async function joinOnlineAmiralRoom(code) {
    const ok = await ensureFirebase();
    const st = document.getElementById('amiral-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'amiral_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { st.textContent = '❌ Oda bulunamadı!'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineAmiralTimer();

    onlineRoomId = code; myRole = 'b';
    await updateDoc(ref, { status: 'playing', guestUid: myUid, gridB: JSON.stringify(myGrid), turnStartedAt: Date.now() });
    st.textContent = '🟢 Odaya Katıldınız! Savaş Başladı!';
    listenOnlineAmiralRoom(code);
  }

  function listenOnlineAmiralRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    onlineUnsub = onSnapshot(doc(db, 'amiral_rooms', code), (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const st = document.getElementById('amiral-status');
      const onSt = document.getElementById('amiral-online-status');

      if (data.status === 'playing') {
        if (phase !== 'over') phase = 'battle';
        if (onSt) onSt.textContent = '🟢 Online Savaş Aktif!';
        if (myRole === 'w') {
          if (data.gridB) enemyGrid = JSON.parse(data.gridB);
          if (data.shotsA) enemyShots = JSON.parse(data.shotsA);
          if (data.shotsB) myShots = JSON.parse(data.shotsB);
        } else {
          if (data.gridA) enemyGrid = JSON.parse(data.gridA);
          if (data.shotsB) enemyShots = JSON.parse(data.shotsB);
          if (data.shotsA) myShots = JSON.parse(data.shotsA);
        }
        turn = data.turn || 'w';

        if (countRemainingShipCells(myGrid, myShots) === 0 && phase !== 'over') {
          phase = 'over';
          stopOnlineAmiralTimer();
          setTimeout(() => showAmiralEndModal('lose', '💔 Filonuz Batırıldı!', 'Online rakibiniz tüm gemilerinizi imha etti.'), 300);
        } else if (st && phase === 'battle') {
          st.style.color = turn === myRole ? '#4ade80' : '#facc15';
          st.textContent = turn === myRole ? '🎯 Sıra Sizde! Rakip sulara ateş edin!' : '⏳ Rakibin atışı bekleniyor...';
          const startedAt = typeof data.turnStartedAt === 'number' ? data.turnStartedAt : Date.now();
          startOnlineAmiralTimer(startedAt, turn, data.status);
        }
        renderAmiralBoards();
      } else {
        stopOnlineAmiralTimer();
      }
    });
  }

  async function syncOnlineAmiralState() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineAmiralTimer();
    const { doc, updateDoc } = firestoreFns;
    const payload = myRole === 'w'
      ? { shotsA: JSON.stringify(enemyShots), turn, turnStartedAt: Date.now() }
      : { shotsB: JSON.stringify(enemyShots), turn, turnStartedAt: Date.now() };
    await updateDoc(doc(db, 'amiral_rooms', onlineRoomId), payload);
  }

  window.initAmiralGame = initAmiralGame;
})();
