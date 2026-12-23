// arena.js - 5 Kişilik Canlı & Bot Destekli Hız + Doğruluk Bilgi Yarışması Arenası
(function () {
  // Dışarıdaki sorular.js dosyasından soru havuzunu al
  const QUESTION_POOL = Array.isArray(window.ARENA_SORULARI) ? window.ARENA_SORULARI : [];

  function getValidQuestions() {
    const valid = [];
    const seenTexts = new Set();

    QUESTION_POOL.forEach((item, idx) => {
      if (!item || typeof item.q !== 'string' || !item.q.trim()) return;
      if (!Array.isArray(item.opts) || item.opts.length < 4) {
        console.warn(`[Soru Kontrol] ${idx + 1}. soruda şık sayısı eksik:`, item);
        return;
      }
      if (typeof item.a !== 'number' || item.a < 0 || item.a >= item.opts.length) {
        console.warn(`[Soru Kontrol] ${idx + 1}. soruda cevap indeksi (a) hatalı:`, item);
        return;
      }
      const norm = item.q.trim().toLowerCase();
      if (seenTexts.has(norm)) return; // Tekrar eden soruları ele
      seenTexts.add(norm);
      valid.push(item);
    });

    return valid.length > 0 ? valid : [
      { cat: "🌍 Coğrafya", q: "Türkiye'nin başkenti neresidir?", opts: ["İstanbul", "Ankara", "İzmir", "Bursa"], a: 1 }
    ];
  }

  function pick10Questions() {
    const allValid = getValidQuestions();

    // Kullanıcının daha önce çözdüğü soruları hafızadan oku
    let solvedSet = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem('arena_solved_questions') || '[]');
      if (Array.isArray(saved)) solvedSet = new Set(saved);
    } catch (e) {}

    // Öncelikle çözülmemiş soruları filtrele
    let source = allValid.filter(item => !solvedSet.has(item.q.trim()));

    // Eğer çözülmemiş 10'dan az soru kaldıysa hafızayı sıfırla ve tüm havuzu aç
    if (source.length < 10) {
      solvedSet.clear();
      source = allValid;
    }

    // Farklı kategorilerden dengeli şekilde 10 soru seç
    const cats = Array.from(new Set(source.map(q => q.cat))).sort(() => Math.random() - 0.5).slice(0, 10);
    const picked = [];
    cats.forEach(c => {
      const pool = source.filter(q => q.cat === c).sort(() => Math.random() - 0.5);
      if (pool.length > 0) picked.push(pool[0]);
    });
    const remaining = source.filter(q => !picked.includes(q)).sort(() => Math.random() - 0.5);
    while (picked.length < 10 && remaining.length > 0) {
      picked.push(remaining.shift());
    }

    const final10 = picked.sort(() => Math.random() - 0.5).slice(0, 10);

    // Seçilen bu 10 soruyu "çözüldü" olarak hafızaya kaydet
    final10.forEach(item => solvedSet.add(item.q.trim()));
    try {
      localStorage.setItem('arena_solved_questions', JSON.stringify(Array.from(solvedSet)));
    } catch (e) {}

    // Her sorunun şıklarını (A, B, C, D) yeniden karıştır
    return final10.map(item => {
      const correctText = item.opts[item.a];
      const shuffledOpts = item.opts.slice().sort(() => Math.random() - 0.5);
      const newCorrectIndex = shuffledOpts.indexOf(correctText);

      return {
        cat: item.cat || '🧠 Genel Kültür',
        q: item.q,
        opts: shuffledOpts,
        a: newCorrectIndex
      };
    });
  }



    const BOT_NAMES = [
    // Mevcut Botlar
    "Kaan_TR", "Zeynep99", "BilgeKuş", "AtlasPro", "Ege_35", "DehaMert", "SelinY",
    // Yeni Gerçekçi & Eğlenceli Bot Havuzu
    "Emirhan34", "Ece_Yılmaz", "BurakDemir", "İrem_Aydın", "Kerem_Pro",
    "Aslıhan_K", "Yiğit_Efe", "Melis_Su", "Arda_06", "Doğa_Çelik",
    "Oğuzhan_B", "Defne_Nur", "Batuhan_K", "Buse_Yıldız", "Alperen_55",
    "Ceren_Naz", "Furkan_Ak", "Elif_Sude", "Caner_1903", "Beyza_Nur",
    "Umut_Can", "Damla_Su", "Enes_35", "Nisa_Nur", "Tolga_Han",
    "Gizem_K", "Samet_01", "Yağmur_D", "Berkay_TR", "Sıla_Nur",
    "Onur_Can", "Eylül_Ece", "Sinan_Bey", "Merve_Kaya", "Taha_Yasin",
    "Esra_Nur", "Barış_34", "Zehra_Su", "Volkan_TR", "Aleyna_K",
    "Serkan_16", "Cansu_D", "Kadir_Can", "Hilal_Nur", "Ozan_Efe",
    "Betül_K", "Doruk_TR", "Nehir_Su", "Poyraz_07", "İpek_Yolu",
    "Çağlar_35", "Simge_Nur", "Kıvanç_TR", "Beren_Su", "Tuna_Han",
    "GeceYolcusu", "ZekaKüpü35", "BilgiAvcısı", "Gölge_TR", "Fırtına07",
    "AnkaKuşu", "KuzeyYıldızı", "MaviAy_34", "Bozkurt_06", "Efsane_TR",
    "Kral_Oyuncu", "SüperZeka", "Bilgin_01", "Usta_35", "ŞampiyonTR",
    "YıldızAvcısı", "AkılOyunları", "HızlıCevap", "Kartal_1903", "Aslan_1905",
    "Kanarya_1907", "Karadeniz_61", "Anadolu_06", "İzmirli_35", "Boğaziçi_34"
  ];


  let db = null, firestoreFns = null;
  let roomId = null, roomUnsub = null, isHost = false;
  let myUid = 'ar_' + Math.random().toString(36).slice(2, 10);
  let players = []; // [{ uid, name, score, isBot, lastGain }]
  let quizList = [];
  let qIndex = 0;
  let qStartTime = 0;
  let qTimer = null;
  let answeredThisQ = false;
    let joker5050Used = false;
  let jokerFreezeUsed = false;
  let jokerSkipUsed = false;

        function isBotOnlyArenaMatch() {
    if (roomId) return false;
    if (!Array.isArray(players) || players.length === 0) return true;
    return players.every(function (p) {
      return p.uid === myUid || Boolean(p.isBot);
    });
  }

  function ensureExtraArenaJokers() {
    const botMode = isBotOnlyArenaMatch();
    const freezeBtn = document.getElementById('arena-joker-freeze');
    if (freezeBtn) {
      freezeBtn.style.display = botMode ? '' : 'none';
      if (!freezeBtn.dataset.bound) {
        freezeBtn.dataset.bound = '1';
        freezeBtn.onclick = function () {
          if (!isBotOnlyArenaMatch() || jokerFreezeUsed || answeredThisQ) return;
          jokerFreezeUsed = true;
          qStartTime += 15000;
          window.arenaExtraSeconds = (window.arenaExtraSeconds || 0) + 15;

          const timerEl = document.querySelector(
            '#arena-timer, #arena-time, #q-timer, [id*="timer"], [id*="sure"]'
          );
          if (timerEl) {
            const m = (timerEl.textContent || '').match(/\d+/);
            if (m) {
              const nextSec = parseInt(m[0], 10) + 15;
              timerEl.textContent = timerEl.textContent.replace(/\d+/, String(nextSec));
            }
          }

          freezeBtn.disabled = true;
          freezeBtn.style.opacity = '0.45';
          if (window.OyunEfekt) window.OyunEfekt.tikla();
        };
      }
    }

    const skipBtn = document.getElementById('arena-joker-skip');
    if (skipBtn) {
      skipBtn.style.display = botMode ? '' : 'none';
      if (!skipBtn.dataset.bound) {
        skipBtn.dataset.bound = '1';
        skipBtn.onclick = function () {
          if (!isBotOnlyArenaMatch() || jokerSkipUsed || answeredThisQ) return;
          if (typeof window.arenaSkipCurrentQuestion !== 'function') return;
          jokerSkipUsed = true;
          skipBtn.disabled = true;
          skipBtn.style.opacity = '0.45';
          window.arenaSkipCurrentQuestion();
          if (window.OyunEfekt) window.OyunEfekt.tikla();
        };
      }
    }
  }



  function resetArenaJoker() {
    joker5050Used = false;
    jokerFreezeUsed = false;
    jokerSkipUsed = false;
    ensureExtraArenaJokers();

    const jBtn = document.getElementById('arena-joker-5050');
    if (jBtn) {
      jBtn.disabled = false;
      jBtn.style.opacity = '1';
      jBtn.textContent = '⚖️ 50:50 Jokeri (1 Hak)';
    }
    const freezeBtn = document.getElementById('arena-joker-freeze');
    if (freezeBtn) {
      freezeBtn.disabled = false;
      freezeBtn.style.opacity = '1';
      freezeBtn.textContent = '❄️ +15 sn';
    }
    const skipBtn = document.getElementById('arena-joker-skip');
    if (skipBtn) {
      skipBtn.disabled = false;
      skipBtn.style.opacity = '1';
      skipBtn.textContent = '🔄 Pas';
    }
  }

  // Yeni oyun veya "Yeniden Oyna" tetiklendiğinde resetArenaJoker() fonksiyonunu otomatik çalıştır
  document.addEventListener('click', function (e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const txt = (btn.textContent || '').toLocaleLowerCase('tr-TR');
    if (txt.includes('yeniden') || txt.includes('tekrar') || txt.includes('bot') || txt.includes('başla')) {
      setTimeout(resetArenaJoker, 80);
      setTimeout(resetArenaJoker, 350);
    }
  }, true);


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

  function getMyName() {
    return localStorage.getItem('zeka_oyuncu_adi') || 'Sen';
  }


    function initArenaGame(containerId = 'panel-arena') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="text-align:center;">
        <h2 style="font-size:1.25rem; font-weight:900; color:#fb7185; margin-bottom:4px;">🏆 BİLGİ YARIŞMASI ARENASI</h2>
        <p style="font-size:0.82rem; color:#94a3b8; margin-bottom:12px;">10 Soru • Hızlı ve Doğru Cevap Kazanır!</p>

        <!-- Lobi Ekranı -->
        <div id="arena-lobby">
          <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:12px;">
            <button id="arena-quick-btn" type="button" style="width:100%; background:linear-gradient(135deg,#6366f1,#4f46e5); color:#fff; border:none; padding:11px; border-radius:12px; font-weight:900; font-size:0.94rem; cursor:pointer; box-shadow:0 6px 16px rgba(99,102,241,0.35);">🤖 Hızlı Arena Başlat (5 Kişilik Botlarla)</button>
            <button id="arena-random-btn" type="button" style="width:100%; background:linear-gradient(135deg,#e11d48,#f59e0b); color:#fff; border:none; padding:12px; border-radius:12px; font-weight:900; font-size:0.96rem; cursor:pointer; box-shadow:0 6px 18px rgba(225,29,72,0.4);">⚡ Rastgele Online Eşleşme (2–5 Kişi)</button>

            <div style="display:flex; gap:6px; justify-content:center; margin-top:2px;">
              <button id="arena-create-btn" type="button" style="flex:1; background:#0284c7; color:#fff; border:none; padding:9px; border-radius:10px; font-weight:800; cursor:pointer;">➕ Özel Oda Kur</button>
              <input id="arena-code-input" type="text" maxlength="4" placeholder="Oda Kodu" style="width:105px; padding:9px; border-radius:10px; border:1px solid #475569; background:#0f172a; color:#fff; text-align:center; font-weight:800;">
              <button id="arena-join-btn" type="button" style="flex:1; background:#10b981; color:#fff; border:none; padding:9px; border-radius:10px; font-weight:800; cursor:pointer;">🚪 Katıl</button>
            </div>
          </div>

          <div id="arena-room-box" style="display:none; background:rgba(15,23,42,0.92); border:1px solid rgba(56,189,248,0.4); border-radius:12px; padding:11px; margin-bottom:10px;">
            <div id="arena-room-info" style="font-weight:800; color:#38bdf8; font-size:0.9rem; margin-bottom:8px;"></div>
            <div id="arena-lobby-players" style="display:flex; flex-direction:column; gap:5px; margin-bottom:10px;"></div>
            <div style="display:flex; flex-direction:column; gap:6px;">
              <button id="arena-start-online-btn" type="button" style="display:none; width:100%; background:linear-gradient(135deg,#22c55e,#16a34a); color:#fff; border:none; padding:11px; border-radius:10px; font-weight:900; font-size:0.94rem; cursor:pointer;">🚀 Yarışmayı Başlat (2/5 Kişi)</button>
              <button id="arena-force-start" type="button" style="display:none; width:100%; background:#334155; color:#cbd5e1; border:1px solid rgba(255,255,255,0.18); padding:8px; border-radius:9px; font-weight:800; font-size:0.82rem; cursor:pointer;">🤖 Eksikleri Botla Doldur & Başlat</button>
            </div>
          </div>
        </div>

        <!-- Yarışma Ekranı -->
        <div id="arena-stage" style="display:none;">
          <div style="display:flex; justify-content:space-between; align-items:center; background:rgba(15,23,42,0.9); padding:8px 12px; border-radius:11px; margin-bottom:8px; font-weight:800; font-size:0.86rem;">
            <span id="arena-q-count" style="color:#38bdf8;">Soru 1 / 10</span>
            <span id="arena-timer" style="color:#facc15; font-size:1rem;">⏱️ 12s</span>
            <span id="arena-my-score" style="color:#4ade80;">Puan: 0</span>
          </div>

          <div id="arena-live-scoreboard" style="display:grid; gap:4px; margin-bottom:10px;"></div>

          <div id="arena-question-box" style="background:linear-gradient(145deg,#1e293b,#0f172a); border:1.5px solid rgba(255,255,255,0.15); border-radius:14px; padding:16px 12px; font-size:1.02rem; font-weight:800; line-height:1.45; margin-bottom:10px; min-height:78px; display:flex; align-items:center; justify-content:center;"></div>

          <div style="display:flex; justify-content:flex-end; flex-wrap:wrap; gap:6px; margin-bottom:6px;">
            <button id="arena-joker-5050" type="button" style="background:linear-gradient(135deg,#8b5cf6,#6d28d9); color:#fff; border:1px solid #c4b5fd; padding:5px 11px; border-radius:999px; font-size:0.78rem; font-weight:800; cursor:pointer; box-shadow:0 3px 10px rgba(139,92,246,0.35);">
              ⚖️ 50:50 Jokeri (1 Hak)
            </button>
            <button id="arena-joker-freeze" type="button" style="background:linear-gradient(135deg,#0284c7,#0369a1); color:#fff; border:1px solid #7dd3fc; padding:5px 11px; border-radius:999px; font-size:0.78rem; font-weight:800; cursor:pointer; box-shadow:0 3px 10px rgba(2,132,199,0.35);">
              ❄️ +15 sn
            </button>
            <button id="arena-joker-skip" type="button" style="background:linear-gradient(135deg,#059669,#047857); color:#fff; border:1px solid #6ee7b7; padding:5px 11px; border-radius:999px; font-size:0.78rem; font-weight:800; cursor:pointer; box-shadow:0 3px 10px rgba(5,150,105,0.35);">
              🔄 Pas
            </button>
          </div>


                   <div id="arena-options" style="display:grid; grid-template-columns:1fr; gap:8px;"></div>
          <div id="arena-feedback" style="margin-top:8px; font-weight:800; font-size:0.9rem; min-height:22px;"></div>

          <div id="arena-emoji-bar" style="display:flex; justify-content:center; gap:6px; margin-top:10px; flex-wrap:wrap;">
            <button type="button" class="arena-react-btn" data-msg="👏 Tebrikler!" style="background:rgba(30,41,59,0.9); border:1px solid rgba(56,189,248,0.35); color:#e2e8f0; padding:5px 10px; border-radius:999px; font-size:0.76rem; font-weight:800; cursor:pointer;">👏 Tebrikler</button>
            <button type="button" class="arena-react-btn" data-msg="⚡ Çok Hızlısın!" style="background:rgba(30,41,59,0.9); border:1px solid rgba(250,204,21,0.35); color:#fde047; padding:5px 10px; border-radius:999px; font-size:0.76rem; font-weight:800; cursor:pointer;">⚡ Hızlısın</button>
            <button type="button" class="arena-react-btn" data-msg="😅 Şanslıydın!" style="background:rgba(30,41,59,0.9); border:1px solid rgba(168,85,247,0.35); color:#d8b4fe; padding:5px 10px; border-radius:999px; font-size:0.76rem; font-weight:800; cursor:pointer;">😅 Şanslıydın</button>
            <button type="button" class="arena-react-btn" data-msg="🔥 Efsane!" style="background:rgba(30,41,59,0.9); border:1px solid rgba(244,63,94,0.35); color:#fda4af; padding:5px 10px; border-radius:999px; font-size:0.76rem; font-weight:800; cursor:pointer;">🔥 Efsane</button>
          </div>
        </div>
      </div>
    `;


        document.getElementById('arena-quick-btn').onclick = () => {
      resetArenaJoker();
      startQuickBotArena();
    };
    document.getElementById('arena-random-btn').onclick = () => {
      resetArenaJoker();
      findRandomArenaMatch();
    };
    document.getElementById('arena-create-btn').onclick = () => {
      resetArenaJoker();
      createOnlineArenaRoom(false);
    };
    document.getElementById('arena-join-btn').onclick = () => {
      const c = (document.getElementById('arena-code-input').value || '').trim().toUpperCase();
      if (c.length === 4) {
        resetArenaJoker();
        joinOnlineArenaRoom(c);
      }
    };
    document.getElementById('arena-start-online-btn').onclick = () => {
      resetArenaJoker();
      startOnlineArenaMatch(false);
    };
    document.getElementById('arena-force-start').onclick = () => {
      resetArenaJoker();
      startOnlineArenaMatch(true);
    };


    // ⚖️ 50:50 Jokeri Tıklama Olayı
    const jokerBtn = document.getElementById('arena-joker-5050');
    if (jokerBtn) {
      jokerBtn.onclick = () => {
        if (joker5050Used || answeredThisQ || qIndex >= quizList.length) return;
        const item = quizList[qIndex];
        const wrongIndices = [0, 1, 2, 3]
          .filter(i => i !== item.a)
          .sort(() => Math.random() - 0.5)
          .slice(0, 2);

        document.querySelectorAll('#arena-options button').forEach(btn => {
          const idx = parseInt(btn.dataset.idx, 10);
          if (wrongIndices.includes(idx)) {
            btn.disabled = true;
            btn.style.opacity = '0.25';
            btn.style.pointerEvents = 'none';
            btn.style.textDecoration = 'line-through';
          }
        });

        joker5050Used = true;
        jokerBtn.disabled = true;
        jokerBtn.style.opacity = '0.45';
        jokerBtn.textContent = '⚖️ 50:50 Kullanıldı';
        if (window.OyunEfekt) window.OyunEfekt.tikla();
      };
    }
  }

    // 💬 Hızlı Rakip Tepkisi (Emoji) Gönderme
    let reactCooldown = false;
    document.querySelectorAll('.arena-react-btn').forEach(btn => {
      btn.onclick = async () => {
        if (reactCooldown) return;
        reactCooldown = true;
        setTimeout(() => { reactCooldown = false; }, 3000);

        const msgText = btn.dataset.msg;
        const senderName = getMyName();
        showFloatingReaction(senderName, msgText);
        if (window.OyunEfekt) window.OyunEfekt.tikla();

        if (db && firestoreFns && roomId) {
          const { doc, updateDoc } = firestoreFns;
          await updateDoc(doc(db, 'arena_rooms', roomId), {
            lastReaction: { uid: myUid, name: senderName, text: msgText, ts: Date.now() }
          }).catch(() => {});
        }
      };
    });

      

  function renderLiveScoreboard() {
    const sb = document.getElementById('arena-live-scoreboard');
    if (!sb) return;
    const count = Math.max(2, players.length);
    sb.style.gridTemplateColumns = `repeat(${count}, 1fr)`;
    const sorted = players.slice().sort((a, b) => b.score - a.score);
    sb.innerHTML = sorted.map((p, idx) => {
      const isMe = p.uid === myUid;
      return `
        <div style="background:${isMe ? 'rgba(16,185,129,0.25)' : 'rgba(15,23,42,0.85)'}; border:1px solid ${isMe ? '#34d399' : 'rgba(255,255,255,0.1)'}; border-radius:8px; padding:4px 2px; font-size:0.7rem;">
          <div style="font-weight:900; color:#fde047;">#${idx + 1}</div>
          <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:700; color:#f8fafc;">${p.name}</div>
          <div style="font-weight:800; color:#38bdf8;">${p.score}</div>
        </div>
      `;
    }).join('');   
  }

  function startQuickBotArena() {
    if (roomUnsub) { roomUnsub(); roomUnsub = null; }
    roomId = null;
    isHost = true;
    quizList = pick10Questions();
    players = [{ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 }];

    const shuffledBots = BOT_NAMES.slice().sort(() => Math.random() - 0.5);
    for (let i = 0; i < 4; i++) {
      players.push({
        uid: 'bot_' + i,
        name: shuffledBots[i],
        score: 0,
        isBot: true,
        lastGain: 0
      });
    }

    document.getElementById('arena-lobby').style.display = 'none';
    document.getElementById('arena-stage').style.display = 'block';
    qIndex = 0;
    runArenaQuestion();
  }

  async function findRandomArenaMatch() {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) {
      alert('Online bağlantı kurulamadı, botlarla başlatılıyor.');
      startQuickBotArena();
      return;
    }

    box.style.display = 'block';
    info.textContent = '🔍 Açık Arena odası aranıyor...';

    const { collection, query, where, getDocs } = firestoreFns;
    try {
      const q = query(collection(db, 'arena_rooms'), where('isPublic', '==', true), where('status', '==', 'waiting'));
      const snap = await getDocs(q);
      let foundCode = null;
      snap.forEach(d => {
        const data = d.data();
        const pList = Array.isArray(data.players) ? data.players : [];
        if (!foundCode && pList.length < 5 && !pList.some(p => p.uid === myUid) && (Date.now() - (data.createdAt || 0) < 180000)) {
          foundCode = d.id;
        }
      });

      if (foundCode) {
        await joinOnlineArenaRoom(foundCode);
      } else {
        await createOnlineArenaRoom(true);
      }
    } catch (e) {
      await createOnlineArenaRoom(true);
    }
  }
  async function createOnlineArenaRoom(isPublic) {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) { startQuickBotArena(); return; }
    if (roomUnsub) roomUnsub();

    const code = (isPublic ? 'R' : '') + String(Math.floor(isPublic ? 100 + Math.random() * 900 : 1000 + Math.random() * 9000));
    roomId = code;
    isHost = true;
    quizList = pick10Questions();
    players = [{ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 }];

    const { doc, setDoc } = firestoreFns;
    await setDoc(doc(db, 'arena_rooms', code), {
      status: 'waiting',
      isPublic: Boolean(isPublic),
      qIndex: 0,
      questionsJson: JSON.stringify(quizList),
      players: players,
      createdAt: Date.now()
    });

    box.style.display = 'block';
    info.innerHTML = isPublic
      ? '⚡ Açık Eşleşme Lobisi Kuruldu! Rakipler bekleniyor (En az 2 kişi)...'
      : `🔑 Özel Oda Kodu: <span style="font-size:1.15rem;color:#4ade80;">${code}</span> (En az 2 kişi)`;
    listenArenaRoom(code);
  }

    async function joinOnlineArenaRoom(code) {
    const ok = await ensureFirebase();
    const box = document.getElementById('arena-room-box');
    const info = document.getElementById('arena-room-info');
    if (!ok) return;

    const { doc, getDoc, updateDoc } = firestoreFns;
    const ref = doc(db, 'arena_rooms', code);
    const snap = await getDoc(ref);
    if (!snap.exists()) { alert('Oda bulunamadı!'); return; }

    const data = snap.data();
    if (data.status !== 'waiting') { alert('Bu yarışma zaten başlamış!'); return; }
    const list = Array.isArray(data.players) ? data.players : [];
    if (list.length >= 5) { alert('Bu oda dolu (5/5)!'); return; }

    if (roomUnsub) roomUnsub();
    roomId = code;
    isHost = false;
    quizList = [];
    qIndex = 0;

    if (!list.some(p => p.uid === myUid)) {
      list.push({ uid: myUid, name: getMyName(), score: 0, isBot: false, lastGain: 0 });
      await updateDoc(ref, { players: list });
    }

    box.style.display = 'block';
    document.getElementById('arena-start-online-btn').style.display = 'none';
    document.getElementById('arena-force-start').style.display = 'none';
    info.textContent = `🟢 Lobiye Katıldınız! (${list.length}/5) — Kurucunun başlatması bekleniyor...`;
    listenArenaRoom(code);
  }

  function handleArenaForfeitWin(reasonText) {
    clearInterval(qTimer);
    if (roomUnsub) { roomUnsub(); roomUnsub = null; }
    const old = document.getElementById('arena-podium-modal');
    if (old) old.remove();

    const reward = 150;
    if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(reward);
    if (window.OyunEfekt) window.OyunEfekt.basari();

    const modal = document.createElement('div');
    modal.id = 'arena-podium-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #22c55e;border-radius:22px;padding:24px 18px;max-width:360px;width:100%;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.75);">
        <div style="font-size:3.2rem;margin-bottom:8px;">🏆</div>
        <h2 style="color:#4ade80;font-size:1.35rem;font-weight:900;margin-bottom:6px;">Hükmen Kazandınız!</h2>
        <p style="color:#cbd5e1;font-size:0.88rem;margin-bottom:10px;">${reasonText}</p>
        <p style="color:#fde047;font-size:0.9rem;font-weight:800;margin-bottom:18px;">+${reward} Genel Puan Kazandınız!</p>
        <button id="arena-forfeit-close" type="button" style="width:100%;padding:12px;border-radius:11px;border:none;background:#22c55e;color:#0f172a;font-weight:900;font-size:0.95rem;cursor:pointer;">✅ Tamam</button>
      </div>
    `;
    document.body.appendChild(modal);
    document.getElementById('arena-forfeit-close').onclick = () => {
      modal.remove();
      roomId = null;
      document.getElementById('arena-stage').style.display = 'none';
      document.getElementById('arena-lobby').style.display = 'block';
    };
  }

  let lastShownReactionTs = 0;

  function showFloatingReaction(sender, text) {
    const old = document.getElementById('arena-reaction-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.id = 'arena-reaction-toast';
    toast.style.cssText = `
      position: fixed;
      top: 18%;
      left: 50%;
      transform: translateX(-50%);
      background: linear-gradient(135deg, #0f172a, #1e293b);
      border: 2px solid #facc15;
      color: #ffffff;
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 900;
      z-index: 100005;
      box-shadow: 0 10px 25px rgba(0,0,0,0.65);
      pointer-events: none;
      animation: popInOut 2.4s ease forwards;
    `;
    toast.innerHTML = `<style>@keyframes popInOut { 0% { opacity:0; transform:translate(-50%, 10px) scale(0.9); } 15% { opacity:1; transform:translate(-50%, 0) scale(1.03); } 85% { opacity:1; transform:translate(-50%, 0) scale(1); } 100% { opacity:0; transform:translate(-50%, -12px) scale(0.95); } }</style><span style="color:#38bdf8;">${sender}:</span> ${text}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  }


      
    function listenArenaRoom(code) {
    const { doc, onSnapshot, updateDoc } = firestoreFns;
    let lastRenderedQ = -1;

    // Sadece kullanıcı sayfayı gerçekten kapattığında odadan ayrıldığını bildir
    const leaveRoomHandler = () => {
      if (!db || !firestoreFns || !roomId) return;
      const remaining = players.filter(p => p.uid !== myUid);
      updateDoc(doc(db, 'arena_rooms', roomId), {
        players: remaining,
        leftUid: myUid
      }).catch(() => {});
    };
    window.removeEventListener('beforeunload', window._arenaLeaveFn);
    window._arenaLeaveFn = leaveRoomHandler;
    window.addEventListener('beforeunload', leaveRoomHandler);

    roomUnsub = onSnapshot(doc(db, 'arena_rooms', code), (snap) => {
      if (!snap.exists()) return;

      const data = snap.data();
      players = Array.isArray(data.players) ? data.players : [];
      if (data.lastReaction && data.lastReaction.ts && data.lastReaction.ts !== lastShownReactionTs) {
        lastShownReactionTs = data.lastReaction.ts;
        if (data.lastReaction.uid !== myUid) {
          showFloatingReaction(data.lastReaction.name, data.lastReaction.text);
        }
      }


      if (data.status === 'waiting') {
        const listEl = document.getElementById('arena-lobby-players');
        if (listEl) {
          listEl.innerHTML = players.map((p, i) => `
            <div style="background:rgba(30,41,59,0.9);padding:6px 10px;border-radius:8px;font-size:0.84rem;font-weight:700;display:flex;justify-content:space-between;">
              <span>${i + 1}. ${p.name}</span>
              <span style="color:#4ade80;">Hazır ✓</span>
            </div>
          `).join('');
        }

        const startBtn = document.getElementById('arena-start-online-btn');
        const botFillBtn = document.getElementById('arena-force-start');
        if (isHost) {
          if (botFillBtn) botFillBtn.style.display = 'block';
          if (startBtn) {
            if (players.length >= 2) {
              startBtn.style.display = 'block';
              startBtn.textContent = `🚀 Yarışmayı Başlat (${players.length}/5 Kişi)`;
            } else {
              startBtn.style.display = 'none';
            }
          }
          if (players.length >= 5) {
            startOnlineArenaMatch(false);
          }
        }
      } else if (data.status === 'playing') {
        // Rövanş başladıysa açık olan sonuç penceresini kapat
        const podiumModal = document.getElementById('arena-podium-modal');
        if (podiumModal) {
          podiumModal.remove();
          clearInterval(rematchCountdownTimer);
          lastRenderedQ = -1;
          quizList = [];
        }

        document.getElementById('arena-lobby').style.display = 'none';
        document.getElementById('arena-stage').style.display = 'block';

        // Gerçek bir oyuncu sayfayı kapatıp ayrıldıysa (leftUid oluştuysa) ve 1 insan kaldıysa hükmen bitir
        if (data.leftUid && data.leftUid !== myUid) {
          const remainingHumans = players.filter(p => !p.isBot);
          if (remainingHumans.length <= 1) {
            updateDoc(doc(db, 'arena_rooms', code), { status: 'finished' }).catch(() => {});
            handleArenaForfeitWin('Rakibiniz yarışmadan ayrıldı!');
            return;
          } else if (remainingHumans[0].uid === myUid) {
            isHost = true;
          }
        }

        if (data.questionsJson && quizList.length === 0) {
          quizList = JSON.parse(data.questionsJson);
        }
        renderLiveScoreboard();

        const srvQ = typeof data.qIndex === 'number' ? data.qIndex : 0;
        if (srvQ !== lastRenderedQ) {
          lastRenderedQ = srvQ;
          qIndex = srvQ;
          runArenaQuestion();
        }
      } else if (data.status === 'finished') {
        clearInterval(qTimer);
        if (!document.getElementById('arena-podium-modal')) {
          showArenaPodiumModal();
        }
        // Podyum açıkken "Tekrar Oyna"ya basanların yanında yeşil tik göster
        players.forEach(p => {
          const badge = document.querySelector(`.rematch-badge[data-uid="${p.uid}"]`);
          if (badge) {
            badge.textContent = p.wantsRematch ? '✓ Tekrar Oynuyor' : '';
          }
        });
      }
    });
  }

  async function startOnlineArenaMatch(fillWithBots) {
    if (fillWithBots) {
      const shuffledBots = BOT_NAMES.slice().sort(() => Math.random() - 0.5);
      let bIdx = 0;
      while (players.length < 5) {
        players.push({
          uid: 'bot_' + bIdx,
          name: shuffledBots[bIdx++ % shuffledBots.length],
          score: 0,
          isBot: true,
          lastGain: 0
        });
      }
    }
    if (db && firestoreFns && roomId) {
      const { doc, updateDoc } = firestoreFns;
      await updateDoc(doc(db, 'arena_rooms', roomId), {
        status: 'playing',
        qIndex: 0,
        players: players
      });
    } else {
      document.getElementById('arena-lobby').style.display = 'none';
      document.getElementById('arena-stage').style.display = 'block';
      runArenaQuestion();
    }
  }
  function runArenaQuestion() {
    clearInterval(qTimer);
    if (qIndex >= quizList.length) {
      showArenaPodiumModal();
      return;
    }

    answeredThisQ = false;
    qStartTime = Date.now();
    const item = quizList[qIndex];

    document.getElementById('arena-q-count').textContent = `Soru ${qIndex + 1} / 10`;
    const me = players.find(p => p.uid === myUid);
    document.getElementById('arena-my-score').textContent = `Puan: ${me ? me.score : 0}`;
    document.getElementById('arena-feedback').textContent = '';

    const qBox = document.getElementById('arena-question-box');
    qBox.style.flexDirection = 'column';
    qBox.style.gap = '8px';
    qBox.innerHTML = `
      <span style="background:rgba(56,189,248,0.18); border:1px solid rgba(56,189,248,0.45); color:#7dd3fc; padding:3px 10px; border-radius:999px; font-size:0.76rem; font-weight:800;">
        ${item.cat || '🧠 Genel Kültür'}
      </span>
      <div>${item.q}</div>
    `;

    renderLiveScoreboard();

    const optsBox = document.getElementById('arena-options');
    optsBox.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    item.opts.forEach((optText, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.dataset.idx = String(idx);
      btn.style.cssText = 'width:100%; text-align:left; padding:11px 14px; border-radius:11px; border:1.5px solid rgba(148,163,184,0.3); background:rgba(30,41,59,0.92); color:#f8fafc; font-weight:700; font-size:0.92rem; cursor:pointer; transition:all 0.15s;';
      btn.innerHTML = `<span style="color:#38bdf8;font-weight:900;margin-right:8px;">${letters[idx]})</span> ${optText}`;
      btn.onclick = () => submitArenaAnswer(idx);
      optsBox.appendChild(btn);
    });

    if (isHost) {
      players.forEach(p => {
        if (!p.isBot) return;
        const delayMs = 1800 + Math.floor(Math.random() * 6800);
        const botCorrect = Math.random() < 0.68;
        setTimeout(() => {
          if (qIndex >= quizList.length || quizList[qIndex] !== item) return;
          if (botCorrect) {
            const speedBonus = Math.max(450, Math.round(1000 - (delayMs / 12000) * 520));
            p.score += speedBonus;
            p.lastGain = speedBonus;
          } else {
            p.lastGain = 0;
          }
          renderLiveScoreboard();
        }, delayMs);
      });
    }

    let left = 12;
    const timerEl = document.getElementById('arena-timer');
    timerEl.textContent = `⏱️ ${left}s`;

                   qTimer = setInterval(async () => {
      if (window.arenaExtraSeconds > 0) {
        left += window.arenaExtraSeconds;
        window.arenaExtraSeconds = 0;
      }
      left--;
      timerEl.textContent = `⏱️ ${Math.max(0, left)}s`;

      if (left <= 0) {
        clearInterval(qTimer);
        revealCorrectOption(item.a);

        // Kurucu 1.6 sn sonra soruyu ilerletir.
        // Kurucu değilsek 6 sn bekleriz (saat farklarını tolere etmek için); kurucu tamamen düştüyse devralırız.
        const waitMs = isHost ? 1600 : 6000;
        const currentQSnapshot = qIndex;

        setTimeout(async () => {
          // Kurucu soruyu zaten ilerlettiyse veya oyun bittiyse hiçbir şey yapma
          if (qIndex !== currentQSnapshot) return;

          const nextIdx = qIndex + 1;
          if (db && firestoreFns && roomId) {
            const { doc, getDoc, updateDoc } = firestoreFns;
            const ref = doc(db, 'arena_rooms', roomId);
            const snap = await getDoc(ref);
            if (!snap.exists()) return;

            const roomData = snap.data();
            // Sunucuda soru zaten ilerlediyse veya oyun bittiyse dur
            if (roomData.qIndex !== currentQSnapshot || roomData.status === 'finished') return;

            // Kurucu 6 saniye boyunca ilerletmediyse (gerçekten bağlantısı koptuysa) artık yeni kurucu biziz
            isHost = true;
            const latestPlayers = roomData.players || players;

            if (nextIdx >= quizList.length) {
              await updateDoc(ref, { status: 'finished', players: latestPlayers });
            } else {
              await updateDoc(ref, { qIndex: nextIdx, players: latestPlayers });
            }
          } else {
            qIndex = nextIdx;
            runArenaQuestion();
          }
        }, waitMs);
      }
    }, 1000);
  }

  window.arenaSkipCurrentQuestion = async function () {
    if (!Array.isArray(quizList) || qIndex + 1 >= quizList.length) return;
    if (qTimer) {
      clearInterval(qTimer);
      qTimer = null;
    }
    window.arenaExtraSeconds = 0;
    const nextIdx = qIndex + 1;
    if (db && firestoreFns && roomId) {
      try {
        const { doc, updateDoc } = firestoreFns;
        await updateDoc(doc(db, 'arena_rooms', roomId), { qIndex: nextIdx, players: players });
      } catch (e) {}
    }
    qIndex = nextIdx;
    runArenaQuestion();
  };


  function revealCorrectOption(correctIdx) {
    document.querySelectorAll('#arena-options button').forEach(b => {
      b.disabled = true;
      const idx = parseInt(b.dataset.idx, 10);
      if (idx === correctIdx) {
        b.style.background = '#16a34a';
        b.style.borderColor = '#4ade80';
      }
    });
  }

  async function submitArenaAnswer(chosenIdx) {
    if (answeredThisQ) return;
    answeredThisQ = true;
    const item = quizList[qIndex];
    const elapsed = Date.now() - qStartTime;
    const fb = document.getElementById('arena-feedback');

    document.querySelectorAll('#arena-options button').forEach(b => {
      b.disabled = true;
      const idx = parseInt(b.dataset.idx, 10);
      if (idx === item.a) {
        b.style.background = '#16a34a';
        b.style.borderColor = '#4ade80';
      } else if (idx === chosenIdx) {
        b.style.background = '#dc2626';
        b.style.borderColor = '#f87171';
      }
    });

    const me = players.find(p => p.uid === myUid);
    if (chosenIdx === item.a) {
      const gained = Math.max(450, Math.round(1000 - (elapsed / 12000) * 520));
      if (me) {
        me.score += gained;
        me.lastGain = gained;
        document.getElementById('arena-my-score').textContent = `Puan: ${me.score}`;
      }
      fb.style.color = '#4ade80';
      fb.textContent = `⚡ Doğru! Hız Puanı: +${gained}`;
      if (window.OyunEfekt) window.OyunEfekt.basari();
    } else {
      if (me) me.lastGain = 0;
      fb.style.color = '#f87171';
      fb.textContent = '❌ Yanlış Cevap! (0 Puan)';
      if (window.OyunEfekt) window.OyunEfekt.hata();
    }

    renderLiveScoreboard();

       if (db && firestoreFns && roomId) {
      const { doc, getDoc, updateDoc } = firestoreFns;
      const ref = doc(db, 'arena_rooms', roomId);
      const snap = await getDoc(ref);
      if (snap.exists()) {
        const srvPlayers = snap.data().players || [];
        const target = srvPlayers.find(p => p.uid === myUid);
        if (target && me) {
          target.score = Math.max(target.score || 0, me.score);
          target.lastGain = me.lastGain;
        }
        await updateDoc(ref, { players: srvPlayers });
      }
    }
  }

   function launchChampConfetti() {
    const colors = ['#facc15', '#f43f5e', '#38bdf8', '#4ade80', '#a855f7', '#fb923c'];
    for (let i = 0; i < 65; i++) {
      const piece = document.createElement('div');
      const size = 6 + Math.random() * 7;
      piece.style.cssText = `
        position: fixed;
        top: -15px;
        left: ${Math.random() * 100}vw;
        width: ${size}px;
        height: ${size * 1.4}px;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        border-radius: 2px;
        z-index: 100001;
        pointer-events: none;
        transform: rotate(${Math.random() * 360}deg);
        transition: top ${2.2 + Math.random() * 1.8}s cubic-bezier(0.25, 0.46, 0.45, 0.94), transform 3s linear, opacity 0.6s ease;
      `;
      document.body.appendChild(piece);
      requestAnimationFrame(() => {
        piece.style.top = '105vh';
        piece.style.transform = `rotate(${360 + Math.random() * 720}deg) translateX(${(Math.random() - 0.5) * 140}px)`;
      });
      setTimeout(() => {
        piece.style.opacity = '0';
        setTimeout(() => piece.remove(), 600);
      }, 2800);
    }
  }

     let rematchCountdownTimer = null;

  function showArenaPodiumModal() {
    const old = document.getElementById('arena-podium-modal');
    if (old) old.remove();
    clearInterval(rematchCountdownTimer);

    const sorted = players.slice().sort((a, b) => b.score - a.score);
    const myRank = sorted.findIndex(p => p.uid === myUid) + 1;
    const isChamp = myRank === 1;
    const reward = isChamp ? 150 : (myRank === 2 ? 100 : (myRank === 3 ? 60 : 25));

    if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(reward);
    if (myRank <= 3 && window.OyunEfekt) window.OyunEfekt.basari();
    if (isChamp) launchChampConfetti();

    const isOnlineRoom = Boolean(db && firestoreFns && roomId);

    const medals = ['🥇', '🥈', '🥉', '4.', '5.'];
    const rowsHtml = sorted.map((p, i) => `
      <div id="podium-row-${p.uid}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:${p.uid === myUid ? (isChamp ? 'rgba(250,204,21,0.22)' : 'rgba(16,185,129,0.25)') : 'rgba(30,41,59,0.85)'};border:1px solid ${p.uid === myUid ? (isChamp ? '#facc15' : '#34d399') : 'rgba(255,255,255,0.1)'};margin-bottom:5px;font-size:0.88rem;">
        <span>
          <strong style="color:#fde047;margin-right:6px;">${medals[i] || (i + 1) + '.'}</strong>${p.name}
          <span class="rematch-badge" data-uid="${p.uid}" style="margin-left:6px;font-size:0.75rem;color:#4ade80;font-weight:800;"></span>
        </span>
        <strong style="color:#38bdf8;">${p.score} P</strong>
      </div>
    `).join('');

    const modal = document.createElement('div');
    modal.id = 'arena-podium-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.88);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;backdrop-filter:blur(5px);';

    const cardBorder = isChamp ? '3px solid #facc15' : '2px solid #f43f5e';
    const cardShadow = isChamp
      ? '0 0 40px rgba(250, 204, 21, 0.55), 0 20px 50px rgba(0,0,0,0.85)'
      : '0 20px 45px rgba(0,0,0,0.75)';
    const cardBg = isChamp
      ? 'linear-gradient(145deg, #2e1065 0%, #1e1b4b 50%, #0f172a 100%)'
      : 'linear-gradient(145deg, #1e293b, #0f172a)';

    modal.innerHTML = `
      <style>
        @keyframes champBounce {
          0%, 100% { transform: scale(1) rotate(0deg); }
          25% { transform: scale(1.18) rotate(-6deg); }
          50% { transform: scale(1.12) rotate(6deg); }
          75% { transform: scale(1.18) rotate(-3deg); }
        }
        .champ-trophy-anim {
          display: inline-block;
          animation: champBounce 1.4s ease-in-out infinite;
          filter: drop-shadow(0 0 18px rgba(250, 204, 21, 0.85));
        }
      </style>
      <div style="background:${cardBg};border:${cardBorder};border-radius:22px;padding:22px 18px;max-width:360px;width:100%;text-align:center;box-shadow:${cardShadow};">
        <div class="${isChamp ? 'champ-trophy-anim' : ''}" style="font-size:${isChamp ? '3.8rem' : '3rem'};margin-bottom:6px;">
          ${isChamp ? '👑' : (myRank <= 3 ? '🎖️' : '🎯')}
        </div>
        <h2 style="color:${isChamp ? '#facc15' : '#fb7185'};font-size:${isChamp ? '1.48rem' : '1.35rem'};font-weight:900;margin-bottom:4px;">
          ${isChamp ? 'ARENA ŞAMPİYONU! (1. Oldunuz!)' : `Arena Sıralaması (${myRank}. Oldunuz!)`}
        </h2>
        <p style="color:#4ade80;font-size:0.88rem;font-weight:800;margin-bottom:10px;">+${reward} Genel Puan Kazandınız!</p>
        <div style="text-align:left;margin-bottom:12px;">${rowsHtml}</div>

        ${isOnlineRoom ? `
          <div id="arena-rematch-timer-box" style="background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);border-radius:10px;padding:7px;margin-bottom:12px;font-size:0.82rem;color:#38bdf8;font-weight:800;">
            ⏳ Rövanş Karar Süresi: <span id="rematch-sec" style="color:#facc15;font-size:0.95rem;">15</span> sn
          </div>
        ` : ''}

        <div style="display:flex;gap:10px;">
          <button id="arena-again-btn" type="button" style="flex:1.4;padding:11px;border-radius:11px;border:none;background:${isChamp ? 'linear-gradient(135deg,#f59e0b,#d97706)' : '#e11d48'};color:${isChamp ? '#0f172a' : '#fff'};font-weight:900;cursor:pointer;">
            🔄 Tekrar Oyna
          </button>
          <button id="arena-close-btn" type="button" style="flex:0.8;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,0.2);background:#334155;color:#e2e8f0;font-weight:800;cursor:pointer;">✖️ Çık</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);

    const exitToLobby = async (msg) => {
      clearInterval(rematchCountdownTimer);
      modal.remove();
      if (db && firestoreFns && roomId) {
        const { doc, getDoc, updateDoc } = firestoreFns;
        const ref = doc(db, 'arena_rooms', roomId);
        const snap = await getDoc(ref).catch(() => null);
        if (snap && snap.exists()) {
          const leftPlayers = (snap.data().players || []).filter(p => p.uid !== myUid);
          await updateDoc(ref, { players: leftPlayers }).catch(() => {});
        }
      }
      if (roomUnsub) { roomUnsub(); roomUnsub = null; }
      roomId = null;
      document.getElementById('arena-stage').style.display = 'none';
      document.getElementById('arena-lobby').style.display = 'block';
      if (msg) {
        const info = document.getElementById('arena-room-info');
        const box = document.getElementById('arena-room-box');
        if (box && info) {
          box.style.display = 'block';
          info.textContent = msg;
        }
      }
    };

    document.getElementById('arena-close-btn').onclick = () => exitToLobby();

    let myVotedRematch = false;

    document.getElementById('arena-again-btn').onclick = async () => {
      if (!isOnlineRoom) {
        clearInterval(rematchCountdownTimer);
        modal.remove();
        startQuickBotArena();
        return;
      }

      if (myVotedRematch) return;
      myVotedRematch = true;

      const againBtn = document.getElementById('arena-again-btn');
      if (againBtn) {
        againBtn.textContent = '✅ Hazırsın (Bekleniyor...)';
        againBtn.style.background = '#16a34a';
        againBtn.style.color = '#fff';
      }

      const { doc, getDoc, updateDoc } = firestoreFns;
      const ref = doc(db, 'arena_rooms', roomId);
      const snap = await getDoc(ref);
      if (!snap.exists()) return;

      const roomData = snap.data();
      const updatedPlayers = (roomData.players || players).map(p =>
        p.uid === myUid ? { ...p, wantsRematch: true } : p
      );

      await updateDoc(ref, { players: updatedPlayers });

      // Odadaki tüm gerçek oyuncular "Tekrar Oyna"ya bastıysa beklemeden 3 sn içinde başlat!
      const humanPlayers = updatedPlayers.filter(p => !p.isBot);
      if (humanPlayers.length >= 2 && humanPlayers.every(p => p.wantsRematch)) {
        triggerOnlineRematch(updatedPlayers);
      }
    };

    // Online odada 15 saniyelik karar geri sayımı
    if (isOnlineRoom) {
      let secLeft = 15;
      rematchCountdownTimer = setInterval(async () => {
        secLeft--;
        const secEl = document.getElementById('rematch-sec');
        if (secEl) secEl.textContent = Math.max(0, secLeft);

        if (secLeft <= 0) {
          clearInterval(rematchCountdownTimer);

          // Süre bittiğinde "Tekrar Oyna"ya basmadıysan otomatik lobiye çık
          if (!myVotedRematch) {
            exitToLobby('⏳ Rövanş süresi dolduğu için lobiye döndünüz.');
            return;
          }

          // Basanlar arasından ilk sıradaki kişi rövanşı başlatır
          const { doc, getDoc } = firestoreFns;
          const snap = await getDoc(doc(db, 'arena_rooms', roomId)).catch(() => null);
          if (!snap || !snap.exists()) return;

          const roomData = snap.data();
          if (roomData.status === 'playing') return; // Zaten başladıysa dur

          const readyPlayers = (roomData.players || []).filter(p => p.wantsRematch || p.isBot);
          const readyHumans = readyPlayers.filter(p => !p.isBot);

          if (readyHumans.length < 2) {
            exitToLobby('ℹ️ Diğer oyuncular ayrıldığı için rövanş iptal edildi.');
          } else if (readyHumans[0].uid === myUid) {
            triggerOnlineRematch(readyPlayers);
          }
        }
      }, 1000);
    }
  }

  async function triggerOnlineRematch(participantList) {
    if (!db || !firestoreFns || !roomId) return;
    const { doc, updateDoc } = firestoreFns;
    const ref = doc(db, 'arena_rooms', roomId);

    const timerBox = document.getElementById('arena-rematch-timer-box');
    if (timerBox) timerBox.innerHTML = '🚀 <span style="color:#4ade80;">Tüm oyuncular hazır! Yeni yarışma başlıyor...</span>';

    // Sadece "Tekrar Oyna" diyen oyuncuları al ve puanlarını sıfırla
    const cleanPlayers = participantList
      .filter(p => p.wantsRematch || p.isBot)
      .map(p => ({ ...p, score: 0, lastGain: 0, wantsRematch: false }));

    isHost = true;
    const newQuestions = pick10Questions();

    setTimeout(async () => {
      await updateDoc(ref, {
        status: 'playing',
        qIndex: 0,
        leftUid: null,
        rematchId: Date.now(),
        questionsJson: JSON.stringify(newQuestions),
        players: cleanPlayers
      }).catch(() => {});
    }, 2500);
  }


  window.initArenaGame = initArenaGame;
})();
