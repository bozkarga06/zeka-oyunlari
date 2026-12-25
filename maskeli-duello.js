(function initMaskeliDuello() {
  const GAME_ID = 'maskeliduello';
  const ROOM_COL = 'maske_rooms';
  const SCORE_KEY = 'bozkarga_maskeliduello_best';
  const BLOCK_KEY = 'bb_maske_sohbet_engelli';
  const MAX_MSG_LEN = 80;
  const QUESTIONS_PER_SET = 5;
  const Q_SECONDS = 10;

  const FALLBACK_BANK = Array.of(
    { q: 'Türkiye’nin başkenti neresidir?', opts: ['Ankara', 'İstanbul', 'İzmir', 'Bursa'], a: 0 },
    { q: '34 plaka kodu hangi ilimize aittir?', opts: ['İstanbul', 'Ankara', 'İzmir', 'Adana'], a: 0 },
    { q: '35 plaka kodu hangi ilimize aittir?', opts: ['İzmir', 'Manisa', 'Aydın', 'Muğla'], a: 0 },
    { q: '06 plaka kodu hangi ilimize aittir?', opts: ['Ankara', 'Konya', 'Eskişehir', 'Bolu'], a: 0 },
    { q: 'Fransa’nın başkenti hangi şehirdir?', opts: ['Paris', 'Lyon', 'Marsilya', 'Nice'], a: 0 },
    { q: 'Japonya’nın başkenti neresidir?', opts: ['Tokyo', 'Osaka', 'Kyoto', 'Sapporo'], a: 0 },
    { q: 'İtalya’nın başkenti neresidir?', opts: ['Roma', 'Milano', 'Napoli', 'Torino'], a: 0 },
    { q: '07 plaka kodu hangi ilimize aittir?', opts: ['Antalya', 'Mersin', 'Isparta', 'Burdur'], a: 0 },
    { q: '16 plaka kodu hangi ilimize aittir?', opts: ['Bursa', 'Balıkesir', 'Yalova', 'Bilecik'], a: 0 },
    { q: 'Almanya’nın başkenti hangi şehirdir?', opts: ['Berlin', 'Münih', 'Hamburg', 'Köln'], a: 0 },
    { q: '61 plaka kodu hangi ilimize aittir?', opts: ['Trabzon', 'Rize', 'Ordu', 'Giresun'], a: 0 },
    { q: 'İspanya’nın başkenti hangi şehirdir?', opts: ['Madrid', 'Barselona', 'Sevilla', 'Valensiya'], a: 0 },
    { q: '01 plaka kodu hangi ilimize aittir?', opts: ['Adana', 'Mersin', 'Hatay', 'Osmaniye'], a: 0 },
    { q: 'Mısır’ın başkenti hangi şehirdir?', opts: ['Kahire', 'İskenderiye', 'Luksor', 'Asvan'], a: 0 },
    { q: 'Azerbaycan’ın başkenti neresidir?', opts: ['Bakü', 'Gence', 'Sumgayıt', 'Nahçıvan'], a: 0 }
  );

  const BAD_PATTERNS = Array.of(
    /https?:\/\//i,
    /www\./i,
    /\.com\b|\.net\b|\.org\b/i,
    /\b(amk|aq|oç|piç|siktir|orospu|yavşak|gerizekalı|salak|aptal)\b/i
  );

  function getMyUid() {
    let uid = localStorage.getItem('bb_player_uid') || '';
    if (!uid) {
      uid = 'u_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      localStorage.setItem('bb_player_uid', uid);
    }
    return uid;
  }

  function getMyName() {
    return (
      localStorage.getItem('zeka_oyuncu_adi') ||
      localStorage.getItem('zeka_kullanici_adi') ||
      'Oyuncu'
    ).trim().slice(0, 24);
  }

  // Engellenen kişiler yalnızca oyun içi sohbette gizlenir; maç eşleşmesini engellemez.
  function getChatBlockedIds() {
    try {
      const list = JSON.parse(localStorage.getItem(BLOCK_KEY) || '[]');
      return new Set(Array.isArray(list) ? list : []);
    } catch (e) {
      return new Set();
    }
  }

  function blockOpponentChatOnly(oppId) {
    if (!oppId) return;
    const set = getChatBlockedIds();
    set.add(oppId);
    localStorage.setItem(BLOCK_KEY, JSON.stringify(Array.from(set)));
  }

  function unblockOpponentChatOnly(oppId) {
    if (!oppId) return;
    const set = getChatBlockedIds();
    set.delete(oppId);
    localStorage.setItem(BLOCK_KEY, JSON.stringify(Array.from(set)));
  }

  function sanitizeMessage(raw) {
    const clean = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, MAX_MSG_LEN);
    if (!clean) return { ok: false, reason: 'Önce kısa bir mesaj yaz.' };
    for (let i = 0; i < BAD_PATTERNS.length; i++) {
      if (BAD_PATTERNS[i].test(clean)) {
        return { ok: false, reason: 'Mesajda uygunsuz ifade veya bağlantı kullanılamaz.' };
      }
    }
    return { ok: true, text: clean };
  }

    function normalizeEasyMediumQuestions(raw) {
    const collected = Array.of();
    if (!raw) return collected;

    if (Array.isArray(raw)) {
      raw.forEach(function (item) {
        if (!item || typeof item !== 'object') return;
        const lvl = String(item.zorluk || item.level || item.seviye || '').toLocaleLowerCase('tr-TR');
        const tier = Number(item.kademe || item.tier || item.difficulty || 0);
        const isHard =
          lvl.indexOf('zor') !== -1 ||
          lvl.indexOf('hard') !== -1 ||
          tier >= 3;
        if (!isHard) collected.push(item);
      });
      return collected;
    }

    if (typeof raw === 'object') {
      Object.keys(raw).forEach(function (key) {
        const k = key.toLocaleLowerCase('tr-TR');
        if (k.indexOf('zor') !== -1 || k.indexOf('hard') !== -1) return;
        if (Array.isArray(raw[key])) {
          collected.push.apply(collected, raw[key]);
        }
      });
    }
    return collected;
  }

  function buildFastPool() {
    const out = Array.of();
    const seen = new Set();

    function tryPush(item) {
      if (!item || typeof item !== 'object') return;
      const qText = String(item.q || item.soru || item.question || '').trim();
      const opts = item.opts || item.secenekler || item.siklar || item.options;
      let ans = item.a;
      if (ans === undefined) ans = item.dogru;
      if (ans === undefined) ans = item.cevap;
      if (typeof ans === 'string') {
        const letterIdx = ['A', 'B', 'C', 'D'].indexOf(ans.trim().toUpperCase());
        ans = letterIdx !== -1 ? letterIdx : (Array.isArray(opts) ? opts.indexOf(ans) : -1);
      }
      if (!qText || qText.length > 105 || seen.has(qText)) return;
      if (!Array.isArray(opts) || opts.length < 4 || typeof ans !== 'number' || ans < 0 || ans >= 4) return;
      seen.add(qText);
      out.push({ q: qText, opts: opts.slice(0, 4).map(String), a: ans });
    }

    const milyonSources = Array.of(
      window.MILYON_SORULARI,
      window.MILYON_SORULAR,
      window.milyonSorular,
      window.SORU_HAVUZU
    );
    milyonSources.forEach(function (src) {
      normalizeEasyMediumQuestions(src).forEach(tryPush);
    });

    const arenaSource = Array.isArray(window.ARENA_SORULARI) ? window.ARENA_SORULARI : [];
    arenaSource.forEach(function (item) {
      if (!item || typeof item !== 'object') return;
      const qText = String(item.q || '').toLocaleLowerCase('tr-TR');
      const catText = String(item.cat || '').toLocaleLowerCase('tr-TR');
      const isQuickTopic =
        qText.indexOf('başkent') !== -1 ||
        qText.indexOf('plaka') !== -1 ||
        catText.indexOf('coğ') !== -1 ||
        catText.indexOf('genel') !== -1;
      if (isQuickTopic) tryPush(item);
    });

    FALLBACK_BANK.forEach(tryPush);
    return out;
  }


  function sampleMatchQuestions(pool) {
    const shuffled = pool.slice().sort(function () { return Math.random() - 0.5; });
    const need = QUESTIONS_PER_SET * 3;
    const picked = Array.of();
    for (let i = 0; i < need; i++) {
      const base = shuffled[i % shuffled.length];
      const order = Array.of(0, 1, 2, 3).sort(function () { return Math.random() - 0.5; });
      picked.push({
        q: base.q,
        opts: order.map(function (idx) { return base.opts[idx]; }),
        a: order.indexOf(base.a)
      });
    }
    return picked;
  }
  const fastPool = buildFastPool();
  const myUid = getMyUid();
  let totalScore = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10) || 0;
  let fsMod = null;
  let roomId = '';
  let unsubRoom = null;
  let waitTimer = null;
  let qTimer = null;
  let stepTimer = null;
  let timeLeft = Q_SECONDS;
  let isBotMatch = false;
  let myRole = 'host';
  let setNumber = 1;
  let qInSet = 0;
  let mySets = 0;
  let oppSets = 0;
  let mySetPts = 0;
  let oppSetPts = 0;
  let oppAlias = 'Gizli Rakip';
  let oppRealName = 'Rakip';
  let oppId = 'bot_anon';
  let matchQuestions = Array.of();
  let answered = false;
  let matchEnded = false;
  let liveRoomUnsub = null;


  async function ensureFs() {
    if (fsMod) return fsMod;
    if (!window.db) return null;
    const host = ['www', 'gstatic', 'com'].join('.');
    const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
    fsMod = await import(modUrl);
    return fsMod;
  }

  function addHubScore(pts) {
    totalScore += pts;
    localStorage.setItem(SCORE_KEY, String(totalScore));
    if (window.ZekaSistemi && typeof window.ZekaSistemi.puanEkle === 'function') {
      window.ZekaSistemi.puanEkle(pts);
    }
    if (typeof window.bbSaveGameHighscore === 'function') {
      window.bbSaveGameHighscore(GAME_ID, totalScore);
    }
  }

    function stopTimers() {
    if (qTimer) { clearInterval(qTimer); qTimer = null; }
    if (waitTimer) { clearTimeout(waitTimer); waitTimer = null; }
    if (stepTimer) { clearTimeout(stepTimer); stepTimer = null; }
  }


  function syncHud() {
    document.getElementById('md-best').textContent = 'Puan: ' + totalScore;
    document.getElementById('md-opp-alias').textContent = oppAlias;
    document.getElementById('md-my-sets').textContent = 'Set: ' + mySets + '/2 • ' + mySetPts + ' p';
    document.getElementById('md-opp-sets').textContent = 'Set: ' + oppSets + '/2 • ' + oppSetPts + ' p';
    document.getElementById('md-set-badge').textContent = 'SET ' + setNumber;
  }

  function startMatchPlay() {
    stopTimers();
    document.getElementById('md-find-btn').style.display = 'none';
    document.getElementById('md-result-card').classList.remove('open');
    document.getElementById('md-qcard').classList.add('open');
    setNumber = 1;
    qInSet = 0;
    mySets = 0;
    oppSets = 0;
    mySetPts = 0;
    oppSetPts = 0;
        matchEnded = false;
    if (liveRoomUnsub) { liveRoomUnsub(); liveRoomUnsub = null; }
    if (!isBotMatch && roomId) {
      ensureFs().then(function (fs) {
        if (!fs) return;
        liveRoomUnsub = fs.onSnapshot(fs.doc(window.db, ROOM_COL, roomId), function (docSnap) {
          if (!docSnap.exists() || matchEnded) return;
          const d = docSnap.data();
          if (d.setPts && oppId && typeof d.setPts[setNumber + '_' + oppId] === 'number') {
            oppSetPts = d.setPts[setNumber + '_' + oppId];
          }
          if (d.sets && oppId && typeof d.sets[oppId] === 'number') {
            oppSets = d.sets[oppId];
          }
          if (d.winnerUid && d.winnerUid !== myUid) {
            finishMatch(false);
            return;
          }
          syncHud();
        });
      });
    }

    showCurrentQuestion();
  }

  function showCurrentQuestion() {
    const globalIdx = (setNumber - 1) * QUESTIONS_PER_SET + qInSet;
    const cur = matchQuestions[globalIdx] || fastPool[0];
    const isDouble = qInSet === QUESTIONS_PER_SET - 1;
    answered = false;
    timeLeft = Q_SECONDS;

    document.getElementById('md-qstep').textContent =
      'Set ' + setNumber + ' • Soru ' + (qInSet + 1) + '/' + QUESTIONS_PER_SET + (isDouble ? ' • ⚡ 2X' : '');
    document.getElementById('md-qtimer').textContent = '⏱ ' + timeLeft + 's';
    document.getElementById('md-qtext').textContent = cur.q;

    const optsEl = document.getElementById('md-opts');
    optsEl.innerHTML = '';
    const letters = Array.of('A', 'B', 'C', 'D');
    cur.opts.forEach(function (txt, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'md-opt';
      btn.textContent = letters[idx] + ') ' + txt;
      btn.onclick = function () { submitAnswer(idx, btn, cur, isDouble); };
      optsEl.appendChild(btn);
    });

    syncHud();
    if (qTimer) clearInterval(qTimer);
    qTimer = setInterval(function () {
      if (answered) return;
      timeLeft -= 1;
      document.getElementById('md-qtimer').textContent = '⏱ ' + Math.max(0, timeLeft) + 's';
      if (timeLeft <= 0) {
        submitAnswer(-1, null, cur, isDouble);
      }
    }, 1000);
  }

  function submitAnswer(choiceIdx, clickedBtn, cur, isDouble) {
    if (answered) return;
    answered = true;
    if (qTimer) { clearInterval(qTimer); qTimer = null; }

    const btns = document.querySelectorAll('.md-opt');
    btns.forEach(function (b) { b.disabled = true; });
    if (btns[cur.a]) btns[cur.a].classList.add('correct');

    const mult = isDouble ? 2 : 1;
    if (choiceIdx === cur.a) {
      mySetPts += (10 + Math.max(0, timeLeft)) * mult;
      if (window.OyunEfekt) window.OyunEfekt.basari();
    } else {
      if (clickedBtn) clickedBtn.classList.add('wrong');
      if (window.OyunEfekt) window.OyunEfekt.hata();
    }

        if (isBotMatch) {
      const oppRight = Math.random() < 0.62;
      oppSetPts += oppRight ? (10 + Math.floor(Math.random() * 8)) * mult : 0;
    } else if (roomId) {
      const key = 'setPts.' + setNumber + '_' + myUid;
      const patch = {};
      patch[key] = mySetPts;
      ensureFs().then(function (fs) {
        if (fs) {
          fs.updateDoc(fs.doc(window.db, ROOM_COL, roomId), patch).catch(function () {});
        }
      });
    }
    syncHud();


     if (stepTimer) clearTimeout(stepTimer);
    stepTimer = setTimeout(advanceStep, 750);
  }

  function advanceStep() {
    stepTimer = null;
    qInSet += 1;
    if (qInSet < QUESTIONS_PER_SET) {
      showCurrentQuestion();
      return;
    }

    if (mySetPts >= oppSetPts) {
      mySets += 1;
      addHubScore(30);
      document.getElementById('md-status').textContent = 'Set ' + setNumber + ' senin!';
    } else {
      oppSets += 1;
      document.getElementById('md-status').textContent = 'Set ' + setNumber + ' rakibin!';
    }
    syncHud();

        if (!isBotMatch && roomId) {
      const setPatch = {};
      setPatch['sets.' + myUid] = mySets;
      if (mySets >= 2) {
        setPatch.winnerUid = myUid;
        setPatch.winnerName = getMyName();
      }
      ensureFs().then(function (fs) {
        if (fs) {
          fs.updateDoc(fs.doc(window.db, ROOM_COL, roomId), setPatch).catch(function () {});
        }
      });
    }

    if (mySets >= 2) {
      finishMatch(true);
      return;
    }
    if (oppSets >= 2 || setNumber >= 3) {
      finishMatch(mySets > oppSets);
      return;
    }


    setNumber += 1;
    qInSet = 0;
    mySetPts = 0;
    oppSetPts = 0;
    stepTimer = setTimeout(showCurrentQuestion, 850);
  }

      function finishMatch(didWin) {
    if (matchEnded) return;
    matchEnded = true;
    if (liveRoomUnsub) { liveRoomUnsub(); liveRoomUnsub = null; }
    stopTimers();

    document.getElementById('md-qcard').classList.remove('open');
    const card = document.getElementById('md-result-card');
    card.classList.add('open');
    card.innerHTML = '';

    if (didWin) {
      addHubScore(60);
      oppAlias = oppRealName;
      document.getElementById('md-status').textContent =
        'Kimlik açıldı! ' + oppRealName + ' ile mesajlaşabilirsin.';
    } else {
      document.getElementById('md-status').textContent =
        'Maç bitti. Kazanan ilk mesajı yazdığında yanıt verebilirsin.';
    }

    const heading = document.createElement('div');
    heading.style.cssText =
      'font-weight:900;font-size:0.94rem;color:' + (didWin ? '#4ade80' : '#fda4af') + ';margin-bottom:6px;';
    heading.textContent = didWin
      ? '🏆 Maçı Kazandın! Rakip Kimliği: ' + oppRealName
      : 'Maç Bitti (' + mySets + '-' + oppSets + ') • Kimlik gizli kaldı';
    card.appendChild(heading);

    const chatSection = document.createElement('div');
    card.appendChild(chatSection);

    let chatList = Array.of();
    let chatUnlocked = didWin;

    function renderChatUI() {
      chatSection.innerHTML = '';
      if (getChatBlockedIds().has(oppId)) {
        const notice = document.createElement('div');
        notice.className = 'md-bubble';
        notice.textContent = 'Bu oyuncunun mesajları yalnızca oyun içi sohbette engelli. Yeniden eşleşip oynayabilirsiniz.';
        chatSection.appendChild(notice);

        const unblockBtn = document.createElement('button');
        unblockBtn.type = 'button';
        unblockBtn.className = 'md-small-btn';
        unblockBtn.style.marginTop = '6px';
        unblockBtn.textContent = 'Sohbet Engelini Kaldır';
        unblockBtn.onclick = function () {
          unblockOpponentChatOnly(oppId);
          renderChatUI();
        };
        chatSection.appendChild(unblockBtn);
        return;
      }

      const logEl = document.createElement('div');
      logEl.style.cssText = 'display:flex;flex-direction:column;gap:5px;max-height:140px;overflow-y:auto;';
      chatList.forEach(function (m) {
        if (!m || !m.text) return;
        const bubble = document.createElement('div');
        bubble.className = 'md-bubble';
        bubble.style.marginTop = '0';
        const isMine = m.uid === myUid;
        bubble.textContent = (isMine ? 'Sen' : (m.sender || 'Rakip')) + ': ' + m.text;
        logEl.appendChild(bubble);
      });
      chatSection.appendChild(logEl);

      if (chatUnlocked) {
        const row = document.createElement('div');
        row.className = 'md-msg-row';
       const input = document.createElement('input');
        input.type = 'text';
        input.enterKeyHint = 'send';
        input.maxLength = MAX_MSG_LEN;
        input.placeholder = didWin
          ? 'Mesaj yaz (en fazla 80 karakter)'
          : 'Yanıt yaz (en fazla 80 karakter)';
        input.className = 'md-input';


        const sendBtn = document.createElement('button');
        sendBtn.type = 'button';
        sendBtn.className = 'md-small-btn';
        sendBtn.textContent = 'Gönder';

        async function sendChatMessage() {
          const check = sanitizeMessage(input.value);
          if (!check.ok) {
            document.getElementById('md-status').textContent = check.reason;
            return;
          }
          input.value = '';
          const entry = {
            uid: myUid,
            sender: getMyName(),
            text: check.text,
            t: Date.now()
          };
          const nextChat = chatList.concat([entry]).slice(-20);
          chatList = nextChat;
          renderChatUI();

          if (!isBotMatch && roomId) {
            const fs = await ensureFs();
            if (fs) {
              try {
                await fs.updateDoc(fs.doc(window.db, ROOM_COL, roomId), {
                  chat: nextChat
                });
              } catch (e) {}
            }
          }
        }

                function submitAndRefocus() {
          sendChatMessage();
          setTimeout(function () {
            const nextInput = chatSection.querySelector('.md-input');
            if (nextInput) nextInput.focus();
          }, 0);
        }

        sendBtn.onclick = submitAndRefocus;
        input.onkeydown = function (e) {
          if (e.key === 'Enter' || e.keyCode === 13) {
            e.preventDefault();
            submitAndRefocus();
          }
        };


        row.appendChild(input);
        row.appendChild(sendBtn);
        chatSection.appendChild(row);
      }

      const modRow = document.createElement('div');
      modRow.className = 'md-mod-row';

      const blockBtn = document.createElement('button');
      blockBtn.type = 'button';
      blockBtn.className = 'md-small-btn';
      blockBtn.textContent = '🚫 Sohbette Engelle';
      blockBtn.onclick = function () {
        blockOpponentChatOnly(oppId);
        renderChatUI();
      };

      const reportBtn = document.createElement('button');
      reportBtn.type = 'button';
      reportBtn.className = 'md-small-btn';
      reportBtn.textContent = '🚩 Şikâyet Et';
      reportBtn.onclick = async function () {
        reportBtn.disabled = true;
        reportBtn.textContent = '✓ İletildi';
        const fs = await ensureFs();
        if (fs) {
          try {
            await fs.addDoc(fs.collection(window.db, 'sikayetler'), {
              oyun: GAME_ID,
              hedefUid: oppId,
              hedefAd: oppRealName,
              bildiren: getMyName(),
              createdAt: Date.now()
            });
          } catch (e) {}
        }
      };

      modRow.appendChild(blockBtn);
      modRow.appendChild(reportBtn);
      chatSection.appendChild(modRow);
    }

    renderChatUI();

    if (!isBotMatch && roomId) {
      ensureFs().then(function (fs) {
        if (!fs) return;
        if (unsubRoom) { unsubRoom(); unsubRoom = null; }
        unsubRoom = fs.onSnapshot(fs.doc(window.db, ROOM_COL, roomId), function (docSnap) {
          if (!docSnap.exists()) return;
          const d = docSnap.data();
          const incoming = Array.isArray(d.chat) ? d.chat : Array.of();
          if (incoming.length === 0) return;
          chatList = incoming;
          if (!didWin) {
            chatUnlocked = true;
            if (d.winnerName) {
              heading.textContent = 'Maç Bitti • Mesaj Gönderen: ' + d.winnerName;
            }
          }
          renderChatUI();
        });
      });
    }

    const againBtn = document.createElement('button');
    againBtn.type = 'button';
    againBtn.className = 'md-primary';
    againBtn.style.marginTop = '10px';
    againBtn.textContent = '🎭 Yeni Anonim Rakip Bul';
    againBtn.onclick = findOpponent;
    card.appendChild(againBtn);

    syncHud();
  }


  async function findOpponent() {
    stopTimers();
    if (unsubRoom) { unsubRoom(); unsubRoom = null; }
    document.getElementById('md-result-card').classList.remove('open');
    document.getElementById('md-status').textContent = 'Anonim rakip aranıyor...';

    const aliasNum = 100 + Math.floor(Math.random() * 899);
    oppAlias = 'Gizli Rakip #' + aliasNum;
    matchQuestions = sampleMatchQuestions(fastPool);
    isBotMatch = true;
    oppId = 'bot_' + aliasNum;
    oppRealName = 'Gece Yolcusu #' + aliasNum;

    const fs = await ensureFs();
    if (fs) {
      try {
        const q = fs.query(
          fs.collection(window.db, ROOM_COL),
          fs.where('status', '==', 'waiting'),
          fs.limit(5)
        );
        const snap = await fs.getDocs(q);
        const openDoc = snap.docs.find(function (d) { return d.data().hostUid !== myUid; });
        if (openDoc) {
          const d = openDoc.data();
          roomId = openDoc.id;
          myRole = 'guest';
          isBotMatch = false;
          oppId = d.hostUid;
          oppRealName = d.hostName || 'Oyuncu';
          if (Array.isArray(d.questions) && d.questions.length >= QUESTIONS_PER_SET) {
            matchQuestions = d.questions;
          }
          await fs.updateDoc(fs.doc(window.db, ROOM_COL, roomId), {
            status: 'playing',
            guestUid: myUid,
            guestName: getMyName()
          });
          startMatchPlay();
          return;
        }

        myRole = 'host';
        const created = await fs.addDoc(fs.collection(window.db, ROOM_COL), {
          status: 'waiting',
          hostUid: myUid,
          hostName: getMyName(),
          questions: matchQuestions,
          createdAt: Date.now()
        });
        roomId = created.id;
        unsubRoom = fs.onSnapshot(fs.doc(window.db, ROOM_COL, roomId), function (docSnap) {
          if (!docSnap.exists()) return;
          const data = docSnap.data();
          if (isBotMatch && data.status === 'playing' && data.guestUid) {
            isBotMatch = false;
            oppId = data.guestUid;
            oppRealName = data.guestName || 'Oyuncu';
            startMatchPlay();
          }
        });
      } catch (e) {}
    }

    waitTimer = setTimeout(function () {
      document.getElementById('md-status').textContent = oppAlias + ' eşleşti! 3 setten 2’sini al.';
      startMatchPlay();
    }, 6000);
  }

  document.getElementById('md-find-btn').onclick = findOpponent;

  setTimeout(async function checkMaintenance() {
    const fs = await ensureFs();
    if (!fs) return;
    try {
      const snap = await fs.getDoc(fs.doc(window.db, 'ayarlar', 'yayindaki_oyunlar'));
      if (snap.exists() && snap.data()[GAME_ID] === false) {
        const wrap = document.querySelector('.md-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div style="padding:26px 12px;text-align:center;">' +
            '<div style="font-size:1.1rem;font-weight:900;color:#fda4af;margin-bottom:8px;">Maskeli Düello Bakımda</div>' +
            '<a href="index.html" style="display:inline-block;padding:9px 16px;border-radius:10px;background:#e11d48;color:#fff;font-weight:900;text-decoration:none;">Anasayfaya Dön</a>' +
            '</div>';
        }
      }
    } catch (e) {}
  }, 700);

  syncHud();
})();
