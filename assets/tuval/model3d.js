/* 3D komutan kaydı (İş 63, İş 75). Modeli olan komutan canlı 3D ile gösterilir (komutan3d.js, three.js); olmayan 2D kalır.
   Sayfada importmap ve komutan3d.js modülü bulunmalı. Yeni model: yalnız MODEL tablosuna satır eklenir.
   WS3D.ac(kap, slug, ayar) modül hazır olunca canlı tuvali açar; dönen nesnenin kapat() çağrısı her zaman güvenlidir. */
(function () {
  var MODEL = { Fatih: { afis: '../assets/oyun/kart_fatih_3d.webp' } };
  var st = document.createElement('style');
  st.textContent = '.ws3d-yok{position:absolute;padding:0 8px;height:16px;border-radius:999px;border:1px dashed #C9A04E;background:rgba(6,10,22,.8);color:#C9D1E6;font-size:var(--y-kucuk);font-weight:700;line-height:14px;white-space:nowrap;transform:translateX(-50%);pointer-events:none;z-index:2}';
  document.head.appendChild(st);
  window.WS3D = {
    var: function (slug) { return !!MODEL[slug]; },
    afis: function (slug) { return MODEL[slug] && MODEL[slug].afis; },
    ac: function (kap, slug, ayar) {
      var tut = { k: null, kapali: false, kapat: function () { this.kapali = true; if (this.k) this.k.kapat(); this.k = null; }, klip: function (a) { if (this.k) this.k.klip(a); }, hasar: function () { if (this.k) this.k.hasar(); }, saldiri: function () { if (this.k) this.k.saldiri(); } };
      if (!MODEL[slug]) return tut;
      function ac() { if (tut.kapali || !document.body.contains(kap)) return; tut.k = window.WS_K3D.ac(kap, ayar); }
      if (window.WS_K3D) ac(); else window.addEventListener('ws-k3d-hazir', ac, { once: true });
      return tut;
    }
  };
})();
