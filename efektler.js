// efektler.js - Tüm Oyunlar İçin Ortak Ses, Titreşim ve Bölüm Kutlama Motoru
(function () {
  let audioCtx = null;
  let isMuted = localStorage.getItem('brainbox_muted') === 'true';
  let isVibMuted = localStorage.getItem('brainbox_vib_muted') === 'true';

  function getCtx() {
    if (!audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) audioCtx = new AudioContext();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function vibrateSafe(pattern) {
    if (isVibMuted) return;
    try {
      if (navigator && typeof navigator.vibrate === 'function') {
        navigator.vibrate(pattern);
      }
      if (window.Android && typeof window.Android.vibrate === 'function') {
        window.Android.vibrate(Array.isArray(pattern) ? pattern[0] : pattern);
      }
    } catch (e) {}
  }

  function playTone(freq, type, duration, delay = 0, vol = 0.14, endFreq = null) {
    if (isMuted) return;
    const ctx = getCtx();
    if (!ctx) return;

    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }

      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    } catch (e) {}
  }

  // Tüm oyunlardan çağrılabilir zengin ses ve titreşim efektleri
  window.OyunEfekt = {
    tikla: () => {
      playTone(540, 'sine', 0.055, 0, 0.09, 380);
      vibrateSafe(15);
    },
    hamle: () => {
      playTone(440, 'triangle', 0.075, 0, 0.12, 620);
      vibrateSafe(22);
    },
    atis: () => {
      playTone(780, 'sawtooth', 0.09, 0, 0.1, 220);
      vibrateSafe(18);
    },
    patlama: () => {
      playTone(150, 'sawtooth', 0.26, 0, 0.18, 42);
      vibrateSafe([65, 30, 75]);
    },
    basari: () => {
      playTone(523.25, 'triangle', 0.12, 0, 0.15);
      playTone(659.25, 'triangle', 0.12, 0.08, 0.15);
      playTone(783.99, 'triangle', 0.22, 0.16, 0.18);
      vibrateSafe([35, 25, 45]);
    },
    bolumGecildi: (bolumAdi) => {
      playTone(440, 'sine', 0.1, 0, 0.15);
      playTone(554.37, 'sine', 0.1, 0.09, 0.15);
      playTone(659.25, 'sine', 0.1, 0.18, 0.15);
      playTone(880, 'triangle', 0.32, 0.27, 0.18);
      vibrateSafe([50, 40, 80]);
      showLevelToast(bolumAdi || '🎉 Tebrikler! Sonraki Bölüme Geçtiniz');
    },
    hata: () => {
      playTone(190, 'sawtooth', 0.18, 0, 0.13, 130);
      playTone(145, 'sawtooth', 0.22, 0.1, 0.13, 100);
      vibrateSafe([70, 40, 70]);
    },
    zipla: () => {
      playTone(240, 'sine', 0.14, 0, 0.13, 580);
      vibrateSafe(20);
    }
  };

  function showLevelToast(text) {
    const old = document.getElementById('brainbox-level-toast');
    if (old) old.remove();

    const toast = document.createElement('div');
    toast.id = 'brainbox-level-toast';
    toast.textContent = text;
    toast.style.cssText = `
      position: fixed; top: 68px; left: 50%; transform: translateX(-50%);
      background: linear-gradient(135deg, #10b981, #059669); color: #fff;
      padding: 10px 22px; border-radius: 999px; font-weight: 800; font-size: 0.92rem;
      box-shadow: 0 8px 20px rgba(0,0,0,0.4); z-index: 9999; pointer-events: none;
      border: 1px solid #6ee7b7; animation: fadeIn 0.2s ease;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2200);
  }

  function initSoundUI() {
    document.addEventListener('pointerdown', (e) => {
      getCtx(); // İlk dokunuşta tarayıcı ses motorunu uyandır

      // Tüm oyunlardaki tahta kareleri, taşlar, tuşlar ve butonlar için otomatik ses + titreşim
      const interactiveEl = e.target.closest(
        'button, .card, .kb-key, .pool-letter, .mine-cell, .cell, .board-cell, .w-cell, .t-box, .q-cell, .zip-cell, td, [data-cell], [data-key], [data-row], [data-r], [data-idx]'
      );
      if (interactiveEl) {
        if (interactiveEl.matches('td, .cell, .board-cell, .q-cell, .zip-cell, [data-row], [data-r]')) {
          window.OyunEfekt.hamle();
        } else {
          window.OyunEfekt.tikla();
        }
      } else if (e.target.tagName === 'CANVAS') {
        // Galaksi, Bounce, Dino gibi canvas oyunlarında dokunuş sesi/titreşimi
        playTone(360, 'sine', 0.06, 0, 0.08, 520);
        vibrateSafe(15);
      }

      // Ses ve Titreşim butonlarına basıldığında durumu kaydet
      const clickedBtn = e.target.closest('button, span, a');
      if (clickedBtn) {
        const txt = clickedBtn.textContent || '';
        if (txt.includes('🔊') || txt.includes('🔇') || txt.includes('Ses:')) {
          setTimeout(() => {
            const nowTxt = clickedBtn.textContent || '';
            isMuted = nowTxt.includes('🔇') || nowTxt.includes('Kapalı');
            localStorage.setItem('brainbox_muted', String(isMuted));
          }, 60);
        }
        if (txt.includes('Titreşim:')) {
          setTimeout(() => {
            const nowTxt = clickedBtn.textContent || '';
            isVibMuted = nowTxt.includes('Kapalı');
            localStorage.setItem('brainbox_vib_muted', String(isVibMuted));
            if (!isVibMuted) vibrateSafe(40);
          }, 60);
        }
      }
    }, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSoundUI);
  } else {
    initSoundUI();
  }
})();
