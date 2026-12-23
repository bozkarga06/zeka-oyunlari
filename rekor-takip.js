(function initGlobalRekorTakip() {
  const GAME_TITLES = {
    bozkarga: 'Bozkarga Uçuşu',
    dino: 'Dino Koşusu',
    blok: 'Blok Kırma',
    bricks: 'Blok Kırma',
    balon: 'Balon Patlatma',
    bubbles: 'Top Patlatma',
    top: 'Zıplayan Top',
    bounce: 'Zıplayan Top',
    yilan: 'Yılan',
    snake: 'Yılan',
    tetris: 'Tetris',
    galaksi: 'Galaksi Savaşçısı',
    galaxy: 'Galaksi Savaşçısı',
    '2048': '2048',
    g2048: '2048',
    mines: 'Mayın Tarlası',
    guess: 'Sayı Tahmin',
    simon: 'Simon Says',
    arena: 'Bilgi Yarışması Arenası',
    hizliduel: 'Kim Daha Hızlı?',
    isimsehir: 'İsim Şehir',
    sos: 'Geniş SOS',
    mangala: 'Mangala',
    satranc: 'Satranç',
    dama: 'Dama',
    tavla: 'Tavla',
    amiral: 'Amiral Battı',
    xox: 'XOX',
    othello: 'Othello',
    hafiza: 'Eşleştirme',
    kelime: 'Kelime Avı',
    kelimeara: 'Kelime Arama',
    harfcarki: 'Harf Çarkı',
    harita: 'Harita',
    plaka: 'Plaka',
    carpan: 'Çarpan',
    labirent: 'Labirent',
    mahjong: 'Mahjong',
    matkare: 'Matkare',
    nonogram: 'Nonogram',
    oklabirenti: 'Ok Labirenti',
    okpuzzle: 'Ok Puzzle',
    patibahce: 'Pati Bahçesi',
    queens: 'Queens',
    renkkoprusu: 'Renk Köprüsü',
    ruzgargulu: 'Rüzgâr Gülü',
    sayiesles: 'Sayı Eşleştirme',
    sevimlihuni: 'Sevimli Huni',
    susiralama: 'Su Sıralama',
    tangram: 'Tangram',
    tekcizgi: 'Tek Çizgi',
    vidasomun: 'Vida & Somun',
    yankiodasi: 'Yankı Odası',
       zip: 'Zip',
    ol: 'Ok Labirenti',
    mj: 'Mahjong',
    sh: 'Sevimli Huni',
    sb: 'Sayı Blokları',
    kd: 'Kilit Dişlisi',
    cu: 'Çini Ustası',
    gt: 'Gölge Terzisi',
    kt: 'Kervan Terazisi',
    rg: 'Rüzgâr Gülü',
    yo: 'Yankı Odası'
  };


  window.BB_GAME_TITLES = GAME_TITLES;

  const lastSent = {};
  let scanTimer = null;

  function getPlayerName() {
    return (
      localStorage.getItem('zeka_oyuncu_adi') ||
      localStorage.getItem('zeka_kullanici_adi') ||
      'Oyuncu'
    ).trim();
  }

  function parsePositiveInt(raw) {
    const digits = String(raw || '').replace(/[^\d]/g, '');
    return digits ? parseInt(digits, 10) : 0;
  }

  function detectActiveGameKey() {
    const sel = document.getElementById('klasik-game-select');
    if (sel && sel.value) {
      const v = String(sel.value).toLowerCase();
      if (v === 'g2048') return '2048';
      if (v === 'bricks') return 'blok';
      if (v === 'bubbles') return 'balon';
      if (v === 'bounce') return 'top';
      if (v === 'snake') return 'yilan';
      if (v === 'galaxy') return 'galaksi';
      return v;
    }
    const file = (location.pathname.split('/').pop() || '').replace(/\.html$/i, '').toLowerCase();
    return GAME_TITLES[file] ? file : '';
  }

  window.bbSaveGameHighscore = async function (gameKey, scoreVal) {
    const cleanKey = String(gameKey || '').trim().toLowerCase();
    const num = Math.floor(Number(scoreVal || 0));
    if (!cleanKey || num <= 0 || !window.db) return;
    if (num <= (lastSent[cleanKey] || 0)) return;
    lastSent[cleanKey] = num;

    try {
      const host = ['www', 'gstatic', 'com'].join('.');
      const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
      const fs = await import(modUrl);
      const ref = fs.doc(window.db, 'game_highscores', cleanKey);
      const snap = await fs.getDoc(ref);
      const prev = snap.exists() ? Number((snap.data() || {}).score || 0) : 0;
      if (num <= prev) return;

      await fs.setDoc(ref, {
        uid: localStorage.getItem('bb_player_uid') || '',
        name: getPlayerName(),
        score: num,
        updatedAt: Date.now()
      }, { merge: true });
    } catch (e) {
      delete lastSent[cleanKey];
    }
  };

  function scanAllScores() {
    if (!window.db) {
      setTimeout(scanAllScores, 600);
      return;
    }

    const domRules = [
      { sel: '#best-2048', key: '2048' },
      { sel: '#score-2048', key: '2048' },
      { sel: '#bb-my-best', key: 'blok' },
      { sel: '#bb-score', key: 'blok' },
      { sel: '#rec-max-sos', key: 'sos' }
    ];
    domRules.forEach(function (r) {
      const el = document.querySelector(r.sel);
      if (!el) return;
      const val = parsePositiveInt(el.textContent);
      if (val > 0) window.bbSaveGameHighscore(r.key, val);
    });

    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i) || '';
      const val = parsePositiveInt(localStorage.getItem(k));
      if (val <= 0) continue;
      if (/2048/i.test(k)) window.bbSaveGameHighscore('2048', val);
      else if (/dino/i.test(k)) window.bbSaveGameHighscore('dino', val);
      else if (/simon/i.test(k)) window.bbSaveGameHighscore('simon', val);
       else if (/bozkarga_([a-z0-9]+)_level/i.test(k)) {
        const m = k.match(/bozkarga_([a-z0-9]+)_level/i);
        const slug = m && m[1] ? m[1].toLowerCase() : '';
        if (slug && GAME_TITLES[slug]) window.bbSaveGameHighscore(slug, val);
      }

    }

    const activeKey = detectActiveGameKey();
    if (activeKey) {
      const scoreNodes = document.querySelectorAll('[id*="score"], [id*="skor"], [id*="best"], [id*="rekor"]');
      scoreNodes.forEach(function (el) {
        if (el.children.length > 0) return;
        const val = parsePositiveInt(el.textContent);
        if (val > 0 && val < 10000000) {
          window.bbSaveGameHighscore(activeKey, val);
        }
      });
    }
  }

  function schedule() {
    clearTimeout(scanTimer);
    scanTimer = setTimeout(scanAllScores, 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', schedule);
  } else {
    schedule();
  }
  const obs = new MutationObserver(schedule);
  obs.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
})();
