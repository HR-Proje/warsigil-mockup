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
  window.wsDon = function () { return /\/mod-haritasi\//.test(document.referrer) ? '../mod-haritasi/' : '../ana-ekran/?v=63'; };
})();

/* Genel ölçü (İş 63): düğme ve öğeler Raid referans oranlarına çekildi. Yalnız bu bölüm değişir.
   Üst çubuk 32 px. Düğmede görsel ölçü saydam kenarlıkla küçülür: yerleşim ve dokunma alanı aynı kalır.
   Büyük kutularda (ana ekran madalyonları, kartlar, karolar) `scale`; küçülmüş hali 44 px altına inmez. */
(function () {
  var st = document.createElement('style');
  var kis = function (k, y, x) { return '[data-wsk="' + k + '"]{border-style:solid!important;border-color:transparent!important;border-width:' + y + 'px ' + x + 'px!important;background-clip:padding-box!important}'; };
  st.textContent = '[data-wsbar]{height:32px!important}' +
    '.ws .bas1,.ws .cz.ttl,#oyun .bas1{top:4px!important;font-size:15px!important}' +
    '[data-wsust]{top:6px!important}.hap[data-wsust]{top:5px!important;font-size:12px!important}.hap img{width:16px;height:16px}' +
    kis('1', 2, 1) + kis('2', 3, 2) + kis('3', 4, 3) +
    '[data-wso]{scale:var(--wso)}' +
    /* Ortak ok (İş 63): ‹ › yazı işareti yerine SVG; dairenin tam ortasında. */
    '[data-wsok]{display:inline-flex!important;align-items:center;justify-content:center;font-size:0!important;line-height:0!important;padding:0!important;text-indent:0!important}' +
    '[data-wsok]::before{content:"";flex:none;width:16px;height:16px;background:#F4ECD8;-webkit-mask:var(--ok) center/contain no-repeat;mask:var(--ok) center/contain no-repeat;--ok:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M15.5 4L8.5 12L15.5 20\' fill=\'none\' stroke=\'black\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")}' +
    '[data-wsok="sag"]::before{transform:scaleX(-1)}' +
    /* Medeniyet amblemleri: çizimi tuvalde ortalı olmayanlar (kalıcı çözüm sabit tuvalde üretim, Uretilecekler). */
    'img[src*="Icon_G_Civ_German"]{translate:-10.2% 3.9%}img[src*="Icon_G_Civ_Japanese"]{translate:0 4.7%}';
  document.head.appendChild(st);
  var DUGME = '.btn.b-gold,.btn.b-emer,.btn.b-crim,.btn.b-ghost,.btn.b-navy,.btn.b-off,.tab,button.sek,.eqbb,.hap';
  var OLCEKLI = [['.med', .86], ['.side', .88], ['.kk', .9], ['.statue-pick', .9], ['button.cv', .93], ['button.kl', .95], ['button.kt', .95]];
  function gez() {
    [].forEach.call(document.querySelectorAll('.ust,.top,.ubas'), function (e) { if (e.offsetHeight === 44 && e.offsetTop === 0) e.setAttribute('data-wsbar', ''); });
    [].forEach.call(document.querySelectorAll('.hap,.pill'), function (e) { if (!e.hasAttribute('data-wsust') && e.offsetHeight && e.offsetTop >= 7 && e.offsetTop <= 13) e.setAttribute('data-wsust', ''); });
    if (document.querySelector('[data-wsbar]')) [].forEach.call(document.querySelectorAll('.ws>button.btn:not(.ws-x),.ws>header>button.btn:not(.ws-x)'), function (e) {
      var h = e.offsetHeight, t = e.offsetTop; if (h >= 24 && h <= 32 && t >= 5 && t <= 12 && t + h > 32) e.style.setProperty('top', Math.floor((32 - h) / 2) + 'px', 'important');
    });
    [].forEach.call(document.querySelectorAll('button,a'), function (e) {
      if (e.hasAttribute('data-wsok')) return;
      var t = e.textContent.trim(); if (t === '‹' || t === '›') e.setAttribute('data-wsok', t === '‹' ? 'sol' : 'sag');
    });
    [].forEach.call(document.querySelectorAll(DUGME), function (e) {
      var h = e.offsetHeight; if (!h || e.hasAttribute('data-wsk')) return;
      var k = e.classList.contains('hap') ? '1' : h >= 52 ? '3' : h >= 44 ? '2' : h >= 38 ? '1' : '0';
      e.setAttribute('data-wsk', k);
    });
    OLCEKLI.forEach(function (o) {
      [].forEach.call(document.querySelectorAll(o[0]), function (e) {
        var k = Math.min(e.offsetWidth, e.offsetHeight); if (!k || e.style.getPropertyValue('--wso')) return;
        var s = Math.min(1, Math.max(o[1], 44 / k)); if (s < 1) { e.style.setProperty('--wso', s.toFixed(3)); e.setAttribute('data-wso', ''); }
      });
    });
  }
  var bekle = 0;
  function sira() { if (!bekle) bekle = requestAnimationFrame(function () { bekle = 0; gez(); }); }
  new MutationObserver(sira).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
  window.addEventListener('load', sira); sira();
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

/* Takip'ten Medeniyetler'e gelindiyse (İş 58): o sayfanın dosyası değişmeden komutanın profili açılır;
   X ve ‹ Takip penceresine döner. Adres: ?takip=b|y&asama=&komutan=&civ=
   Günlük Giriş'in 30. kutusundan (İş 59): ?gg=<kademe>&ay=&gun=&komutan=&civ=; X ve ‹ aynı kademeye döner. */
(function () {
  if (!/\/komutan-dizini\//.test(location.pathname)) return;
  var q = new URLSearchParams(location.search), iz = q.get('takip');
  var gg = +q.get('gg');
  if (iz !== 'b' && iz !== 'y' && !gg) return;
  var don = gg ? '../gunluk-giris-oduller/?v=63&ay=' + q.get('ay') + '&gun=' + q.get('gun') + '&bak=' + Math.min(10, gg) + (q.get('tamam') ? '&tamam=1' : '')
    : '../takip-merkezi/?v=63&ac=' + iz + (q.get('asama') === '2' ? '&asama=2' : '') + (q.get('tamam') ? '&tamam=1' : '');
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#kapat,[data-geri]')) { e.stopImmediatePropagation(); location.href = don; } }, true);
  window.addEventListener('load', function () {
    function bas(secici, uyar) { var b = [].filter.call(document.querySelectorAll(secici), uyar)[0]; if (b) b.click(); }
    bas('[data-civ]', function (x) { return x.getAttribute('data-civ') === q.get('civ'); });
    bas('[data-k]', function (x) { return x.getAttribute('data-ad').indexOf(q.get('komutan')) === 0; });
  });
})();
