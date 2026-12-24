(function initAnagramCaprazi() {
  const GAME_ID = 'anagramcaprazi';
  const LEVEL_KEY = 'bozkarga_anagramcaprazi_level';
  const SCORE_KEY = 'bozkarga_anagramcaprazi_best';
  window.REKLAM_AKTIF = Boolean(window.REKLAM_AKTIF);

  // Çevrimdışı durumda da doğrudan oynanabilen yerleşik anagram paketleri
  const BUILTIN_SETS = Array.of(
    { root: 'LEOPAR', words: Array.of('LEOPAR', 'PERA', 'ELMA', 'ARPA', 'PARE', 'OPAL', 'ROLA') },
    { root: 'KALEMİ', words: Array.of('KALEM', 'KELAM', 'ALEM', 'ELMA', 'KALE', 'AMEL', 'İMLA') },
    { root: 'KARPUZ', words: Array.of('KARPUZ', 'ARZU', 'PARK', 'KURA', 'ZURNA', 'KUPA') },
    { root: 'KARTAL', words: Array.of('KARTAL', 'TARLA', 'KART', 'KRAL', 'ATAL', 'KARA', 'ALAK') },
    { root: 'MERAKL', words: Array.of('MERAK', 'KREM', 'KARE', 'AMEL', 'ALEM', 'EMİR') },
    { root: 'SARMAK', words: Array.of('SARMAK', 'MARKA', 'KARMA', 'RAKAM', 'ARAMA', 'KASA', 'MASA') },
    { root: 'KİTAPL', words: Array.of('KİTAP', 'PATİK', 'TALİP', 'İPTAL', 'KALP', 'ATIK') },
    { root: 'BAŞLIK', words: Array.of('BAŞLIK', 'BASKI', 'AKIŞ', 'ALIK', 'KISA', 'AŞIK') }
  );

  function upTR(str) {
    return String(str || '').trim().toLocaleUpperCase('tr-TR');
  }

  function countLetters(word) {
    const map = {};
    for (let i = 0; i < word.length; i++) {
      const ch = word.charAt(i);
      map[ch] = (map[ch] || 0) + 1;
    }
    return map;
  }

  function canBuildFrom(word, poolMap) {
    const need = countLetters(word);
    const keys = Object.keys(need);
    for (let i = 0; i < keys.length; i++) {
      const ch = keys[i];
      if ((poolMap[ch] || 0) < need[ch]) return false;
    }
    return true;
  }

  function collectSubAnagrams(rootWord, fallbackWords) {
    const poolMap = countLetters(rootWord);
    const valid = new Set();
    fallbackWords.forEach(function (w) {
      const u = upTR(w);
      if (u.length >= 3 && u.length <= rootWord.length && canBuildFrom(u, poolMap)) {
        valid.add(u);
      }
    });
    if (window.HARICI_TDK_SOZLUK instanceof Set) {
      window.HARICI_TDK_SOZLUK.forEach(function (raw) {
        const u = upTR(raw);
        if (u.length >= 3 && u.length <= rootWord.length && /^[A-ZÇĞİÖŞÜ]+$/.test(u) && canBuildFrom(u, poolMap)) {
          valid.add(u);
        }
      });
    }
    return Array.from(valid);
  }

  function buildCrosswordLayout(candidateWords) {
    const sorted = candidateWords
      .slice()
      .sort(function (a, b) { return b.length - a.length; })
      .slice(0, 14);
    const occupied = {};
    const placed = Array.of();

    function keyOf(r, c) { return r + ',' + c; }

    function canPlace(word, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      if (occupied[keyOf(r - dr, c - dc)]) return false;
      if (occupied[keyOf(r + dr * word.length, c + dc * word.length)]) return false;

      let crosses = 0;
      for (let i = 0; i < word.length; i++) {
        const nr = r + dr * i;
        const nc = c + dc * i;
        const existing = occupied[keyOf(nr, nc)];
        if (existing) {
          if (existing !== word.charAt(i)) return false;
          crosses += 1;
        } else {
          if (occupied[keyOf(nr + dc, nc + dr)] || occupied[keyOf(nr - dc, nc - dr)]) {
            return false;
          }
        }
      }
      return placed.length === 0 || crosses >= 1;
    }

    function commit(word, r, c, dir) {
      const dr = dir === 'V' ? 1 : 0;
      const dc = dir === 'H' ? 1 : 0;
      const coords = Array.of();
      for (let i = 0; i < word.length; i++) {
        const nr = r + dr * i;
        const nc = c + dc * i;
        occupied[keyOf(nr, nc)] = word.charAt(i);
        coords.push(keyOf(nr, nc));
      }
      placed.push({ word: word, r: r, c: c, dir: dir, coords: coords, solved: false });
    }

    if (sorted.length > 0) commit(sorted[0], 0, 0, 'V');

    for (let wi = 1; wi < sorted.length && placed.length < 7; wi++) {
      const w = sorted[wi];
      let done = false;
      for (let pi = 0; pi < placed.length && !done; pi++) {
        const p = placed[pi];
        const nextDir = p.dir === 'V' ? 'H' : 'V';
        for (let a = 0; a < p.word.length && !done; a++) {
          for (let b = 0; b < w.length && !done; b++) {
            if (p.word.charAt(a) !== w.charAt(b)) continue;
            const anchorR = p.r + (p.dir === 'V' ? a : 0);
            const anchorC = p.c + (p.dir === 'H' ? a : 0);
            const startR = anchorR - (nextDir === 'V' ? b : 0);
            const startC = anchorC - (nextDir === 'H' ? b : 0);
            if (canPlace(w, startR, startC, nextDir)) {
              commit(w, startR, startC, nextDir);
              done = true;
            }
          }
        }
      }
    }

    let minR = 999, maxR = -999, minC = 999, maxC = -999;
    Object.keys(occupied).forEach(function (k) {
      const parts = k.split(',');
      const r = Number(parts[0]);
      const c = Number(parts[1]);
      if (r < minR) minR = r;
      if (r > maxR) maxR = r;
      if (c < minC) minC = c;
      if (c > maxC) maxC = c;
    });

    const cells = {};
    placed.forEach(function (p) {
      p.r -= minR;
      p.c -= minC;
      p.coords = p.coords.map(function (k) {
        const parts = k.split(',');
        const nr = Number(parts[0]) - minR;
        const nc = Number(parts[1]) - minC;
        const nk = keyOf(nr, nc);
        cells[nk] = occupied[k];
        return nk;
      });
    });

    return {
      rows: maxR - minR + 1,
      cols: maxC - minC + 1,
      cells: cells,
      placed: placed
    };
  }
  let level = parseInt(localStorage.getItem(LEVEL_KEY) || '1', 10) || 1;
  let totalScore = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10) || 0;
  let wheelLetters = Array.of();
  let selectedOrder = Array.of();
  let dragging = false;
  let pickCellMode = false;
  let singleHintCount = 0;
  let bonusWords = new Set();
  let allValidWords = new Set();
  let revealedCells = new Set();
  let layout = null;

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

  function requestHintAd(needsAd, onGranted) {
    if (!needsAd || !window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      onGranted();
      return;
    }
    document.getElementById('ac-msg').textContent = 'İpucu için kısa reklam açılıyor...';
    window.gosterOdulluReklam(onGranted, function () {
      document.getElementById('ac-msg').textContent = 'Reklam tamamlanmadığı için ipucu açılmadı.';
    });
  }

  function syncSolvedWords() {
    layout.placed.forEach(function (p) {
      if (!p.solved && p.coords.every(function (k) { return revealedCells.has(k); })) {
        p.solved = true;
      }
    });
  }

  function renderBoard() {
    const board = document.getElementById('ac-board');
    board.style.gridTemplateColumns = 'repeat(' + layout.cols + ', 31px)';
    board.innerHTML = '';

    for (let r = 0; r < layout.rows; r++) {
      for (let c = 0; c < layout.cols; c++) {
        const k = r + ',' + c;
        const ch = layout.cells[k];
        const cell = document.createElement('div');
        if (!ch) {
          cell.className = 'ac-cell empty';
        } else if (revealedCells.has(k)) {
          cell.className = 'ac-cell open';
          cell.textContent = ch;
        } else {
          cell.className = 'ac-cell slot' + (pickCellMode ? ' pick-target' : '');
          cell.onclick = function () {
            if (!pickCellMode) return;
            pickCellMode = false;
            revealedCells.add(k);
            syncSolvedWords();
            if (window.OyunEfekt) window.OyunEfekt.tikla();
            checkLevelComplete();
            renderAll();
          };
        }
        board.appendChild(cell);
      }
    }
  }

  function renderWheel() {
    const wheel = document.getElementById('ac-wheel');
    wheel.querySelectorAll('.ac-letter').forEach(function (el) { el.remove(); });
    const count = wheelLetters.length;
    const radius = 66;

    wheelLetters.forEach(function (ch, idx) {
      const angle = (Math.PI * 2 * idx) / count - Math.PI / 2;
      const x = 96 + Math.cos(angle) * radius;
      const y = 96 + Math.sin(angle) * radius;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ac-letter' + (selectedOrder.indexOf(idx) !== -1 ? ' picked' : '');
      btn.style.left = x + 'px';
      btn.style.top = y + 'px';
      btn.dataset.idx = String(idx);
      btn.textContent = ch;
      btn.onpointerdown = function (e) {
        e.preventDefault();
        dragging = true;
        selectedOrder = Array.of(idx);
        updatePreview();
        renderWheel();
      };
      btn.onpointerenter = function () {
        if (dragging && selectedOrder.indexOf(idx) === -1) {
          selectedOrder.push(idx);
          updatePreview();
          renderWheel();
        }
      };
      wheel.appendChild(btn);
    });
  }

  function updatePreview() {
    const word = selectedOrder.map(function (i) { return wheelLetters[i]; }).join('');
    document.getElementById('ac-preview').textContent = word || '·';
  }

  function checkLevelComplete() {
    const doneCount = layout.placed.filter(function (p) { return p.solved; }).length;
    if (doneCount === layout.placed.length && layout.placed.length > 0) {
      addHubScore(80);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('ac-msg').textContent = 'Bulmaca tamamlandı! +80 puan.';
      setTimeout(function () { startLevel(level + 1); }, 1100);
    }
  }

  function submitCurrentSelection() {
    if (selectedOrder.length < 3) {
      selectedOrder = Array.of();
      updatePreview();
      renderWheel();
      return;
    }
    const word = selectedOrder.map(function (i) { return wheelLetters[i]; }).join('');
    selectedOrder = Array.of();
    updatePreview();

    const target = layout.placed.find(function (p) { return p.word === word; });
    if (target && !target.solved) {
      target.solved = true;
      target.coords.forEach(function (k) { revealedCells.add(k); });
      syncSolvedWords();
      addHubScore(word.length * 10);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('ac-msg').textContent = word + ' yerleşti!';
      checkLevelComplete();
    } else if (allValidWords.has(word) && !target && !bonusWords.has(word)) {
      bonusWords.add(word);
      addHubScore(10);
      document.getElementById('ac-msg').textContent = 'Bonus kelime: ' + word + ' (+10 puan)';
    } else {
      if (window.OyunEfekt) window.OyunEfekt.hata();
      document.getElementById('ac-msg').textContent = target ? 'Bu kelime zaten açık.' : 'Uygun anagram bulunamadı.';
    }
    renderAll();
  }

  function revealRandomCells(count) {
    const closed = Object.keys(layout.cells).filter(function (k) { return !revealedCells.has(k); });
    if (closed.length === 0) return;
    closed.sort(function () { return Math.random() - 0.5; });
    closed.slice(0, count).forEach(function (k) { revealedCells.add(k); });
    syncSolvedWords();
    if (window.OyunEfekt) window.OyunEfekt.tikla();
    checkLevelComplete();
    renderAll();
  }

  function renderAll() {
    const doneCount = layout.placed.filter(function (p) { return p.solved; }).length;
    document.getElementById('ac-lvl').textContent = 'Bölüm ' + level;
    document.getElementById('ac-found').textContent = doneCount + ' / ' + layout.placed.length;
    document.getElementById('ac-score').textContent = 'Puan: ' + totalScore;
    document.getElementById('ac-bonus-txt').textContent = 'Bonus ' + bonusWords.size;
    document.getElementById('ac-pick-btn').classList.toggle('active', pickCellMode);
    renderBoard();
    renderWheel();
  }

  function startLevel(lvl) {
    level = Math.max(1, lvl);
    localStorage.setItem(LEVEL_KEY, String(level));
    const pack = BUILTIN_SETS[(level - 1) % BUILTIN_SETS.length];
    const subList = collectSubAnagrams(pack.root, pack.words);
    allValidWords = new Set(subList);
    layout = buildCrosswordLayout(subList.length >= 3 ? subList : pack.words);
    wheelLetters = upTR(pack.root).split('').sort(function () { return Math.random() - 0.5; });
    selectedOrder = Array.of();
    revealedCells = new Set();
    bonusWords = new Set();
    pickCellMode = false;
    singleHintCount = 0;
    updatePreview();
    renderAll();
  }

  window.addEventListener('pointerup', function () {
    if (!dragging) return;
    dragging = false;
    submitCurrentSelection();
  });

  document.getElementById('ac-wheel').addEventListener('pointermove', function (e) {
    if (!dragging) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    if (el && el.classList.contains('ac-letter')) {
      const idx = Number(el.dataset.idx);
      if (selectedOrder.indexOf(idx) === -1) {
        selectedOrder.push(idx);
        updatePreview();
        renderWheel();
      }
    }
  });

  document.getElementById('ac-shuffle-btn').onclick = function () {
    wheelLetters.sort(function () { return Math.random() - 0.5; });
    renderWheel();
  };
  document.getElementById('ac-pick-btn').onclick = function () {
    pickCellMode = !pickCellMode;
    document.getElementById('ac-msg').textContent = pickCellMode
      ? 'Açmak istediğin kapalı kutuya dokun.'
      : 'Çarktaki harfleri birleştir.';
    renderAll();
  };
  document.getElementById('ac-one-btn').onclick = function () {
    requestHintAd(singleHintCount >= 1, function () {
      singleHintCount += 1;
      revealRandomCells(1);
    });
  };
  document.getElementById('ac-five-btn').onclick = function () {
    requestHintAd(true, function () { revealRandomCells(5); });
  };

  setTimeout(async function checkMaintenance() {
    if (!window.db) return;
    try {
      const host = ['www', 'gstatic', 'com'].join('.');
      const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
      const fs = await import(modUrl);
      const snap = await fs.getDoc(fs.doc(window.db, 'ayarlar', 'yayindaki_oyunlar'));
      if (snap.exists() && snap.data()[GAME_ID] === false) {
        const wrap = document.querySelector('.ac-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div style="padding:26px 12px;text-align:center;">' +
            '<div style="font-size:1.1rem;font-weight:900;color:#34d399;margin-bottom:8px;">Anagram Çaprazı Bakımda</div>' +
            '<a href="index.html" style="display:inline-block;padding:9px 16px;border-radius:10px;background:#10b981;color:#052e16;font-weight:900;text-decoration:none;">Anasayfaya Dön</a>' +
            '</div>';
        }
      }
    } catch (e) {}
  }, 700);

  startLevel(level);
})();
