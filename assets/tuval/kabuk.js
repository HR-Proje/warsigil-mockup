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
  window.wsDon = function () { return /\/mod-haritasi\//.test(document.referrer) ? '../mod-haritasi/' : '../ana-ekran/?v=69'; };
})();

/* Genel ölçü (İş 63): düğme ve öğeler Raid referans oranlarına çekildi. Yalnız bu bölüm değişir.
   Üst çubuk 32 px. Düğmede görsel ölçü saydam kenarlıkla küçülür: yerleşim ve dokunma alanı aynı kalır.
   Büyük kutularda (ana ekran madalyonları, kartlar, karolar) `scale`; küçülmüş hali 44 px altına inmez. */
(function () {
  var st = document.createElement('style');
  var kis = function (k, y, x) { return '[data-wsk="' + k + '"]{border-style:solid!important;border-color:transparent!important;border-width:' + y + 'px ' + x + 'px!important;background-clip:padding-box!important}'; };
  st.textContent = '[data-wsbar]{height:32px!important}' +
    '.ws .bas1,.ws .cz.ttl,#oyun .bas1{top:4px!important;font-size:var(--y-alt)!important}' +
    '[data-wsust]{top:6px!important}.hap[data-wsust]{top:5px!important}.hap img{width:16px;height:16px}' +
    kis('1', 2, 1) + kis('2', 3, 2) + kis('3', 4, 3) +
    '[data-wso]{scale:var(--wso)}' +
    /* Ortak ok (İş 63): ‹ › yazı işareti yerine SVG; dairenin tam ortasında. */
    '[data-wsok]{display:inline-flex!important;align-items:center;justify-content:center;font-size:0!important;line-height:0!important;padding:0!important;text-indent:0!important}' +
    '[data-wsok]::before{content:"";flex:none;width:16px;height:16px;background:#F4ECD8;-webkit-mask:var(--ok) center/contain no-repeat;mask:var(--ok) center/contain no-repeat;--ok:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 24 24\'%3E%3Cpath d=\'M15.5 4L8.5 12L15.5 20\' fill=\'none\' stroke=\'black\' stroke-width=\'3.4\' stroke-linecap=\'round\' stroke-linejoin=\'round\'/%3E%3C/svg%3E")}' +
    '[data-wsok="sag"]::before{transform:scaleX(-1)}' +
    /* Medeniyet amblemleri sabit tuvalde ortalıdır (İş 74b); yalnız eski Japon amblemi yenisi gelene kadar kaydırılır. */
    'img[src*="Icon_G_Civ_Japanese"]{translate:0 4.7%}';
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
    /* Yazı ölçeği (İş 64): düğmedeki en büyük yazı satırı türüne göre tek boya bağlanır (yazi.css). */
    [].forEach.call(document.querySelectorAll(DUGME), function (e) {
      if (!e.offsetHeight || e.querySelector('[data-wsy]') || e.hasAttribute('data-wsy')) return;
      var l = [e].concat([].slice.call(e.querySelectorAll('*'))).filter(function (x) {
        return [].some.call(x.childNodes, function (n) { return n.nodeType === 3 && /[A-Za-zÇĞİÖŞÜçğıöşü0-9]/.test(n.textContent); });
      });
      if (!l.length) return;
      var boy = l.map(function (x) { return parseFloat(getComputedStyle(x).fontSize) || 0; }), en = Math.max.apply(null, boy);
      if (!en) return;
      var ana = !e.matches('.tab,.sek,.hap') && e.offsetHeight >= 44 ? 'a' : 'd';
      l.forEach(function (x, i) { if (boy[i] === en) x.setAttribute('data-wsy', ana); });
    });
    /* Düğme yazısı sığdırma (İş 69): ortak boy düğmeye sığmıyorsa yazı ortak ölçekte bir alt basamağa (13/12/11) iner;
       11 px'te de sığmıyorsa window.WS_SIGMAYAN listesine girer (metin sayfada kısaltılır). */
    [].forEach.call(document.querySelectorAll('[data-wsy]'), function (x) {
      var b = x.closest(DUGME); if (!b || !b.offsetWidth) return;
      var anahtar = x.textContent + '|' + b.offsetWidth + '|' + b.offsetHeight + '|' + x.getAttribute('data-wsy');
      if (x.__sig === anahtar) return;
      var adim = x.getAttribute('data-wsy') === 'a' ? [null, '13', '12', '11'] : [null, '12', '11'], ok = false;
      x.removeAttribute('data-wsf');
      for (var i = 0; i < adim.length && !ok; i++) {
        if (adim[i]) x.setAttribute('data-wsf', adim[i]);
        var br = b.getBoundingClientRect(), k = br.width / b.offsetWidth, ws = x.style.getPropertyValue('white-space'), wp = x.style.getPropertyPriority('white-space');
        x.style.setProperty('white-space', 'nowrap', 'important');
        var r = document.createRange(); r.selectNodeContents(x); var rr = r.getBoundingClientRect();
        x.style.removeProperty('white-space'); if (ws) x.style.setProperty('white-space', ws, wp);
        ok = rr.width <= br.width - 8 * k + 0.5 && rr.height <= br.height;
      }
      x.__sig = anahtar;
      window.WS_SIGMAYAN = (window.WS_SIGMAYAN || []).filter(function (e) { return e !== x; });
      if (!ok) window.WS_SIGMAYAN.push(x);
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

/* Dokunma alanı 44×44 (İş 64): görsel ölçü değişmez. Küçük bir düğmenin çevresindeki boşluğa dokunmak o düğmeye gider;
   alanlar üst üste binerse en yakın merkez kazanır; doğrudan başka düğmenin üstüne dokunuş o düğmenindir.
   ::before yerine tek çözücü: birçok düğmede ::before dolu ve overflow gizli kapsayıcılar onu kırpar.
   Denetim: window.WS_DOKUN (denetim-araci/dokunma.mjs aynı çözücüyü ölçer). */
(function () {
  var SEC = 'button,a[href],input,select,textarea,label,summary,[role="button"],[onclick]';
  var HARIC = '#liste,#alan,#sahne,#oyun,body,html';
  function el44() { return 44 * (window.WS_OLCEK || 1); }
  function tiklanir(e) {
    if (e.matches(HARIC)) return false;
    if (e.matches(SEC)) return true;
    var c = getComputedStyle(e).cursor;
    return c === 'pointer' && !!e.parentElement && getComputedStyle(e.parentElement).cursor !== 'pointer';
  }
  function ata(e) { for (; e && e.nodeType === 1; e = e.parentElement) if (tiklanir(e)) return e; return null; }
  function gorunur(e, r) {
    var s = getComputedStyle(e);
    if (s.visibility === 'hidden' || s.pointerEvents === 'none') return false;
    var o = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    return !!o && (o === e || e.contains(o));
  }
  function sahne() { var e = document.getElementById('sahne'); return e ? e.getBoundingClientRect() : { left: 0, top: 0, right: innerWidth, bottom: innerHeight }; }
  /* 44'ten küçük görünür öğeler ve genişletilmiş kutuları (sahne kenarında içeri kaydırılır). */
  function kucukler() {
    var m = el44(), S = sahne(), l = [];
    [].forEach.call(document.body.getElementsByTagName('*'), function (e) {
      var r = e.getBoundingClientRect();
      if (!r.width || !r.height || (r.width >= m - .5 && r.height >= m - .5)) return;
      if (!tiklanir(e) || (e.parentElement && e.parentElement.closest('button,a[href],label,summary')) || !gorunur(e, r)) return;
      var w = Math.max(r.width, m), h = Math.max(r.height, m), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var x = Math.max(S.left, Math.min(cx - w / 2, S.right - w)), y = Math.max(S.top, Math.min(cy - h / 2, S.bottom - h));
      l.push({ e: e, r: r, cx: cx, cy: cy, x: x, y: y, w: w, h: h });
    });
    return l;
  }
  /* (x,y) noktasındaki dokunuşun gideceği öğe. */
  function coz(x, y, liste) {
    var ust = document.elementFromPoint(x, y); if (!ust) return null;
    var vurulan = ata(ust), hr = vurulan && vurulan.getBoundingClientRect(), S = sahne();
    var perde = hr && hr.width * hr.height > .5 * (S.right - S.left) * (S.bottom - S.top);
    var m = el44();
    if (vurulan && !perde && (hr.width < m - .5 || hr.height < m - .5)) return vurulan;
    var en = null, ed = 1e9;
    (liste || kucukler()).forEach(function (k) {
      if (x < k.x || x > k.x + k.w || y < k.y || y > k.y + k.h) return;
      var d = Math.hypot(x - k.cx, y - k.cy);
      if (vurulan && !perde && !vurulan.contains(k.e) && !(k.r.left >= hr.left - 1 && k.r.right <= hr.right + 1 && k.r.top >= hr.top - 1 && k.r.bottom <= hr.bottom + 1)) {
        /* büyük komşunun kenarı: merkez küçük düğmeye daha yakınsa ve komşu o yönde yine 44 kalıyorsa küçük düğmeye gider. */
        var ox = Math.min(k.x + k.w, hr.right) - Math.max(k.x, hr.left), oy = Math.min(k.y + k.h, hr.bottom) - Math.max(k.y, hr.top);
        if (!(hr.width - ox >= m - .5 || hr.height - oy >= m - .5) || d >= Math.hypot(x - hr.left - hr.width / 2, y - hr.top - hr.height / 2)) return;
      }
      if (d < ed) { ed = d; en = k.e; }
    });
    return en || vurulan;
  }
  var yonlendiriyor = false;
  window.addEventListener('click', function (e) {
    if (yonlendiriyor || !e.isTrusted || (!e.clientX && !e.clientY)) return;
    var asil = ata(e.target), hedef = coz(e.clientX, e.clientY);
    if (!hedef || hedef === asil) return;
    e.stopImmediatePropagation(); e.preventDefault();
    var o = { bubbles: true, cancelable: true, composed: true, clientX: e.clientX, clientY: e.clientY, button: 0, pointerId: 1, isPrimary: true, pointerType: 'touch', view: window };
    yonlendiriyor = true;
    try {
      hedef.dispatchEvent(new PointerEvent('pointerdown', o)); hedef.dispatchEvent(new PointerEvent('pointerup', o));
      if (hedef.isConnected) { if (hedef.matches('input,select,textarea')) hedef.focus(); hedef.click(); }
    } finally { yonlendiriyor = false; }
  }, true);
  /* iOS: düğme olmayan yere dokunuşta da click olayı gelsin. */
  window.addEventListener('load', function () { var s = document.getElementById('sahne') || document.body; if (!s.onclick) s.onclick = function () {}; });
  window.WS_DOKUN = { kucukler: kucukler, coz: coz, tiklanir: tiklanir };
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
  /* Telefonda adres çubuğu / döndürme: görünür alan her değiştiğinde yeniden sığdırılır (İş 74b). */
  if (window.ResizeObserver) new ResizeObserver(sigdir).observe(alan);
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
  var don = gg ? '../gunluk-giris-oduller/?v=64&ay=' + q.get('ay') + '&gun=' + q.get('gun') + '&bak=' + Math.min(10, gg) + (q.get('tamam') ? '&tamam=1' : '')
    : '../takip-merkezi/?v=64&ac=' + iz + (q.get('asama') === '2' ? '&asama=2' : '') + (q.get('tamam') ? '&tamam=1' : '');
  window.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('#kapat,[data-geri]')) { e.stopImmediatePropagation(); location.href = don; } }, true);
  window.addEventListener('load', function () {
    function bas(secici, uyar) { var b = [].filter.call(document.querySelectorAll(secici), uyar)[0]; if (b) b.click(); }
    bas('[data-civ]', function (x) { return x.getAttribute('data-civ') === q.get('civ'); });
    bas('[data-k]', function (x) { return x.getAttribute('data-ad').indexOf(q.get('komutan')) === 0; });
  });
})();
