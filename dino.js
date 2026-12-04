// dino.js - Sonsuz Koşu Dinozor Oyunu (120Hz Ekran Korumalı & Yumuşak Hız Artışlı)
(function () {
  let canvas, ctx;
  let dinoAnimId = null;
  let isGameOver = false;
  let isStarted = false;
  let score = 0;
  let highScore = parseInt(localStorage.getItem('brainbox_dino_highscore') || '0', 10);
  let gameSpeed = 3.2; // Yavaş ve rahat başlangıç hızı
  let frameCount = 0;
  let lastTime = 0;
  let distanceSinceLastObs = 0;

  const dino = {
    x: 45,
    y: 132,
    width: 34,
    height: 38,
    dy: 0,
    jumpPower: -10.8,
    gravity: 0.48,
    grounded: true
  };

  let obstacles = [];
  let clouds = [];

  function initDinoGame(containerId = 'panel-dino') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = `
      <div style="text-align:center; padding: 12px;">
        <div style="display:flex; justify-content:space-between; align-items:center; max-width:520px; margin:0 auto 10px auto; background:rgba(15,23,42,0.7); padding:10px 16px; border-radius:12px; color:#fff; font-weight:bold;">
          <span>🦖 Dinozor Koşusu</span>
          <span>Skor: <span id="dino-score">0</span> | En İyi: <span id="dino-best">${highScore}</span></span>
        </div>
        <canvas id="dino-canvas" width="520" height="200" style="width:100%; max-width:520px; background:linear-gradient(180deg, #0f172a 0%, #1e293b 85%, #334155 85%, #475569 100%); border-radius:14px; border:2px solid #38bdf8; display:block; margin:0 auto; touch-action:manipulation; cursor:pointer;"></canvas>
        <div style="margin-top:12px; display:flex; justify-content:center; gap:10px;">
          <button id="dino-jump-btn" type="button" style="background:#38bdf8; color:#0f172a; border:none; padding:12px 28px; border-radius:10px; font-weight:bold; font-size:1rem; cursor:pointer;">⬆️ Zıpla</button>
          <button id="dino-restart-btn" type="button" style="background:#22c55e; color:#fff; border:none; padding:12px 20px; border-radius:10px; font-weight:bold; font-size:1rem; cursor:pointer;">🔄 Yeniden Başlat</button>
        </div>
        <p style="color:#94a3b8; font-size:0.85rem; margin-top:8px;">Ekrana dokunarak, Zıpla butonuna basarak veya Boşluk (Space) tuşuyla zıplayın.</p>
      </div>
    `;

    canvas = document.getElementById('dino-canvas');
    ctx = canvas.getContext('2d');

    const triggerJump = (e) => {
      if (e) e.preventDefault();
      if (!isStarted) {
        startDinoRun();
        return;
      }
      if (isGameOver) {
        resetDinoGame();
        return;
      }
      if (dino.grounded) {
        dino.dy = dino.jumpPower;
        dino.grounded = false;
        if (window.OyunEfekt) window.OyunEfekt.zipla();
      }
    };

    canvas.addEventListener('pointerdown', triggerJump);
    document.getElementById('dino-jump-btn').addEventListener('pointerdown', triggerJump);
    document.getElementById('dino-restart-btn').addEventListener('click', resetDinoGame);

    window.addEventListener('keydown', (e) => {
      const panel = document.getElementById(containerId);
      if (!panel || !panel.classList.contains('active')) return;
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        triggerJump(e);
      }
    });

    drawInitialScreen();
  }

  function drawInitialScreen() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawDino();
    ctx.fillStyle = '#f8fafc';
    ctx.font = 'bold 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Başlamak için dokunun veya Zıpla butonuna basın!', canvas.width / 2, 95);
  }

  function startDinoRun() {
    isStarted = true;
    isGameOver = false;
    score = 0;
    gameSpeed = 3.2; // Yavaş başlangıç
    frameCount = 0;
    lastTime = 0;
    distanceSinceLastObs = 220;
    obstacles = [];
    clouds = [
      { x: 150, y: 35, w: 45 },
      { x: 380, y: 50, w: 55 }
    ];
    dino.y = 132;
    dino.dy = 0;
    dino.grounded = true;
    document.getElementById('dino-score').textContent = '0';
    if (dinoAnimId) cancelAnimationFrame(dinoAnimId);
    dinoAnimId = requestAnimationFrame(updateDinoLoop);
  }

  function resetDinoGame() {
    startDinoRun();
  }

  function drawDino() {
    ctx.fillStyle = '#22c55e';
    ctx.fillRect(dino.x, dino.y + 8, 24, 24);
    ctx.fillRect(dino.x + 12, dino.y, 22, 16);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(dino.x + 26, dino.y + 4, 4, 4);
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(dino.x - 8, dino.y + 14, 8, 10);
    ctx.fillStyle = '#15803d';
    const legOffset = (isStarted && !isGameOver && dino.grounded) ? (Math.floor(frameCount / 8) % 2 === 0 ? 4 : -4) : 0;
    ctx.fillRect(dino.x + 4, dino.y + 32, 6, 8 + legOffset);
    ctx.fillRect(dino.x + 16, dino.y + 32, 6, 8 - legOffset);
  }

  function spawnObstacle() {
    const isTall = Math.random() > 0.5;
    const isDouble = Math.random() > 0.8 && score > 200;
    obstacles.push({
      x: canvas.width + 20,
      y: isTall ? 132 : 144,
      width: isDouble ? 30 : 18,
      height: isTall ? 38 : 26
    });
  }

  function updateDinoLoop(timestamp) {
    if (isGameOver) return;
    if (!lastTime) lastTime = timestamp;
    // 120Hz telefon ekranlarında bile 60FPS hızını koruyan deltaTime çarpanı
    const dt = Math.min(2.0, (timestamp - lastTime) / 16.667);
    lastTime = timestamp;
    frameCount += dt;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Bulutlar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    clouds.forEach(c => {
      c.x -= gameSpeed * 0.25 * dt;
      if (c.x + c.w < 0) c.x = canvas.width + 20;
      ctx.fillRect(c.x, c.y, c.w, 12);
    });

    // Zemin çizgisi
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 170);
    ctx.lineTo(canvas.width, 170);
    ctx.stroke();

    // Dinozor fiziği (dt ile uyumlu)
    dino.dy += dino.gravity * dt;
    dino.y += dino.dy * dt;
    if (dino.y >= 132) {
      dino.y = 132;
      dino.dy = 0;
      dino.grounded = true;
    }
    drawDino();

    // Mesafe bazlı engel üretimi (Engeller arası mesafe her zaman dengeli kalır)
    const stepDist = gameSpeed * dt;
    distanceSinceLastObs += stepDist;
    const minGap = 240 + Math.random() * 110;
    if (distanceSinceLastObs >= minGap) {
      spawnObstacle();
      distanceSinceLastObs = 0;
    }

    // Engelleri çiz ve çarpışma kontrolü yap
    for (let i = obstacles.length - 1; i >= 0; i--) {
      const obs = obstacles[i];
      obs.x -= stepDist;

      ctx.fillStyle = '#ef4444';
      ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(obs.x - 4, obs.y + 8, 4, 10);
      ctx.fillRect(obs.x + obs.width, obs.y + 6, 4, 10);

      if (
        dino.x + 7 < obs.x + obs.width - 5 &&
        dino.x + dino.width - 7 > obs.x + 5 &&
        dino.y + 5 < obs.y + obs.height - 5 &&
        dino.y + dino.height - 5 > obs.y + 5
      ) {
        endDinoGame();
        return;
      }

      if (obs.x + obs.width < 0) {
        obstacles.splice(i, 1);
      }
    }

    // Skor ve çok hafif hız artışı
    const prevScore = Math.floor(score);
    score += 0.14 * dt;
    const curScore = Math.floor(score);
    if (curScore !== prevScore) {
      document.getElementById('dino-score').textContent = curScore;
      if (curScore > 0 && curScore % 100 === 0 && gameSpeed < 7.5) {
        gameSpeed += 0.18; // Çok kademeli ve yumuşak hızlanma
      }
    }

    dinoAnimId = requestAnimationFrame(updateDinoLoop);
  }

  function endDinoGame() {
    isGameOver = true;
    const finalScore = Math.floor(score);
    if (window.OyunEfekt) window.OyunEfekt.hata();

    if (finalScore > highScore) {
      highScore = finalScore;
      localStorage.setItem('brainbox_dino_highscore', String(highScore));
      document.getElementById('dino-best').textContent = highScore;
    }

    ctx.fillStyle = 'rgba(15, 23, 42, 0.78)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#ef4444';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💥 Oyun Bitti!', canvas.width / 2, 85);

    ctx.fillStyle = '#f8fafc';
    ctx.font = '16px sans-serif';
    ctx.fillText(`Skorunuz: ${finalScore}  |  En İyi: ${highScore}`, canvas.width / 2, 115);
    ctx.fillStyle = '#38bdf8';
    ctx.fillText('Tekrar oynamak için ekrana dokunun', canvas.width / 2, 145);
  }

  window.initDinoGame = initDinoGame;
})();
