/* Paket açma ekranı (Bekleyen_Sistemler Bölüm 11). Çağrı Otağı, Paket Açılışı sayfası ve Sezon Dükkânı sandıkları aynı ekranı kullanır.
   Gerekir: komutan-veri.js (WS_KOMUTAN, WS_STAT) ve kabuk.js (kapatma X). Görseller şimdilik CSS yer tutucu (Uretilecekler.md §17).
   WS_PAKET.ac({ad, kartlar, stok, birim:'z'|'a', tekrar, tekrarVar, kapat}) · WS_PAKET.sandik('hs'|'sh', {kapat, tekrar}) */
(function () {
  var TIER = { 'Bronz': '#C47A3E', 'Gümüş': '#C9D4E2', 'Altın': '#E2B04A', 'İmparator': '#B98BFF' };
  var SINIF = { 'Piyade': [1300, 75, 130], 'Okçu': [700, 140, 55], 'Süvari': [950, 120, 80] };
  var A = '../assets/', I = A + 'ikon/';
  var css = '#pa{position:absolute;left:0;top:0;width:844px;height:390px;z-index:40;overflow:hidden;background:radial-gradient(70% 90% at 50% 45%,#3C2366 0%,#171232 55%,#050813 100%);font-family:"Barlow Semi Condensed",system-ui,sans-serif;color:#F4ECD8;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '#pa *{box-sizing:border-box}#pa .pa-cz{font-family:"Cinzel",Georgia,serif;text-transform:uppercase;letter-spacing:.06em;font-weight:900;color:#F6D88E}' +
    '#pa .pa-bas{position:absolute;left:0;right:0;top:12px;text-align:center;font-size:16px;line-height:22px}' +
    '#pa .pa-s{position:absolute;left:0;top:44px;width:844px;height:290px}' +
    '#pa .pa-alt{position:absolute;left:16px;right:16px;bottom:8px;height:40px;display:flex;align-items:center;justify-content:space-between}' +
    '#pa .pa-n{width:200px;font-size:13px;font-weight:700;color:#C9D1E6}#pa .pa-n b{color:#F6D88E;font-size:15px}' +
    '#pa .pa-h{position:absolute;left:222px;right:222px;text-align:center;font-size:13.5px;font-weight:800;color:#FFE9AE;animation:paNbz 1.4s ease-in-out infinite;pointer-events:none}' +
    '#pa .pa-btn{height:40px;min-width:150px;padding:0 20px;border:0;border-radius:999px;font:800 13.5px "Barlow Semi Condensed",system-ui,sans-serif;cursor:pointer;color:#F4ECD8;background:linear-gradient(180deg,#2A3B68,#141D36);box-shadow:inset 0 0 0 1px #EAD29A;margin-left:auto}' +
    '#pa .pa-btn.altin{background:linear-gradient(180deg,#FFE9AE,#F0C25A 46%,#B98222);color:#2A1D06}' +
    '#pa .pa-orta{justify-content:center;gap:14px}#pa .pa-orta .pa-btn{margin:0;width:180px}' +
    /* mühürlü ferman */
    '#pa .pa-ferman{position:absolute;left:272px;top:62px;width:300px;height:160px;transition:transform .5s,opacity .5s}' +
    '#pa .pa-govde{position:absolute;left:20px;right:20px;top:8px;bottom:8px;border-radius:4px;background:linear-gradient(180deg,#8E7442,#F1DFB0 22%,#E5CD95 60%,#9A7D48);transform:scaleY(.62);transition:transform .45s .05s}' +
    '#pa .pa-rulo{position:absolute;top:22px;width:30px;height:116px;border-radius:15px;background:linear-gradient(90deg,#6E5527,#F3E2B4 45%,#7A6032);box-shadow:0 8px 14px rgba(0,0,0,.6);transition:transform .45s,top .45s,height .45s}' +
    '#pa .pa-rulo.l{left:6px}#pa .pa-rulo.r{right:6px}' +
    '#pa .pa-bant{position:absolute;left:30px;right:30px;top:68px;height:24px;background:linear-gradient(180deg,#B5172E,#6A0E1B);box-shadow:0 0 0 1px #C9A04E;transition:opacity .25s}' +
    '#pa .pa-muhur{position:absolute;left:108px;top:38px;width:84px;height:84px}' +
    '#pa .pa-yarim{position:absolute;top:0;width:42px;height:84px;overflow:hidden;transition:transform .4s,opacity .4s .15s}#pa .pa-yarim.l{left:0}#pa .pa-yarim.r{left:42px}' +
    '#pa .pa-mum{position:absolute;top:0;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#F0616F,#B5172E 52%,#5E0B16);box-shadow:inset 0 0 0 5px rgba(0,0,0,.18),inset 0 0 0 7px #C9A04E;font:900 34px/84px "Cinzel",Georgia,serif;text-align:center;color:#F6D88E}' +
    '#pa .pa-yarim.r .pa-mum{left:-42px}#pa .pa-yarim.l .pa-mum{left:0}' +
    '#pa .pa-yirik{position:absolute;left:41px;top:2px;width:2px;height:80px;background:#FFF6D5;box-shadow:0 0 12px 4px rgba(255,214,120,.9);opacity:0;transition:opacity .12s}' +
    '#pa .catlak .pa-yirik{opacity:1}#pa .catlak .pa-yarim.l{transform:translateX(-5px) rotate(-5deg)}#pa .catlak .pa-yarim.r{transform:translateX(5px) rotate(6deg)}' +
    '#pa .acik .pa-yirik{opacity:0}#pa .acik .pa-yarim.l{transform:translate(-90px,70px) rotate(-70deg);opacity:0}#pa .acik .pa-yarim.r{transform:translate(90px,80px) rotate(80deg);opacity:0}' +
    '#pa .acik .pa-bant{opacity:0}#pa .acik .pa-govde{transform:scaleY(1)}#pa .acik .pa-rulo{top:2px;height:156px}#pa .acik .pa-rulo.l{transform:translateX(-26px)}#pa .acik .pa-rulo.r{transform:translateX(26px)}' +
    '#pa .indi{transform:translateY(96px) scale(.82);opacity:.35}' +
    '#pa .pa-kiv{position:absolute;left:420px;top:142px;width:6px;height:6px;margin:-3px;border-radius:50%;background:#FFF1C4;box-shadow:0 0 8px 3px rgba(255,170,60,.9);animation:paKiv .75s ease-out forwards;pointer-events:none}' +
    '@keyframes paKiv{0%{transform:translate(0,0) scale(1.4);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}' +
    '@keyframes paNbz{0%,100%{opacity:.65}50%{opacity:1}}' +
    /* deste ve kart arkası */
    '#pa .pa-deste{position:absolute;width:104px;text-align:center;transition:transform .5s,opacity .4s}' +
    '#pa .pa-deste .pa-yigin{position:relative;width:104px;height:150px}#pa .pa-deste .pa-yigin>div{position:absolute;left:0;top:0;width:96px;height:144px}' +
    '#pa .pa-deste .pa-yigin>div:nth-child(2){left:4px;top:3px}#pa .pa-deste .pa-yigin>div:nth-child(3){left:8px;top:6px}' +
    '#pa .pa-deste b{display:block;margin-top:4px;font-size:18px;font-weight:900;color:#F6D88E}' +
    '#pa .pa-arka{border-radius:9px;border:1.5px solid #EAD29A;background:radial-gradient(circle at 50% 50%,#33467A,#141D3A 55%,#080D1B);box-shadow:0 6px 12px rgba(0,0,0,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}' +
    '#pa .pa-arka i{width:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 30%,#F0616F,#B5172E 52%,#5E0B16);box-shadow:inset 0 0 0 2px #C9A04E;display:flex;align-items:center;justify-content:center;font:900 20px "Cinzel",Georgia,serif;font-style:normal;color:#F6D88E}' +
    '#pa .pa-arka small{font-size:8.5px;font-weight:600;color:#8791AE;text-align:center;line-height:1.1}' +
    /* açılan kart */
    '#pa .pa-kart{position:absolute;width:150px;height:225px;perspective:700px;transition:left .55s cubic-bezier(.5,0,.3,1),transform .4s,opacity .3s}' +
    '#pa .pa-gel{animation:paGel .3s ease-out}@keyframes paGel{0%{transform:translate(-170px,10px) scale(.62);opacity:.2}100%{transform:none;opacity:1}}' +
    '#pa .pa-don{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .45s ease}#pa .ac1 .pa-don{transform:rotateY(180deg)}' +
    '#pa .pa-don>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:10px}' +
    '#pa .pa-don>.pa-arka{box-shadow:0 0 0 3px var(--t),0 0 22px 4px var(--t)}' +
    '#pa .pa-on{transform:rotateY(180deg);overflow:hidden;background:#0A1226;box-shadow:0 0 0 2px var(--t),0 0 18px var(--t)}' +
    '#pa .pa-on img.pt{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '#pa .pa-on img.it{position:absolute;left:25%;top:22%;width:50%;height:38%;object-fit:contain}' +
    '#pa .pa-on .ad{position:absolute;left:0;right:0;bottom:0;padding:4px 3px 5px;text-align:center;font-size:13px;font-weight:800;line-height:1.15;background:linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.45));color:var(--t)}' +
    '#pa .pa-on .fr{position:absolute;left:6px;top:4px;font-size:13px;font-weight:900;text-shadow:0 1px 0 #000,0 0 4px #000}' +
    '#pa .pa-on .q{position:absolute;left:0;right:0;top:66%;text-align:center;font-size:19px;font-weight:900}' +
    '#pa .pa-arti{position:absolute;right:6px;top:4px;padding:1px 8px;border-radius:999px;background:linear-gradient(180deg,#43DDA0,#0A4A32);box-shadow:inset 0 0 0 1px #EAD29A;font-size:13px;font-weight:900;z-index:2}' +
    '#pa .pa-sutun{position:absolute;top:-44px;width:190px;height:360px;background:linear-gradient(90deg,transparent,rgba(255,206,100,.28) 22%,rgba(255,236,170,.75) 50%,rgba(255,206,100,.28) 78%,transparent);animation:paSutun 1s ease-out forwards;pointer-events:none}' +
    '@keyframes paSutun{0%{transform:scaleX(.1);opacity:0}30%{transform:scaleX(1.15);opacity:1}100%{transform:scaleX(.9);opacity:.6}}' +
    '#pa .pa-flas{position:absolute;inset:0;background:radial-gradient(circle,#FFFFFF,#D9C2FF 45%,rgba(120,70,220,.2));opacity:0;pointer-events:none;z-index:5}#pa .pa-flas.a{animation:paFlas .7s ease-out}@keyframes paFlas{0%{opacity:0}18%{opacity:.85}100%{opacity:0}}' +
    '#pa .pa-salla{animation:paSalla .45s linear}@keyframes paSalla{0%,100%{transform:none}15%{transform:translate(-6px,2px)}30%{transform:translate(5px,-3px)}45%{transform:translate(-4px,-1px)}60%{transform:translate(3px,2px)}80%{transform:translate(-2px,0)}}' +
    '#pa .pa-halka{position:absolute;width:230px;height:230px;border-radius:50%;border:6px solid var(--t);box-shadow:0 0 30px 8px var(--t),inset 0 0 30px 8px var(--t);animation:paHalka .8s ease-out forwards;pointer-events:none;z-index:4}' +
    '@keyframes paHalka{0%{transform:scale(.15);opacity:1}70%{opacity:.85}100%{transform:scale(1.35);opacity:0}}' +
    '#pa .pa-bilgi{position:absolute;left:520px;width:300px;top:56px;padding:12px 14px;border:1px solid #C9A04E;border-radius:10px;background:linear-gradient(180deg,rgba(24,36,66,.95),rgba(10,16,32,.95));animation:paBel .25s ease-out}' +
    '@keyframes paBel{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}' +
    '#pa .pa-bilgi h3{margin:0 0 6px;font-size:17px;font-weight:900;color:var(--t)}' +
    '#pa .pa-sat{display:flex;justify-content:space-between;padding:4px 0;border-top:1px solid rgba(201,160,78,.25);font-size:13px;font-weight:600;color:#A9B4D0}#pa .pa-sat b{color:#F4ECD8}' +
    '#pa .pa-ff{margin:0 0 6px;text-align:center;font-size:30px;font-weight:900;color:#FFD37A;text-shadow:0 0 14px rgba(255,200,90,.8)}' +
    '#pa .pa-iz{display:grid;grid-template-columns:1fr auto 22px auto;gap:3px 6px;font-size:13.5px;font-weight:700;align-items:center}#pa .pa-iz span{color:#A9B4D0;font-weight:600}#pa .pa-iz em{font-style:normal;color:#8791AE;text-align:center}#pa .pa-iz i{font-style:normal;text-align:right}#pa .pa-iz b{color:#43DDA0;text-align:right}' +
    /* sonuç */
    '#pa .pa-elde{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center}' +
    '#pa .pa-iz2{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px}' +
    '#pa .pa-k{width:72px;text-align:center;font-size:11px;font-weight:700;line-height:13px;animation:paBel .3s ease-out both}' +
    '#pa .pa-k .g{position:relative;width:66px;height:99px;margin:0 auto 2px;border-radius:7px;overflow:hidden;background:#0A1226;box-shadow:0 0 0 1.5px var(--t),0 0 10px var(--t)}' +
    '#pa .pa-k .g img.pt{position:absolute;inset:0;width:100%;height:100%;display:block}#pa .pa-k .g img.it{position:absolute;left:12px;top:24px;width:42px;height:42px;object-fit:contain}' +
    '#pa .pa-k .g u{position:absolute;right:0;bottom:0;padding:0 6px;border-radius:7px 0 0 0;background:rgba(4,7,16,.94);text-decoration:none;font-size:13px;font-weight:900;color:#FFD37A}' +
    '#pa .pa-k .n{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--t)}#pa .pa-k .f{display:block;font-size:12px;font-weight:900;color:#43DDA0;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var F = {}; /* açılışlarla ilerleyen F seviyeleri (yalnız bu sayfa açık kaldıkça) */
  function grp(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function taban(c) {
    var k = (window.WS_KOMUTAN || []).filter(function (x) { return x.s && x.s === c.s; })[0];
    if (k) return { sahip: true, k: k };
    var s = SINIF[c.c] || SINIF.Piyade;
    return { sahip: false, k: { s: c.s || c.n, n: c.n, t: c.t, c: c.c, v: c.v || '', av: c.av, lv: 1, sk: 1, F: 0, hp: s[0], atk: s[1], df: s[2] } };
  }
  /* F10 sonrası kopya karşılığı (GDD 03) */
  function donus(t, birim) { return t === 'Altın' ? '1 Altın Tier F-Materyali' : t === 'İmparator' ? '1 İmparator Tier F-Materyali' : t === 'Bronz' ? (birim === 'z' ? '10 Zümrüt' : '5.000 Altın') : (birim === 'z' ? '30 Zümrüt' : '15.000 Altın'); }
  /* Kartlar açılışta hesaba işlenir; ekran yalnız gösterir. */
  function hazirla(kartlar, birim) {
    return kartlar.map(function (c) {
      if (c.item) return c;
      var b = taban(c), k = b.k, key = k.s, f = F[key] != null ? F[key] : b.sahip ? k.F : null, r = { k: k, t: k.t };
      if (f == null) { F[key] = 0; r.yeni = true; r.f1 = 0; }
      else if (f >= 10) { r.kopya = true; r.f0 = r.f1 = 10; r.donus = donus(k.t, birim); }
      else { r.kopya = true; r.f0 = f; r.f1 = F[key] = f + 1; }
      return r;
    });
  }
  function ozet(l) {
    var o = [], m = {};
    l.forEach(function (r) {
      var key = r.item ? 'i' + r.n : 'k' + r.k.s, g = m[key];
      if (!g) { g = m[key] = r.item ? { item: true, n: r.n, ikon: r.ikon, t: r.t, q: 0 } : { k: r.k, t: r.t, adet: r.kopya ? 1 : 0, f0: r.kopya ? r.f0 : 0, yeni: r.yeni }; o.push(g); }
      if (r.item) g.q += r.q; else { g.adet++; g.f1 = r.f1; if (r.donus) { g.donus = (g.donus || 0) + 1; g.don = r.donus; } }
    });
    return o;
  }

  var el, S, o, L, i, faz, kuyruk = [];
  function plan(a) { kuyruk = a.map(function (x) { var q = { f: x[1] }; q.t = setTimeout(function () { q.ok = true; q.f(); }, x[0]); return q; }); }
  function mesgul() { return kuyruk.some(function (q) { return !q.ok; }); }
  function hizla() { kuyruk.forEach(function (q) { if (!q.ok) { clearTimeout(q.t); q.ok = true; q.f(); } }); }
  function durdur() { kuyruk.forEach(function (q) { clearTimeout(q.t); }); kuyruk = []; }
  function div(sinif, html, stil) { var d = document.createElement('div'); d.className = sinif; if (html) d.innerHTML = html; if (stil) d.style.cssText = stil; S.appendChild(d); return d; }
  function ipucu(m) { var h = el.querySelector('.pa-h'); if (h) h.textContent = m; }
  function arka(k) { return '<i>W</i>' + (k ? '<small>yer tutucu<br>Paket_Kart_Arka</small>' : ''); }
  function deste(n, stil) { return div('pa-deste', '<div class="pa-yigin">' + new Array(Math.min(3, n) + 1).join('<div class="pa-arka">' + arka() + '</div>') + '</div><b>×' + n + '</b>', stil); }

  function kapali() {
    faz = 'kapali';
    S.innerHTML = '';
    div('pa-ferman', '<div class="pa-govde"></div><div class="pa-rulo l"></div><div class="pa-rulo r"></div><div class="pa-bant"></div><div class="pa-muhur"><div class="pa-yarim l"><div class="pa-mum">W</div></div><div class="pa-yarim r"><div class="pa-mum">W</div></div><div class="pa-yirik"></div></div>');
    div('', 'yer tutucu: Paket_Ferman_Muhurlu · 300×160', 'position:absolute;left:0;right:0;top:244px;text-align:center;font-size:10.5px;font-weight:600;color:#8791AE');
    ipucu('Dokun: aç');
  }
  function kivilcim(n) {
    for (var k = 0; k < n; k++) { var a = Math.PI * 2 * k / n + Math.random() * .4, r = 70 + Math.random() * 120; var d = div('pa-kiv'); d.style.setProperty('--x', Math.cos(a) * r + 'px'); d.style.setProperty('--y', (Math.sin(a) * r * .75 + 20) + 'px'); }
  }
  function ac() {
    faz = 'aciliyor'; ipucu('');
    var f = S.querySelector('.pa-ferman'), d;
    S.lastChild.remove();
    plan([
      [0, function () { f.classList.add('catlak'); }],
      [260, function () { f.classList.add('acik'); kivilcim(26); }],
      [800, function () { f.classList.add('indi'); d = deste(L.length, 'left:370px;top:44px;opacity:0;transform:translateY(70px)'); d.offsetWidth; d.style.opacity = 1; d.style.transform = 'none'; }],
      [1250, function () { faz = 'kart'; ipucu('Dokun: sonraki kart'); }]
    ]);
  }
  function onYuz(r, f) {
    if (r.item) return '<img class="it" src="' + I + r.ikon + '.png" alt=""><div class="q">×' + grp(r.q) + '</div><div class="ad">' + r.n + '</div>';
    return '<img class="pt" src="' + r.k.av + '" alt=""><span class="fr">F' + f + '</span><div class="ad">' + r.k.n + '</div>';
  }
  function kartEl(r, f, x, acik) {
    var c = div('pa-kart' + (acik ? ' ac1' : ''), '<div class="pa-don"><div class="pa-arka">' + arka(true) + '</div><div class="pa-on">' + onYuz(r, f) + '</div></div>', 'left:' + x + 'px;top:22px');
    c.style.setProperty('--t', TIER[r.t] || '#C9A04E'); return c;
  }
  function bilgiKutu(r) {
    var b = div('pa-bilgi', r.item ? '<h3>' + r.n + '</h3><div class="pa-sat">Eşya<b>×' + grp(r.q) + '</b></div>' :
      '<h3>' + r.k.n + '</h3><div class="pa-sat">Tier<b>' + r.t + '</b></div><div class="pa-sat">Sınıf<b>' + r.k.c + '</b></div><div class="pa-sat">Medeniyet<b>' + (r.k.v || '—') + '</b></div><div class="pa-sat">Durum<b style="color:#8FE3BB">' + (r.yeni ? 'Yeni komutan' : 'Kopya') + '</b></div>');
    b.style.setProperty('--t', TIER[r.t] || '#F6D88E'); return b;
  }
  function birlesmeKutu(r) {
    var h;
    if (r.donus) h = '<div class="pa-ff pa-cz">F10</div><div class="pa-sat">Kopya dönüştü<b>+' + r.donus + '</b></div>';
    else {
      var a = WS_STAT(r.k, r.f0), b = WS_STAT(r.k, r.f1);
      h = '<div class="pa-ff pa-cz">F' + r.f0 + ' → F' + r.f1 + '</div><div class="pa-iz">' + [['Can', 'hp'], ['Saldırı', 'atk'], ['Savunma', 'df'], ['Güç', 'g']].map(function (x) { return '<span>' + x[0] + '</span><i>' + grp(a[x[1]]) + '</i><em>→</em><b>' + grp(b[x[1]]) + '</b>'; }).join('') + '</div>';
    }
    var d = div('pa-bilgi', h); d.style.setProperty('--t', TIER[r.t]); return d;
  }
  function kart() {
    var r = L[i++], kalan = L.length - i, imp = !r.item && r.t === 'İmparator', alt = !r.item && r.t === 'Altın';
    S.innerHTML = ''; S.classList.remove('pa-salla');
    if (kalan) deste(kalan, 'left:34px;top:48px');
    ipucu('');
    var x = 340, sutun = x - 20, c, bk, esk, adim = [], bekle = imp ? 850 : alt ? 700 : 350;
    if (alt || imp) div('pa-sutun', '', 'left:' + sutun + 'px');
    c = kartEl(r, r.kopya ? r.f0 : 0, x, false); c.classList.add('pa-gel');
    if (imp) adim.push([300, function () { el.querySelector('.pa-flas').classList.remove('a'); el.offsetWidth; el.querySelector('.pa-flas').classList.add('a'); S.classList.add('pa-salla'); }]);
    adim.push([bekle, function () { c.classList.remove('pa-gel'); c.classList.add('ac1'); }]);
    adim.push([bekle + 380, function () { bk = bilgiKutu(r); if (!r.kopya) son(); }]);
    if (r.kopya) {
      /* kopya açıldığı anda birleşir: mevcut kart yanda belirir, yeni kart üstüne kayar */
      adim.push([bekle + 1000, function () { esk = kartEl(r, r.f0, 150, true); esk.classList.add('pa-gel'); S.insertBefore(esk, c); var p = document.createElement('div'); p.className = 'pa-arti'; p.textContent = '+1'; c.appendChild(p); }]);
      adim.push([bekle + 1550, function () { c.style.left = '150px'; }]);
      adim.push([bekle + 2100, function () { c.remove(); esk.classList.remove('pa-gel'); esk.querySelector('.fr').textContent = 'F' + r.f1; var h = div('pa-halka', '', 'left:110px;top:20px'); h.style.setProperty('--t', TIER[r.t]); bk.remove(); var s = S.querySelector('.pa-sutun'); if (s) s.remove(); birlesmeKutu(r); son(); }]);
    }
    function son() { ipucu(kalan ? 'Dokun: sonraki kart' : 'Dokun: elde edilenler'); }
    plan(adim);
  }
  function sonuc() {
    durdur(); faz = 'sonuc'; S.classList.remove('pa-salla');
    el.querySelector('.pa-bas').textContent = 'Elde Edilenler';
    var g = ozet(L);
    S.innerHTML = '<div class="pa-elde"><div class="pa-iz2" style="max-width:' + (g.length > 6 ? 470 : 600) + 'px">' + g.map(function (r, n) {
      var t = TIER[r.t] || '#C9A04E';
      if (r.item) return '<div class="pa-k" style="--t:' + t + ';animation-delay:' + n * 40 + 'ms"><div class="g"><img class="it" src="' + I + r.ikon + '.png" alt=""><u>×' + grp(r.q) + '</u></div><span class="n">' + r.n + '</span></div>';
      var alt = r.donus ? 'F10 → ' + (/Altın$/.test(r.don) && !/Materyali/.test(r.don) ? '+Altın' : /Zümrüt/.test(r.don) ? '+Zümrüt' : '+F-Mat.') : r.f1 > r.f0 ? 'F' + r.f0 + ' → F' + r.f1 : 'Yeni';
      return '<div class="pa-k" style="--t:' + t + ';animation-delay:' + n * 40 + 'ms"><div class="g"><img class="pt" src="' + r.k.av + '" alt="">' + (r.adet > 1 ? '<u>×' + r.adet + '</u>' : '') + '</div><span class="n">' + r.k.n + '</span><span class="f"' + (r.donus ? ' title="' + r.don + '"' : '') + '>' + alt + '</span></div>';
    }).join('') + '</div></div>';
    var tekrar = o.tekrar && (!o.tekrarVar || o.tekrarVar());
    el.querySelector('.pa-alt').className = 'pa-alt pa-orta';
    el.querySelector('.pa-alt').innerHTML = '<button class="pa-btn" data-a="tamam">Tamam</button>' + (tekrar ? '<button class="pa-btn altin" data-a="tekrar">Tekrar Aç</button>' : '');
  }
  function kapat() { durdur(); el.remove(); el = null; if (o.kapat) o.kapat(); }

  var P = window.WS_PAKET = {
    ac: function (secenek) {
      if (el) { durdur(); el.remove(); }
      o = secenek; L = hazirla(o.kartlar, o.birim); i = 0;
      el = document.createElement('div'); el.id = 'pa';
      el.innerHTML = '<div class="pa-bas pa-cz"></div><button class="ws-x" data-a="tamam" aria-label="Kapat"></button><div class="pa-s"></div><div class="pa-alt"><span class="pa-n">Açılacak paket: <b></b></span><span class="pa-h"></span><button class="pa-btn" data-a="atla">Tümünü Atla</button></div><div class="pa-flas"></div>';
      document.getElementById('sahne').appendChild(el);
      el.querySelector('.pa-bas').textContent = o.ad;
      el.querySelector('.pa-n b').textContent = o.stok || 1;
      S = el.querySelector('.pa-s');
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var b = e.target.closest('button');
        if (b) { var a = b.getAttribute('data-a'); if (a === 'atla') sonuc(); else if (a === 'tamam') kapat(); else if (a === 'tekrar') o.tekrar(); return; }
        if (faz === 'sonuc') return;
        if (mesgul()) return hizla();
        if (faz === 'kapali') ac(); else if (i < L.length) kart(); else sonuc();
      });
      var atla = false; try { atla = localStorage.getItem('ws_paket_atla') === '1'; } catch (e) {}
      if (atla) sonuc(); else kapali();
    },
    /* Sezon Dükkânı sandıkları (GDD 03): içerik sabit, rastgele komutanlar tier içinde eşit olasılıkla; sezon komutanı çıkmaz. */
    sandik: function (k, ek) {
      function bir(t) { var h = (window.WS_KOMUTAN || []).filter(function (c) { return c.t === t && c.s !== 'KanuniSultanSuleyman'; }); return h[Math.floor(Math.random() * h.length)]; }
      function esya(n, ikon, q, t) { return { item: true, n: n, ikon: ikon, q: q, t: t }; }
      var h = k === 'hs';
      var l = h ? [esya('Altın', 'Cur_Altin', 100000), esya('Küçük Kitap', 'Item_KucukKitap', 10), esya('Altın F-Materyali', 'Item_FMateryal_Altin', 1, 'Altın'), bir('Altın')] :
        [esya('Altın', 'Cur_Altin', 500000), esya('Orta Kitap', 'Item_OrtaKitap', 5), esya('Altın F-Materyali', 'Item_FMateryal_Altin', 3, 'Altın'), esya('İmp. F-Materyali', 'Item_FMateryal_Imparator', 1, 'İmparator'), bir('Altın'), bir('Altın'), bir('Altın'), bir('İmparator')];
      P.ac(Object.assign({ ad: h ? 'Haftalık Sefer Sandığı' : 'Sezon Hazinesi', kartlar: l, stok: 1, birim: 'a' }, ek || {}));
    }
  };
})();
