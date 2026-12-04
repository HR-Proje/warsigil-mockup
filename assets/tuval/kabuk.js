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

/* Sadakat Komutanı (İş 59): yalnız Günlük Giriş'ten gelir. Komutan değişirse yalnız bu tanım değişir. */
window.WS_SADAKAT = { s: 'ZhugeLiang', n: 'Zhuge Liang', t: 'Altın', c: 'Okçu', v: 'Çin', av: '../assets/avatar/Altin_ZhugeLiang.webp', lv: 1, sk: 1, F: 0, hp: 1070, atk: 195, df: 88 };

/* Takip'ten Komutan Dizini'ne gelindiyse (İş 58): dizin sayfasının dosyası değişmeden komutanın profili açılır;
   X ve ‹ Takip penceresine döner. Adres: ?takip=b|y&asama=&komutan=&civ=
   Günlük Giriş'in 30. kutusundan (İş 59): ?gg=<kademe>&ay=&gun=&komutan=&civ=; X ve ‹ aynı kademeye döner. */
(function () {
  if (!/\/komutan-dizini\//.test(location.pathname)) return;
  var q = new URLSearchParams(location.search), iz = q.get('takip');
  var gg = +q.get('gg');
  if (iz !== 'b' && iz !== 'y' && !gg) return;
  var don = gg ? '../gunluk-giris-oduller/?v=59&ay=' + q.get('ay') + '&gun=' + q.get('gun') + '&bak=' + Math.min(10, gg) + (q.get('tamam') ? '&tamam=1' : '')
    : '../takip-merkezi/?v=58&ac=' + iz + (q.get('asama') === '2' ? '&asama=2' : '') + (q.get('tamam') ? '&tamam=1' : '');
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#kapat,[data-geri]')) { e.stopImmediatePropagation(); location.href = don; } }, true);
  window.addEventListener('load', function () {
    function bas(secici, uyar) { var b = [].filter.call(document.querySelectorAll(secici), uyar)[0]; if (b) b.click(); }
    bas('[data-civ]', function (x) { return x.getAttribute('data-civ') === q.get('civ'); });
    bas('[data-k]', function (x) { return x.getAttribute('data-ad').indexOf(q.get('komutan')) === 0; });
  });
})();
