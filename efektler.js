// efektler.js - Tüm Oyunlar İçin Ortak Ses, Titreşim ve Bölüm Kutlama Motoru
(function () {
  let audioCtx = null;
  let isMuted = localStorage.getItem('brainbox_muted') === 'true';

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

  function playTone(freq, type, duration, delay = 0, vol = 0.12) {
    if (isMuted) return;
    const ctx = getCtx();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

    gain.gain.setValueAtTime(vol, ctx.currentTime + delay);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime + delay);
    osc.stop(ctx.currentTime + delay + duration);
  }

  // Dışarıdan çağrılabilir hazır efektler
  window.OyunEfekt = {
    tikla: () => {
      playTone(520, 'sine', 0.06, 0, 0.08);
    },
    basari: () => {
      playTone(523.25, 'triangle', 0.12, 0, 0.14);
      playTone(659.25, 'triangle', 0.12, 0.08, 0.14);
      playTone(783.99, 'triangle', 0.22, 0.16, 0.16);
      if (navigator.vibrate) navigator.vibrate(40);
    },
    bolumGecildi: (bolumAdi) => {
      playTone(440, 'sine', 0.1, 0, 0.15);
      playTone(554.37, 'sine', 0.1, 0.09, 0.15);
      playTone(659.25, 'sine', 0.1, 0.18, 0.15);
      playTone(880, 'triangle', 0.3, 0.27, 0.18);
      if (navigator.vibrate) navigator.vibrate([50, 40, 80]);
      showLevelToast(bolumAdi || '🎉 Tebrikler! Sonraki Bölüme Geçtiniz');
    },
    hata: () => {
      playTone(180, 'sawtooth', 0.18, 0, 0.12);
      playTone(140, 'sawtooth', 0.22, 0.1, 0.12);
      if (navigator.vibrate) navigator.vibrate(120);
    },
    zipla: () => {
      if (isMuted) return;
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(240, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(580, ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.14);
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

    // Mevcut profil barındaki ses butonunu dinle ve ekstra yüzen buton oluşturma
  function initSoundUI() {
    document.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button, .card, .kb-key, .pool-letter, .mine-cell')) {
        window.OyunEfekt.tikla();
      }
      // Profil barındaki mevcut ses butonuna basıldığında efektler.js sesini de senkronize et
      const soundBtn = e.target.closest('button');
      if (soundBtn && (soundBtn.textContent.includes('🔊') || soundBtn.textContent.includes('🔇') || soundBtn.id?.toLowerCase().includes('sound') || soundBtn.id?.toLowerCase().includes('mute'))) {
        setTimeout(() => {
          isMuted = soundBtn.textContent.includes('🔇');
          localStorage.setItem('brainbox_muted', String(isMuted));
        }, 50);
      }
    }, { passive: true });
  }


    if (document.getElementById('brainbox-mute-btn')) return;
    const btn = document.createElement('button');
    btn.id = 'brainbox-mute-btn';
    btn.type = 'button';
    btn.title = 'Sesi Aç / Kapat';
    btn.textContent = isMuted ? '🔇' : '🔊';
    btn.style.cssText = `
      position: fixed; bottom: 14px; right: 14px; width: 42px; height: 42px;
      border-radius: 50%; border: 1px solid rgba(255,255,255,0.25);
      background: rgba(15, 23, 42, 0.88); color: #fff; font-size: 1.15rem;
      cursor: pointer; z-index: 9998; box-shadow: 0 4px 12px rgba(0,0,0,0.4);
      display: flex; align-items: center; justify-content: center;
    `;
    btn.onclick = () => {
      isMuted = !isMuted;
      localStorage.setItem('brainbox_muted', String(isMuted));
      btn.textContent = isMuted ? '🔇' : '🔊';
      if (!isMuted) window.OyunEfekt.basari();
    };
    document.body.appendChild(btn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSoundUI);
  } else {
    initSoundUI();
  }
})();
