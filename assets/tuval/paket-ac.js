/* Paket açma ekranı (Bekleyen_Sistemler Bölüm 11). Çağrı Otağı, Paket Açılışı sayfası ve Sezon Dükkânı sandıkları aynı ekranı kullanır.
   Gerekir: komutan-veri.js (WS_KOMUTAN, WS_STAT) ve kabuk.js (kapatma X). Görseller CSS yer tutucu (Uretilecekler.md §17);
   ornek:true ile onay bekleyen ferman ve mühür ilk örnekleri (assets/ornek) önizlenir. Hami onaylayınca varsayılan olur.
   WS_PAKET.ac({ad, kartlar, stok, birim:'z'|'a', tekrar, tekrarVar, kapat, ornek}) · WS_PAKET.sandik('hs'|'sh', {kapat, tekrar}) */
(function () {
  var TIER = { 'Bronz': '#C47A3E', 'Gümüş': '#C9D4E2', 'Altın': '#E2B04A', 'İmparator': '#B98BFF' };
  var SINIF = { 'Piyade': [1300, 75, 130], 'Okçu': [700, 140, 55], 'Süvari': [950, 120, 80] };
  var A = '../assets/', I = A + 'ikon/', O = A + 'ornek/';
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
    /* ekran kararır */
    '#pa .pa-karart{position:absolute;inset:0;background:#02040A;opacity:0;transition:opacity .2s;pointer-events:none}#pa.koyu .pa-karart{opacity:.8}' +
    /* mühürlü ferman: kapalıyken iki mil bitişik; mühür kırılınca dikey açılır */
    '#pa .pa-ferman{position:absolute;left:272px;top:62px;width:300px;height:160px;transition:transform .3s cubic-bezier(.3,1.5,.5,1)}#pa .pa-ferman.buyu{transform:scale(1.22)}#pa .pa-ferman.git{transform:translateY(120px) scale(0);transition:transform .25s ease-in}' +
    '#pa .pa-govde{position:absolute;left:24px;right:24px;top:-6px;height:172px;background:linear-gradient(180deg,#9A7D48,#F6E7BC 14%,#E5CD95 50%,#F6E7BC 86%,#9A7D48);transform:scaleY(.3);transition:transform .26s cubic-bezier(.2,.9,.3,1)}' +
    '#pa .pa-mil{position:absolute;left:4px;width:292px;height:28px;border-radius:14px;background:linear-gradient(180deg,#6E5527,#F3E2B4 42%,#7A6032);box-shadow:0 6px 12px rgba(0,0,0,.6);transition:transform .26s cubic-bezier(.2,.9,.3,1)}#pa .pa-mil.u{top:52px}#pa .pa-mil.a{top:80px}' +
    '#pa .pa-bant{position:absolute;left:136px;width:28px;top:50px;height:60px;background:linear-gradient(90deg,#6A0E1B,#B5172E 50%,#6A0E1B);box-shadow:0 0 0 1px #C9A04E}' +
    '#pa .pa-muhur{position:absolute;left:108px;top:38px;width:84px;height:84px}' +
    '#pa .pa-yarim{position:absolute;top:0;width:42px;height:84px;overflow:hidden;transition:transform .42s cubic-bezier(.15,.55,.45,1)}#pa .pa-yarim.l{left:0}#pa .pa-yarim.r{left:42px}' +
    '#pa .pa-mum{position:absolute;top:0;width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 38% 30%,#F0616F,#B5172E 52%,#5E0B16);box-shadow:inset 0 0 0 5px rgba(0,0,0,.18),inset 0 0 0 7px #C9A04E;font:900 34px/84px "Cinzel",Georgia,serif;text-align:center;color:#F6D88E}' +
    '#pa .pa-yarim.r .pa-mum{left:-42px}#pa .pa-yarim.l .pa-mum{left:0}' +
    '#pa .kirik .pa-yarim.l{transform:translate(-340px,-34px) rotate(-230deg)}#pa .kirik .pa-yarim.r{transform:translate(340px,-22px) rotate(230deg)}#pa .kirik .pa-bant{display:none}' +
    '#pa .acik .pa-govde{transform:scaleY(1)}#pa .acik .pa-mil.u{transform:translateY(-72px)}#pa .acik .pa-mil.a{transform:translateY(72px)}' +
    /* ilk örnek görseller (onay bekliyor): kapalı ferman 300×150, mühür 150×150 (maskeyle iki yarı), açık ferman 300×300 */
    '#pa .pa-fk{position:absolute;left:0;top:5px;width:300px;height:150px}' +
    '#pa .gr .pa-muhur{left:73px;top:3px;width:150px;height:150px}#pa .gr .pa-yarim{width:75px;height:150px}#pa .gr .pa-yarim.r{left:75px}#pa .gr .pa-yarim img{position:absolute;top:0;left:0;width:150px;height:150px;max-width:none}#pa .gr .pa-yarim.r img{left:-75px}' +
    '#pa .gr.kirik .pa-yarim.l{transform:translate(-480px,-44px) rotate(-230deg)}#pa .gr.kirik .pa-yarim.r{transform:translate(480px,-28px) rotate(230deg)}' +
    '#pa .pa-fa{position:absolute;left:272px;top:-8px;width:300px;height:300px;transform:scaleY(.2);transition:transform .26s cubic-bezier(.2,.9,.3,1)}#pa .pa-fa.acildi{transform:none}#pa .pa-fa.git{transform:translateY(60px) scale(0);transition:transform .25s ease-in}' +
    '#pa .pa-dalga{position:absolute;left:342px;top:62px;width:160px;height:160px;border-radius:50%;border:5px solid #FFE08A;box-shadow:0 0 24px 7px rgba(255,190,70,.9),inset 0 0 24px 7px rgba(255,190,70,.7);animation:paDalga .6s ease-out forwards;pointer-events:none}' +
    '@keyframes paDalga{0%{transform:scale(.3);opacity:1}60%{opacity:.9}100%{transform:scale(4.4);opacity:0}}' +
    '#pa .pa-isik{position:absolute;left:222px;top:-8px;width:400px;height:300px;background:radial-gradient(closest-side,#FFFFFF,rgba(255,236,170,.95) 30%,rgba(255,180,60,.5) 62%,transparent);animation:paIsik .65s ease-out forwards;pointer-events:none}' +
    '@keyframes paIsik{0%{transform:scale(.2,.05);opacity:1}35%{transform:scale(1.25,1.1);opacity:1}100%{transform:scale(1.5,1.3);opacity:0}}' +
    '#pa .pa-yel{position:absolute;left:374px;top:70px;width:96px;height:144px;transition:transform .27s cubic-bezier(.2,.9,.3,1)}' +
    '#pa .pa-kiv{position:absolute;width:7px;height:7px;margin:-3.5px;border-radius:50%;background:#FFFBEA;box-shadow:0 0 8px 3px var(--k,rgba(255,170,60,.9));animation:paKiv .6s ease-out forwards;pointer-events:none}' +
    '@keyframes paKiv{0%{transform:translate(0,0) scale(1.4);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(.2);opacity:0}}' +
    '@keyframes paNbz{0%,100%{opacity:.65}50%{opacity:1}}' +
    /* deste ve kart arkası */
    '#pa .pa-deste{position:absolute;width:104px;text-align:center}' +
    '#pa .pa-deste .pa-yigin{position:relative;width:104px;height:150px}#pa .pa-deste .pa-yigin>div{position:absolute;left:0;top:0;width:96px;height:144px}' +
    '#pa .pa-deste .pa-yigin>div:nth-child(2){left:4px;top:3px}#pa .pa-deste .pa-yigin>div:nth-child(3){left:8px;top:6px}' +
    '#pa .pa-deste b{display:block;margin-top:4px;font-size:18px;font-weight:900;color:#F6D88E}' +
    '#pa .pa-arka{border-radius:9px;border:1.5px solid #EAD29A;background:radial-gradient(circle at 50% 50%,#33467A,#141D3A 55%,#080D1B);box-shadow:0 6px 12px rgba(0,0,0,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}' +
    '#pa .pa-arka i{width:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 30%,#F0616F,#B5172E 52%,#5E0B16);box-shadow:inset 0 0 0 2px #C9A04E;display:flex;align-items:center;justify-content:center;font:900 20px "Cinzel",Georgia,serif;font-style:normal;color:#F6D88E}' +
    '#pa .pa-arka small{font-size:8.5px;font-weight:600;color:#8791AE;text-align:center;line-height:1.1}' +
    /* açılan kart */
    '#pa .pa-kart{position:absolute;width:150px;height:225px;perspective:700px;transition:left .4s cubic-bezier(.5,0,.3,1)}' +
    '#pa .pa-gel{animation:paGel .16s cubic-bezier(.2,.9,.3,1)}@keyframes paGel{0%{transform:translate(-170px,10px) scale(.62)}100%{transform:none}}' +
    '#pa .pa-don{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .28s ease-out}#pa .ac1 .pa-don{transform:rotateY(180deg)}' +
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
    '#pa .pa-flas{position:absolute;inset:0;background:radial-gradient(circle,#FFFFFF,#D9C2FF 45%,rgba(120,70,220,.2));opacity:0;pointer-events:none}#pa .pa-flas.a{animation:paFlas .7s ease-out}@keyframes paFlas{0%{opacity:0}18%{opacity:.85}100%{opacity:0}}' +
    '#pa .pa-salla{animation:paSalla .45s linear}@keyframes paSalla{0%,100%{transform:none}15%{transform:translate(-6px,2px)}30%{transform:translate(5px,-3px)}45%{transform:translate(-4px,-1px)}60%{transform:translate(3px,2px)}80%{transform:translate(-2px,0)}}' +
    '#pa .pa-pat{position:absolute;width:300px;height:300px;background:radial-gradient(closest-side,#FFFFFF,var(--t) 42%,transparent);animation:paPat .55s ease-out forwards;pointer-events:none}@keyframes paPat{0%{transform:scale(.35);opacity:1}45%{opacity:.9}100%{transform:scale(1.35);opacity:0}}' +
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
    '#pa .pa-k{width:72px;text-align:center;font-size:11px;font-weight:700;line-height:13px;animation:paPop .18s cubic-bezier(.3,1.5,.5,1) both}@keyframes paPop{0%{transform:scale(.7)}100%{transform:none}}' +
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
    el.classList.remove('koyu');
    S.innerHTML = '';
    var g = o.ornek, yarim = g ? '<img src="' + O + 'Paket_Muhur.webp" alt="">' : '<div class="pa-mum">W</div>';
    div('pa-ferman' + (g ? ' gr' : ''), (g ? '<img class="pa-fk" src="' + O + 'Paket_Ferman_Kapali.webp" alt="">' : '<div class="pa-govde"></div><div class="pa-mil u"></div><div class="pa-mil a"></div><div class="pa-bant"></div>') + '<div class="pa-muhur"><div class="pa-yarim l">' + yarim + '</div><div class="pa-yarim r">' + yarim + '</div></div>');
    div('pa-yt', g ? 'ilk örnek görseller · Hami onayı bekliyor' : 'yer tutucu: Paket_Ferman_Kapali 300×160 + Paket_Muhur 150×150', 'position:absolute;left:0;right:0;top:' + (g ? 270 : 244) + 'px;text-align:center;font-size:10.5px;font-weight:600;color:#8791AE');
    ipucu('Dokun: aç');
  }
  function kivilcim(n, x, y, renk, once) {
    for (var k = 0; k < n; k++) { var a = Math.PI * 2 * k / n + Math.random() * .4, r = 70 + Math.random() * 130; var d = div('pa-kiv', '', 'left:' + x + 'px;top:' + y + 'px'); d.style.setProperty('--x', Math.cos(a) * r + 'px'); d.style.setProperty('--y', (Math.sin(a) * r * .75 + 20) + 'px'); if (renk) d.style.setProperty('--k', renk); if (once) S.insertBefore(d, once); }
  }
  function desteOrta() { faz = 'kart'; S.innerHTML = ''; deste(L.length, 'left:370px;top:44px'); ipucu('Dokun: sonraki kart'); }
  /* Açılış ~1,5 sn: karartma + ferman büyür → mühür ikiye ayrılıp fırlar, altın halka → ferman dikey açılır, ışık → kartlar yelpaze → deste. Dokununca atlanır. */
  function ac() {
    faz = 'aciliyor'; ipucu('');
    var f = S.querySelector('.pa-ferman'), n = Math.min(5, L.length), yel = [], fa;
    S.querySelector('.pa-yt').remove();
    el.classList.add('koyu'); f.classList.add('buyu');
    plan([
      [300, function () { f.classList.add('kirik'); div('pa-dalga'); kivilcim(24, 422, 142); }],
      [520, function () {
        if (o.ornek) { f.querySelector('.pa-fk').remove(); fa = div('pa-fa', '<img src="' + O + 'Paket_Ferman_Acik.webp" alt="" style="width:100%;height:100%">'); S.insertBefore(fa, f); fa.offsetWidth; fa.classList.add('acildi'); }
        else f.classList.add('acik');
        div('pa-isik');
      }],
      [780, function () {
        if (!o.ornek) f.classList.add('git');
        for (var k = 0; k < n; k++) { yel.push(div('pa-yel pa-arka', arka(), 'transform:translateY(30px) scale(.35)')); }
        S.offsetWidth;
        yel.forEach(function (c, k) { var o = k - (n - 1) / 2; c.style.transform = 'translate(' + o * 78 + 'px,' + (-30 + Math.abs(o) * 14) + 'px) rotate(' + o * 13 + 'deg)'; });
      }],
      [1160, function () { if (fa) fa.classList.add('git'); yel.forEach(function (c, k) { var o = Math.min(2, n - 1 - k); c.style.transform = 'translate(' + (o * 4 - 4) + 'px,' + (o * 3 - 26) + 'px)'; }); }],
      [1460, desteOrta]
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
  /* kart dönerken tier renginde patlama (kartın arkasında) */
  function patlama(renk, kartDugum, guclu) {
    var g = div('pa-pat', '', 'left:265px;top:-16px'), h = div('pa-halka', '', 'left:300px;top:19px;z-index:0');
    [g, h].forEach(function (d) { d.style.setProperty('--t', renk); S.insertBefore(d, kartDugum); });
    kivilcim(guclu ? 22 : 10, 415, 134, renk, kartDugum);
  }
  function kart() {
    var r = L[i++], kalan = L.length - i, imp = !r.item && r.t === 'İmparator', alt = !r.item && r.t === 'Altın';
    S.innerHTML = ''; S.classList.remove('pa-salla');
    if (kalan) deste(kalan, 'left:34px;top:48px');
    ipucu('');
    var x = 340, c, bk, esk, adim = [], bekle = imp ? 550 : alt ? 420 : 180;
    c = kartEl(r, r.kopya ? r.f0 : 0, x, false); c.classList.add('pa-gel');
    adim.push([bekle, function () { c.classList.remove('pa-gel'); c.classList.add('ac1'); }]);
    adim.push([bekle + 110, function () {
      patlama(TIER[r.t] || '#C9A04E', c, imp || alt);
      if (alt || imp) S.insertBefore(div('pa-sutun', '', 'left:' + (x - 20) + 'px'), c);
      if (imp) { var fl = el.querySelector('.pa-flas'); fl.classList.remove('a'); fl.offsetWidth; fl.classList.add('a'); S.classList.add('pa-salla'); }
    }]);
    adim.push([bekle + 300, function () { bk = bilgiKutu(r); if (!r.kopya) son(); }]);
    if (r.kopya) {
      /* kopya açıldığı anda birleşir: mevcut kart yanda belirir, yeni kart üstüne kayar */
      adim.push([bekle + 800, function () { esk = kartEl(r, r.f0, 150, true); esk.classList.add('pa-gel'); S.insertBefore(esk, c); var p = document.createElement('div'); p.className = 'pa-arti'; p.textContent = '+1'; c.appendChild(p); }]);
      adim.push([bekle + 1250, function () { c.style.left = '150px'; }]);
      adim.push([bekle + 1700, function () { c.remove(); esk.classList.remove('pa-gel'); esk.querySelector('.fr').textContent = 'F' + r.f1; var h = div('pa-halka', '', 'left:110px;top:20px'); h.style.setProperty('--t', TIER[r.t]); bk.remove(); var s = S.querySelector('.pa-sutun'); if (s) s.remove(); birlesmeKutu(r); son(); }]);
    }
    function son() { ipucu(kalan ? 'Dokun: sonraki kart' : 'Dokun: elde edilenler'); }
    plan(adim);
  }
  function sonuc() {
    durdur(); faz = 'sonuc'; S.classList.remove('pa-salla'); el.classList.remove('koyu');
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
      el.innerHTML = '<div class="pa-karart"></div><div class="pa-flas"></div><div class="pa-bas pa-cz"></div><button class="ws-x" data-a="tamam" aria-label="Kapat"></button><div class="pa-s"></div><div class="pa-alt"><span class="pa-n">Açılacak paket: <b></b></span><span class="pa-h"></span><button class="pa-btn" data-a="atla">Tümünü Atla</button></div>';
      document.getElementById('sahne').appendChild(el);
      el.querySelector('.pa-bas').textContent = o.ad;
      el.querySelector('.pa-n b').textContent = o.stok || 1;
      S = el.querySelector('.pa-s');
      el.addEventListener('click', function (e) {
        e.stopPropagation();
        var b = e.target.closest('button');
        if (b) { var a = b.getAttribute('data-a'); if (a === 'atla') sonuc(); else if (a === 'tamam') kapat(); else if (a === 'tekrar') o.tekrar(); return; }
        if (faz === 'sonuc') return;
        if (faz === 'aciliyor') { durdur(); return desteOrta(); }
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
