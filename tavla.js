// tavla.js - Türk Tavlası (Kırık Taş, Çift Zar, Taş Toplama, Bot & Online 1v1)
(function () {
  // points[0..23]: pozitif = Beyaz pul sayısı (23 -> 0 yönünde hareket eder, 0..5 evi)
  //                negatif = Siyah pul sayısı (0 -> 23 yönünde hareket eder, 18..23 evi)
  let points = [];
  let bar = { w: 0, b: 0 };
  let borneOff = { w: 0, b: 0 };
  let turn = 'w';
  let dice = []; // Kalan zar hamleleri (örn. [5, 3] veya çift ise)
  let rolledDice = []; // Ekranda gösterilen 2 zar
  let selectedFrom = null; // 'bar' veya 0..23
  let gameOver = false;
  let turnSnapshot = null;
  let mode = 'bot-medium';

  let db = null, firestoreFns = null;
  let onlineRoomId = null, myColor = 'w', onlineUnsub = null;
  let myUid = 'tavla_' + Math.random().toString(36).slice(2, 10);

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

  function createInitialTavlaState() {
    const p = Array(24).fill(0);
    // Beyaz pullar (23 -> 0 yönünde ilerler, evi: 0..5)
    p[23] = 2; p[12] = 5; p[7] = 3; p[5] = 5;
    // Siyah pullar (0 -> 23 yönünde ilerler, evi: 18..23)
    p[0] = -2; p[11] = -5; p[16] = -3; p[18] = -5;
    return {
      points: p,
      bar: { w: 0, b: 0 },
      borneOff: { w: 0, b: 0 }
    };
  }

  function initTavlaGame(containerId = 'panel-tavla') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="max-width:480px; margin:0 auto; padding:4px; text-align:center;">
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px; flex-wrap:wrap;">
          <select id="tavla-mode-select" style="flex:1; min-width:165px; padding:8px 10px; border-radius:10px; background:#0f172a; color:#fff; border:1px solid #38bdf8; font-weight:bold;">
            <option value="bot-easy">🤖 Bot - Kolay</option>
            <option value="bot-medium" selected>🤖 Bot - Orta</option>
            <option value="pvp">👥 Yan Yana 2 Kişilik</option>
            <option value="online">🌐 Online 1v1</option>
          </select>
          <button id="tavla-reset-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:8px 12px; border-radius:10px; font-weight:bold; cursor:pointer;">🔄 Yeni Oyun</button>
        </div>

        <div id="tavla-online-box" style="display:none; background:rgba(15,23,42,0.9); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:10px; margin-bottom:8px;">
          <button id="tavla-random-match" type="button" style="width:100%; background:linear-gradient(135deg,#f59e0b,#d97706); color:#fff; border:none; padding:9px; border-radius:9px; font-weight:800; font-size:0.9rem; cursor:pointer; margin-bottom:8px;">⚡ Rastgele Rakip Bul</button>
          <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap; margin-bottom:6px;">
            <button id="tavla-create-room" type="button" style="background:#0284c7; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">➕ Oda Kur</button>
            <input id="tavla-room-input" type="text" maxlength="4" placeholder="4 Haneli Kod" style="width:105px; padding:7px; border-radius:8px; border:1px solid #475569; background:#1e293b; color:#fff; text-align:center; font-weight:bold;">
            <button id="tavla-join-room" type="button" style="background:#10b981; color:#fff; border:none; padding:7px 11px; border-radius:8px; font-weight:bold; cursor:pointer;">🚪 Katıl</button>
          </div>
          <div id="tavla-online-status" style="font-size:0.83rem; color:#38bdf8; font-weight:bold;">Rastgele eşleşin veya oda kodu kullanın.</div>
        </div>

        <div id="tavla-status" style="font-size:0.96rem; font-weight:800; color:#facc15; margin-bottom:6px;">Sıra: ⚪ Beyaz — Zar Atın!</div>

        <!-- Zar & Kırık Taş / Toplanan Taş Şeridi -->
        <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; background:rgba(15,23,42,0.85); padding:7px 10px; border-radius:12px; border:1px solid rgba(255,255,255,0.12); margin-bottom:8px;">
          <div style="font-size:0.8rem; font-weight:700; color:#cbd5e1; text-align:left;">
            <div>⚪ Toplanan: <span id="tv-off-w" style="color:#4ade80;">0</span>/15</div>
            <div>⚫ Toplanan: <span id="tv-off-b" style="color:#f87171;">0</span>/15</div>
          </div>

             <div id="tavla-dice-area" style="display:flex; align-items:center; gap:6px;">
            <button id="tavla-roll-btn" type="button" style="background:linear-gradient(135deg,#eab308,#ca8a04); color:#0f172a; border:none; padding:8px 12px; border-radius:10px; font-weight:900; font-size:0.86rem; cursor:pointer; box-shadow:0 4px 12px rgba(234,179,8,0.4);">🎲 Zar At</button>
            <button id="tavla-undo-btn" type="button" style="display:none; background:#f97316; color:#fff; border:none; padding:8px 10px; border-radius:10px; font-weight:800; font-size:0.82rem; cursor:pointer;">↩️ Geri Al</button>
            <div id="tavla-dice-box" style="display:flex; gap:6px;"></div>
          </div>


          <button id="tavla-bearoff-btn" type="button" style="display:none; background:#10b981; color:#fff; border:none; padding:7px 10px; border-radius:9px; font-weight:800; font-size:0.8rem; cursor:pointer;">📥 Taş Topla</button>
        </div>

        <!-- Ahşap Tavla Tahtası -->
        <div id="tavla-board" style="width:100%; max-width:440px; margin:0 auto; background:#5c3317; border:5px solid #3e1f0d; border-radius:12px; padding:6px; box-shadow:0 12px 28px rgba(0,0,0,0.6); user-select:none; touch-action:manipulation;"></div>
      </div>
    `;

    const modeSel = document.getElementById('tavla-mode-select');
    modeSel.value = mode;
    modeSel.onchange = () => {
      mode = modeSel.value;
      document.getElementById('tavla-online-box').style.display = mode === 'online' ? 'block' : 'none';
      if (mode !== 'online' && onlineUnsub) {
        onlineUnsub();
        onlineUnsub = null;
        onlineRoomId = null;
      }
      resetTavlaGame();
    };

               let resetConfirmTimer = null;
    const resetBtn = document.getElementById('tavla-reset-btn');
    resetBtn.onclick = (e) => {
      e.preventDefault();
      e.stopPropagation();

      if (resetBtn.dataset.confirm !== '1') {
        resetBtn.dataset.confirm = '1';
        resetBtn.textContent = '✅ Onayla';
        resetBtn.style.background = '#dc2626';
        const stEl = document.getElementById('tavla-status');
        if (stEl) stEl.textContent = '⚠️ Sıfırlamak için 5 sn içinde "✅ Onayla" butonuna tekrar dokunun.';
        clearTimeout(resetConfirmTimer);
        resetConfirmTimer = setTimeout(() => {
          resetBtn.dataset.confirm = '0';
          resetBtn.textContent = '🔄 Yeni Oyun';
          resetBtn.style.background = '#22c55e';
          updateTavlaHud();
        }, 5000);
        return;
      }

      clearTimeout(resetConfirmTimer);
      resetBtn.dataset.confirm = '0';
      resetBtn.textContent = '🔄 Yeni Oyun';
      resetBtn.style.background = '#22c55e';
      if (mode === 'online' && onlineRoomId) resetOnlineTavlaRoom();
      else resetTavlaGame();
    };


    document.getElementById('tavla-roll-btn').onclick = onRollDiceClick;
    document.getElementById('tavla-undo-btn').onclick = onUndoTavlaTurn;
    document.getElementById('tavla-bearoff-btn').onclick = onBearOffClick;
    document.getElementById('tavla-random-match').onclick = findRandomTavlaMatch;
    document.getElementById('tavla-create-room').onclick = createOnlineTavlaRoom;
    document.getElementById('tavla-join-room').onclick = () => {
      const code = (document.getElementById('tavla-room-input').value || '').trim();
      if (code.length === 4) joinOnlineTavlaRoom(code);
    };

    resetTavlaGame();
  }

  function resetTavlaGame() {
    const st = createInitialTavlaState();
    points = st.points;
    bar = st.bar;
    borneOff = st.borneOff;
    turn = 'w';
    dice = [];
    rolledDice = [];
    selectedFrom = null;
    gameOver = false;
    renderTavlaBoard();
    updateTavlaHud();
  }

  function canBearOff(color) {
    if (bar[color] > 0) return false;
    if (color === 'w') {
      // Beyazın tüm pulları 0..5 evinde olmalı
      for (let i = 6; i < 24; i++) {
        if (points[i] > 0) return false;
      }
      return true;
    } else {
      // Siyahın tüm pulları 18..23 evinde olmalı
      for (let i = 0; i < 18; i++) {
        if (points[i] < 0) return false;
      }
      return true;
    }
  }

  function isPointOpenFor(idx, color) {
    if (idx < 0 || idx > 23) return false;
    const val = points[idx];
    if (color === 'w') return val >= -1; // Boş, kendi pulu veya rakibin tek açık pulu
    return val <= 1;
  }

  // Belirli bir zar değeriyle yapılabilecek tüm legal hamleleri döndürür
  function getMovesForDie(color, die) {
    const moves = [];
    // 1. Öncelik: Kırık taş (bar) varsa mutlaka önce o çıkmalı!
    if (bar[color] > 0) {
      const targetIdx = color === 'w' ? (24 - die) : (die - 1);
      if (isPointOpenFor(targetIdx, color)) {
        moves.push({ from: 'bar', to: targetIdx, die });
      }
      return moves;
    }

    const bearing = canBearOff(color);

    for (let i = 0; i < 24; i++) {
      const hasPiece = color === 'w' ? points[i] > 0 : points[i] < 0;
      if (!hasPiece) continue;

      const targetIdx = color === 'w' ? (i - die) : (i + die);

      if (targetIdx >= 0 && targetIdx <= 23) {
        if (isPointOpenFor(targetIdx, color)) {
          moves.push({ from: i, to: targetIdx, die });
        }
      } else if (bearing) {
        // Taş toplama kuralı: Tam zar veya en arkadaki taştan büyük zar
        if (color === 'w') {
          if (targetIdx === -1) {
            moves.push({ from: i, to: 'off', die });
          } else if (targetIdx < -1) {
            let hasHigher = false;
            for (let h = i + 1; h <= 5; h++) {
              if (points[h] > 0) { hasHigher = true; break; }
            }
            if (!hasHigher) moves.push({ from: i, to: 'off', die });
          }
        } else {
          if (targetIdx === 24) {
            moves.push({ from: i, to: 'off', die });
          } else if (targetIdx > 24) {
            let hasHigher = false;
            for (let h = 18; h < i; h++) {
              if (points[h] < 0) { hasHigher = true; break; }
            }
            if (!hasHigher) moves.push({ from: i, to: 'off', die });
          }
        }
      }
    }
    return moves;
  }

    function getAllLegalTavlaMoves(color) {
    const uniqueDice = Array.from(new Set(dice));
    const singleMoves = [];
    uniqueDice.forEach(d => {
      singleMoves.push(...getMovesForDie(color, d));
    });

    // Kırık taş (bar) varsa veya tek zar kaldıysa sadece tekli hamleler geçerlidir
    if (bar[color] > 0 || dice.length < 2) {
      return singleMoves;
    }

    const comboMoves = [];
    const seenTargets = new Set(singleMoves.map(m => `${m.from}->${m.to}`));

    // Aynı taşın ardışık zarlarla (2, 3 veya 4 adımlı) ulaşabileceği kombo hedefleri bul
    function exploreChain(originFrom, currentPos, remainingDice, stepsAcc) {
      if (remainingDice.length === 0 || currentPos === 'off') return;

      const triedDice = new Set();
      for (let i = 0; i < remainingDice.length; i++) {
        const d = remainingDice[i];
        if (triedDice.has(d)) continue;
        triedDice.add(d);

        // Mevcut konumdan d zarıyla tek adım simüle et
        const nextIdx = color === 'w' ? (currentPos - d) : (currentPos + d);
        let nextMove = null;

        if (nextIdx >= 0 && nextIdx <= 23) {
          if (isPointOpenFor(nextIdx, color)) {
            nextMove = { from: currentPos, to: nextIdx, die: d };
          }
        } else if (canBearOff(color)) {
          // Taş toplama kontrolü (ara adımlardan sonra ev içi oluştuysa)
          const allInHome = color === 'w'
            ? points.every((v, idx) => idx <= 5 || idx === originFrom || v <= 0) && originFrom <= 5
            : points.every((v, idx) => idx >= 18 || idx === originFrom || v >= 0) && originFrom >= 18;
          if (allInHome) {
            if ((color === 'w' && nextIdx === -1) || (color === 'b' && nextIdx === 24)) {
              nextMove = { from: currentPos, to: 'off', die: d };
            }
          }
        }

        if (nextMove) {
          const nextSteps = [...stepsAcc, nextMove];
          const key = `${originFrom}->${nextMove.to}`;
          if (!seenTargets.has(key)) {
            seenTargets.add(key);
            comboMoves.push({
              from: originFrom,
              to: nextMove.to,
              die: nextMove.die,
              steps: nextSteps
            });
          }
          const nextRem = remainingDice.slice();
          nextRem.splice(i, 1);
          exploreChain(originFrom, nextMove.to, nextRem, nextSteps);
        }
      }
    }

    singleMoves.forEach(firstMove => {
      if (firstMove.to === 'off') return;
      const rem = dice.slice();
      const idx = rem.indexOf(firstMove.die);
      if (idx !== -1) rem.splice(idx, 1);
      exploreChain(firstMove.from, firstMove.to, rem, [firstMove]);
    });

    return [...singleMoves, ...comboMoves];
  }


  function renderDiceBoxes() {
    const box = document.getElementById('tavla-dice-box');
    if (!box) return;
    box.innerHTML = '';

    rolledDice.forEach(val => {
      const used = !dice.includes(val);
      const el = document.createElement('div');
      el.style.cssText = `
        width:32px; height:32px; border-radius:7px;
        background:${used ? 'rgba(255,255,255,0.2)' : '#ffffff'};
        color:${used ? '#94a3b8' : '#0f172a'};
        font-weight:900; font-size:1.05rem;
        display:flex; align-items:center; justify-content:center;
        box-shadow:0 3px 6px rgba(0,0,0,0.4); border:1.5px solid #cbd5e1;
      `;
      el.textContent = String(val);
      box.appendChild(el);
    });
  }

      function renderTavlaBoard() {
    const boardEl = document.getElementById('tavla-board');
    if (!boardEl) return;

    const legalMoves = dice.length > 0 ? getAllLegalTavlaMoves(turn) : [];
    const movableFromSet = new Set(legalMoves.map(m => m.from));
    const validTargets = selectedFrom !== null
      ? legalMoves.filter(m => m.from === selectedFrom).map(m => m.to)
      : [];

    // Seçili taş dışarı toplanabiliyorsa Taş Topla butonunu öne çıkar
    const bearBtn = document.getElementById('tavla-bearoff-btn');
    if (bearBtn && bearBtn.style.display !== 'none') {
      if (validTargets.includes('off')) {
        bearBtn.style.boxShadow = '0 0 14px #4ade80';
        bearBtn.style.border = '2px solid #fde047';
      } else {
        bearBtn.style.boxShadow = 'none';
        bearBtn.style.border = 'none';
      }
    }

    const topLeft = new Array(12, 13, 14, 15, 16, 17);
    const topRight = new Array(18, 19, 20, 21, 22, 23);
    const botLeft = new Array(11, 10, 9, 8, 7, 6);
    const botRight = new Array(5, 4, 3, 2, 1, 0);


    function renderPointCol(idx, isTop) {
      const val = points[idx];
      const count = Math.abs(val);
      const isW = val > 0;
      const isDarkTri = idx % 2 === 0;
      const isSel = selectedFrom === idx;
      const isDest = validTargets.includes(idx);
      const isHitTarget = isDest && count === 1 && ((turn === 'w' && val === -1) || (turn === 'b' && val === 1));
      const isMovable = selectedFrom === null && movableFromSet.has(idx);

      let bgCol = isDarkTri ? '#9a3412' : '#fde68a';
      let borderStyle = '1px solid rgba(0,0,0,0.22)';
      if (isSel) {
        bgCol = '#0284c7';
        borderStyle = '2px solid #38bdf8';
      } else if (isHitTarget) {
        bgCol = '#dc2626';
        borderStyle = '2px solid #fde047';
      } else if (isDest) {
        bgCol = '#16a34a';
        borderStyle = '2px solid #86efac';
      }

                 let checkersHtml = '';
      const showCount = Math.min(count, 5);
      for (let k = 0; k < showCount; k++) {
        const isTopChecker = k === showCount - 1;

        // Beyaz: Fildişi/krem tonlu | Siyah: Derin antrasit/siyah tonlu
        const checkerBg = isW
          ? 'radial-gradient(circle at 35% 30%, #ffffff 0%, #fef3c7 65%, #f59e0b 100%)'
          : 'radial-gradient(circle at 35% 30%, #334155 0%, #1e293b 55%, #090d16 100%)';

        // Dış kenarlık artık zıt renk değil, kendi renginin doğal tonu
        const checkerBorder = (isTopChecker && isMovable)
          ? '#38bdf8'
          : (isW ? '#b45309' : '#64748b');

        // İç kabartma halkası (Satranç taşı derinliği)
        const innerRing = isW
          ? 'inset 0 0 0 2px rgba(255, 255, 255, 0.85), inset 0 0 0 3.5px rgba(180, 83, 9, 0.35)'
          : 'inset 0 0 0 2px rgba(148, 163, 184, 0.25), inset 0 0 0 3.5px rgba(0, 0, 0, 0.65)';

        const checkerGlow = (isTopChecker && isMovable)
          ? `0 0 9px 2px #38bdf8, 0 2px 4px rgba(0,0,0,0.75), ${innerRing}`
          : `0 2px 4px rgba(0,0,0,0.75), ${innerRing}`;

        const label = (isTopChecker && count > 5) ? count : '';
        checkersHtml += `<div style="width:84%; max-width:24px; aspect-ratio:1/1; border-radius:50%; background:${checkerBg}; border:2px solid ${checkerBorder}; box-shadow:${checkerGlow}; font-size:10px; font-weight:900; color:${isW ? '#78350f' : '#facc15'}; display:flex; align-items:center; justify-content:center; flex-shrink:0; margin:${isTop ? '0 0 -4px 0' : '-4px 0 0 0'};">${label}</div>`;
      }


      let targetIndicator = '';
      if (isHitTarget) {
        targetIndicator = '<div style="font-size:13px; margin:auto; filter:drop-shadow(0 1px 2px #000);">💥</div>';
      } else if (isDest && count === 0) {
        targetIndicator = '<div style="width:11px; height:11px; border-radius:50%; background:#fff; box-shadow:0 0 6px #fff; margin:auto;"></div>';
      } else if (isDest && count > 0) {
        targetIndicator = '<div style="width:9px; height:9px; border-radius:50%; background:#86efac; margin:auto;"></div>';
      }

      return `
        <div data-point="${idx}" style="
          width:100%; min-width:0; height:128px; background:${bgCol};
          border-radius:${isTop ? '0 0 11px 11px' : '11px 11px 0 0'};
          display:flex; flex-direction:${isTop ? 'column' : 'column-reverse'};
          align-items:center; padding:3px 0; cursor:pointer; position:relative;
          border:${borderStyle}; overflow:hidden;
        ">
          ${checkersHtml}
          ${targetIndicator}
        </div>
      `;
    }

    const barSelW = selectedFrom === 'bar' && turn === 'w';
    const barSelB = selectedFrom === 'bar' && turn === 'b';
    const barMovableW = selectedFrom === null && turn === 'w' && movableFromSet.has('bar');
    const barMovableB = selectedFrom === null && turn === 'b' && movableFromSet.has('bar');

    boardEl.innerHTML = `
      <div style="display:grid; grid-template-columns: minmax(0, 1fr) 28px minmax(0, 1fr); gap:4px; align-items:stretch;">
        <!-- Sol Saha -->
        <div style="min-width:0; display:flex; flex-direction:column; gap:10px; background:#d97706; padding:4px; border-radius:8px;">
          <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:2px;">${topLeft.map(i => renderPointCol(i, true)).join('')}</div>
          <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:2px;">${botLeft.map(i => renderPointCol(i, false)).join('')}</div>
        </div>

      <!-- Orta Bar (Kırık Taşlar) -->
        <div id="tavla-bar-col" style="width:28px; background:#3e1f0d; border-radius:6px; display:flex; flex-direction:column; justify-content:space-around; align-items:center; padding:6px 2px; cursor:pointer;">
          <!-- Siyah Kırık Taşlar (bar.b) -->
          <div style="text-align:center;">
            ${bar.b > 0 ? `<div style="width:22px; height:22px; border-radius:50%; background:radial-gradient(circle at 35% 30%, #334155 0%, #1e293b 55%, #090d16 100%); border:2px solid ${barSelB ? '#38bdf8' : (barMovableB ? '#facc15' : '#64748b')}; box-shadow:${barMovableB ? '0 0 8px #facc15' : '0 2px 4px rgba(0,0,0,0.85), inset 0 0 0 2px rgba(148,163,184,0.25)'}; color:#facc15; font-size:11px; font-weight:900; display:flex; align-items:center; justify-content:center;">${bar.b}</div>` : ''}
          </div>

          <div style="font-size:9px; color:#d97706; font-weight:800;">BAR</div>

          <!-- Beyaz Kırık Taşlar (bar.w) -->
          <div style="text-align:center;">
            ${bar.w > 0 ? `<div style="width:22px; height:22px; border-radius:50%; background:radial-gradient(circle at 35% 30%, #ffffff 0%, #fef3c7 65%, #f59e0b 100%); border:2px solid ${barSelW ? '#38bdf8' : (barMovableW ? '#facc15' : '#b45309')}; box-shadow:${barMovableW ? '0 0 8px #facc15' : '0 2px 4px rgba(0,0,0,0.75), inset 0 0 0 2px rgba(255,255,255,0.85)'}; color:#78350f; font-size:11px; font-weight:900; display:flex; align-items:center; justify-content:center;">${bar.w}</div>` : ''}
          </div>
        </div>


        <!-- Sağ Saha (Evler) -->
        <div style="min-width:0; display:flex; flex-direction:column; gap:10px; background:#d97706; padding:4px; border-radius:8px;">
          <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:2px;">${topRight.map(i => renderPointCol(i, true)).join('')}</div>
          <div style="display:grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap:2px;">${botRight.map(i => renderPointCol(i, false)).join('')}</div>
        </div>
      </div>
    `;

    boardEl.querySelectorAll('[data-point]').forEach(el => {
      el.onclick = () => onTavlaPointClick(parseInt(el.dataset.point, 10));
    });
    const barEl = document.getElementById('tavla-bar-col');
    if (barEl) barEl.onclick = onTavlaBarClick;
  }


  function showTavlaEndModal(type, title, subtitle) {
    const old = document.getElementById('tavla-end-modal');
    if (old) old.remove();

    const isWin = type === 'win';
    const borderColor = isWin ? '#4ade80' : '#f87171';
    const icon = isWin ? '🏆' : '💔';

    const modal = document.createElement('div');
    modal.id = 'tavla-end-modal';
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
          <button id="tavla-modal-new" type="button" style="flex:1; padding:11px; border-radius:11px; border:none; background:#22c55e; color:#fff; font-weight:800; cursor:pointer;">🔄 Yeni Oyun</button>
          <button id="tavla-modal-close" type="button" style="flex:1; padding:11px; border-radius:11px; border:1px solid rgba(255,255,255,0.2); background:#334155; color:#e2e8f0; font-weight:800; cursor:pointer;">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('tavla-modal-close').onclick = () => modal.remove();
    document.getElementById('tavla-modal-new').onclick = () => {
      modal.remove();
      if (mode === 'online' && onlineRoomId) resetOnlineTavlaRoom();
      else resetTavlaGame();
    };
  }

  function updateTavlaHud() {
    const offW = document.getElementById('tv-off-w');
    const offB = document.getElementById('tv-off-b');
    if (offW) offW.textContent = String(borneOff.w);
    if (offB) offB.textContent = String(borneOff.b);

    renderDiceBoxes();

    const rollBtn = document.getElementById('tavla-roll-btn');
    const bearBtn = document.getElementById('tavla-bearoff-btn');
    const st = document.getElementById('tavla-status');

    if (borneOff.w >= 15 || borneOff.b >= 15) {
      gameOver = true;
      const winColor = borneOff.w >= 15 ? 'w' : 'b';
      const isMars = (winColor === 'w' && borneOff.b === 0) || (winColor === 'b' && borneOff.w === 0);
      const marsText = isMars ? ' (MARS!)' : '';
      const winLabel = winColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah';

      if (st) {
        st.textContent = `🏆 ${winLabel} Kazandı${marsText}!`;
        st.style.color = '#4ade80';
      }

      let type = 'win', title = `🏆 Tebrikler, Kazandınız${marsText}!`, sub = `${winLabel} 15 pulu toplayarak oyunu kazandı!`;
      if (mode.startsWith('bot')) {
        if (winColor === 'w') {
          const pts = isMars ? 150 : 100;
          sub = `Bot'u mağlup ettiniz! (+${pts} Puan)`;
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(pts);
        } else {
          type = 'lose'; title = `💔 Kaybettiniz${marsText}`; sub = 'Rakip tüm pullarını topladı.';
          if (window.OyunEfekt) window.OyunEfekt.hata();
        }
      } else if (mode === 'online') {
        if (winColor === myColor) {
          const pts = isMars ? 150 : 100;
          sub = `Online rakibinizi yendiniz! (+${pts} Puan)`;
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(pts);
        } else {
          type = 'lose'; title = `💔 Oyunu Kaybettiniz${marsText}`; sub = 'Rakibiniz tüm pullarını topladı.';
          if (window.OyunEfekt) window.OyunEfekt.hata();
        }
      }
      setTimeout(() => showTavlaEndModal(type, title, sub), 300);
      return;
    }

        const myTurn = mode === 'online' ? (turn === myColor) : (!mode.startsWith('bot') || turn === 'w');
    if (rollBtn) {
      rollBtn.style.display = (dice.length === 0 && myTurn) ? 'inline-block' : 'none';
    }

    const undoBtn = document.getElementById('tavla-undo-btn');
    if (undoBtn) {
      const canUndo = !gameOver && turnSnapshot && turnSnapshot.turn === turn && dice.length > 0 && dice.length < turnSnapshot.dice.length && myTurn;
      undoBtn.style.display = canUndo ? 'inline-block' : 'none';
    }

    const legalMoves = dice.length > 0 ? getAllLegalTavlaMoves(turn) : [];
    const canOffSelected = selectedFrom !== null && legalMoves.some(m => m.from === selectedFrom && m.to === 'off');
    if (bearBtn) {
      bearBtn.style.display = (canOffSelected && myTurn) ? 'inline-block' : 'none';
    }


    if (st) {
      const turnLabel = turn === 'w' ? '⚪ Beyaz' : '⚫ Siyah';
      if (dice.length === 0) {
        st.textContent = myTurn ? `Sıra: ${turnLabel} — Zar Atın!` : `⏳ Rakibin Zar Atması Bekleniyor...`;
      } else {
        const barWarn = bar[turn] > 0 ? ' (Kırık Taşı Çıkarın!)' : '';
        st.textContent = myTurn ? `Sıra: ${turnLabel} — Kalan Zar: [${dice.join(', ')}]${barWarn}` : `⏳ Rakip Oynuyor...`;
      }
    }
  }
    async function onRollDiceClick() {
    if (gameOver || dice.length > 0) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;

    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    rolledDice = [d1, d2];
    dice = (d1 === d2) ? [d1, d1, d1, d1] : [d1, d2];

    turnSnapshot = {
      points: points.slice(),
      bar: { w: bar.w, b: bar.b },
      borneOff: { w: borneOff.w, b: borneOff.b },
      dice: dice.slice(),
      turn: turn
    };

    if (window.OyunEfekt) window.OyunEfekt.tikla();
    if (bar[turn] > 0) selectedFrom = 'bar';

    await checkTurnSkipOrSync();
  }

  async function onUndoTavlaTurn() {
    if (gameOver || !turnSnapshot || turnSnapshot.turn !== turn) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;
    if (dice.length === turnSnapshot.dice.length) return;

    points = turnSnapshot.points.slice();
    bar = { w: turnSnapshot.bar.w, b: turnSnapshot.bar.b };
    borneOff = { w: turnSnapshot.borneOff.w, b: turnSnapshot.borneOff.b };
    dice = turnSnapshot.dice.slice();
    selectedFrom = bar[turn] > 0 ? 'bar' : null;

    if (window.OyunEfekt) window.OyunEfekt.tikla();
    if (mode === 'online') await syncOnlineTavlaState();
    renderTavlaBoard();
    updateTavlaHud();
  }


  async function checkTurnSkipOrSync() {
    const legal = getAllLegalTavlaMoves(turn);
    if (dice.length > 0 && legal.length === 0) {
      const st = document.getElementById('tavla-status');
      if (st) st.textContent = `⚠️ ${turn === 'w' ? '⚪ Beyaz' : '⚫ Siyah'} için hamle yok, sıra geçiyor!`;
      renderTavlaBoard();
      renderDiceBoxes();
      setTimeout(async () => {
        dice = [];
        rolledDice = [];
        selectedFrom = null;
        turn = turn === 'w' ? 'b' : 'w';
        if (mode === 'online') await syncOnlineTavlaState();
        renderTavlaBoard();
        updateTavlaHud();
        if (!gameOver && mode.startsWith('bot') && turn === 'b') {
          setTimeout(playTavlaBotTurn, 500);
        }
      }, 950);
      return;
    }

    if (mode === 'online') await syncOnlineTavlaState();
    renderTavlaBoard();
    updateTavlaHud();
  }

  function onTavlaBarClick() {
    if (gameOver || dice.length === 0) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;
    if (bar[turn] > 0) {
      selectedFrom = selectedFrom === 'bar' ? null : 'bar';
      renderTavlaBoard();
      updateTavlaHud();
    }
  }

  async function onTavlaPointClick(idx) {
    if (gameOver || dice.length === 0) return;
    if (mode.startsWith('bot') && turn !== 'w') return;
    if (mode === 'online' && (!onlineRoomId || turn !== myColor)) return;

    const legal = getAllLegalTavlaMoves(turn);

    if (selectedFrom !== null) {
      const move = legal.find(m => m.from === selectedFrom && m.to === idx);
      if (move) {
        await executeTavlaMove(move);
        return;
      }
      if (selectedFrom === idx) {
        selectedFrom = null;
        renderTavlaBoard();
        updateTavlaHud();
        return;
      }
    }

    const hasOwn = turn === 'w' ? points[idx] > 0 : points[idx] < 0;
    if (hasOwn && bar[turn] === 0) {
      const canMoveFromHere = legal.some(m => m.from === idx);
      if (canMoveFromHere) {
        selectedFrom = idx;
        if (window.OyunEfekt) window.OyunEfekt.tikla();
        renderTavlaBoard();
        updateTavlaHud();
      }
    }
  }

  async function onBearOffClick() {
    if (selectedFrom === null || dice.length === 0) return;
    const legal = getAllLegalTavlaMoves(turn);
    const offMove = legal.find(m => m.from === selectedFrom && m.to === 'off');
    if (offMove) await executeTavlaMove(offMove);
  }

      async function executeTavlaMove(move) {
    const stepList = Array.isArray(move.steps) && move.steps.length > 0 ? move.steps : [move];

    for (const step of stepList) {
      if (step.from === 'bar') {
        bar[turn]--;
      } else {
        points[step.from] += (turn === 'w' ? -1 : 1);
      }

      if (step.to === 'off') {
        borneOff[turn]++;
        if (window.OyunEfekt) window.OyunEfekt.basari();
      } else {
        const targetVal = points[step.to];
        if (turn === 'w' && targetVal === -1) {
          points[step.to] = 1;
          bar.b++;
          if (window.OyunEfekt) window.OyunEfekt.basari();
        } else if (turn === 'b' && targetVal === 1) {
          points[step.to] = -1;
          bar.w++;
          if (window.OyunEfekt) window.OyunEfekt.basari();
        } else {
          points[step.to] += (turn === 'w' ? 1 : -1);
          if (window.OyunEfekt) window.OyunEfekt.tikla();
        }
      }

      const dieIdx = dice.indexOf(step.die);
      if (dieIdx !== -1) dice.splice(dieIdx, 1);
    }

    selectedFrom = bar[turn] > 0 ? 'bar' : null;

    if (borneOff[turn] >= 15) {
      dice = [];
      turnSnapshot = null;
      if (mode === 'online') await syncOnlineTavlaState();
      renderTavlaBoard();
      updateTavlaHud();
      return;
    }

    if (dice.length === 0) {
      rolledDice = [];
      turnSnapshot = null;
      turn = turn === 'w' ? 'b' : 'w';
      if (mode === 'online') await syncOnlineTavlaState();
      renderTavlaBoard();
      updateTavlaHud();
      if (!gameOver && mode.startsWith('bot') && turn === 'b') {
        setTimeout(playTavlaBotTurn, 550);
      }
    } else {
      await checkTurnSkipOrSync();
    }
  }

  function playTavlaBotTurn() {
    if (gameOver || turn !== 'b') return;
    const d1 = Math.floor(Math.random() * 6) + 1;
    const d2 = Math.floor(Math.random() * 6) + 1;
    rolledDice = [d1, d2];
    dice = (d1 === d2) ? [d1, d1, d1, d1] : [d1, d2];
    renderTavlaBoard();
    updateTavlaHud();

    function stepBot() {
      if (gameOver || turn !== 'b' || dice.length === 0) return;
      const legal = getAllLegalTavlaMoves('b');
      if (legal.length === 0) {
        dice = [];
        rolledDice = [];
        turn = 'w';
        renderTavlaBoard();
        updateTavlaHud();
        return;
      }

      let chosen = legal[Math.floor(Math.random() * legal.length)];
      if (mode === 'bot-medium') {
        const offMove = legal.find(m => m.to === 'off');
        const hitMove = legal.find(m => typeof m.to === 'number' && points[m.to] === 1);
        const makeGate = legal.find(m => typeof m.to === 'number' && points[m.to] === -1);
        if (offMove) chosen = offMove;
        else if (hitMove) chosen = hitMove;
        else if (makeGate) chosen = makeGate;
      }

      if (chosen.from === 'bar') bar.b--;
      else points[chosen.from] += 1;

      if (chosen.to === 'off') {
        borneOff.b++;
      } else if (points[chosen.to] === 1) {
        points[chosen.to] = -1;
        bar.w++;
      } else {
        points[chosen.to] -= 1;
      }

      const dIdx = dice.indexOf(chosen.die);
      if (dIdx !== -1) dice.splice(dIdx, 1);

      if (borneOff.b >= 15 || dice.length === 0) {
        dice = [];
        rolledDice = [];
        if (borneOff.b < 15) turn = 'w';
        renderTavlaBoard();
        updateTavlaHud();
      } else {
        renderTavlaBoard();
        updateTavlaHud();
        setTimeout(stepBot, 450);
      }
    }

    setTimeout(stepBot, 550);
  }
// ==================== ONLINE 1v1 (FIREBASE: tavla_rooms) ====================
  const ONLINE_TAVLA_TURN_SEC = 45;
  let onlineTavlaTimer = null;

  function stopOnlineTavlaTimer() {
    if (onlineTavlaTimer) {
      clearInterval(onlineTavlaTimer);
      onlineTavlaTimer = null;
    }
  }

  function startOnlineTavlaTimer(turnStartedAt, activeTurn, roomStatus) {
    stopOnlineTavlaTimer();
    if (mode !== 'online' || roomStatus !== 'playing' || gameOver) return;

    const tick = () => {
      if (mode !== 'online' || gameOver) {
        stopOnlineTavlaTimer();
        return;
      }
      const elapsed = Math.floor((Date.now() - turnStartedAt) / 1000);
      const left = Math.max(0, ONLINE_TAVLA_TURN_SEC - elapsed);

      const st = document.getElementById('tavla-status');
      if (st) {
        const isMyTurn = activeTurn === myColor;
        const baseText = isMyTurn
          ? `Sıra: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'} (Siz)`
          : `⏳ Rakibin Hamlesi Bekleniyor...`;
        const timerColor = left <= 10 ? '#f87171' : '#38bdf8';
        st.innerHTML = `${baseText} <span style="margin-left:8px; padding:2px 8px; border-radius:8px; background:rgba(15,23,42,0.9); border:1px solid ${timerColor}; color:${timerColor}; font-size:0.86rem;">⏱️ ${left}s</span>`;
      }

      if (left <= 0) {
        stopOnlineTavlaTimer();
        gameOver = true;
        const iLostOnTime = (activeTurn === myColor);
        if (iLostOnTime) {
          if (window.OyunEfekt) window.OyunEfekt.hata();
          showTavlaEndModal('lose', '⌛ Süreniz Doldu!', '45 saniye içinde zar atıp hamlenizi tamamlamadığınız için oyunu hükmen kaybettiniz.');
        } else {
          if (window.OyunEfekt) window.OyunEfekt.basari();
          if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(120);
          showTavlaEndModal('win', '🏆 Rakibin Süresi Doldu!', 'Rakibiniz 45 saniye içinde hamle yapmadı. Hükmen kazandınız! (+120 Puan)');
        }
      }
    };

    tick();
    onlineTavlaTimer = setInterval(tick, 500);
  }

  async function findRandomTavlaMatch() {
    const ok = await ensureFirebase();
    const st = document.getElementById('tavla-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineTavlaTimer();

    st.textContent = '🔍 Rakip aranıyor...';
    const { collection, query, where, getDocs, doc, setDoc, updateDoc } = firestoreFns;
    try {
      const q = query(collection(db, 'tavla_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let joinedCode = null;
      snap.forEach(d => {
        const data = d.data();
        if (!joinedCode && data.hostUid !== myUid && (Date.now() - (data.createdAt || 0) < 120000)) joinedCode = d.id;
      });

      if (joinedCode) {
        onlineRoomId = joinedCode; myColor = 'b';
        await updateDoc(doc(db, 'tavla_rooms', joinedCode), { status: 'playing', guestUid: myUid, turnStartedAt: Date.now() });
        st.textContent = `⚡ Rakip Bulundu! (Oda: ${joinedCode} • Siz: ⚫ Siyah)`;
        listenOnlineTavlaRoom(joinedCode);
      } else {
        const code = 'T' + String(Math.floor(100 + Math.random() * 900));
        onlineRoomId = code; myColor = 'w';
        const init = createInitialTavlaState();
        await setDoc(doc(db, 'tavla_rooms', code), {
          stateJson: JSON.stringify(init), turn: 'w', dice: [], rolledDice: [],
          status: 'waiting', isPublic: true, hostUid: myUid, turnStartedAt: Date.now(), createdAt: Date.now()
        });
        st.textContent = '⏳ Açık lobi kuruldu, rastgele rakip bekleniyor...';
        listenOnlineTavlaRoom(code);
      }
    } catch (e) { st.textContent = '⚠️ Eşleşme hatası, oda kodu kullanın.'; }
  }

  async function createOnlineTavlaRoom() {
    const ok = await ensureFirebase();
    const st = document.getElementById('tavla-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineTavlaTimer();

    const code = String(Math.floor(1000 + Math.random() * 9000));
    onlineRoomId = code; myColor = 'w';
    const init = createInitialTavlaState();
    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'tavla_rooms', code), {
      stateJson: JSON.stringify(init), turn: 'w', dice: [], rolledDice: [],
      status: 'waiting', isPublic: false, hostUid: myUid, turnStartedAt: Date.now(), createdAt: Date.now()
    });
    st.innerHTML = `🔑 Oda Kodu: <span style="font-size:1.1rem; color:#4ade80;">${code}</span> (Rakip bekleniyor...)`;
    listenOnlineTavlaRoom(code);
  }

  async function joinOnlineTavlaRoom(code) {
    const ok = await ensureFirebase();
    const st = document.getElementById('tavla-online-status');
    if (!ok) { st.textContent = '⚠️ Online bağlantı kurulamadı.'; return; }
    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'tavla_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { st.textContent = '❌ Oda bulunamadı!'; return; }
    if (onlineUnsub) onlineUnsub();
    stopOnlineTavlaTimer();

    onlineRoomId = code; myColor = 'b';
    await updateDoc(ref, { status: 'playing', guestUid: myUid, turnStartedAt: Date.now() });
    st.textContent = '🟢 Odaya Katıldınız! (Siz: ⚫ Siyah)';
    listenOnlineTavlaRoom(code);
  }

  function listenOnlineTavlaRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    onlineUnsub = onSnapshot(doc(db, 'tavla_rooms', code), (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      const st = document.getElementById('tavla-online-status');
      if (data.status === 'playing' && st) st.textContent = `🟢 Online Tavla Aktif! (Siz: ${myColor === 'w' ? '⚪ Beyaz' : '⚫ Siyah'})`;
      if (data.stateJson) {
        const parsed = JSON.parse(data.stateJson);
        points = parsed.points;
        bar = parsed.bar;
        borneOff = parsed.borneOff;
      }
      turn = data.turn || 'w';
      dice = data.dice || [];
      rolledDice = data.rolledDice || [];
      selectedFrom = null;
      gameOver = false;
      renderTavlaBoard();
      updateTavlaHud();

      if (data.status === 'playing' && !gameOver) {
        const startedAt = typeof data.turnStartedAt === 'number' ? data.turnStartedAt : Date.now();
        startOnlineTavlaTimer(startedAt, turn, data.status);
      } else {
        stopOnlineTavlaTimer();
      }
    });
  }

  async function syncOnlineTavlaState() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineTavlaTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'tavla_rooms', onlineRoomId), {
      stateJson: JSON.stringify({ points, bar, borneOff }),
      turn,
      dice,
      rolledDice,
      turnStartedAt: Date.now()
    });
  }

  async function resetOnlineTavlaRoom() {
    if (!db || !firestoreFns || !onlineRoomId) return;
    stopOnlineTavlaTimer();
    const { doc, updateDoc } = firestoreFns;
    await updateDoc(doc(db, 'tavla_rooms', onlineRoomId), {
      stateJson: JSON.stringify(createInitialTavlaState()),
      turn: 'w',
      dice: [],
      rolledDice: [],
      turnStartedAt: Date.now()
    });
  }

  window.initTavlaGame = initTavlaGame;
})();

