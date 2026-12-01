(function() {
  const STORAGE_KEY = 'zeka_oyunlari_profil_v1';

  const varsayilanProfil = {
    kullaniciAdi: '',
    girisYapildi: false,
    toplamPuan: 0,
    gunlukSeri: 0,
    sonOynamaTarihi: '',
    sesAcik: true,
    tema: 'default'
  };

  function profiliGetir() {
    try {
      const kayit = localStorage.getItem(STORAGE_KEY);
      return kayit ? { ...varsayilanProfil, ...JSON.parse(kayit) } : { ...varsayilanProfil };
    } catch (e) {
      return { ...varsayilanProfil };
    }
  }

  function profiliKaydet(profil) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(profil));
    } catch (e) {}
  }

  function bugunTarih() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  function dunTarih() {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  const audioCtx = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)
    ? new (window.AudioContext || window.webkitAudioContext)()
    : null;

  function sesCal(tip) {
    const p = profiliGetir();
    if (!p.sesAcik || !audioCtx) return;
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    const simdi = audioCtx.currentTime;
    if (tip === 'tik') {
      osc.frequency.setValueAtTime(520, simdi);
      gain.gain.setValueAtTime(0.08, simdi);
      gain.gain.exponentialRampToValueAtTime(0.001, simdi + 0.06);
      osc.start(simdi);
      osc.stop(simdi + 0.06);
    } else if (tip === 'basari') {
      osc.frequency.setValueAtTime(587.33, simdi);
      osc.frequency.setValueAtTime(880, simdi + 0.1);
      gain.gain.setValueAtTime(0.12, simdi);
      gain.gain.exponentialRampToValueAtTime(0.001, simdi + 0.3);
      osc.start(simdi);
      osc.stop(simdi + 0.3);
    } else if (tip === 'hata') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, simdi);
      gain.gain.setValueAtTime(0.1, simdi);
      gain.gain.exponentialRampToValueAtTime(0.001, simdi + 0.2);
      osc.start(simdi);
      osc.stop(simdi + 0.2);
    }
  }

  function arayuzuGuncelle() {
    const p = profiliGetir();
    const bar = document.getElementById('zeka-ortak-bar');
    if (!bar) return;

    const adMetni = p.girisYapildi && p.kullaniciAdi ? p.kullaniciAdi : 'Misafir';
    const butonMetni = p.girisYapildi ? 'Çıkış Yap' : 'Giriş Yap';

    bar.innerHTML = `
      <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;background:rgba(15,23,42,0.85);border:1px solid rgba(255,255,255,0.15);border-radius:12px;padding:8px 14px;margin-bottom:10px;color:#fff;font-family:sans-serif;font-size:13px;">
        <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
          <span>👤 <strong>${adMetni}</strong></span>
          <span style="background:rgba(245,158,11,0.2);border:1px solid #f59e0b;color:#fcd34d;padding:2px 8px;border-radius:99px;">🔥 ${p.gunlukSeri} Gün Seri</span>
          <span style="background:rgba(59,130,246,0.2);border:1px solid #3b82f6;color:#93c5fd;padding:2px 8px;border-radius:99px;">⭐ ${p.toplamPuan} Puan</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          <button id="zeka-ses-btn" style="background:rgba(255,255,255,0.1);border:none;color:#fff;padding:4px 8px;border-radius:8px;cursor:pointer;">${p.sesAcik ? '🔊' : '🔇'}</button>
          <button id="zeka-oturum-btn" style="background:${p.girisYapildi ? '#ef4444' : '#10b981'};border:none;color:#fff;padding:4px 10px;border-radius:8px;cursor:pointer;font-weight:bold;">${butonMetni}</button>
        </div>
      </div>
    `;

    document.getElementById('zeka-ses-btn').onclick = function() {
      const guncel = profiliGetir();
      guncel.sesAcik = !guncel.sesAcik;
      profiliKaydet(guncel);
      arayuzuGuncelle();
    };

    document.getElementById('zeka-oturum-btn').onclick = function() {
      const guncel = profiliGetir();
      if (guncel.girisYapildi) {
        if (confirm('Çıkış yapmak istediğinize emin misiniz?')) {
          guncel.girisYapildi = false;
          guncel.kullaniciAdi = '';
          profiliKaydet(guncel);
          arayuzuGuncelle();
        }
      } else {
        const isim = prompt('Kullanıcı adınızı girin (Çıkış yapmadığınız sürece hatırlanacaktır):');
        if (isim && isim.trim()) {
          guncel.kullaniciAdi = isim.trim();
          guncel.girisYapildi = true;
          profiliKaydet(guncel);
          sesCal('basari');
          arayuzuGuncelle();
        }
      }
    };
  }

  window.ZekaSistemi = {
    getProfil: profiliGetir,
    puanEkle: function(miktar) {
      const p = profiliGetir();
      const bugun = bugunTarih();
      const dun = dunTarih();

      if (p.sonOynamaTarihi !== bugun) {
        if (p.sonOynamaTarihi === dun) {
          p.gunlukSeri += 1;
        } else {
          p.gunlukSeri = 1;
        }
        p.sonOynamaTarihi = bugun;
      }

      p.toplamPuan += (Number(miktar) || 0);
      profiliKaydet(p);
      sesCal('basari');
      arayuzuGuncelle();
    },
    sesCal: sesCal,
    arayuzuGuncelle: arayuzuGuncelle
  };

  document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('zeka-ortak-bar')) {
      const div = document.createElement('div');
      div.id = 'zeka-ortak-bar';
      document.body.insertBefore(div, document.body.firstChild);
    }
    arayuzuGuncelle();
  });
})();
