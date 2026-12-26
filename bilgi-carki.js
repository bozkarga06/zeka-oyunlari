(function initBilgiCarki() {
  const GAME_ID = 'bilgicarki';
  const SCORE_KEY = 'bozkarga_bilgicarki_best';
  const QUESTION_SECONDS = 25;
  window.REKLAM_AKTIF = Boolean(window.REKLAM_AKTIF);

    const SLICE_PALETTE = Array.of(
    '#0284c7', '#b45309', '#059669', '#7c3aed', '#be185d',
    '#15803d', '#4338ca', '#0369a1', '#0f766e', '#c2410c',
    '#6d28d9', '#0e7490', '#a21caf'
  );

  // Çevrimdışı veya sorular.js yüklenemezse devreye giren yedek havuz
  const FALLBACK_QUESTIONS = Array.of(
    { cat: '🌍 Coğrafya', q: 'Türkiye’de yüz ölçümü en büyük il hangisidir?', opts: ['Konya', 'Sivas', 'Ankara', 'Erzurum'], a: 0 },
    { cat: '📜 Tarih', q: 'İstanbul hangi yıl fethedilmiştir?', opts: ['1453', '1071', '1299', '1517'], a: 0 },
    { cat: '🔬 Bilim', q: 'Suyun kimyasal formülü aşağıdakilerden hangisidir?', opts: ['H2O', 'CO2', 'O2', 'NaCl'], a: 0 },
    { cat: '📚 Edebiyat', q: 'İnce Memed romanının yazarı kimdir?', opts: ['Yaşar Kemal', 'Orhan Kemal', 'Kemal Tahir', 'Sabahattin Ali'], a: 0 },
    { cat: '🎨 Sanat', q: 'Mona Lisa tablosu hangi ressama aittir?', opts: ['Leonardo da Vinci', 'Raphael', 'Michelangelo', 'Botticelli'], a: 0 },
    { cat: '⚽ Spor', q: 'Bir futbol takımında sahada aynı anda kaç oyuncu bulunur?', opts: ['11', '9', '10', '12'], a: 0 },
    { cat: '💡 Genel Kültür', q: 'Bir yılda kaç mevsim vardır?', opts: ['4', '3', '5', '6'], a: 0 },
    { cat: '💻 Teknoloji', q: 'Web sayfalarının temel işaretleme dilinin kısaltması nedir?', opts: ['HTML', 'USB', 'PNG', 'MP3'], a: 0 }
  );

  function cleanCategoryLabel(raw) {
    const cleaned = String(raw || '')
      .replace(/^[^\p{L}\p{N}]+/gu, '')
      .trim();
    return cleaned || 'Genel Kültür';
  }

         function makeShortLabel(label) {
    const clean = String(label || '').trim();
    const upperFull = clean.toLocaleUpperCase('tr-TR');
    const words = upperFull
      .split(/[\s\-/&+,]+/)
      .map(function (w) { return w.replace(/[^A-ZÇĞİÖŞÜ]/g, ''); })
      .filter(function (w) { return w && w !== 'VE' && w !== 'İLE'; });

    const w1 = words[0] || '';
    const w2 = words[1] || '';

    if (w1 === 'TÜRK' && w2.indexOf('MUTF') === 0) return 'TÜRK MUTF.';
    if (w1 === 'TÜRK' && w2.indexOf('EDEB') === 0) return 'TÜRK EDEB.';
    if (w1 === 'TÜRK' && w2.indexOf('TAR') === 0) return 'TÜRK TAR.';
    if (w1 === 'DÜNYA' && w2.indexOf('BAŞK') === 0) return 'DÜNYA BAŞK.';
    if (w1 === 'DÜNYA' && w2.indexOf('SAN') === 0) return 'DÜNYA SAN.';
    if (w1 === 'DÜNYA' && w2.indexOf('TAR') === 0) return 'DÜNYA TAR.';
    if (w1 === 'UZAY' || w2 === 'UZAY') return 'UZAY TEKN.';
    if (w1 === 'İSLAM') return w2 ? ('İSLAM ' + (w2.length > 5 ? w2.slice(0, 4) + '.' : w2)) : 'İSLAM';
    if (w1 === 'GENEL' && w2.indexOf('KÜLT') === 0) return 'GENEL KÜLT.';
    if (w1 === 'SİNEMA') return w2 ? ('SİNEMA ' + (w2.length > 4 ? w2.slice(0, 4) + '.' : w2)) : 'SİNEMA';
    if (w1 === 'BİLİM' && w2) return 'BİLİM ' + (w2.length > 5 ? w2.slice(0, 4) + '.' : w2);
    if (w1 === 'SANAT' && w2) return 'SANAT ' + (w2.length > 5 ? w2.slice(0, 4) + '.' : w2);
    if (w1 === 'DOĞA' && w2) return 'DOĞA ' + (w2.length > 5 ? w2.slice(0, 4) + '.' : w2);

    if (w1 && w2) {
      const left = w1.length > 5 ? w1.slice(0, 5) + '.' : w1;
      const right = w2.length > 5 ? w2.slice(0, 4) + '.' : w2;
      return left + ' ' + right;
    }
    return w1.length > 10 ? w1.slice(0, 9) + '.' : w1;
  }





  function buildQuestionPools() {
    const pools = {};
    const arenaList = Array.isArray(window.ARENA_SORULARI) && window.ARENA_SORULARI.length > 0
      ? window.ARENA_SORULARI
      : FALLBACK_QUESTIONS;

    const seen = new Set();
    arenaList.forEach(function (item) {
      if (!item || typeof item !== 'object') return;
      const qText = String(item.q || item.soru || '').trim();
      const opts = item.opts || item.secenekler || item.siklar;
      if (!qText || !Array.isArray(opts) || opts.length < 4 || seen.has(qText)) return;
      if (typeof item.a !== 'number' || item.a < 0 || item.a >= opts.length) return;
      seen.add(qText);
      const catName = cleanCategoryLabel(item.cat || item.kategori || item.category);
      if (!pools[catName]) pools[catName] = Array.of();
      pools[catName].push({
        kategori: catName,
        q: qText,
        opts: opts.slice(0, 4).map(String),
        a: item.a
      });
    });

    return pools;
  }

  const pools = buildQuestionPools();
  const CAT_IDS = Object.keys(pools);
  const SLICES = Array.of();

  CAT_IDS.forEach(function (catName, idx) {
    SLICES.push({
      id: catName,
      label: catName,
      short: makeShortLabel(catName),
      color: SLICE_PALETTE[idx % SLICE_PALETTE.length],
      type: 'cat'
    });
    if (idx === Math.floor(CAT_IDS.length / 3)) {
      SLICES.push({ id: '2X', label: '2X Puan', short: '⚡ 2X', color: '#ca8a04', type: 'double' });
    }
    if (idx === Math.floor((CAT_IDS.length * 2) / 3)) {
      SLICES.push({ id: 'SANS', label: 'Şans', short: '🎁 ŞANS', color: '#0f766e', type: 'bonus' });
    }
  });


  const canvas = document.getElementById('bc-canvas');
  const ctx = canvas.getContext('2d');
  let wheelAngle = 0;
  let rimPhase = 0;

  function drawWheel() {
    const size = canvas.width;
    const half = size / 2;
    const r = half - 22;
    const step = (Math.PI * 2) / SLICES.length;

    ctx.clearRect(0, 0, size, size);

    ctx.save();
    ctx.beginPath();
    ctx.arc(half, half, half - 4, 0, Math.PI * 2);
    ctx.fillStyle = '#0f172a';
    ctx.fill();
    ctx.restore();

    for (let i = 0; i < SLICES.length; i++) {
      const startA = wheelAngle + i * step - Math.PI / 2;
      const endA = startA + step;
      const slice = SLICES[i];

      ctx.beginPath();
      ctx.moveTo(half, half);
      ctx.arc(half, half, r, startA, endA);
      ctx.closePath();
       const isWonCat = slice.type === 'cat' && crowns.has(slice.id);
      ctx.fillStyle = slice.color;
      ctx.fill();
      ctx.lineWidth = isWonCat ? 6 : 4;
      ctx.strokeStyle = isWonCat ? '#facc15' : 'rgba(248, 250, 252, 0.48)';
      ctx.stroke();

      ctx.save();
      ctx.translate(half, half);
      ctx.rotate(startA + step / 2);
      const labelText = (isWonCat ? '👑 ' : '') + slice.short;
       ctx.font = '900 19px Segoe UI, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3.5;
      ctx.strokeStyle = 'rgba(7, 17, 32, 0.78)';
      ctx.strokeText(labelText, r - 12, 0);
      ctx.fillStyle = isWonCat ? '#fef08a' : '#ffffff';
      ctx.fillText(labelText, r - 12, 0);
      ctx.restore();
    }


    // Dış çerçevede sırayla parlayan 20 sahne ışığı
    for (let b = 0; b < 20; b++) {
      const a = (Math.PI * 2 * b) / 20;
      const bx = half + Math.cos(a) * (half - 11);
      const by = half + Math.sin(a) * (half - 11);
      const lit = (b + rimPhase) % 2 === 0;
      ctx.beginPath();
      ctx.arc(bx, by, lit ? 5 : 3.2, 0, Math.PI * 2);
      ctx.fillStyle = lit ? '#fef08a' : 'rgba(148, 163, 184, 0.45)';
      ctx.fill();
    }
        for (let s = sparks.length - 1; s >= 0; s--) {
      const p = sparks[s];
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life);
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.restore();
    }

  }
  const usedQuestions = new Set();
  let totalScore = parseInt(localStorage.getItem(SCORE_KEY) || '0', 10) || 0;
  let lives = 3;
  let streak = 0;
  let doubleNext = false;
  let freeHalfBonus = 0;
  let halfUsedCount = 0;
  let crowns = new Set();
  let spinning = false;
  let halfCrownRewarded = false;

  function claimLifeWithAd() {
    if (lives >= 3) return;
    requestRewardedJoker(true, function () {
      lives = Math.min(3, lives + 1);
      if (window.OyunEfekt) window.OyunEfekt.basari();
      spawnSparks(22, canvas.width / 2, 34);
      document.getElementById('bc-msg').textContent = '❤️ +1 Can eklendi! Çarkı çevirebilirsin.';
      syncHud();
    });
  }

  let questionOpen = false;
  let currentQ = null;
  let qTimer = null;
  let timeLeft = QUESTION_SECONDS;
  let audioCtx = null;
  const sparks = Array.of();
  let sparkLoopRunning = false;

  function spawnSparks(count, originX, originY) {
    const colors = Array.of('#fef08a', '#facc15', '#38bdf8', '#4ade80', '#ffffff');
    const ox = originX !== undefined ? originX : canvas.width / 2;
    const oy = originY !== undefined ? originY : 34;
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.6 + Math.random() * 4.6;
      sparks.push({
        x: ox,
        y: oy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.2,
        r: 2.6 + Math.random() * 3.4,
        life: 1,
        color: colors[i % colors.length]
      });
    }
    if (!sparkLoopRunning) {
      sparkLoopRunning = true;
      requestAnimationFrame(stepSparks);
    }
  }

  function stepSparks() {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const p = sparks[i];
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.14;
      p.life -= 0.028;
      if (p.life <= 0) sparks.splice(i, 1);
    }
    drawWheel();
    if (sparks.length > 0) {
      requestAnimationFrame(stepSparks);
    } else {
      sparkLoopRunning = false;
    }
  }

  function playWheelTick() {
    const pointer = document.getElementById('bc-pointer');
    if (pointer) {
      pointer.classList.add('tick');
      setTimeout(function () { pointer.classList.remove('tick'); }, 55);
    }
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 640;
      gain.gain.value = 0.04;
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.025);
    } catch (e) {}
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

  function requestRewardedJoker(needsAd, onGranted) {
    if (!needsAd || !window.REKLAM_AKTIF || typeof window.gosterOdulluReklam !== 'function') {
      onGranted();
      return;
    }
    document.getElementById('bc-msg').textContent = 'Joker için kısa reklam açılıyor...';
    window.gosterOdulluReklam(onGranted, function () {
      document.getElementById('bc-msg').textContent = 'Reklam tamamlanmadığı için joker açılmadı.';
    });
  }

  function stopTimer() {
    if (qTimer) {
      clearInterval(qTimer);
      qTimer = null;
    }
  }

  function syncHud() {
   const livesEl = document.getElementById('bc-lives');
    const hearts = lives > 0 ? '❤️'.repeat(lives) : '0';
    const adBadge = (lives < 3 && window.REKLAM_AKTIF) ? ' 🎬+1' : '';
    livesEl.textContent = 'Can: ' + hearts + adBadge;
    livesEl.style.cursor = lives < 3 ? 'pointer' : 'default';
    livesEl.title = lives < 3 ? 'Can kazanmak için dokun' : '';
    livesEl.onclick = lives < 3 ? claimLifeWithAd : null;
    document.getElementById('bc-streak').textContent =
      'Seri: ' + streak + (doubleNext ? ' • 2X' : '');
    document.getElementById('bc-score').textContent = 'Puan: ' + totalScore;

        const crownsEl = document.getElementById('bc-crowns');
    if (crownsEl) {
      crownsEl.innerHTML =
        '<span class="bc-crown won">👑 Taç: ' + crowns.size + ' / ' + CAT_IDS.length + '</span>';
    }
    drawWheel();


    document.getElementById('bc-spin-btn').disabled = spinning || questionOpen;
  }

  function pickQuestionForCategory(cat) {
    const list = pools[cat] && pools[cat].length > 0 ? pools[cat] : FALLBACK_QUESTIONS;
    const fresh = list.filter(function (item) { return !usedQuestions.has(item.q); });
    const source = fresh.length > 0 ? fresh : list;
    const raw = source[Math.floor(Math.random() * source.length)];
    usedQuestions.add(raw.q);

    const order = Array.of(0, 1, 2, 3);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = order[i];
      order[i] = order[j];
      order[j] = tmp;
    }
    return {
      kategori: cat,
      q: raw.q,
      opts: order.map(function (idx) { return raw.opts[idx]; }),
      a: order.indexOf(raw.a)
    };
  }

  function openCategoryQuestion(cat) {
    questionOpen = true;
    currentQ = pickQuestionForCategory(cat);
    timeLeft = QUESTION_SECONDS;

    const box = document.getElementById('bc-qbox');
    box.classList.add('open');
    document.getElementById('bc-qcat').textContent =
      cat + (doubleNext ? ' • ⚡ 2X Puan Aktif' : '');
    document.getElementById('bc-qtimer').textContent = '⏱ ' + timeLeft + 's';
    document.getElementById('bc-qtimer').style.color = '#facc15';
    document.getElementById('bc-qtext').textContent = currentQ.q;

    const optsEl = document.getElementById('bc-opts');
    optsEl.innerHTML = '';
    const letters = Array.of('A', 'B', 'C', 'D');
    currentQ.opts.forEach(function (optText, idx) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bc-opt';
      btn.dataset.idx = String(idx);
      btn.textContent = letters[idx] + ') ' + optText;
      btn.onclick = function () { answerQuestion(idx, btn); };
      optsEl.appendChild(btn);
    });

    const halfBtn = document.getElementById('bc-half-btn');
    halfBtn.disabled = false;
    halfBtn.textContent =
      (window.REKLAM_AKTIF && halfUsedCount >= 1 && freeHalfBonus <= 0)
        ? '🎬 %50 Ele'
        : '💡 %50 Ele';
    document.getElementById('bc-time-btn').disabled = false;
    document.getElementById('bc-time-btn').textContent =
      window.REKLAM_AKTIF ? '🎬 +10 sn' : '⏱ +10 sn';

    syncHud();
    stopTimer();
    qTimer = setInterval(function () {
      if (!questionOpen) return;
      timeLeft -= 1;
      const tEl = document.getElementById('bc-qtimer');
      tEl.textContent = '⏱ ' + timeLeft + 's';
      tEl.style.color = timeLeft <= 5 ? '#f87171' : '#facc15';
      if (timeLeft <= 0) {
        stopTimer();
        handleWrongOutcome('Süre doldu!');
      }
    }, 1000);
  }
  function handleWrongOutcome(reasonText) {
    const btns = document.querySelectorAll('.bc-opt');
    btns.forEach(function (b) { b.disabled = true; });
    if (currentQ && btns[currentQ.a]) {
      btns[currentQ.a].classList.add('correct');
    }
    streak = 0;
    doubleNext = false;
    lives -= 1;
    if (window.OyunEfekt) window.OyunEfekt.hata();

        if (lives <= 0) {
      if (window.REKLAM_AKTIF && typeof window.gosterOdulluReklam === 'function') {
        document.getElementById('bc-msg').textContent =
          reasonText + ' Can bitti! Üstteki Can yazısına dokunup +1 can alabilirsin.';
        questionOpen = false;
        document.getElementById('bc-qbox').classList.remove('open');
        syncHud();
        return;
      }
      document.getElementById('bc-msg').textContent = reasonText + ' Can bitti, yeni tur başlıyor.';
      setTimeout(function () {
        lives = 3;
        crowns = new Set();
        halfCrownRewarded = false;
        questionOpen = false;
        document.getElementById('bc-qbox').classList.remove('open');
        syncHud();
      }, 2200);
    } else {

      document.getElementById('bc-msg').textContent = reasonText + ' Çarkı tekrar çevirebilirsin.';
      setTimeout(function () {
        questionOpen = false;
        document.getElementById('bc-qbox').classList.remove('open');
        syncHud();
      }, 2200);
    }
    syncHud();
  }

  function answerQuestion(idx, clickedBtn) {
    if (!questionOpen || !currentQ) return;
    stopTimer();
    const btns = document.querySelectorAll('.bc-opt');
    btns.forEach(function (b) { b.disabled = true; });
    document.getElementById('bc-half-btn').disabled = true;
    document.getElementById('bc-time-btn').disabled = true;

    if (idx === currentQ.a) {
      clickedBtn.classList.add('correct');
      streak += 1;
      const basePts = 25 + Math.min(25, (streak - 1) * 5);
      const earned = doubleNext ? basePts * 2 : basePts;
      doubleNext = false;
      crowns.add(currentQ.kategori);
      addHubScore(earned);
      if (window.OyunEfekt) window.OyunEfekt.basari();

            const halfGoal = Math.ceil(CAT_IDS.length / 2);
      if (crowns.size === CAT_IDS.length) {
        addHubScore(300);
        crowns = new Set();
        halfCrownRewarded = false;
        spawnSparks(48, canvas.width / 2, canvas.height / 2);
        document.getElementById('bc-msg').textContent =
          CAT_IDS.length + '/' + CAT_IDS.length + ' Büyük Taç Ödülü! +' + (earned + 300) + ' puan.';
      } else if (!halfCrownRewarded && crowns.size >= halfGoal) {
        halfCrownRewarded = true;
        addHubScore(100);
        spawnSparks(36, canvas.width / 2, 34);
        document.getElementById('bc-msg').textContent =
          halfGoal + '/' + CAT_IDS.length + ' Yarı Taç Ödülü! +' + (earned + 100) + ' puan.';
      } else {
        document.getElementById('bc-msg').textContent =
          'Doğru! +' + earned + ' puan. Çarkı tekrar çevir.';
      }


      setTimeout(function () {
        questionOpen = false;
        document.getElementById('bc-qbox').classList.remove('open');
        syncHud();
      }, 1050);
    } else {
      clickedBtn.classList.add('wrong');
      handleWrongOutcome('Yanlış cevap!');
    }
  }

  function resolveSlice(slice) {
    if (slice.type === 'double') {
      doubleNext = true;
      if (window.OyunEfekt) window.OyunEfekt.basari();
      document.getElementById('bc-msg').textContent = '⚡ 2X Puan aktif! Sıradaki soru çift puan, tekrar çevir.';
      syncHud();
      return;
    }
    if (slice.type === 'bonus') {
      if (window.OyunEfekt) window.OyunEfekt.basari();
      if (lives < 3) {
        lives += 1;
        document.getElementById('bc-msg').textContent = '🎁 Şans Dilimi: +1 Can kazandın! Tekrar çevir.';
      } else {
        freeHalfBonus += 1;
        document.getElementById('bc-msg').textContent = '🎁 Şans Dilimi: +1 ücretsiz %50 jokeri kazandın! Tekrar çevir.';
      }
      syncHud();
      return;
    }
          spawnSparks(28, canvas.width / 2, 34);
    document.getElementById('bc-msg').textContent = slice.label + ' geldi!';
    openCategoryQuestion(slice.id);
  }

  function spinWheel() {
    if (spinning || questionOpen) return;
    spinning = true;
    syncHud();
    document.getElementById('bc-msg').textContent = 'Çark dönüyor...';

    const step = (Math.PI * 2) / SLICES.length;
    const targetIdx = Math.floor(Math.random() * SLICES.length);
    const desiredMod = (Math.PI * 2 - (targetIdx * step + step / 2)) % (Math.PI * 2);
    const currentMod = ((wheelAngle % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
    const deltaMod = (desiredMod - currentMod + Math.PI * 2) % (Math.PI * 2);
    const startAngle = wheelAngle;
    const totalDelta = Math.PI * 2 * (5 + Math.floor(Math.random() * 2)) + deltaMod;
    const duration = 3100;
    const startTime = performance.now();
    let lastTickBucket = Math.floor(wheelAngle / step);

    function frame(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      wheelAngle = startAngle + totalDelta * eased;

      const tickBucket = Math.floor(wheelAngle / step);
      if (tickBucket !== lastTickBucket) {
        lastTickBucket = tickBucket;
        rimPhase += 1;
        playWheelTick();
      }
      drawWheel();

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        spinning = false;
        resolveSlice(SLICES[targetIdx]);
      }
    }
    requestAnimationFrame(frame);
  }

  document.getElementById('bc-spin-btn').onclick = spinWheel;
  document.getElementById('bc-half-btn').onclick = function () {
    if (!questionOpen || !currentQ) return;
    const needsAd = halfUsedCount >= 1 && freeHalfBonus <= 0;
    requestRewardedJoker(needsAd, function () {
      if (freeHalfBonus > 0) freeHalfBonus -= 1;
      else halfUsedCount += 1;
      const wrongBtns = Array.from(document.querySelectorAll('.bc-opt')).filter(function (b) {
        return Number(b.dataset.idx) !== currentQ.a && !b.disabled;
      });
      wrongBtns.sort(function () { return Math.random() - 0.5; }).slice(0, 2).forEach(function (b) {
        b.disabled = true;
        b.style.visibility = 'hidden';
      });
      document.getElementById('bc-half-btn').disabled = true;
    });
  };
  document.getElementById('bc-time-btn').onclick = function () {
    if (!questionOpen) return;
    requestRewardedJoker(true, function () {
      timeLeft += 10;
      document.getElementById('bc-qtimer').textContent = '⏱ ' + timeLeft + 's';
      document.getElementById('bc-time-btn').disabled = true;
    });
  };

  setTimeout(async function checkMaintenance() {
    if (!window.db) return;
    try {
      const host = ['www', 'gstatic', 'com'].join('.');
      const modUrl = ['https:/', host, 'firebasejs', '10.12.2', 'firebase-firestore.js'].join('/');
      const fs = await import(modUrl);
      const snap = await fs.getDoc(fs.doc(window.db, 'ayarlar', 'yayindaki_oyunlar'));
      if (snap.exists() && snap.data()[GAME_ID] === false) {
        const wrap = document.querySelector('.bc-wrap');
        if (wrap) {
          wrap.innerHTML =
            '<div style="padding:26px 12px;text-align:center;">' +
            '<div style="font-size:1.1rem;font-weight:900;color:#facc15;margin-bottom:8px;">Bilgi Çarkı Bakımda</div>' +
            '<a href="index.html" style="display:inline-block;padding:9px 16px;border-radius:10px;background:#facc15;color:#0f172a;font-weight:900;text-decoration:none;">Anasayfaya Dön</a>' +
            '</div>';
        }
      }
    } catch (e) {}
  }, 700);

  drawWheel();
  syncHud();
})();
