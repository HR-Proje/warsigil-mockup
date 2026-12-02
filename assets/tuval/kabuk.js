/* Kapat (X): bütün sayfaların ve pencerelerin tek tanımı. Kullanım: <button class="ws-x" aria-label="Kapat"></button>
   İçinde durduğu sayfanın ya da pencerenin sağ üst köşesine oturur; sayfaya özel konum yazılmaz.
   Dokunma alanı 44×44, zemin ve daire yok, fildişi 2 px çizgi, şeklin merkezi sağdan ve üstten 16 px. */
(function () {
  var st = document.createElement('style');
  st.textContent = 'button.ws-x{position:absolute!important;top:0!important;right:0!important;bottom:auto!important;left:auto!important;display:block!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;transform:none!important;-webkit-appearance:none;appearance:none;font-size:0;cursor:pointer;z-index:6;-webkit-tap-highlight-color:transparent}' +
    'button.ws-x::before,button.ws-x::after{content:"";position:absolute;left:19.5px;top:15px;width:17px;height:2px;border-radius:1px;background:#F4ECD8;transform:rotate(45deg)}' +
    'button.ws-x::after{transform:rotate(-45deg)}';
  document.head.appendChild(st);
  /* Mod haritasından gelindiyse oraya, değilse ana ekrana dönülür. */
  window.wsDon = function () { return /\/mod-haritasi\//.test(document.referrer) ? '../mod-haritasi/' : '../ana-ekran/'; };
})();

/* Sahneyi (844x390) ekrana oranı koruyarak sığdırır; eski ekranlardaki sigdir ile aynıdır. */
(function () {
  var alan = document.getElementById('alan'), sahne = document.getElementById('sahne');
  if (!alan || !sahne) return;
  function sigdir() {
    var w = alan.clientWidth, h = alan.clientHeight, s = Math.min(w / 844, h / 390);
    sahne.style.transform = 'translate(' + ((w - 844 * s) / 2) + 'px,' + ((h - 390 * s) / 2) + 'px) scale(' + s + ')';
    window.WS_OLCEK = s;
  }
  sigdir();
  window.addEventListener('resize', sigdir);
  window.addEventListener('orientationchange', sigdir);
})();
