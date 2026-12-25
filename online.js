// ==================== BRAINBOX ONLINE 1v1 KARŞILAŞMA MOTORU ====================
(async function initOnlineMultiplayer() {
  const proto = "https" + "://";
  const host = "www." + "gstatic.com";
  const base = proto + host + "/firebasejs/10.12.2/";

  const { initializeApp, getApps } = await import(base + "firebase-app.js");
  const {
    getFirestore,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    onSnapshot,
    collection,
    query,
    where,
    limit,
    getDocs,
    deleteDoc
  } = await import(base + "firebase-firestore.js");

  const firebaseConfig = {
    apiKey: "AIzaSyDt-h4gIJxAqV4D64tVwjpIDVxaG04Udbw",
    authDomain: "brainbox-e6a17" + ".firebaseapp.com",
    projectId: "brainbox-e6a17",
    storageBucket: "brainbox-e6a17" + ".firebasestorage.app",
    messagingSenderId: "613154470151",
    appId: "1:613154470151:web:cef7b50b6194c44c6c6da2"
  };

  const app = getApps().length ? getApps()[0] : initializeApp(firebaseConfig);
  const db = getFirestore(app);

  const myUid = localStorage.getItem('bb_player_uid') || ('user_' + Date.now());
  let currentRoomId = null;
  let myRole = null; // 'host' (1. Oyuncu) veya 'guest' (2. Oyuncu)
  let roomUnsub = null;
  let lastHandledFlipCount = 0;

  function getMyName() {
    return (localStorage.getItem('zeka_oyuncu_adi') || document.getElementById('p1Name')?.value || 'Oyuncu').trim();
  }

  // Online Lobby Arayüzünü Ekle
  function injectOnlineLobby() {
    const modeSelect = document.getElementById('modeSelect');
    if (!modeSelect) return;

    if (!modeSelect.querySelector('option[value="online"]')) {
      const opt = document.createElement('option');
      opt.value = 'online';
      opt.textContent = '🌐 Online 1v1 (Canlı)';
      modeSelect.appendChild(opt);
    }

    if (document.getElementById('onlineLobbyBox')) return;
    const statusPanel = document.querySelector('.status-panel');
    if (!statusPanel) return;

    const lobby = document.createElement('div');
    lobby.id = 'onlineLobbyBox';
      lobby.style.cssText =
      'display:none;order:4;width:100%;max-width:560px;background:#1e293b;' +
      'border:1px solid #38bdf8;border-radius:12px;padding:7px 9px;' +
      'margin:0 auto 10px;text-align:center;';
    lobby.innerHTML = `
      <div id="onlineLobbyControls" style="display:flex;gap:6px;justify-content:center;align-items:center;flex-wrap:nowrap;">
        <button type="button" id="btnQuickMatch" style="background:#22c55e;color:#0f172a;border:none;padding:6px 9px;border-radius:8px;font-weight:800;font-size:0.75rem;white-space:nowrap;cursor:pointer;">⚡ Eşleş</button>
        <button type="button" id="btnCreateRoom" style="background:#38bdf8;color:#0f172a;border:none;padding:6px 9px;border-radius:8px;font-weight:800;font-size:0.75rem;white-space:nowrap;cursor:pointer;">🔑 Kur</button>
        <input type="text" id="joinRoomInput" placeholder="Kod" maxlength="6" style="background:#0f172a;color:#fff;border:1px solid #475569;padding:6px;border-radius:8px;width:68px;text-align:center;font-size:0.75rem;font-weight:700;" />
        <button type="button" id="btnJoinRoom" style="background:#f59e0b;color:#0f172a;border:none;padding:6px 9px;border-radius:8px;font-weight:800;font-size:0.75rem;white-space:nowrap;cursor:pointer;">🚪 Katıl</button>
      </div>
      <div id="onlineRoomStatus" style="margin-top:5px;font-size:0.74rem;color:#fde047;font-weight:600;"></div>
    `;

    statusPanel.parentNode.insertBefore(lobby, statusPanel);

    document.getElementById('btnQuickMatch').onclick = quickMatch;
    document.getElementById('btnCreateRoom').onclick = () => createRoom(false);
    document.getElementById('btnJoinRoom').onclick = () => {
      const code = document.getElementById('joinRoomInput').value.trim();
      if (code) joinRoomById(code);
    };

    modeSelect.addEventListener('change', () => {
      const isOnline = modeSelect.value === 'online';
      lobby.style.display = isOnline ? 'block' : 'none';
      if (!isOnline) leaveRoom();
    });
  }
  function setStatus(msg) {
    const el = document.getElementById('onlineRoomStatus');
    if (el) el.innerHTML = msg;
  }

  async function leaveRoom() {
    if (roomUnsub) {
      roomUnsub();
      roomUnsub = null;
    }
    if (currentRoomId && myRole === 'host') {
      try { await deleteDoc(doc(db, "online_rooms", currentRoomId)); } catch (e) {}
    }
    currentRoomId = null;
    myRole = null;
    window._isOnlineMatchActive = false;
    setStatus('');
  }

  async function quickMatch() {
    setStatus('⏳ Açık rakip aranıyor...');
    try {
      const theme = document.getElementById('themeSelect')?.value || 'flags';
      const cardCount = parseInt(document.getElementById('cardCountSelect')?.value || '16', 10);
      const q = query(
        collection(db, "online_rooms"),
        where("status", "==", "waiting"),
        where("isPublic", "==", true),
        limit(10)
      );
      const snap = await getDocs(q);
      let foundId = null;
      snap.forEach(d => {
        const data = d.data();
        if (data.hostUid !== myUid && (Date.now() - data.createdAt < 180000)) {
          foundId = d.id;
        }
      });

      if (foundId) {
        await joinRoomById(foundId);
      } else {
        await createRoom(true);
      }
    } catch (e) {
      setStatus('⚠️ Bağlantı hatası: ' + e.message);
    }
  }

  async function createRoom(isPublic) {
    await leaveRoom();
    const roomId = String(Math.floor(1000 + Math.random() * 9000));
    const theme = document.getElementById('themeSelect')?.value || 'flags';
    const cardCount = parseInt(document.getElementById('cardCountSelect')?.value || '16', 10);

    // Oyun tahtasını başlat ve üretilen kart dizilimini al
    if (typeof window.initGame === 'function') window.initGame();
    const deckData = (window._currentCardsSnapshot || []).map(c => ({
      pairId: c.pairId, type: c.type, code: c.code || '', name: c.name || '', emoji: c.emoji || ''
    }));

    currentRoomId = roomId;
    myRole = 'host';
    lastHandledFlipCount = 0;

    await setDoc(doc(db, "online_rooms", roomId), {
      status: 'waiting',
      isPublic: isPublic,
      theme: theme,
      cardCount: cardCount,
      hostUid: myUid,
      hostName: getMyName(),
      guestUid: '',
      guestName: '',
      turn: 1,
      deck: deckData,
      flips: [],
      createdAt: Date.now()
    });

    setStatus(isPublic
      ? `📡 Rakip bekleniyor... (Oda Kodu: <strong style="color:#38bdf8;font-size:1.1rem;">${roomId}</strong>)`
      : `🔑 Oda Kuruldu! Arkadaşına bu kodu gönder: <strong style="color:#38bdf8;font-size:1.2rem;">${roomId}</strong>`
    );

    listenToRoom(roomId);
  }

  async function joinRoomById(roomId) {
    await leaveRoom();
    const ref = doc(db, "online_rooms", roomId);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      setStatus('❌ Bu oda kodu bulunamadı!');
      return;
    }
    const data = snap.data();
    if (data.status !== 'waiting') {
      setStatus('⚠️ Bu oda dolu veya oyun başlamış.');
      return;
    }

    currentRoomId = roomId;
    myRole = 'guest';
    lastHandledFlipCount = 0;

    await updateDoc(ref, {
      status: 'playing',
      guestUid: myUid,
      guestName: getMyName()
    });

    listenToRoom(roomId);
  }
  function listenToRoom(roomId) {
    const ref = doc(db, "online_rooms", roomId);
    roomUnsub = onSnapshot(ref, (snap) => {
      if (!snap.exists()) {
        setStatus('⚠️ Rakip odadan ayrıldı veya oda kapandı.');
        window._isOnlineMatchActive = false;
        return;
      }
      const data = snap.data();

            if (data.status === 'playing' && !window._isOnlineMatchActive) {
        window._isOnlineMatchActive = true;
        window._activeOnlineRoomId = roomId;
        window._myOnlinePlayerNum = (myRole === 'host') ? 1 : 2;

        const p1Input = document.getElementById('p1Name');
        const p2Input = document.getElementById('p2Name');
        if (p1Input) p1Input.value = data.hostName || '1. Oyuncu';
        if (p2Input) p2Input.value = data.guestName || '2. Oyuncu';

        setStatus(`🟢 Eşleşme Tamam! <strong>${data.hostName}</strong> vs <strong>${data.guestName}</strong> (Sen: ${window._myOnlinePlayerNum}. Oyuncu)`);

        if (window.OyunEfekt) window.OyunEfekt.basari();

        // Eşleşme bulununca kullanıcı fark etsin diye "Oyuna Başla" onay penceresi göster
        const oldReady = document.getElementById('online-match-ready-modal');
        if (oldReady) oldReady.remove();

        const readyModal = document.createElement('div');
        readyModal.id = 'online-match-ready-modal';
        readyModal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);z-index:100020;display:flex;align-items:center;justify-content:center;padding:16px;backdrop-filter:blur(5px);';
        readyModal.innerHTML = `
          <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #22c55e;border-radius:22px;padding:24px 18px;max-width:360px;width:100%;text-align:center;box-shadow:0 0 35px rgba(34,197,94,0.45);">
            <div style="font-size:3rem;margin-bottom:6px;">⚔️</div>
            <h3 style="color:#4ade80;font-size:1.25rem;font-weight:900;margin-bottom:6px;">Rakip Bulundu!</h3>
            <p style="color:#f8fafc;font-size:0.95rem;font-weight:800;margin-bottom:4px;">${data.hostName} <span style="color:#facc15;">VS</span> ${data.guestName}</p>
            <p style="color:#94a3b8;font-size:0.8rem;margin-bottom:16px;">Oda Kodu: <strong>${roomId}</strong> • Siz: <strong>${window._myOnlinePlayerNum}. Oyuncu</strong></p>
            <button type="button" id="btnStartMatchedOnline" style="width:100%;padding:12px;border-radius:12px;border:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-weight:900;font-size:1rem;cursor:pointer;box-shadow:0 6px 18px rgba(34,197,94,0.4);">▶️ Oyuna Başla</button>
          </div>
        `;
        document.body.appendChild(readyModal);

        document.getElementById('btnStartMatchedOnline').onclick = () => {
          readyModal.remove();
          if (typeof window.startOnlineBoardFromDeck === 'function') {
            window.startOnlineBoardFromDeck(data.deck, data.cardCount);
          }
        };
      }


            // Rakibin yaptığı yeni kart açma hamlelerini uygula
      const flips = Array.isArray(data.flips) ? data.flips : [];
      if (flips.length < lastHandledFlipCount) {
        lastHandledFlipCount = 0;
      }
      if (flips.length > lastHandledFlipCount) {
        const startIdx = lastHandledFlipCount;
        lastHandledFlipCount = flips.length;
        for (let i = startIdx; i < flips.length; i++) {
          const move = flips[i];
          if (move && move.player !== window._myOnlinePlayerNum) {
            const delayMs = (i - startIdx) * 220;
            setTimeout(function () {
              const cardEl = document.querySelector(`#gameBoard .card[data-index="${move.index}"]`);
              if (cardEl && typeof window.handleCardClick === 'function') {
                window.handleCardClick(cardEl, move.index, true);
              }
            }, delayMs);
          }
        }
      }


      const docRound = Number(data.round || 1);
      const localRound = Number(window._bbCurrentRound || 1);
      if (docRound > localRound && Array.isArray(data.deck) && data.deck.length > 0) {
        window._bbCurrentRound = docRound;
        lastHandledFlipCount = 0;
        if (typeof window.startOnlineBoardFromDeck === 'function') {
                  lastHandledFlipCount = Array.isArray(data.flips) ? data.flips.length : 0;
        if (typeof window.startOnlineBoardFromDeck === 'function') {
          window.startOnlineBoardFromDeck(data.deck, data.cardCount || 16, data.theme);
        }
        const themeEl = document.getElementById('themeSelect');
        const themeLabel = (themeEl && themeEl.selectedOptions && themeEl.selectedOptions[0])
          ? themeEl.selectedOptions[0].textContent
          : (data.theme || '');
        setStatus(`🔁 Yeni tur (#${docRound}) başladı • ${themeLabel}`);

      }
    });
  }

  // Yerel oyuncu kendi sırasında kart açtığında Firebase'e gönder
  window.sendOnlineCardFlip = async function (cardIndex) {
    if (!window._isOnlineMatchActive || !currentRoomId) return;
    try {
      const ref = doc(db, "online_rooms", currentRoomId);
      const snap = await getDoc(ref);
      if (!snap.exists()) return;
      const flips = snap.data().flips || [];
      flips.push({ player: window._myOnlinePlayerNum, index: cardIndex, t: Date.now() });
      await updateDoc(ref, { flips: flips });
      lastHandledFlipCount = flips.length;
    } catch (e) {}
  };

    window.requestOnlineRematch = async function (nextTheme) {
    if (!currentRoomId) return;
    try {
      const ref = doc(db, "online_rooms", currentRoomId);
      const snap = await getDoc(ref);
      if (!snap.exists()) return;
      const cur = snap.data();
      const themeEl = document.getElementById('themeSelect');
      const countEl = document.getElementById('cardCountSelect');
      const chosenTheme = nextTheme || cur.theme || (themeEl ? themeEl.value : '');
      if (themeEl && chosenTheme) themeEl.value = chosenTheme;
      if (countEl && cur.cardCount) countEl.value = String(cur.cardCount);
      if (typeof window.initGame === 'function') window.initGame();
      const nextDeck = (window._currentCardsSnapshot || []).map(c => ({
        pairId: c.pairId, type: c.type, code: c.code || '', name: c.name || '', emoji: c.emoji || ''
      }));
      const nextRound = Number(cur.round || 1) + 1;
      await updateDoc(ref, {
        status: 'playing',
        theme: chosenTheme,
        round: nextRound,
        turn: 1,
        deck: nextDeck,
        flips: []
      });
    } catch (e) {
      setStatus('⚠️ Rövanş başlatılamadı: ' + e.message);
    }
  };


  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectOnlineLobby);
  } else {
    injectOnlineLobby();
  }
})();

