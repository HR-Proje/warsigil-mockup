/* Sayfa kapatma düğmesi: bütün sayfalarda 844×390 kökün sağ üstünde, 44×44, düz X.
   Kullanım (body sonunda): <script src="../assets/tuval/kapat.js" data-x="#close"></script>
   data-x yoksa ya da düğme bulunamazsa data-yeni ile yeni düğme eklenir. */
(function () {
  var ben = document.currentScript;
  /* Mod haritasından gelindiyse oraya, değilse ana ekrana dönülür. */
  window.wsDon = function () { return /\/mod-haritasi\//.test(document.referrer) ? '../mod-haritasi/' : '../ana-ekran/'; };
  if (!ben.hasAttribute('data-x') && !ben.hasAttribute('data-yeni')) return;
  var st = document.createElement('style');
  st.textContent = '.ws-x{position:absolute!important;left:796px!important;top:0!important;right:auto!important;bottom:auto!important;width:44px!important;height:44px!important;min-width:44px!important;min-height:44px!important;max-width:44px!important;margin:0!important;padding:0!important;border:0!important;border-radius:0!important;background:transparent!important;box-shadow:none!important;font-size:0!important;line-height:0!important;color:transparent!important;text-shadow:none!important;cursor:pointer;z-index:6;transform:none;display:block;-webkit-tap-highlight-color:transparent}' +
    '.ws-x>*{display:none!important}' +
    '.ws-x::before,.ws-x::after{content:""!important;position:absolute!important;left:13.5px!important;top:17px!important;width:17px!important;height:2px!important;margin:0!important;border:0!important;border-radius:1px;background:#F4ECD8!important;transform:rotate(45deg)!important}' +
    '.ws-x::after{transform:rotate(-45deg)!important}';
  document.head.appendChild(st);
  var kok = Array.prototype.find.call(document.body.querySelectorAll('*'), function (n) { return n.offsetWidth === 844 && n.offsetHeight === 390; });
  if (!kok) return;
  var x = ben.getAttribute('data-x') ? document.querySelector(ben.getAttribute('data-x')) : null;
  if (!x) {
    x = document.createElement('button'); x.type = 'button'; x.setAttribute('aria-label', 'Kapat');
    x.addEventListener('click', function () { location.href = window.wsDon(); });
  } else {
    /* eski yerinde aynı ölçüde boşluk kalır, başlıktaki diğer öğeler kaymaz */
    var bos = document.createElement('span');
    bos.setAttribute('aria-hidden', 'true');
    if (getComputedStyle(x).position !== 'absolute' && getComputedStyle(x).position !== 'fixed') {
      bos.style.cssText = 'display:inline-block;flex:none;width:' + x.offsetWidth + 'px;height:' + x.offsetHeight + 'px';
      x.parentNode.insertBefore(bos, x);
    }
  }
  x.classList.add('ws-x');
  kok.appendChild(x);
  /* kökün kenarlığı varsa konum ondan düşülür */
  x.style.setProperty('left', (796 - kok.clientLeft) + 'px', 'important');
  x.style.setProperty('top', (-kok.clientTop) + 'px', 'important');
})();
