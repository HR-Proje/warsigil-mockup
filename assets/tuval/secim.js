/* Ortak seçim penceresi (İş 57): komutan ve rozet seçimi aynı bileşenden gelir.
   Üstte seçili yuvalar (sabit sıra), altta kendi içinde dikey kayan ızgara; pencere sabit kalır.
   yardimci.js ve odul.js'ten sonra yüklenir.
   WS.secim({ baslik, tur: 'kart'|'rozet', ogeler: [{id, ad, html, kilit, bilgi}], secili: [id|null, …yuva sayısı kadar], tamam: fn(secili),
     isteğe bağlı: bak (yalnız görüntüle), dugme, etiket, durum: fn(secili), zorunlu (boş yuvayla onaylanmaz),
     filtre: true (Filtre = sınıf döngüsü, Güce göre sırala; öğede sinif ve guc), etiket0: 'Başkomutan' (ilk yuvanın etiketi),
     öğede grup: aynı gruptan iki öğe birlikte seçilemez (aynı komutan) }) */
(function () {
  var st = document.createElement('style');
  st.textContent = [
    '.sp{position:absolute;inset:0;z-index:14;background:rgba(3,7,16,.8)}',
    '.sp .op{left:102px;top:3px;width:640px;height:384px}',
    '.sy{position:absolute;left:0;right:0;display:flex;justify-content:center;gap:12px;top:44px;height:82px;align-items:center}',
    '.sy button{position:relative;flex:none;width:54px;height:80px;margin:0;padding:0;border:1.5px dashed rgba(201,160,78,.8);border-radius:8px;background:rgba(6,10,22,.65);color:#A9B4D0;font:800 var(--y-alt) "Barlow Semi Condensed",sans-serif;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '.sy button.dolu{border:0;background:none}',
    '.sp.rozet .sy{height:64px;gap:16px}',
    '.sp.rozet .sy button{width:56px;height:56px;border-radius:50%}',
    '.sp .sy .kk,.sp .sg .kk{display:block;pointer-events:none}',
    '.sy .rza{display:none}',
    '.sy img.rzi{width:54px;height:54px}',
    '.ss{position:absolute;left:14px;right:14px;top:130px;height:16px;display:flex;justify-content:space-between;font-size:var(--y-etiket);font-weight:700;color:#A9B4D0;border-bottom:1px solid rgba(201,160,78,.35);padding-bottom:18px}',
    '.sp.rozet .ss{top:112px}',
    '.sy button .sl0{position:absolute;left:-6px;right:-6px;bottom:2px;height:14px;line-height:14px;font:700 var(--y-kucuk)/14px "Barlow Semi Condensed",sans-serif;font-style:normal;color:#F6D88E;background:rgba(6,10,22,.82);text-align:center;pointer-events:none}',
    '.sp.fl .ss{top:128px;height:24px;align-items:center;padding-bottom:0}',
    '.sp.fl .sk2{top:158px;height:178px}',
    '.sp.fl .sc{top:162px;height:170px}',
    '.sfg{display:flex;gap:8px}',
    '.sp.fl .sn{display:none}',
    '.sp .sfb{height:22px;min-width:92px;padding:0 10px;font-size:var(--y-etiket);font-weight:800;white-space:nowrap}',
    '.sk2{position:absolute;left:12px;right:16px;top:152px;height:184px}',
    '.sp.rozet .sk2{top:134px;height:202px}',
    '.sg{display:grid;grid-template-columns:repeat(10,52px);justify-content:center;gap:9px 8px;padding:4px 0 8px}',
    '.sp.rozet .sg{grid-template-columns:repeat(6,92px);gap:8px}',
    '.og{position:relative;display:block;width:52px;height:78px;margin:0;padding:0;border:0;border-radius:6px;background:none;color:#F4ECD8;font:700 var(--y-kucuk)/13px "Barlow Semi Condensed",sans-serif;cursor:pointer}',
    '.sp.rozet .og{width:92px;height:84px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;background:rgba(6,10,22,.6);box-shadow:inset 0 0 0 1px rgba(201,160,78,.45)}',
    '.rzi{display:block;width:46px;height:46px;border-radius:50%}',
    '.rzy{display:block;width:46px;height:46px;border-radius:50%;box-sizing:border-box;border:1px dashed #C9A04E;background:#0A1022;font:700 var(--y-kucuk)/8px "Barlow Semi Condensed",sans-serif;color:#C9D1E6;padding-top:27px;text-align:center}',
    '.og.s .kk{box-shadow:0 0 0 2px #FFD37A,0 0 8px rgba(255,200,90,.8)}',
    '.sp.rozet .og.s{box-shadow:inset 0 0 0 2px #FFD37A,0 0 8px rgba(255,200,90,.6)}',
    '.og.s::after{content:"✓";position:absolute;right:-3px;top:-3px;width:16px;height:16px;border-radius:50%;background:#14925F;box-shadow:0 0 0 1px #EAD29A;font:800 var(--y-kucuk)/16px sans-serif;text-align:center;z-index:2}',
    '.og.k>*{filter:grayscale(1) brightness(.55)}',
    '.og.k::before{content:"";position:absolute;left:50%;top:26px;width:14px;height:11px;margin-left:-7px;border-radius:3px;background:#F6D88E;z-index:2;box-shadow:0 0 4px #000}',
    '.og.k::after{content:"";position:absolute;left:50%;top:18px;width:6px;height:8px;margin-left:-5px;border:2px solid #F6D88E;border-bottom:0;border-radius:5px 5px 0 0;z-index:2}',
    '.sc{position:absolute;right:6px;width:3px;border-radius:2px;background:rgba(6,10,22,.9);top:156px;height:176px}',
    '.sp.rozet .sc{top:138px;height:194px}',
    '.sc u{position:absolute;left:0;right:0;border-radius:2px;background:#C9A04E}',
    '.sp .ona{position:absolute;left:240px;top:342px;width:160px;height:34px;font-size:var(--y-govde);font-weight:800}',
    '.sp .toast2{position:absolute;left:50%;top:128px;transform:translateX(-50%);padding:6px 14px;border-radius:999px;background:rgba(4,7,16,.96);box-shadow:inset 0 0 0 1px #FFB547;font-size:var(--y-etiket);font-weight:700;white-space:nowrap;z-index:9}'
  ].join('');
  document.head.appendChild(st);

  WS.secim = function (o) {
    var sec = o.secili.slice(), n = sec.length, harita = {};
    o.ogeler.forEach(function (x) { harita[x.id] = x; });
    var el = document.createElement('div');
    el.className = 'sp ' + o.tur + (o.filtre ? ' fl' : '');
    el.innerHTML = '<section class="op" role="dialog" aria-label="' + o.baslik + '"><div class="ob"><h2 class="cz">' + o.baslik + '</h2></div><button class="ws-x" data-kapa="1" aria-label="Kapat"></button><div class="sy"></div><div class="ss"><span></span>' + (o.filtre ? '<div class="sfg"><button class="btn b-ghost sfb" data-filtre="1">Filtre: Tümü</button><button class="btn b-ghost sfb" data-sirala="1">Güce göre ↓</button></div>' : '') + '<span class="sn">' + (o.etiket || o.ogeler.length + (o.tur === 'rozet' ? ' rozet' : ' komutan')) + '</span></div><div class="sk2" id="sck"><div class="sg">' +
      o.ogeler.map(function (x) { return '<button class="og' + (x.kilit ? ' k" data-kilit="1' : '') + '" data-og="' + x.id + '" aria-label="' + x.ad + '">' + x.html + '</button>'; }).join('') +
      '</div></div><div class="sc"><u></u></div><button class="btn ' + (o.bak ? 'b-off' : 'b-gold') + ' ona" data-tamam="1">' + (o.dugme || 'Onayla') + '</button></section>';
    document.getElementById('oyun').appendChild(el);
    var pen = el.firstChild, kay = el.querySelector('.sk2'), cubuk = el.querySelector('.sc'), u = cubuk.firstChild;
    var sur = WS.surukle(kay, 'y');
    function cubukYer() {
      var oran = kay.clientHeight / kay.scrollHeight;
      cubuk.style.display = oran < 1 ? '' : 'none';
      u.style.height = Math.min(100, oran * 100) + '%'; u.style.top = kay.scrollTop / kay.scrollHeight * 100 + '%';
    }
    ['scroll', 'pointermove', 'wheel'].forEach(function (a) { kay.addEventListener(a, function () { ODUL.balonSil(); requestAnimationFrame(cubukYer); }); });
    function ciz() {
      el.querySelector('.sy').innerHTML = sec.map(function (id, i) { return '<button class="' + (id === null ? '' : 'dolu') + '" data-yuva="' + i + '" aria-label="Yuva ' + (i + 1) + '">' + (id === null ? i + 1 : harita[id].html) + (i === 0 && o.etiket0 ? '<em class="sl0">' + o.etiket0 + '</em>' : '') + '</button>'; }).join('');
      el.querySelector('.ss span').textContent = o.durum ? o.durum(sec) : 'Seçili: ' + sec.filter(function (i) { return i !== null; }).length + ' / ' + n;
      [].forEach.call(el.querySelectorAll('.og'), function (b) { b.classList.toggle('s', sec.map(String).indexOf(b.dataset.og) > -1); });
    }
    var SINIFLAR = ['Tümü', 'Piyade', 'Okçu', 'Süvari'], sf = 0, sirali = false;
    function listele() {
      var kap = el.querySelector('.sg'), l = [].slice.call(kap.children), g = 0;
      l.sort(function (a, b) { var x = harita[a.dataset.og], y = harita[b.dataset.og]; return sirali ? (y.guc - x.guc) || (x.sira - y.sira) : x.sira - y.sira; });
      l.forEach(function (b) { var x = harita[b.dataset.og], ok = sf === 0 || x.sinif === SINIFLAR[sf]; b.style.display = ok ? '' : 'none'; if (ok) g++; kap.appendChild(b); });
      el.querySelector('.ss .sn').textContent = o.etiket || (o.tur === 'rozet' ? g + ' rozet' : g + ' komutan');
      el.querySelector('[data-filtre]').textContent = 'Filtre: ' + SINIFLAR[sf];
      el.querySelector('[data-sirala]').textContent = sirali ? 'Güce göre ↓' : 'Güce göre sırala';
      kay.scrollTop = 0; cubukYer();
    }
    o.ogeler.forEach(function (x, i) { x.sira = i; });
    function uyar(m) {
      var t = el.querySelector('.toast2'); if (t) t.remove();
      t = document.createElement('div'); t.className = 'toast2'; t.textContent = m; pen.appendChild(t);
      setTimeout(function () { t.remove(); }, 1800);
    }
    function kapa() { ODUL.balonSil(); el.remove(); }
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      if (e.target === el) return kapa();
      var b = e.target.closest('button'); if (!b) return ODUL.balonSil();
      var d = b.dataset;
      if (d.kapa) return kapa();
      if (d.filtre) { sf = (sf + 1) % SINIFLAR.length; return listele(); }
      if (d.sirala) { sirali = !sirali; return listele(); }
      if (d.tamam) { if (o.bak) return kapa(); if (o.zorunlu && sec.indexOf(null) > -1) return uyar('Önce bir komutan seç'); kapa(); return o.tamam(sec); }
      if (d.yuva) { if (n > 1) { sec[+d.yuva] = null; ciz(); } return; }
      if (sur.moved) return;
      var x = harita[d.og];
      if (o.bak) return ODUL.balon(pen, b, x.bilgi || x.ad);
      if (x.kilit) return ODUL.balon(pen, b, '<b>' + x.ad + '</b><br>' + x.kilit);
      var i = sec.map(String).indexOf(d.og);
      if (i === -1 && x.grup !== undefined && sec.some(function (id) { return id !== null && harita[id].grup === x.grup; })) return uyar('Bu komutan zaten seçili');
      if (n === 1) sec[0] = x.id;
      else if (i > -1) sec[i] = null;
      else if (sec.indexOf(null) > -1) sec[sec.indexOf(null)] = x.id;
      else return uyar('Yuvalar dolu: önce birini kaldır');
      ciz();
    });
    ciz(); cubukYer(); if (o.filtre) listele();
  };
})();
