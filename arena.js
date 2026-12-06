// arena.js - 5 Kişilik Canlı & Bot Destekli Hız + Doğruluk Bilgi Yarışması Arenası
(function () {
    const QUESTIONS = [
    // 🌍 COĞRAFYA
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en fazla ille sınırı olan komşusu hangi ülkedir?", opts: ["Yunanistan", "İran", "Suriye", "Gürcistan"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Dünyanın yüzölçümü bakımından en büyük adası hangisidir?", opts: ["Madagaskar", "Grönland", "Borneo", "Yeni Gine"], a: 1 },
    { cat: "🌍 Coğrafya", q: "Türkiye'de güneşin en erken doğduğu ilimiz hangisidir?", opts: ["Kars", "Ardahan", "Iğdır", "Van"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Hangi iki kıtayı birbirinden Bering Boğazı ayırır?", opts: ["Asya - Kuzey Amerika", "Avrupa - Afrika", "Asya - Avrupa", "Kuzey - Güney Amerika"], a: 0 },
    { cat: "🌍 Coğrafya", q: "Türkiye'nin en büyük tatlı su gölü hangisidir?", opts: ["Tuz Gölü", "Eğirdir Gölü", "Beyşehir Gölü", "Sapanca Gölü"], a: 2 },
    { cat: "🌍 Coğrafya", q: "Cebelitarık Boğazı hangi iki denizi/okyanusu birbirine bağlar?", opts: ["Karadeniz - Marmara", "Akdeniz - Atlas Okyanusu", "Kızıldeniz - Hint Okyanusu", "Kuzey Denizi - Baltık"], a: 1 },

    // 🏛️ TARİH
    { cat: "🏛️ Tarih", q: "Kurtuluş Savaşı'nda 'Hattı müdafaa yoktur, sathı müdafaa vardır' sözü hangi savaşta söylenmiştir?", opts: ["Büyük Taarruz", "I. İnönü", "Sakarya Meydan Muharebesi", "Çanakkale"], a: 2 },
    { cat: "🏛️ Tarih", q: "Yazıyı tarihte ilk kez kullanan uygarlık hangisidir?", opts: ["Hititler", "Sümerler", "Mısırlılar", "Fenikeliler"], a: 1 },
    { cat: "🏛️ Tarih", q: "Osmanlı Devleti'nde ilk kağıt para (Kaime) hangi padişah döneminde basılmıştır?", opts: ["II. Mahmud", "Abdülmecid", "II. Abdülhamid", "III. Selim"], a: 1 },
    { cat: "🏛️ Tarih", q: "1923 yılında imzalanan Lozan Barış Antlaşması'nda Türkiye heyetine kim başkanlık etmiştir?", opts: ["İsmet İnönü", "Rauf Orbay", "Kazım Karabekir", "Fevzi Çakmak"], a: 0 },
    { cat: "🏛️ Tarih", q: "Tarihte bilinen ilk yazılı antlaşma olan Kadeş Antlaşması hangi iki devlet arasında imzalanmıştır?", opts: ["Roma - Kartaca", "Hititler - Mısırlılar", "Babil - Asur", "Pers - Yunan"], a: 1 },
    { cat: "🏛️ Tarih", q: "İstanbul'un fethinden sonra Ayasofya'da ilk cuma namazını kıldıran ve Fatih'in hocası olan alim kimdir?", opts: ["Molla Gürani", "Akşemseddin", "Ali Kuşçu", "Uluğ Bey"], a: 1 },

    // 📰 GÜNCEL
    { cat: "📰 Güncel", q: "Türkiye'nin ilk yerli ve milli haberleşme uydusu hangisidir?", opts: ["Türksat 5B", "Türksat 6A", "Göktürk-2", "İmece"], a: 1 },
    { cat: "📰 Güncel", q: "2024 Yaz Olimpiyat Oyunları hangi şehirde düzenlenmiştir?", opts: ["Tokyo", "Londra", "Paris", "Los Angeles"], a: 2 },
    { cat: "📰 Güncel", q: "Türkiye'nin uzaya giden ilk astronotu kimdir?", opts: ["Tuva Cihangir Atasever", "Alper Gezeravcı", "Selçuk Bayraktar", "Aziz Sancar"], a: 1 },
    { cat: "📰 Güncel", q: "Yapay zeka alanında 'ChatGPT' modelini geliştiren teknoloji şirketi hangisidir?", opts: ["Anthropic", "OpenAI", "DeepMind", "Meta"], a: 1 },
    { cat: "📰 Güncel", q: "Türkiye'nin yerli elektrikli otomobil markası TOGG'un ilk satışa çıkan C-SUV modelinin adı nedir?", opts: ["T10F", "T10X", "T8X", "C10X"], a: 1 },
    { cat: "📰 Güncel", q: "Avrupa Birliği'nin ortak para birimi olan Euro'yu resmi olarak kullanan son üye ülke hangisidir?", opts: ["Bulgaristan", "Romanya", "Hırvatistan", "Polonya"], a: 2 },

    // 💰 EKONOMİ
    { cat: "💰 Ekonomi", q: "Bir ülkede mal ve hizmet fiyatlarının genel düzeyinin sürekli artmasına ne ad verilir?", opts: ["Deflasyon", "Enflasyon", "Devalüasyon", "Resesyon"], a: 1 },
    { cat: "💰 Ekonomi", q: "Merkez bankalarının ticari bankalara borç verirken uyguladığı temel faiz oranına ne denir?", opts: ["Politika Faizi", "Bileşik Faiz", "Temerrüt Faizi", "Reel Faiz"], a: 0 },
    { cat: "💰 Ekonomi", q: "Borsa İstanbul'da en yüksek işlem hacmine sahip ilk 100 şirketi kapsayan endeks hangisidir?", opts: ["BIST 30", "BIST 50", "BIST 100", "BIST Teknoloji"], a: 2 },
    { cat: "💰 Ekonomi", q: "Bir ülkenin ihracat gelirlerinin ithalat giderlerinden fazla olması durumuna ne ad verilir?", opts: ["Dış Ticaret Açığı", "Dış Ticaret Fazlası", "Cari Açık", "Bütçe Açığı"], a: 1 },
    { cat: "💰 Ekonomi", q: "Uluslararası piyasalarda 'Ons' altın kaç grama karşılık gelir?", opts: ["28,35 gr", "31,10 gr", "33,40 gr", "25,00 gr"], a: 1 },
    { cat: "💰 Ekonomi", q: "Ekonomide arz ve talebin kesiştiği noktada oluşan fiyata ne denir?", opts: ["Taban Fiyat", "Tavan Fiyat", "Denge Fiyatı", "Maliyet Fiyatı"], a: 2 },

    // 🧠 GENEL KÜLTÜR
    { cat: "🧠 Genel Kültür", q: "Satranç oyununda hem yatay, hem dikey hem de çapraz yönde sınırsız hareket edebilen taş hangisidir?", opts: ["Kale", "Fil", "Vezir", "At"], a: 2 },
    { cat: "🧠 Genel Kültür", q: "UNESCO Dünya Mirası Listesi'nde yer alan 'Göbeklitepe' hangi ilimizdedir?", opts: ["Mardin", "Gaziantep", "Şanlıurfa", "Adıyaman"], a: 2 },
    { cat: "🧠 Genel Kültür", q: "İstiklal Marşı hangi yıl Türkiye Büyük Millet Meclisi tarafından milli marş olarak kabul edilmiştir?", opts: ["1920", "1921", "1922", "1923"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Bir yıl içinde kaç hafta vardır?", opts: ["48", "50", "52", "54"], a: 2 },
    { cat: "🧠 Genel Kültür", q: "Dünyaca ünlü 'Suç ve Ceza' romanının yazarı kimdir?", opts: ["Lev Tolstoy", "Fyodor Dostoyevski", "Anton Çehov", "Nikolay Gogol"], a: 1 },
    { cat: "🧠 Genel Kültür", q: "Klasik müzikte 'Ay Işığı Sonatı' ve '9. Senfoni' eserleriyle tanınan ünlü besteci kimdir?", opts: ["Mozart", "Beethoven", "Bach", "Chopin"], a: 1 },

    // ⚽ SPOR
    { cat: "⚽ Spor", q: "FIFA Dünya Kupası'nı tarihinde en çok kazanan milli takım hangisidir?", opts: ["Almanya", "Arjantin", "Brezilya", "İtalya"], a: 2 },
    { cat: "⚽ Spor", q: "NBA tarihinde en çok sayı atan (tüm zamanlar sayı kralı) basketbolcu kimdir?", opts: ["Michael Jordan", "Kobe Bryant", "LeBron James", "Kareem Abdul-Jabbar"], a: 2 },
    { cat: "⚽ Spor", q: "Olimpiyat halkalarında yer alan 5 halka neyi temsil eder?", opts: ["5 Temel Spor Dalını", "5 Kıtayı", "İlk 5 Olimpiyat Şehrini", "5 Olimpiyat Değerini"], a: 1 },
    { cat: "⚽ Spor", q: "Teniste yılın en prestijli 4 büyük turnuvasına verilen genel ad nedir?", opts: ["Masters 1000", "Grand Slam", "Davis Cup", "ATP Finals"], a: 1 },
    { cat: "⚽ Spor", q: "Voleybolda bir takım seti kazanmak için (karar seti hariç) en az kaç sayıya ulaşmalıdır?", opts: ["21", "25", "30", "15"], a: 1 },
    { cat: "⚽ Spor", q: "2002 FIFA Dünya Kupası'nda Türkiye A Milli Futbol Takımı turnuvayı kaçıncı sırada tamamlamıştır?", opts: ["2.", "3.", "4.", "5."], a: 1 },

    // 🔬 BİLİM
    { cat: "🔬 Bilim", q: "İnsan kanına kırmızı rengini veren ve oksijen taşınmasını sağlayan protein hangisidir?", opts: ["İnsülin", "Hemoglobin", "Keratin", "Kolajen"], a: 1 },
    { cat: "🔬 Bilim", q: "Güneş sisteminde kendi ekseni etrafında diğer gezegenlerin aksine saat yönünde (doğudan batıya) dönen gezegen hangisidir?", opts: ["Mars", "Venüs", "Satürn", "Merkür"], a: 1 },
    { cat: "🔬 Bilim", q: "Elektrik akımının şiddetini ölçmek için kullanılan temel birim hangisidir?", opts: ["Volt", "Watt", "Amper", "Ohm"], a: 2 },
    { cat: "🔬 Bilim", q: "2015 yılında DNA onarımı üzerine yaptığı çalışmalarla Nobel Kimya Ödülü kazanan Türk bilim insanı kimdir?", opts: ["Oktay Sinanoğlu", "Aziz Sancar", "Cahit Arf", "Feza Gürsey"], a: 1 },
    { cat: "🔬 Bilim", q: "Dünya atmosferinde oranı en yüksek (%78) olan gaz hangisidir?", opts: ["Oksijen", "Karbondioksit", "Azot", "Argon"], a: 2 },
    { cat: "🔬 Bilim", q: "Ses hızını aşan uçakların oluşturduğu patlama sesine ne ad verilir?", opts: ["Doppler Etkisi", "Sonik Patlama", "Yankı Dalgaları", "Frekans Kayması"], a: 1 }
  ];


  const BOT_NAMES = ["Kaan_TR", "Zeynep99", "BilgeKuş", "AtlasPro", "Ege_35", "DehaMert", "SelinY"];

  let db = null, firestoreFns = null;
  let roomId = null, roomUnsub = null, isHost = false;
  let myUid = 'ar_' + Math.random().toString(36).slice(2, 10);
  let players = []; // [{ uid, name, score, isBot, lastGain }]
  let quizList = [];
  let qIndex = 0;
  let qStartTime = 0;
  let qTimer = null;
  let answeredThisQ = false;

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

   function pick10Questions() {
    // 7 kategorinin her birinden en az 1 soru alıp kalan 3 soruyu karışıktan tamamla
    const cats = Array.from(new Set(QUESTIONS.map(q => q.cat)));
    const picked = [];
    cats.forEach(c => {
      const pool = QUESTIONS.filter(q => q.cat === c).sort(() => Math.random() - 0.5);
      if (pool.length > 0) picked.push(pool[0]);
    });
    const remaining = QUESTIONS.filter(q => !picked.includes(q)).sort(() => Math.random() - 0.5);
    while (picked.length < 10 && remaining.length > 0) {
      picked.push(remaining.shift());
    }
    return picked.sort(() => Math.random() - 0.5);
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

          <div id="arena-options" style="display:grid; grid-template-columns:1fr; gap:8px;"></div>
          <div id="arena-feedback" style="margin-top:8px; font-weight:800; font-size:0.9rem; min-height:22px;"></div>
        </div>
      </div>
    `;

    document.getElementById('arena-quick-btn').onclick = startQuickBotArena;
    document.getElementById('arena-random-btn').onclick = findRandomArenaMatch;
    document.getElementById('arena-create-btn').onclick = () => createOnlineArenaRoom(false);
    document.getElementById('arena-join-btn').onclick = () => {
      const c = (document.getElementById('arena-code-input').value || '').trim().toUpperCase();
      if (c.length === 4) joinOnlineArenaRoom(c);
    };
    document.getElementById('arena-start-online-btn').onclick = () => startOnlineArenaMatch(false);
    document.getElementById('arena-force-start').onclick = () => startOnlineArenaMatch(true);
  }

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

    function listenArenaRoom(code) {
    const { doc, onSnapshot } = firestoreFns;
    let lastRenderedQ = -1;

    roomUnsub = onSnapshot(doc(db, 'arena_rooms', code), (snap) => {
      if (!snap.exists()) return;
      const data = snap.data();
      players = Array.isArray(data.players) ? data.players : [];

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
        document.getElementById('arena-lobby').style.display = 'none';
        document.getElementById('arena-stage').style.display = 'block';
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
        showArenaPodiumModal();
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
      left--;
      timerEl.textContent = `⏱️ ${Math.max(0, left)}s`;
      if (left <= 0) {
        clearInterval(qTimer);
        revealCorrectOption(item.a);
        setTimeout(async () => {
          if (isHost) {
            const nextIdx = qIndex + 1;
            if (db && firestoreFns && roomId) {
              const { doc, getDoc, updateDoc } = firestoreFns;
              const ref = doc(db, 'arena_rooms', roomId);
              const snap = await getDoc(ref);
              const latestPlayers = snap.exists() ? (snap.data().players || players) : players;
              if (nextIdx >= quizList.length) {
                await updateDoc(ref, { status: 'finished', players: latestPlayers });
              } else {
                await updateDoc(ref, { qIndex: nextIdx, players: latestPlayers });
              }
            } else {
              qIndex = nextIdx;
              runArenaQuestion();
            }
          }
        }, 1600);
      }
    }, 1000);
  }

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
        if (target && me) target.score = me.score;
        await updateDoc(ref, { players: srvPlayers });
      }
    }
  }

  function showArenaPodiumModal() {
    const old = document.getElementById('arena-podium-modal');
    if (old) old.remove();

    const sorted = players.slice().sort((a, b) => b.score - a.score);
    const myRank = sorted.findIndex(p => p.uid === myUid) + 1;
    const reward = myRank === 1 ? 150 : (myRank === 2 ? 100 : (myRank === 3 ? 60 : 25));

    if (window.ZekaSistemi) window.ZekaSistemi.puanEkle(reward);
    if (myRank <= 3 && window.OyunEfekt) window.OyunEfekt.basari();

    const medals = ['🥇', '🥈', '🥉', '4.', '5.'];
    const rowsHtml = sorted.map((p, i) => `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border-radius:10px;background:${p.uid === myUid ? 'rgba(16,185,129,0.25)' : 'rgba(30,41,59,0.85)'};border:1px solid ${p.uid === myUid ? '#34d399' : 'rgba(255,255,255,0.1)'};margin-bottom:5px;font-size:0.88rem;">
        <span><strong style="color:#fde047;margin-right:6px;">${medals[i] || (i + 1) + '.'}</strong>${p.name}</span>
        <strong style="color:#38bdf8;">${p.score} P</strong>
      </div>
    `).join('');

    const modal = document.createElement('div');
    modal.id = 'arena-podium-modal';
    modal.style.cssText = 'position:fixed;inset:0;background:rgba(2,6,23,0.86);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px;backdrop-filter:blur(4px);';
    modal.innerHTML = `
      <div style="background:linear-gradient(145deg,#1e293b,#0f172a);border:2px solid #f43f5e;border-radius:22px;padding:22px 18px;max-width:360px;width:100%;text-align:center;box-shadow:0 20px 45px rgba(0,0,0,0.75);">
        <div style="font-size:3rem;margin-bottom:6px;">${myRank === 1 ? '🏆' : (myRank <= 3 ? '🎖️' : '🎯')}</div>
        <h2 style="color:#fb7185;font-size:1.4rem;font-weight:900;margin-bottom:4px;">Arena Sıralaması (${myRank}. Oldunuz!)</h2>
        <p style="color:#4ade80;font-size:0.86rem;font-weight:700;margin-bottom:12px;">+${reward} Genel Puan Kazandınız!</p>
        <div style="text-align:left;margin-bottom:16px;">${rowsHtml}</div>
        <div style="display:flex;gap:10px;">
          <button id="arena-again-btn" type="button" style="flex:1;padding:11px;border-radius:11px;border:none;background:#e11d48;color:#fff;font-weight:800;cursor:pointer;">🔄 Tekrar Yarış</button>
          <button id="arena-close-btn" type="button" style="flex:1;padding:11px;border-radius:11px;border:1px solid rgba(255,255,255,0.2);background:#334155;color:#e2e8f0;font-weight:800;cursor:pointer;">✖️ Kapat</button>
        </div>
      </div>
    `;

    document.body.appendChild(modal);
    document.getElementById('arena-close-btn').onclick = () => {
      modal.remove();
      document.getElementById('arena-stage').style.display = 'none';
      document.getElementById('arena-lobby').style.display = 'block';
    };
    document.getElementById('arena-again-btn').onclick = () => {
      modal.remove();
      startQuickBotArena();
    };
  }

  window.initArenaGame = initArenaGame;
})();


    
  
