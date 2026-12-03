/* Bütün sayfaların ortak örnek verisi. Değer yalnız burada değişir. */
window.WS_ORNEK = {
  madalya: 412,
  arena: 2400,
  sezon: 160,
  /* Hikâye pasif birikim (GDD 12 Bölüm 5, taslak oranlar): sahne başına saatte ~15 Altın, ~0,5 Zümrüt; günde en çok 5 Madalya; üst sınır 10 saat. */
  bosta: { sahne: 18, altinSaat: 15, zumrutSaat: 0.5, madalyaGun: 5, ust: 10, saat: 6.4 },
  /* Toplanmamış birikim. Topla'dan sonra süre gerçek saatle yeniden dolar (yalnız bu tarayıcıda). */
  birikim: function () {
    var b = this.bosta, t = 0;
    try { t = +localStorage.getItem('ws_bosta') || 0; } catch (e) {}
    var saat = t ? Math.min(b.ust, (Date.now() - t) / 36e5) : b.saat;
    return { saat: saat, altin: Math.floor(saat * b.sahne * b.altinSaat), zumrut: Math.floor(saat * b.sahne * b.zumrutSaat), madalya: Math.floor(saat / 24 * b.madalyaGun) };
  },
  topla: function () {
    var r = this.birikim();
    try { localStorage.setItem('ws_bosta', String(Date.now())); } catch (e) {}
    return r;
  },
  /* kırmızı nokta: en az 1 saatlik birikim varsa */
  bostaVar: function () { return this.birikim().saat >= 1; },
  /* Çağrı Otağı'nda açılmayı bekleyen paketler (örnek) ve Sezon Komutan Paketi'nin açılış sayacı (Kilometre Taşı Görevi) */
  otag: { normal: 3, altinp: 1, gumus: 12 },
  kilometre: 7,
  /* Sezon Bileti (örnek) */
  bilet: { sv: 18, puan: 3200, toplam: 5000, gun: 12 }
};

/* Çağrı Otağı stoğu (Bekleyen_Sistemler Bölüm 2): alınan paket açılmaz, stoğa girer; kısa bildirim + "Otağa Git". Yalnız bu tarayıcıda saklanır. */
(function () {
  var AD = { normal: 'Normal Paket', elite: 'Elite İmparator Paketi', altinp: 'Altın Komutan Paketi', gumus: 'Gümüş Paket', sezon: 'Sezon Komutan Paketi', medeniyet: 'Medeniyet Elite Paketi', sinif: 'Sınıf Elite Paketi', komutanh: 'Günlük Komutan Hediyesi', haftalik: 'Haftalık Ücretsiz Paket', gizemli: 'Gizemli Paket' };
  var bellek = {}, zaman = 0;
  function oku(a, bos) { try { var s = localStorage.getItem(a); if (s !== null) return JSON.parse(s); } catch (e) {} return a in bellek ? bellek[a] : bos; }
  function yaz(a, v) { bellek[a] = v; try { localStorage.setItem(a, JSON.stringify(v)); } catch (e) {} }
  function stoklar() { return Object.assign({}, window.WS_ORNEK.otag, oku('ws_otag', {})); }
  var O = window.WS_OTAG = {
    AD: AD,
    stok: function (k) { return stoklar()[k] || 0; },
    toplam: function () { var s = stoklar(); return Object.keys(AD).reduce(function (t, k) { return t + (s[k] || 0); }, 0); },
    degis: function (k, n) { var s = stoklar(); s[k] = Math.max(0, (s[k] || 0) + n); yaz('ws_otag', s); },
    ekle: function (k, n) { O.degis(k, n); O.bildir(n + ' × ' + AD[k] + ' Çağrı Otağı’na eklendi'); },
    acilan: function () { return oku('ws_km', window.WS_ORNEK.kilometre); },
    acildi: function (n) { yaz('ws_km', O.acilan() + n); },
    /* Kilometre Taşı Görevi eşikleri: 5, sonra her 10 (GDD 03) */
    esik: function () { var n = O.acilan(), e = 5; while (e <= n) e += 10; return e; },
    bildir: function (m) {
      var sahne = document.getElementById('sahne') || document.getElementById('scene'), b = document.getElementById('otagB');
      if (!b) {
        var st = document.createElement('style');
        st.textContent = '#otagB{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:60;height:44px;display:flex;align-items:center;gap:12px;padding:0 6px 0 18px;border-radius:999px;background:rgba(4,7,16,.97);box-shadow:inset 0 0 0 1px #C9A04E,0 6px 16px rgba(0,0,0,.6);font:700 12.5px "Barlow Semi Condensed",system-ui,sans-serif;color:#F4ECD8;white-space:nowrap}#otagB a{position:relative;height:32px;padding:0 16px;border-radius:999px;background:linear-gradient(180deg,#FFE9AE,#F0C25A 46%,#B98222);box-shadow:inset 0 0 0 1px #EAD29A;color:#2A1D06;font-weight:800;line-height:32px;text-decoration:none}#otagB a::after{content:"";position:absolute;left:0;right:0;top:-6px;bottom:-6px}';
        document.head.appendChild(st);
        b = document.createElement('div'); b.id = 'otagB'; b.innerHTML = '<span></span><a href="../cagri-otagi/">Otağa Git</a>'; sahne.appendChild(b);
      }
      b.firstChild.textContent = m; b.style.display = 'flex';
      clearTimeout(zaman); zaman = setTimeout(function () { b.style.display = 'none'; }, 4000);
    }
  };
})();
