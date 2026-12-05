/* Paket açma ekranı (Bekleyen_Sistemler Bölüm 11). Çağrı Otağı, Paket Açılışı sayfası ve Sezon Dükkânı sandıkları aynı ekranı kullanır.
   Gerekir: komutan-veri.js (WS_KOMUTAN, WS_STAT) ve kabuk.js (kapatma X). Ferman ve mühür onaylı görsel (assets/oyun, Uretilecekler.md §17);
   kart arkası ve ışık görselleri henüz yok (CSS yer tutucu).
   WS_PAKET.ac({ad, kartlar, stok, birim:'z'|'a', dogrudan, tekrar, tekrarVar, kapat}) · WS_PAKET.sandik('hs'|'sh', {kapat, tekrar}) */
(function () {
  var TIER = { 'Bronz': '#C47A3E', 'Gümüş': '#C9D4E2', 'Altın': '#E2B04A', 'İmparator': '#B98BFF' };
  var SINIF = { 'Piyade': [1300, 75, 130], 'Okçu': [700, 140, 55], 'Süvari': [950, 120, 80] };
  var A = '../assets/', I = A + 'ikon/', O = A + 'oyun/';
  var css = '#pa{position:absolute;left:0;top:0;width:844px;height:390px;z-index:40;overflow:hidden;background:radial-gradient(70% 90% at 50% 45%,#3C2366 0%,#171232 55%,#050813 100%);font-family:"Barlow Semi Condensed",system-ui,sans-serif;color:#F4ECD8;touch-action:none;user-select:none;-webkit-user-select:none}' +
    '#pa *{box-sizing:border-box}#pa .pa-cz{font-family:"Cinzel",Georgia,serif;text-transform:uppercase;letter-spacing:.06em;font-weight:900;color:#F6D88E}' +
    '#pa .pa-bas{position:absolute;left:0;right:0;top:12px;text-align:center;font-size:var(--y-alt);line-height:22px}' +
    '#pa .pa-s{position:absolute;left:0;top:44px;width:844px;height:290px}' +
    '#pa .pa-alt{position:absolute;left:16px;right:16px;bottom:8px;height:40px;display:flex;align-items:center;justify-content:space-between}' +
    '#pa .pa-n{width:200px;font-size:var(--y-govde);font-weight:700;color:#C9D1E6}#pa .pa-n b{color:#F6D88E;font-size:var(--y-alt)}' +
    '#pa .pa-h{position:absolute;left:222px;right:222px;text-align:center;font-size:var(--y-govde);font-weight:800;color:#FFE9AE;animation:paNbz 1.4s ease-in-out infinite;pointer-events:none}' +
    '#pa .pa-btn{height:40px;min-width:150px;padding:0 20px;border:0;border-radius:999px;font:800 var(--y-govde) "Barlow Semi Condensed",system-ui,sans-serif;cursor:pointer;color:#F4ECD8;background:linear-gradient(180deg,#2A3B68,#141D36);box-shadow:inset 0 0 0 1px #EAD29A;margin-left:auto}' +
    '#pa .pa-btn.altin{background:linear-gradient(180deg,#FFE9AE,#F0C25A 46%,#B98222);color:#2A1D06}' +
    '#pa .pa-orta{justify-content:center;gap:14px}#pa .pa-orta .pa-btn{margin:0;width:180px}' +
    /* ekran kararır */
    '#pa .pa-karart{position:absolute;inset:0;background:#02040A;opacity:0;transition:opacity .2s;pointer-events:none}#pa.koyu .pa-karart{opacity:.8}' +
    /* mühürlü ferman: kapalı ferman 300×150, mühür 110×110 (merkezi kordon düğümünde; ikisi .pa-ic içinde birlikte büyür ve titrer), açık ferman 300×300 */
    '#pa .pa-ferman{position:absolute;left:272px;top:62px;width:300px;height:160px;transition:transform .3s cubic-bezier(.3,1.5,.5,1)}#pa .pa-ferman.buyu{transform:scale(1.22)}' +
    '#pa .pa-fk{position:absolute;left:0;top:5px;width:300px;height:150px}' +
    '#pa .pa-ic{position:absolute;inset:0}#pa .titre .pa-ic{animation:paTitre .3s linear}#pa .pa-muhur{position:absolute;left:94px;top:28px;width:110px;height:110px}' +
    '@keyframes paTitre{0%,100%{transform:none}12%{transform:translate(-1px,0) rotate(-.4deg)}28%{transform:translate(2px,-1px) rotate(.6deg)}44%{transform:translate(-3px,1px) rotate(-.9deg)}60%{transform:translate(3px,1px) rotate(1.1deg)}76%{transform:translate(-4px,-1px) rotate(-1.3deg)}90%{transform:translate(4px,0) rotate(1.3deg) scale(1.03)}}' +
    '#pa .pa-par{position:absolute;inset:0;background:url(' + O + 'Paket_Muhur.webp) center/100% 100% no-repeat;transition:transform .5s cubic-bezier(.15,.55,.45,1),opacity .5s cubic-bezier(.7,0,1,1)}' +
    '#pa .kirik .pa-par{transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.8);opacity:0}' +
    '#pa .pa-catlak{position:absolute;inset:0;width:110px;height:110px;overflow:visible}#pa .pa-catlak path{fill:none;stroke-linejoin:round;stroke-linecap:round;stroke-dasharray:100;stroke-dashoffset:100;animation:paCiz .2s ease-out forwards}@keyframes paCiz{to{stroke-dashoffset:0}}#pa .kirik .pa-catlak{display:none}' +
    '#pa .pa-fa{position:absolute;left:272px;top:-8px;width:300px;height:300px;transform:scaleY(.2);transition:transform .26s cubic-bezier(.2,.9,.3,1)}#pa .pa-fa.acildi{transform:none}#pa .pa-fa.git{transform:translateY(60px) scale(0);transition:transform .25s ease-in}' +
    '#pa .pa-dalga{position:absolute;left:341px;top:66px;width:160px;height:160px;border-radius:50%;border:5px solid #FFE08A;box-shadow:0 0 24px 7px rgba(255,190,70,.9),inset 0 0 24px 7px rgba(255,190,70,.7);animation:paDalga .6s ease-out forwards;pointer-events:none}' +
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
    '#pa .pa-deste b{display:block;margin-top:4px;font-size:var(--y-baslik);font-weight:900;color:#F6D88E}' +
    '#pa .pa-arka{border-radius:9px;border:1.5px solid #EAD29A;background:radial-gradient(circle at 50% 50%,#33467A,#141D3A 55%,#080D1B);box-shadow:0 6px 12px rgba(0,0,0,.65);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px}' +
    '#pa .pa-arka i{width:46%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 38% 30%,#F0616F,#B5172E 52%,#5E0B16);box-shadow:inset 0 0 0 2px #C9A04E;display:flex;align-items:center;justify-content:center;font:900 var(--y-baslik) "Cinzel",Georgia,serif;font-style:normal;color:#F6D88E}' +
    '#pa .pa-arka small{font-size:var(--y-kucuk);font-weight:600;color:#8791AE;text-align:center;line-height:1.1}' +
    /* açılan kart */
    '#pa .pa-kart{position:absolute;width:150px;height:225px;perspective:700px;transition:left .4s cubic-bezier(.5,0,.3,1)}' +
    '#pa .pa-gel{animation:paGel .16s cubic-bezier(.2,.9,.3,1)}@keyframes paGel{0%{transform:translate(-170px,10px) scale(.62)}100%{transform:none}}' +
    '#pa .pa-don{position:absolute;inset:0;transform-style:preserve-3d;transition:transform .28s ease-out}#pa .ac1 .pa-don{transform:rotateY(180deg)}' +
    '#pa .pa-don>div{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;border-radius:10px}' +
    '#pa .pa-don>.pa-arka{box-shadow:0 0 0 3px var(--t),0 0 22px 4px var(--t)}' +
    '#pa .pa-on{transform:rotateY(180deg);overflow:hidden;background:#0A1226;box-shadow:0 0 0 2px var(--t),0 0 18px var(--t)}' +
    '#pa .pa-on img.pt{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '#pa .pa-on img.it{position:absolute;left:25%;top:22%;width:50%;height:38%;object-fit:contain}' +
    '#pa .pa-on .ad{position:absolute;left:0;right:0;bottom:0;padding:4px 3px 5px;text-align:center;font-size:var(--y-govde);font-weight:800;line-height:1.15;background:linear-gradient(0deg,rgba(0,0,0,.92),rgba(0,0,0,.45));color:var(--t)}' +
    '#pa .pa-on .fr{position:absolute;left:6px;top:4px;font-size:var(--y-govde);font-weight:900;text-shadow:0 1px 0 #000,0 0 4px #000}' +
    '#pa .pa-on .q{position:absolute;left:0;right:0;top:66%;text-align:center;font-size:var(--y-baslik);font-weight:900}' +
    '#pa .pa-arti{position:absolute;right:6px;top:4px;padding:1px 8px;border-radius:999px;background:linear-gradient(180deg,#43DDA0,#0A4A32);box-shadow:inset 0 0 0 1px #EAD29A;font-size:var(--y-govde);font-weight:900;z-index:2}' +
    /* kopya birleşmesi: "+" → gerilme → çarpışma (hız çizgileri) → ışık yarığı ve çözünme → tek kart */
    '#pa .pa-ekle{position:absolute;left:319px;top:114px;width:40px;height:40px;font:900 40px/38px "Barlow Semi Condensed",system-ui,sans-serif;text-align:center;color:#FFF4D0;text-shadow:0 0 12px var(--t),0 2px 0 #000;animation:paPop .2s cubic-bezier(.3,1.5,.5,1) both;transition:opacity .15s,transform .15s;z-index:3}' +
    '#pa .pa-hiz{position:absolute;height:3px;border-radius:2px;pointer-events:none;box-shadow:0 0 8px 1px var(--t);animation:paHiz .34s ease-in both}' +
    '#pa .pa-hiz.l{background:linear-gradient(90deg,transparent,var(--t));--d:-1}#pa .pa-hiz.r{background:linear-gradient(270deg,transparent,var(--t));--d:1}' +
    '@keyframes paHiz{0%{transform:translateX(calc(var(--d)*30px)) scaleX(.2);opacity:0}35%{opacity:1}75%{transform:translateX(calc(var(--d)*-62px)) scaleX(1.15);opacity:1}100%{transform:translateX(calc(var(--d)*-84px)) scaleX(.4);opacity:0}}' +
    '#pa .pa-yarik{position:absolute;left:336px;top:-14px;width:6px;height:296px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 14px 6px #FFFFFF,0 0 40px 18px var(--t);animation:paYarik .45s ease-out forwards;pointer-events:none;z-index:5}' +
    '@keyframes paYarik{0%{transform:scale(.4,.1);opacity:1}25%{transform:scale(2.2,1.05);opacity:1}60%{transform:scale(1,1);opacity:.75}100%{transform:scale(.15,.9);opacity:0}}' +
    '#pa .pa-kenar{position:absolute;left:0;top:0;width:844px;height:290px;overflow:visible;pointer-events:none;z-index:4;filter:drop-shadow(0 0 6px var(--t)) drop-shadow(0 0 12px var(--t))}' +
    '#pa .pa-toz{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(255,236,200,.6),rgba(190,160,120,.25) 60%,transparent);animation:paToz .7s ease-out forwards;pointer-events:none;z-index:3}' +
    '@keyframes paToz{0%{transform:translate(0,0) scale(.3);opacity:1}100%{transform:translate(var(--x),var(--y)) scale(1.7);opacity:0}}' +
    '#pa .pa-sars{animation:paSars .12s linear}#pa .pa-sars2{animation:paSars2 .12s linear}' +
    '@keyframes paSars{0%,100%{transform:none}20%{transform:translate(-5px,2px)}45%{transform:translate(4px,-3px)}70%{transform:translate(-3px,1px)}}' +
    '@keyframes paSars2{0%,100%{transform:none}20%{transform:translate(-12px,5px)}45%{transform:translate(10px,-7px)}70%{transform:translate(-7px,3px)}}' +
    '#pa .pa-fpil{position:absolute;left:264px;width:150px;top:256px;text-align:center;z-index:5;animation:paPop .22s cubic-bezier(.3,1.5,.5,1) both}' +
    '#pa .pa-fpil span{display:inline-block;padding:1px 16px;border-radius:999px;background:rgba(6,10,22,.94);box-shadow:inset 0 0 0 1.5px var(--t),0 0 14px var(--t);font-size:var(--y-baslik);font-weight:900;line-height:25px;color:#FFD37A;white-space:nowrap}' +
    '#pa .pa-sutun{position:absolute;transition:left .2s;top:-44px;width:190px;height:360px;background:linear-gradient(90deg,transparent,rgba(255,206,100,.28) 22%,rgba(255,236,170,.75) 50%,rgba(255,206,100,.28) 78%,transparent);animation:paSutun 1s ease-out forwards;pointer-events:none}' +
    '@keyframes paSutun{0%{transform:scaleX(.1);opacity:0}30%{transform:scaleX(1.15);opacity:1}100%{transform:scaleX(.9);opacity:.6}}' +
    '#pa .pa-flas{position:absolute;inset:0;background:radial-gradient(circle,#FFFFFF,#D9C2FF 45%,rgba(120,70,220,.2));opacity:0;pointer-events:none}#pa .pa-flas.a{animation:paFlas .7s ease-out}@keyframes paFlas{0%{opacity:0}18%{opacity:.85}100%{opacity:0}}' +
    '#pa .pa-salla{animation:paSalla .45s linear}@keyframes paSalla{0%,100%{transform:none}15%{transform:translate(-6px,2px)}30%{transform:translate(5px,-3px)}45%{transform:translate(-4px,-1px)}60%{transform:translate(3px,2px)}80%{transform:translate(-2px,0)}}' +
    '#pa .pa-pat{position:absolute;width:300px;height:300px;background:radial-gradient(closest-side,#FFFFFF,var(--t) 42%,transparent);animation:paPat .55s ease-out forwards;pointer-events:none}@keyframes paPat{0%{transform:scale(.35);opacity:1}45%{opacity:.9}100%{transform:scale(1.35);opacity:0}}' +
    '#pa .pa-halka{position:absolute;width:230px;height:230px;border-radius:50%;border:6px solid var(--t);box-shadow:0 0 30px 8px var(--t),inset 0 0 30px 8px var(--t);animation:paHalka .8s ease-out forwards;pointer-events:none;z-index:4}' +
    '@keyframes paHalka{0%{transform:scale(.15);opacity:1}70%{opacity:.85}100%{transform:scale(1.35);opacity:0}}' +
    '#pa .pa-bilgi{position:absolute;left:520px;width:300px;top:56px;padding:12px 14px;border:1px solid #C9A04E;border-radius:10px;background:linear-gradient(180deg,rgba(24,36,66,.95),rgba(10,16,32,.95));animation:paBel .25s ease-out}' +
    '@keyframes paBel{0%{opacity:0;transform:translateY(6px)}100%{opacity:1;transform:none}}' +
    '#pa .pa-bilgi h3{margin:0 0 6px;font-size:var(--y-baslik);font-weight:900;color:var(--t)}' +
    '#pa .pa-sat{display:flex;justify-content:space-between;padding:4px 0;border-top:1px solid rgba(201,160,78,.25);font-size:var(--y-govde);font-weight:600;color:#A9B4D0}#pa .pa-sat b{color:#F4ECD8}' +
    '#pa .pa-ff{margin:0 0 6px;text-align:center;font-size:var(--y-afis);font-weight:900;color:#FFD37A;text-shadow:0 0 14px rgba(255,200,90,.8)}' +
    '#pa .pa-iz{display:grid;grid-template-columns:1fr auto 22px auto;gap:3px 6px;font-size:var(--y-govde);font-weight:700;align-items:center}#pa .pa-iz span{color:#A9B4D0;font-weight:600}#pa .pa-iz em{font-style:normal;color:#8791AE;text-align:center}#pa .pa-iz i{font-style:normal;text-align:right}#pa .pa-iz b{color:#43DDA0;text-align:right}' +
    /* sonuç */
    '#pa .pa-elde{position:absolute;left:0;right:0;top:0;bottom:0;display:flex;align-items:center;justify-content:center}' +
    '#pa .pa-iz2{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px}' +
    '#pa .pa-k{width:72px;text-align:center;font-size:var(--y-kucuk);font-weight:700;line-height:13px;animation:paPop .18s cubic-bezier(.3,1.5,.5,1) both}@keyframes paPop{0%{transform:scale(.7)}100%{transform:none}}' +
    '#pa .pa-k .g{position:relative;width:66px;height:99px;margin:0 auto 2px;border-radius:7px;overflow:hidden;background:#0A1226;box-shadow:0 0 0 1.5px var(--t),0 0 10px var(--t)}' +
    '#pa .pa-k .g img.pt{position:absolute;inset:0;width:100%;height:100%;display:block}#pa .pa-k .g img.it{position:absolute;left:12px;top:24px;width:42px;height:42px;object-fit:contain}' +
    '#pa .pa-k .g u{position:absolute;right:0;bottom:0;padding:0 6px;border-radius:7px 0 0 0;background:rgba(4,7,16,.94);text-decoration:none;font-size:var(--y-govde);font-weight:900;color:#FFD37A}' +
    '#pa .pa-k .n{display:block;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;color:var(--t)}#pa .pa-k .f{display:block;font-size:var(--y-etiket);font-weight:900;color:#43DDA0;white-space:nowrap}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* mühür parçaları: ortadan tırtıklı çatlak + iki yatay kırık; her parça [çokgen %, x, y, dönüş] ile kendi yanına fırlar */
  var PARCA = [
    ['52% 0,45% 20%,57% 35%,30% 31%,0 30%,0 0', -430, -150, -250], ['0 30%,30% 31%,57% 35%,46% 52%,56% 68%,30% 65%,0 66%', -500, -10, -190], ['0 66%,30% 65%,56% 68%,47% 82%,52% 100%,0 100%', -380, 130, -300],
    ['52% 0,100% 0,100% 36%,76% 33%,57% 35%,45% 20%', 420, -160, 270], ['57% 35%,76% 33%,100% 36%,100% 70%,74% 71%,56% 68%,46% 52%', 510, -25, 180], ['56% 68%,74% 71%,100% 70%,100% 100%,52% 100%,47% 82%', 370, 140, 310]
  ];
  var CATLAK = 'M52 10L45 20L57 35L46 52L56 68L47 82L52 90M57 35L40 31L14 31M57 35L76 33L89 37M56 68L35 65L13 67M56 68L74 71L87 69';
  ['Paket_Ferman_Kapali', 'Paket_Muhur', 'Paket_Ferman_Acik'].forEach(function (n) { new Image().src = O + n + '.webp'; });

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

  var el, S, o, L, i, faz, kuyruk = [], raf = 0, birlesen = null;
  function plan(a) { kuyruk = a.map(function (x) { var q = { f: x[1] }; q.t = setTimeout(function () { q.ok = true; q.f(); }, x[0]); return q; }); }
  function mesgul() { return kuyruk.some(function (q) { return !q.ok; }); }
  function hizla() { kuyruk.forEach(function (q) { if (!q.ok) { clearTimeout(q.t); q.ok = true; q.f(); } }); }
  function durdur() { kuyruk.forEach(function (q) { clearTimeout(q.t); }); kuyruk = []; cancelAnimationFrame(raf); }
  function div(sinif, html, stil) { var d = document.createElement('div'); d.className = sinif; if (html) d.innerHTML = html; if (stil) d.style.cssText = stil; S.appendChild(d); return d; }
  function ipucu(m) { var h = el.querySelector('.pa-h'); if (h) h.textContent = m; }
  function arka(k) { return '<i>W</i>' + (k ? '<small>yer tutucu<br>Paket_Kart_Arka</small>' : ''); }
  function deste(n, stil) { return div('pa-deste', '<div class="pa-yigin">' + new Array(Math.min(3, n) + 1).join('<div class="pa-arka">' + arka() + '</div>') + '</div><b>×' + n + '</b>', stil); }

  function kapali() {
    faz = 'kapali';
    el.classList.remove('koyu');
    S.innerHTML = '';
    div('pa-ferman', '<div class="pa-ic"><img class="pa-fk" src="' + O + 'Paket_Ferman_Kapali.webp" alt=""><div class="pa-muhur">' + PARCA.map(function (p) { return '<div class="pa-par" style="clip-path:polygon(' + p[0] + ');--x:' + p[1] + 'px;--y:' + p[2] + 'px;--r:' + p[3] + 'deg"></div>'; }).join('') + '</div></div>');
    ipucu('Dokun: aç');
  }
  function kivilcim(n, x, y, renk, once) {
    for (var k = 0; k < n; k++) { var a = Math.PI * 2 * k / n + Math.random() * .4, r = 70 + Math.random() * 130; var d = div('pa-kiv', '', 'left:' + x + 'px;top:' + y + 'px'); d.style.setProperty('--x', Math.cos(a) * r + 'px'); d.style.setProperty('--y', (Math.sin(a) * r * .75 + 20) + 'px'); if (renk) d.style.setProperty('--k', renk); if (once) S.insertBefore(d, once); }
  }
  function desteOrta() { faz = 'kart'; S.innerHTML = ''; deste(L.length, 'left:370px;top:44px'); ipucu('Dokun: sonraki kart'); }
  /* Açılış ~1,6 sn: karartma + ferman büyür, mühür çatlar ve titrer (0,3 sn) → mühür parçalanıp iki yana fırlar, altın halka, kıvılcım → ferman dikey açılır, ışık → kartlar yelpaze → deste. Dokununca atlanır. */
  function ac() {
    faz = 'aciliyor'; ipucu('');
    var f = S.querySelector('.pa-ferman'), m = f.querySelector('.pa-muhur'), n = Math.min(5, L.length), yel = [], fa;
    el.classList.add('koyu'); f.classList.add('buyu', 'titre');
    m.insertAdjacentHTML('beforeend', '<svg class="pa-catlak" viewBox="0 0 100 100"><path pathLength="100" d="' + CATLAK + '" stroke="#2A0309" stroke-width="3.6"/><path pathLength="100" d="' + CATLAK + '" stroke="#FFE9AE" stroke-width="1.3"/></svg>');
    plan([
      [300, function () { f.classList.remove('titre'); f.classList.add('kirik'); div('pa-dalga'); kivilcim(30, 421, 146); }],
      [600, function () {
        f.querySelector('.pa-fk').remove(); fa = div('pa-fa', '<img src="' + O + 'Paket_Ferman_Acik.webp" alt="" style="width:100%;height:100%">'); S.insertBefore(fa, f); fa.offsetWidth; fa.classList.add('acildi');
        div('pa-isik');
      }],
      [880, function () {
        for (var k = 0; k < n; k++) { yel.push(div('pa-yel pa-arka', arka(), 'transform:translateY(30px) scale(.35)')); }
        S.offsetWidth;
        yel.forEach(function (c, k) { var o = k - (n - 1) / 2; c.style.transform = 'translate(' + o * 78 + 'px,' + (-30 + Math.abs(o) * 14) + 'px) rotate(' + o * 13 + 'deg)'; });
      }],
      [1260, function () { fa.classList.add('git'); yel.forEach(function (c, k) { var o = Math.min(2, n - 1 - k); c.style.transform = 'translate(' + (o * 4 - 4) + 'px,' + (o * 3 - 26) + 'px)'; }); }],
      [1560, desteOrta]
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
  /* Kopya birleşmesi (~1,5 sn, kendiliğinden ilerler; dokunmak sonuca atlar). Yarığın ekseni x=339; kartlar çarpışınca 219 ve 309'da durur (%40 üst üste). */
  var HIZ = { 'Bronz': '#FF8A2E', 'Gümüş': '#FFFFFF', 'Altın': '#FFD633', 'İmparator': '#A95CFF' };
  function birlesme(r, yeni, kalan) {
    faz = 'birlesme'; ipucu('');
    var renk = HIZ[r.t] || '#C9A04E', imp = r.t === 'İmparator';
    var kutu = birlesmeKutu(r); kutu.style.left = '556px'; kutu.style.width = '276px'; /* gerilen sağ karta değmesin */
    var sutun = S.querySelector('.pa-sutun'); if (sutun) sutun.style.left = '244px';
    yeni.classList.remove('pa-gel');
    var p = document.createElement('div'); p.className = 'pa-arti'; p.textContent = '+1'; yeni.appendChild(p);
    var esk = kartEl(r, r.f0, 168, true); esk.classList.add('pa-gel'); S.insertBefore(esk, yeni);
    yeni.style.transition = 'left .2s ease-out'; yeni.style.left = '360px';
    var arti = div('pa-ekle', '+'); arti.style.setProperty('--t', renk);
    var hedef;
    birlesen = function () {
      cancelAnimationFrame(raf);
      [].slice.call(S.querySelectorAll('.pa-ekle,.pa-hiz,.pa-yarik,.pa-kenar,.pa-toz,.pa-sutun')).forEach(function (d) { d.remove(); });
      esk.remove(); yeni.remove();
      if (!hedef) hedef = kartEl(r, r.f1, 264, true);
      hedef.style.clipPath = ''; hedef.style.transform = ''; hedef.querySelector('.fr').textContent = 'F' + r.f1;
      var pil = div('pa-fpil', '<span>' + (r.donus ? 'F10' : 'F' + r.f0 + ' → F' + r.f1) + '</span>'); pil.style.setProperty('--t', TIER[r.t]);
      var h = div('pa-halka', '', 'left:224px;top:19px'); h.style.setProperty('--t', TIER[r.t]);
      birlesen = null; faz = 'kart'; ipucu(kalan ? 'Dokun: sonraki kart' : 'Dokun: elde edilenler');
      return hedef;
    };
    plan([
      [600, function () { /* yay gibi gerilme */
        esk.classList.remove('pa-gel'); arti.style.opacity = 0; arti.style.transform = 'scale(.4)';
        [[esk, -26, -6], [yeni, 26, 6]].forEach(function (k) { k[0].style.transition = 'transform .2s cubic-bezier(.3,.6,.4,1)'; k[0].style.transform = 'translateX(' + k[1] + 'px) rotate(' + k[2] + 'deg) scale(.97)'; });
      }],
      [800, function () { /* ortaya çarpma, arkada tier renginde hız çizgileri */
        [[esk, 51], [yeni, -51]].forEach(function (k) { k[0].style.transition = 'transform .25s cubic-bezier(.55,0,1,.45)'; k[0].style.transform = 'translateX(' + k[1] + 'px)'; });
        for (var k = 0; k < 22; k++) {
          var sol = k % 2 === 0, en = 70 + Math.random() * 100, y = 26 + (k >> 1) * 21 + Math.random() * 8;
          var d = div('pa-hiz ' + (sol ? 'l' : 'r'), '', 'top:' + y + 'px;width:' + en + 'px;left:' + (sol ? 222 - en : 456) + 'px;animation-delay:' + Math.random() * .05 + 's');
          d.style.setProperty('--t', renk); S.insertBefore(d, esk);
        }
      }],
      [1050, function () { /* çarpışma: dikey ışık yarığı, kartlar yarıktan dışa çözünür, kıvılcım + toz + sarsıntı */
        arti.remove(); var s = S.querySelector('.pa-sutun'); if (s) s.remove();
        hedef = kartEl(r, r.f1, 264, true); hedef.style.transform = 'scale(1.08)'; hedef.style.clipPath = 'polygon(0 0,0 0,0 0)';
        var y = div('pa-yarik'); y.style.setProperty('--t', renk);
        kivilcim(imp ? 36 : 24, 339, 134, renk); kivilcim(12, 339, 90); kivilcim(12, 339, 190);
        for (var k = 0; k < 14; k++) { var t = div('pa-toz', '', 'left:' + (316 + Math.random() * 20) + 'px;top:' + (20 + Math.random() * 200) + 'px;width:30px;height:30px'); t.style.setProperty('--x', (k % 2 ? 1 : -1) * (40 + Math.random() * 90) + 'px'); t.style.setProperty('--y', (Math.random() * 50 - 20) + 'px'); }
        S.classList.remove('pa-salla', 'pa-sars', 'pa-sars2'); S.offsetWidth; S.classList.add(imp ? 'pa-sars2' : 'pa-sars');
        coz(esk, yeni, hedef, renk);
      }],
      [1420, function () { /* tek kart 1,08'den 1'e oturur, F göstergesi ve halka */
        var h = birlesen(); h.style.transform = 'scale(1.08)'; h.offsetWidth; h.style.transition = 'transform .18s cubic-bezier(.3,1.4,.5,1)'; h.style.transform = 'none';
      }]
    ]);
  }
  /* Çözünme: yarıktan iki yana tırtıklı bir sınır ilerler; eski iki kart sınırın dışında kalır, tek kart sınırın içinde belirir; sınır tier renginde yanar. */
  function coz(a, b, h, renk) {
    var Y = [], g1 = [], g2 = [], k, t0 = performance.now();
    for (k = -30; k <= 262; k += 12) { Y.push(k); g1.push(Math.random() * 2 - 1); g2.push(Math.random() * 2 - 1); }
    S.insertAdjacentHTML('beforeend', '<svg class="pa-kenar" viewBox="0 0 844 290" style="--t:' + renk + '"><path fill="none" stroke="#FFF8E4" stroke-width="2.5" stroke-linejoin="round"/></svg>');
    var svg = S.lastChild, yol = svg.firstChild;
    function px(x, y) { return x.toFixed(1) + 'px ' + y + 'px'; }
    function kare(simdi) {
      var p = Math.min(1, Math.max(0, (simdi - t0) / 340)), d = 148 * Math.pow(p, 1.25), gen = Math.min(1, p * 5) * 13;
      var s1 = Y.map(function (y, n) { return 339 - Math.max(0, d + g1[n] * gen + Math.sin(n * 1.7 + p * 9) * gen * .4); });
      var s2 = Y.map(function (y, n) { return 339 + Math.max(0, d + g2[n] * gen + Math.sin(n * 2.3 - p * 11) * gen * .4); });
      var sy = function (s, x0) { return Y.map(function (y, n) { return px(s[n] - x0, y - 22); }); };
      a.style.clipPath = 'polygon(-90px -52px,' + sy(s1, 219).join(',') + ',-90px 240px)';
      b.style.clipPath = 'polygon(240px -52px,' + sy(s2, 309).join(',') + ',240px 240px)';
      h.style.clipPath = 'polygon(' + sy(s1, 264).concat(sy(s2, 264).reverse()).join(',') + ')';
      yol.setAttribute('d', [s1, s2].map(function (s) { return 'M' + Y.map(function (y, n) { return s[n].toFixed(1) + ' ' + y; }).join('L'); }).join(''));
      svg.style.opacity = 1 - p * p * p;
      if (p < 1 && Math.random() < .8) { var n = Math.floor(Math.random() * Y.length); kivilcim(2, Math.random() < .5 ? s1[n] : s2[n], Y[n], renk); }
      if (p < 1) raf = requestAnimationFrame(kare);
    }
    kare(t0);
  }
  function kart() {
    var r = L[i++], kalan = L.length - i, imp = !r.item && r.t === 'İmparator', alt = !r.item && r.t === 'Altın';
    S.innerHTML = ''; S.classList.remove('pa-salla', 'pa-sars', 'pa-sars2');
    if (kalan) deste(kalan, 'left:34px;top:48px');
    ipucu('');
    var x = 340, c, adim = [], bekle = imp ? 550 : alt ? 420 : 180;
    c = kartEl(r, r.kopya ? r.f0 : 0, x, false); c.classList.add('pa-gel');
    adim.push([bekle, function () { c.classList.remove('pa-gel'); c.classList.add('ac1'); }]);
    adim.push([bekle + 110, function () {
      patlama(TIER[r.t] || '#C9A04E', c, imp || alt);
      if (alt || imp) S.insertBefore(div('pa-sutun', '', 'left:' + (x - 20) + 'px'), c);
      if (imp) { var fl = el.querySelector('.pa-flas'); fl.classList.remove('a'); fl.offsetWidth; fl.classList.add('a'); S.classList.add('pa-salla'); }
    }]);
    /* kopya: kart görüldükten sonra birleşme başlar */
    if (r.kopya) adim.push([bekle + 750, function () { birlesme(r, c, kalan); }]);
    else adim.push([bekle + 300, function () { bilgiKutu(r); ipucu(kalan ? 'Dokun: sonraki kart' : 'Dokun: elde edilenler'); }]);
    plan(adim);
  }
  function sonuc() {
    durdur(); faz = 'sonuc'; S.classList.remove('pa-salla', 'pa-sars', 'pa-sars2'); el.classList.remove('koyu');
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
        if (faz === 'birlesme') { durdur(); return birlesen(); }
        if (mesgul()) return hizla();
        if (faz === 'kapali') ac(); else if (i < L.length) kart(); else sonuc();
      });
      var atla = false; try { atla = localStorage.getItem('ws_paket_atla') === '1'; } catch (e) {}
      if (o.dogrudan) el.querySelector('.pa-n').style.visibility = 'hidden';
      if (atla) sonuc(); else if (o.dogrudan) { el.classList.add('koyu'); kart(); } else kapali();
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
