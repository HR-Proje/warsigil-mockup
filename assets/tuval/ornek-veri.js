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
  bostaVar: function () { return this.birikim().saat >= 1; }
};
