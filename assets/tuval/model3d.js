/* 3D komutan önizlemesi (İş 63). Modeli olan komutan <model-viewer> ile Idle klibini oynatır, parmakla hafif döner;
   olmayanda 2D tam boy kalır ve "3D model gerekli" etiketi çıkar. Yeni model: yalnız MODEL tablosuna satır eklenir. */
(function () {
  var MODEL = { Fatih: { src: '../assets/model/Fatih.glb', afis: '../assets/oyun/tamboy_fatih.webp' } };
  var s = document.createElement('script');
  s.type = 'module'; s.src = 'https://ajax.googleapis.com/ajax/libs/model-viewer/4.0.0/model-viewer.min.js';
  document.head.appendChild(s);
  var st = document.createElement('style');
  st.textContent = 'model-viewer.ws3d{display:block;width:100%;height:100%;background:transparent;pointer-events:auto;touch-action:none;--poster-color:transparent}' +
    'model-viewer.ws3d img{width:100%;height:100%;object-fit:contain;object-position:bottom}' +
    '.ws3d-yok{position:absolute;padding:0 8px;height:16px;border-radius:999px;border:1px dashed #C9A04E;background:rgba(6,10,22,.8);color:#C9D1E6;font-size:var(--y-kucuk);font-weight:700;line-height:14px;white-space:nowrap;transform:translateX(-50%);pointer-events:none;z-index:2}';
  document.head.appendChild(st);
  window.WS3D = {
    var: function (slug) { return !!MODEL[slug]; },
    html: function (slug, ad) {
      var m = MODEL[slug];
      return '<model-viewer class="ws3d" src="' + m.src + '" alt="' + ad + ' 3D" autoplay animation-name="Idle" camera-controls disable-zoom disable-pan interaction-prompt="none" ' +
        'camera-orbit="0deg 86deg 84%" min-camera-orbit="-60deg 80deg 84%" max-camera-orbit="60deg 92deg 84%" shadow-intensity="1" exposure="1.15"><img slot="poster" src="' + m.afis + '" alt="' + ad + '"></model-viewer>';
    }
  };
})();
