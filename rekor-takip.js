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

    function normalizeGameKey(raw) {
    const v = String(raw || '').trim().toLowerCase();
    if (v === 'g2048') return '2048';
    if (v === 'bricks') return 'blok';
    if (v === 'bubbles') return 'balon';
    if (v === 'bounce') return 'top';
    if (v === 'snake') return 'yilan';
    if (v === 'galaxy') return 'galaksi';
    return v;
  }

  function detectActiveGameKey() {
    const sel = document.getElementById('klasik-game-select');
    const urlOyun = new URLSearchParams(location.search).get('oyun');
    if (sel) {
      const activePanel = document.querySelector('.game-panel.active');
      if (activePanel && activePanel.id && activePanel.id.indexOf('panel-') === 0) {
        return normalizeGameKey(activePanel.id.slice(6));
      }
      if (urlOyun) return normalizeGameKey(urlOyun);
      if (sel.value) return normalizeGameKey(sel.value);
    }
    if (urlOyun) return normalizeGameKey(urlOyun);
    const file = (location.pathname.split('/').pop() || '').replace(/\.html$/i, '').toLowerCase();
    if (file === 'index' || file === 'vitrin' || file === 'arena-vitrin') return '';
    return GAME_TITLES[file] ? file : '';
  }

  async function renderTopRecordBanner() {
    const key = detectActiveGameKey();
    const oldBar = document.getElementById('bb-universal-record-bar');
    if (!key) {
      if (oldBar) oldBar.remove();
      return;
    }

    let bar = oldBar;
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'bb-universal-record-bar';
      bar.style.cssText =
        'order:2;width:100%;max-width:560px;margin:0 auto 8px auto;padding:6px 10px;' +
        'border-radius:11px;background:rgba(15,23,42,0.92);border:1px solid rgba(56,189,248,0.35);' +
        'display:flex;justify-content:space-between;align-items:center;gap:8px;' +
        'font-size:0.74rem;font-weight:800;color:#cbd5e1;';
      const nav = document.querySelector('.hub-nav');
      if (nav && nav.parentNode) {
        nav.insertAdjacentElement('afterend', bar);
      } else {
        document.body.insertBefore(bar, document.body.firstChild);
      }
    }

    const myKey = 'bb_my_best_score_' + key;
    const myBest = parsePositiveInt(localStorage.getItem(myKey));
    let worldScore = myBest;
    let worldName = myBest > 0 ? getPlayerName() : '-';

    if (window.db) {
      try {
        const host = ['www', 'gstatic', 'com'].join('.');
        const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
        const fs = await import(modUrl);
        const snap = await fs.getDoc(fs.doc(window.db, 'game_highscores', key));
        if (snap.exists()) {
          const d = snap.data() || {};
          const sc = Number(d.score || 0);
          if (sc >= worldScore && sc > 0) {
            worldScore = sc;
            worldName = String(d.name || 'Oyuncu').trim();
          }
        }
      } catch (e) {}
    }

    const label = GAME_TITLES[key] || key.toUpperCase();
    bar.innerHTML =
      '<span style="color:#4ade80;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">🏆 ' +
        label + ' Rekor: ' + worldScore.toLocaleString('tr-TR') + (worldScore > 0 ? ' (' + worldName + ')' : '') +
      '</span>' +
      '<span style="color:#94a3b8;white-space:nowrap;">Senin: ' + myBest.toLocaleString('tr-TR') + '</span>';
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
        if (el.children.length > 0 || el.closest('#bb-universal-record-bar')) return;
        const val = parsePositiveInt(el.textContent);
        if (val > 0 && val < 10000000) {
          const prevMine = parsePositiveInt(localStorage.getItem('bb_my_best_score_' + activeKey));
          if (val > prevMine) localStorage.setItem('bb_my_best_score_' + activeKey, String(val));
          window.bbSaveGameHighscore(activeKey, val);
        }
      });
    }
    renderTopRecordBanner();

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
