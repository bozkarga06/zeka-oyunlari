(function initSifreliSoz() {
  const GAME_ID = 'sifrelisoz';
  const LEVEL_KEY = 'bozkarga_sifrelisoz_level';
  const SCORE_KEY = 'bozkarga_sifrelisoz_best';
  const ORDER_KEY = 'bozkarga_sifrelisoz_order';
  const MAX_ERR = 3;
  window.REKLAM_AKTIF = Boolean(window.REKLAM_AKTIF);

  const PUZZLES = Array.of(
    { tur: 'Atasözü', metin: 'DAMLAYA DAMLAYA GÖL OLUR.' },
    { tur: 'Atasözü', metin: 'SAKLAMANI SAMAN GELİR ZAMANI.' },
    { tur: 'Atasözü', metin: 'ACELE İŞE ŞEYTAN KARIŞIR.' },
    { tur: 'Atasözü', metin: 'BİR ELİN NESİ VAR İKİ ELİN SESİ VAR.' },
    { tur: 'Atasözü', metin: 'TATLI DİL YILANI DELİĞİNDEN ÇIKARIR.' },
    { tur: 'Atasözü', metin: 'İŞLEYEN DEMİR PAS TUTMAZ.' },
    { tur: 'Atasözü', metin: 'GÜNEŞ GİRMEYEN EVE DOKTOR GİRER.' },
    { tur: 'Atasözü', metin: 'AZICIK AŞIM KAYGISIZ BAŞIM.' },
    { tur: 'Atasözü', metin: 'AYAĞINI YORGANINA GÖRE UZAT.' },
    { tur: 'Atasözü', metin: 'BAKIŞI GÜZEL SÖZÜ BALDAN TATLI.' },
    { tur: 'Deyim', metin: 'GÖZÜ DÖRT AÇIP ETRAFI KOLLAMAK.' },
    { tur: 'Deyim', metin: 'KULAĞINA KÜPE OLACAK BİR SÖZ.' },
    { tur: 'Deyim', metin: 'AĞZI KULAKLARINA VARMAK.' },
    { tur: 'Deyim', metin: 'İĞNE İLE KUYU KAZMAK.' },
    { tur: 'Deyim', metin: 'TAŞ ÜSTÜNDE TAŞ BIRAKMAMAK.' },
    { tur: 'Deyim', metin: 'SÜTTEN AĞZI YANAN YOĞURDU ÜFLER.' },
    { tur: 'Deyim', metin: 'BİR TAŞLA İKİ KUŞ VURMAK.' },
    { tur: 'Deyim', metin: 'DİLİNE DOLANMIŞ ESKİ TÜRKÜ.' },
    { tur: 'Deyim', metin: 'ELİ AYAĞI BİRBİRİNE DOLAŞMAK.' },
    { tur: 'Deyim', metin: 'GÖNLÜ FERAH YÜZÜ GÜLEÇ.' },
    { tur: 'Ortak Tema: Kahvaltı', metin: 'SICAK SİMİT TAZE ÇAY PEYNİR ZEYTİN.' },
    { tur: 'Ortak Tema: Deniz', metin: 'DALGA SESİ MARTI FENER LİMAN.' },
    { tur: 'Ortak Tema: Kitaplık', metin: 'ROMAN ŞİİR DEFTER AYRAÇ KALEM.' },
    { tur: 'Ortak Tema: Mevsim', metin: 'İLKBAHAR YAZ SONBAHAR KIŞ.' },
    { tur: 'Ortak Tema: Gökyüzü', metin: 'YILDIZ BULUT GÜNEŞ AY GEZEGEN.' },
    { tur: 'Ortak Tema: Mutfak', metin: 'TENCERE TAVA KEPÇE KAŞIK SÜZGEÇ.' },
    { tur: 'Ortak Tema: Müzik', metin: 'KEMAN GİTAR PİYANO NEY BAĞLAMA.' },
    { tur: 'Ortak Tema: Yolculuk', metin: 'BİLET VALİZ HARİTA PUSULA DURAK.' },
    { tur: 'Ortak Tema: Doğa', metin: 'ORMAN DERE YAYLA VADİ ŞELALE.' },
    { tur: 'Ortak Tema: Spor', metin: 'KOŞU YÜZME SATRANÇ TENİS KÜREK.' },
    { tur: 'Atasözü', metin: 'AĞAÇ YAŞ İKEN EĞİLİR.' },
    { tur: 'Atasözü', metin: 'AK AKÇE KARA GÜN İÇİNDİR.' },
    { tur: 'Atasözü', metin: 'AKIL YAŞTA DEĞİL BAŞTADIR.' },
    { tur: 'Atasözü', metin: 'ASLAN YATTIĞI YERDEN BELLİ OLUR.' },
    { tur: 'Atasözü', metin: 'ATEŞ OLMAYAN YERDEN DUMAN ÇIKMAZ.' },
    { tur: 'Atasözü', metin: 'AZ VEREN CANDAN ÇOK VEREN MALDAN.' },
    { tur: 'Atasözü', metin: 'BAŞA GELEN ÇEKİLİR.' },
    { tur: 'Atasözü', metin: 'BESLE KARGAYI OYSUN GÖZÜNÜ.' },
    { tur: 'Atasözü', metin: 'BİLMEMEK AYIP DEĞİL ÖĞRENMEMEK AYIP.' },
    { tur: 'Atasözü', metin: 'BUGÜNÜN İŞİNİ YARINA BIRAKMA.' },
    { tur: 'Atasözü', metin: 'CAN ÇIKMAYINCA HUY ÇIKMAZ.' },
    { tur: 'Atasözü', metin: 'ÇAĞRILAN YERE ERİNME ÇAĞRILMAYAN YERE GÖRÜNME.' },
    { tur: 'Atasözü', metin: 'ÇİVİ ÇİVİYİ SÖKER.' },
    { tur: 'Atasözü', metin: 'DAĞ DAĞA KAVUŞMAZ İNSAN İNSANA KAVUŞUR.' },
    { tur: 'Atasözü', metin: 'DEMİR TAVINDA DÖVÜLÜR.' },
    { tur: 'Atasözü', metin: 'DENİZE DÜŞEN YILANA SARILIR.' },
    { tur: 'Atasözü', metin: 'DİKENİNE KATLANAN GÜLÜNÜ KOKLAR.' },
    { tur: 'Atasözü', metin: 'DOST KARA GÜNDE BELLİ OLUR.' },
    { tur: 'Atasözü', metin: 'EL ELDEN ÜSTÜNDÜR.' },
    { tur: 'Atasözü', metin: 'EMEK OLMADAN YEMEK OLMAZ.' },
    { tur: 'Atasözü', metin: 'ERKEN KALKAN YOL ALIR.' },
    { tur: 'Atasözü', metin: 'ESKİ DOST DÜŞMAN OLMAZ.' },
    { tur: 'Atasözü', metin: 'FAZLA MAL GÖZ ÇIKARMAZ.' },
    { tur: 'Atasözü', metin: 'GÜLME KOMŞUNA GELİR BAŞINA.' },
    { tur: 'Atasözü', metin: 'HAMAMA GİREN TERLER.' },
    { tur: 'Atasözü', metin: 'HER İŞİN BAŞI SAĞLIK.' },
    { tur: 'Atasözü', metin: 'İNSAN İNSANIN AYNASIDIR.' },
    { tur: 'Atasözü', metin: 'İYİLİK EDEN İYİLİK BULUR.' },
    { tur: 'Atasözü', metin: 'KALEM KILIÇTAN KESKİNDİR.' },
    { tur: 'Atasözü', metin: 'KOMŞU KOMŞUNUN KÜLÜNE MUHTAÇTIR.' },
    { tur: 'Atasözü', metin: 'KORKUNUN ECELE FAYDASI YOKTUR.' },
    { tur: 'Atasözü', metin: 'LAFLA PEYNİR GEMİSİ YÜRÜMEZ.' },
    { tur: 'Atasözü', metin: 'NE EKERSEN ONU BİÇERSİN.' },
    { tur: 'Atasözü', metin: 'ÖFKEYLE KALKAN ZARARLA OTURUR.' },
    { tur: 'Atasözü', metin: 'SABIR ACI İSE DE MEYVESİ TATLIDIR.' },
    { tur: 'Deyim', metin: 'AÇIK KAPI BIRAKMAK.' },
    { tur: 'Deyim', metin: 'AĞIR BAŞLI DAVRANMAK.' },
    { tur: 'Deyim', metin: 'AKLA KARAYI SEÇMEK.' },
    { tur: 'Deyim', metin: 'ALTIN GİBİ KALBİ OLMAK.' },
    { tur: 'Deyim', metin: 'ARADAN SU SIZMAMAK.' },
    { tur: 'Deyim', metin: 'BAŞ TACI ETMEK.' },
    { tur: 'Deyim', metin: 'BİNBİR DEREDEN SU GETİRMEK.' },
    { tur: 'Deyim', metin: 'BURUN KIVIRMAK.' },
    { tur: 'Deyim', metin: 'CAN KULAĞI İLE DİNLEMEK.' },
    { tur: 'Deyim', metin: 'ÇAM DEVİRMEK.' },
    { tur: 'Deyim', metin: 'DAMARINA BASMAK.' },
    { tur: 'Deyim', metin: 'DİLİNİ TUTMAK.' },
    { tur: 'Deyim', metin: 'ETEKLE ZİL ÇALMAK.' },
    { tur: 'Deyim', metin: 'GÖZ BOYAMAK.' },
    { tur: 'Deyim', metin: 'GÖZDEN DÜŞMEK.' },
    { tur: 'Deyim', metin: 'GÖZE GİRMEK.' },
    { tur: 'Deyim', metin: 'HAVADAN SUDAN KONUŞMAK.' },
    { tur: 'Deyim', metin: 'İPE UN SERMEK.' },
    { tur: 'Deyim', metin: 'KULAK ASMAK.' },
    { tur: 'Deyim', metin: 'PABUCU DAMA ATILMAK.' },
    { tur: 'Ortak Tema: Meyve', metin: 'ELMA ARMUT KİRAZ ŞEFTALİ İNCİR.' },
    { tur: 'Ortak Tema: Sebze', metin: 'DOMATES BİBER PATLICAN KABAK HAVUÇ.' },
    { tur: 'Ortak Tema: Renkler', metin: 'MAVİ YEŞİL SARI TURUNCU LACİVERT.' },
    { tur: 'Ortak Tema: Çiçekler', metin: 'LALE SÜMBÜL NERGİS KARANFİL MENEKŞE.' },
    { tur: 'Ortak Tema: Ağaçlar', metin: 'ÇINAR MEŞE KAVAK SEDİR ZEYTİN.' },
    { tur: 'Ortak Tema: Kuşlar', metin: 'MARTI SERÇE KIRLANGIÇ LEYLEK BAYKUŞ.' },
    { tur: 'Ortak Tema: Ulaşım', metin: 'VAPUR TRAMVAY METRO TREN OTOBÜS.' },
    { tur: 'Ortak Tema: Meslek', metin: 'MİMAR HEKİM ÖĞRETMEN TERZİ KAPTAN.' },
    { tur: 'Ortak Tema: Kırtasiye', metin: 'DEFTER SİLGİ CETVEL PERGEL MAKAS.' },
    { tur: 'Ortak Tema: Tatlı', metin: 'BAKLAVA SÜTLAÇ KÜNEFE AŞURE LOKMA.' },
    { tur: 'Ortak Tema: Giysi', metin: 'CEKET KAZAK GÖMLEK ATKI ELDİVEN.' },
    { tur: 'Ortak Tema: Bahçe', metin: 'ÇİT SAKSI TOPRAK KÜREK SULAMA.' },
    { tur: 'Ortak Tema: Hava', metin: 'YAĞMUR RÜZGAR DOLU SİS FIRTINA.' },
    { tur: 'Ortak Tema: Ev', metin: 'SALON BALKON KİLER ANTRE TERAS.' },
    { tur: 'Ortak Tema: Tarih', metin: 'SİKKE KİTABE KALE KEMER MOZAİK.' }
  );


  const KB_ROWS = Array.of(
    Array.of('Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P', 'Ğ', 'Ü'),
    Array.of('A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'Ş', 'İ'),
    Array.of('Z', 'X', 'C', 'V', 'B', 'N', 'M', 'Ö', 'Ç')
  );

  function upTR(str) {
    return String(str || '').trim().toLocaleUpperCase('tr-TR');
  }

  function isLetterTR(ch) {
    return /^[A-ZÇĞİÖŞÜ]$/.test(ch);
  }
  let level = parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10) || 1;
  let totalScore = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10) || 0;
  let autoFill = true;
    const CAT_KEY = 'bozkarga_sifrelisoz_cat';
  let activeCat = localStorage.getItem(CAT_KEY) || 'all';
  const SOLVED_KEY = 'bozkarga_sifrelisoz_solved';
  let currentGlobalIdx = 0;

  function getSolvedSet() {
    try {
      const saved = JSON.parse(localStorage.getItem(SOLVED_KEY) || '[]');
      return new Set(Array.isArray(saved) ? saved : []);
    } catch (e) {
      return new Set();
    }
  }

  function markCurrentSolved() {
    const solvedSet = getSolvedSet();
    solvedSet.add(currentGlobalIdx);
    localStorage.setItem(SOLVED_KEY, JSON.stringify(Array.from(solvedSet)));
  }

  function getOrderedIndicesForCategory() {
    const order = getShuffledOrder(PUZZLES.length);
    const filteredOrder = order.filter(function (globalIdx) {
      return matchesCategory(PUZZLES[globalIdx], activeCat);
    });
    if (filteredOrder.length > 0) return filteredOrder;
    return getFilteredPool().map(function (entry) { return entry.idx; });
  }

  function matchesCategory(item, cat) {
    if (cat === 'all') return true;
    if (cat === 'Ortak Tema') return String(item.tur || '').indexOf('Ortak Tema') === 0;
    return item.tur === cat;
  }

  function getFilteredPool() {
    const out = Array.of();
    PUZZLES.forEach(function (item, idx) {
      if (matchesCategory(item, activeCat)) {
        out.push({ item: item, idx: idx });
      }
    });
    return out.length > 0 ? out : PUZZLES.map(function (item, idx) { return { item: item, idx: idx }; });
  }

   function syncFilterUI() {
    document.querySelectorAll('.ss-cat-btn').forEach(function (btn) {
      btn.classList.toggle('active', btn.dataset.cat === activeCat);
    });
    const picker = document.getElementById('ss-picker');
    if (!picker) return;
    const ordered = getOrderedIndicesForCategory();
    const solvedSet = getSolvedSet();
    picker.innerHTML = '';
    for (let i = 1; i <= ordered.length; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      const doneMark = solvedSet.has(ordered[i - 1]) ? ' ✓' : '';
      opt.textContent = 'Bölüm ' + i + '/' + ordered.length + doneMark;
      if (i === ((level - 1) % ordered.length) + 1) opt.selected = true;
      picker.appendChild(opt);
    }
  }


  let errors = 0;
  let hintCount = 0;
  let finished = false;
  let currentItem = null;
  let words = Array.of();
  let letterToNum = {};
  let numToLetter = {};
  let givenLetters = new Set();
  let userByCoord = {};
  let wrongCoords = new Set();
  let editableCoords = Array.of();
  let cursorIdx = 0;

  function coordKey(wi, ci) {
    return wi + '_' + ci;
  }


  function getShuffledOrder(total) {
    try {
      const saved = JSON.parse(localStorage.getItem(ORDER_KEY) || 'null');
      if (Array.isArray(saved) && saved.length === total) return saved;
    } catch (e) {}
    const arr = Array.from({ length: total }, function (_, i) { return i; });
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    localStorage.setItem(ORDER_KEY, JSON.stringify(arr));
    return arr;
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

  function requestHintAd(onGranted) {
    if (hintCount < 1 || !window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      onGranted();
      return;
    }
    document.getElementById('ss-msg').textContent = 'İpucu için kısa reklam açılıyor...';
    window.gosterOdulluReklam(onGranted, function () {
      document.getElementById('ss-msg').textContent = 'Reklam tamamlanmadığı için harf açılmadı.';
    });
  }

    function startLevel(lvl) {
    const pool = getFilteredPool();
    level = ((Math.max(1, lvl) - 1) % pool.length) + 1;
    localStorage.setItem(LEVEL_KEY, String(level));
    const order = getShuffledOrder(PUZZLES.length);
    const filteredOrder = order.filter(function (globalIdx) {
      return matchesCategory(PUZZLES[globalIdx], activeCat);
    });
    const chosenIdx = filteredOrder.length > 0
      ? filteredOrder[(level - 1) % filteredOrder.length]
      : pool[(level - 1) % pool.length].idx;
          currentGlobalIdx = chosenIdx;
    currentItem = PUZZLES[chosenIdx];
    syncFilterUI();

    const fullText = upTR(currentItem.metin);
    words = fullText.split(/\s+/);

    const unique = Array.of();
    for (let i = 0; i < fullText.length; i++) {
      const ch = fullText.charAt(i);
      if (isLetterTR(ch) && unique.indexOf(ch) === -1) unique.push(ch);
    }

    const nums = Array.from({ length: unique.length }, function (_, i) { return i + 1; });
    for (let i = nums.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = nums[i];
      nums[i] = nums[j];
      nums[j] = tmp;
    }

    letterToNum = {};
    numToLetter = {};
    unique.forEach(function (ch, idx) {
      letterToNum[ch] = nums[idx];
      numToLetter[nums[idx]] = ch;
    });

    const openTarget = Math.min(5, Math.max(3, Math.floor(unique.length / 3)));
    const shuffledUnique = unique.slice().sort(function () { return Math.random() - 0.5; });
     givenLetters = new Set(shuffledUnique.slice(0, openTarget));
    userByCoord = {};
    wrongCoords = new Set();
    words.forEach(function (w, wi) {
      for (let ci = 0; ci < w.length; ci++) {
        const ch = w.charAt(ci);
        if (isLetterTR(ch) && givenLetters.has(ch)) {
          userByCoord[coordKey(wi, ci)] = ch;
        }
      }
    });

    errors = 0;
    hintCount = 0;
    finished = false;
    rebuildEditableCoords();
    cursorIdx = 0;
    document.getElementById('ss-msg').textContent = 'Açılışta ' + givenLetters.size + ' harf açık. Aynı rakamlara harfleri girip Kontrol Et\'e bas.';
    render();

  }

  function rebuildEditableCoords() {
    editableCoords = Array.of();
    words.forEach(function (w, wi) {
      for (let ci = 0; ci < w.length; ci++) {
        const ch = w.charAt(ci);
        if (isLetterTR(ch) && !givenLetters.has(ch)) {
          editableCoords.push({ wi: wi, ci: ci, ch: ch, num: letterToNum[ch] });
        }
      }
    });
    if (cursorIdx >= editableCoords.length) cursorIdx = Math.max(0, editableCoords.length - 1);
  }

    function moveCursor(step) {
    if (editableCoords.length === 0) return;
    for (let k = 1; k <= editableCoords.length; k++) {
      const idx = (cursorIdx + step * k + editableCoords.length * 4) % editableCoords.length;
      const item = editableCoords[idx];
      if (!userByCoord[coordKey(item.wi, item.ci)]) {
        cursorIdx = idx;
        render();
        return;
      }
    }
    cursorIdx = (cursorIdx + step + editableCoords.length) % editableCoords.length;
    render();
  }

  function isPuzzleSolved() {
    return editableCoords.every(function (e) {
      return userByCoord[coordKey(e.wi, e.ci)] === e.ch;
    });
  }

    function render(shake) {
    const solvedSet = getSolvedSet();
    const isCurrentDone = solvedSet.has(currentGlobalIdx);
    const baseTag = currentItem ? currentItem.tur : 'Şifreli Söz';
    document.getElementById('ss-lvl').textContent =
      'Bölüm ' + level + ' • ' + solvedSet.size + '/' + PUZZLES.length;
    document.getElementById('ss-err').textContent = 'Hatalar: ' + errors + '/' + MAX_ERR;
    document.getElementById('ss-score').textContent = 'Puan: ' + totalScore;
    document.getElementById('ss-tag').textContent = isCurrentDone ? (baseTag + ' ✓') : baseTag;
    document.getElementById('ss-hint-btn').textContent =
      (window.REKLAM_AKTIF && hintCount >= 1) ? '🎬 Harfi Aç' : '💡 Harfi Aç';

    const activeCoord = editableCoords[cursorIdx] || null;
    const activeNum = activeCoord ? activeCoord.num : -1;

    const board = document.getElementById('ss-board');
    board.innerHTML = '';

    words.forEach(function (w, wi) {
      const line = document.createElement('div');
      line.className = 'ss-line';
      for (let ci = 0; ci < w.length; ci++) {
        const ch = w.charAt(ci);
        if (!isLetterTR(ch)) {
          const p = document.createElement('span');
          p.className = 'ss-punct';
          p.textContent = ch;
          line.appendChild(p);
          continue;
        }
         const num = letterToNum[ch];
        const cKey = coordKey(wi, ci);
        const isGiven = givenLetters.has(ch);
        const val = userByCoord[cKey] || '';
        const slot = document.createElement('div');
        slot.className = 'ss-slot';
        if (finished) slot.classList.add('solved-cell');
        else if (isGiven) slot.classList.add('given');
        else if (activeCoord && activeCoord.wi === wi && activeCoord.ci === ci) slot.classList.add('cursor');
        else if (wrongCoords.has(cKey)) slot.classList.add('wrong-cell');
        else if (num === activeNum) slot.classList.add('same-num');
        if (shake && wrongCoords.has(cKey)) slot.classList.add('shake');


        const box = document.createElement('div');
        box.className = 'ss-box';
        box.textContent = val;

        const code = document.createElement('span');
        code.className = 'ss-num';
        code.textContent = String(num);

        slot.appendChild(box);
        slot.appendChild(code);

        if (!isGiven && !finished) {
          slot.onclick = function () {
            const found = editableCoords.findIndex(function (e) { return e.wi === wi && e.ci === ci; });
            if (found !== -1) {
              cursorIdx = found;
              render();
            }
          };
        }
        line.appendChild(slot);
      }
      board.appendChild(line);
    });

     document.querySelectorAll('.ss-key').forEach(function (btn) {
      btn.classList.remove('done-key');
    });

  }

    function handleLetter(raw) {
    if (finished || editableCoords.length === 0) return;
    const ch = upTR(raw);
    const active = editableCoords[cursorIdx];
    if (!active) return;
    const cKey = coordKey(active.wi, active.ci);
    userByCoord[cKey] = ch;
    wrongCoords.delete(cKey);
    if (window.OyunEfekt) window.OyunEfekt.tikla();
    moveCursor(1);
  }

  function clearCurrentBox() {
    if (finished || editableCoords.length === 0) return;
    const active = editableCoords[cursorIdx];
    if (!active) return;
    const cKey = coordKey(active.wi, active.ci);
    delete userByCoord[cKey];
    wrongCoords.delete(cKey);
    render();
  }

  function checkSolution() {
    if (finished || editableCoords.length === 0) return;
    const emptyCount = editableCoords.filter(function (e) {
      return !userByCoord[coordKey(e.wi, e.ci)];
    }).length;
    if (emptyCount > 0) {
      document.getElementById('ss-msg').textContent = emptyCount + ' boş kutu var, önce tüm harfleri doldur.';
      render();
      return;
    }

    wrongCoords = new Set();
    editableCoords.forEach(function (e) {
      const cKey = coordKey(e.wi, e.ci);
      if (userByCoord[cKey] !== e.ch) {
        wrongCoords.add(cKey);
      }
    });

    if (wrongCoords.size === 0 && isPuzzleSolved()) {
      finished = true;
      markCurrentSolved();
      syncFilterUI();
      const bonus = Math.max(40, 120 - errors * 25);
      addHubScore(bonus);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('ss-msg').textContent = 'Tamamı doğru! +' + bonus + ' puan.';
      render();
      setTimeout(function () { startLevel(level + 1); }, 1400);
      return;
    }

    errors += 1;
    if (window.OyunEfekt) window.OyunEfekt.hata();
    if (errors >= MAX_ERR) {
      finished = true;
      editableCoords.forEach(function (e) {
        userByCoord[coordKey(e.wi, e.ci)] = e.ch;
      });
      wrongCoords = new Set();
      document.getElementById('ss-msg').textContent = 'Can hakkın bitti! Doğrusu açıldı, bölüm yenileniyor...';
      render();
      setTimeout(function () { startLevel(level); }, 1800);
    } else {
      document.getElementById('ss-msg').textContent =
        wrongCoords.size + ' kutu hatalı! Kalan hak: ' + (MAX_ERR - errors);
      render(true);
    }
  }


  const kbEl = document.getElementById('ss-kb');
  KB_ROWS.forEach(function (row) {
    const rDiv = document.createElement('div');
    rDiv.className = 'ss-kb-row';
    row.forEach(function (k) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ss-key';
      btn.dataset.ch = k;
      btn.textContent = k;
      btn.onclick = function () { handleLetter(k); };
      rDiv.appendChild(btn);
    });
    kbEl.appendChild(rDiv);
  });

    document.getElementById('ss-check-btn').onclick = checkSolution;
  document.getElementById('ss-prev-btn').onclick = function () { moveCursor(-1); };
  document.getElementById('ss-next-btn').onclick = function () { moveCursor(1); };
  document.getElementById('ss-hint-btn').onclick = function () {
    if (finished || editableCoords.length === 0) return;
    requestHintAd(function () {
      hintCount += 1;
      const active = editableCoords[cursorIdx];
      if (active) {
        userByCoord[coordKey(active.wi, active.ci)] = active.ch;
        wrongCoords.delete(coordKey(active.wi, active.ci));
        moveCursor(1);
      }
    });
  };


  document.addEventListener('keydown', function (e) {
    if (finished || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      moveCursor(-1);
      } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      moveCursor(1);
    } else if (e.key === 'Backspace') {
      e.preventDefault();
      clearCurrentBox();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      checkSolution();
    } else if (e.key.length === 1 && /^[a-zA-ZçğıöşüÇĞİÖŞÜ]$/.test(e.key)) {

      e.preventDefault();
      handleLetter(e.key);
    }
  });

  setTimeout(async function checkMaintenance() {
    if (!window.db) return;
    try {
      const host = ['www', 'gstatic', 'com'].join('.');
      const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
      const fs = await import(modUrl);
      const snap = await fs.getDoc(fs.doc(window.db, 'ayarlar', 'yayindaki_oyunlar'));
      if (snap.exists() && snap.data()[GAME_ID] === false) {
        const wrap = document.querySelector('.ss-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div style="padding:26px 12px;text-align:center;">' +
            '<div style="font-size:1.1rem;font-weight:900;color:#22d3ee;margin-bottom:8px;">Şifreli Söz Bakımda</div>' +
            '<a href="index.html" style="display:inline-block;padding:9px 16px;border-radius:10px;background:#22d3ee;color:#082f49;font-weight:900;text-decoration:none;">Anasayfaya Dön</a>' +
            '</div>';
        }
      }
    } catch (e) {}
  }, 700);
  document.querySelectorAll('.ss-cat-btn').forEach(function (btn) {
    btn.onclick = function () {
      activeCat = btn.dataset.cat || 'all';
      localStorage.setItem(CAT_KEY, activeCat);
      startLevel(1);
    };
  });

  const pickerEl = document.getElementById('ss-picker');
  if (pickerEl) {
    pickerEl.onchange = function () {
      startLevel(parseInt(pickerEl.value, 10) || 1);
    };
  }

  startLevel(level);
})();
