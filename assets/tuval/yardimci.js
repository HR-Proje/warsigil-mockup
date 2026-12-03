/* Yeni sayfaların ortak yardımcıları: bildirim, pencere, sürükleme, komutan kartı. */
(function () {
  var oyun = document.getElementById('oyun');
  oyun.insertAdjacentHTML('beforeend', '<div class="mo" id="mo"><div class="dlg" id="dlg"><button class="ws-x" id="moX" aria-label="Kapat"></button><h2 class="cz" id="moT"></h2><div id="moB"></div></div></div><div class="toast" id="toast"></div>');
  function $(id) { return document.getElementById(id); }
  var W = window.WS = {
    $: $,
    grp: function (n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); },
    TIER: { 'Bronz': '#C47A3E', 'Gümüş': '#C9D4E2', 'Altın': '#E2B04A', 'İmparator': '#B98BFF' },
    SINIF: { 'Piyade': 'Cls_Piyade', 'Okçu': 'Cls_Okcu', 'Süvari': 'Cls_Suvari' },
    toast: function (m) { var t = $('toast'); t.textContent = m; t.classList.add('a'); clearTimeout(W.th); W.th = setTimeout(function () { t.classList.remove('a'); }, 2000); },
    pencere: function (baslik, govde, en) { $('moT').textContent = baslik; $('moB').innerHTML = govde; $('dlg').style.width = (en || 400) + 'px'; $('mo').classList.add('a'); },
    kapa: function () { $('mo').classList.remove('a'); },
    /* Komutan Seviyesi: ?sv=, yoksa ana ekranda seçilen (ws_sv), o da yoksa örnek seviye 11 */
    sv: +(new URLSearchParams(location.search).get('sv')) || (function () { try { return +localStorage.getItem('ws_sv'); } catch (e) { return 0; } })() || 11,
    surukle: function (el, eksen) {
      var d0 = null, st = { moved: false }, k = eksen === 'x' ? 'scrollLeft' : 'scrollTop';
      el.style.overflow = 'hidden'; el.style.touchAction = 'none';
      el.addEventListener('pointerdown', function (e) { d0 = { p: eksen === 'x' ? e.clientX : e.clientY, s: el[k] }; st.moved = false; });
      el.addEventListener('pointermove', function (e) { if (!d0) return; var d = ((eksen === 'x' ? e.clientX : e.clientY) - d0.p) / (window.WS_OLCEK || 1); if (Math.abs(d) > 6) st.moved = true; if (st.moved) el[k] = d0.s - d; });
      function son() { d0 = null; setTimeout(function () { st.moved = false; }, 30); }
      el.addEventListener('pointerup', son); el.addEventListener('pointercancel', son); el.addEventListener('pointerleave', son);
      el.addEventListener('wheel', function (e) { el[k] += e.deltaY; });
      return st;
    },
    /* 2:3 komutan kartı (komutan detayındaki düzen: F sol üst, sınıf sol alt, seviye sağ alt) */
    kart: function (c, ek) {
      return '<button class="kk' + (ek && ek.sec ? ' sec' : '') + '" data-s="' + c.s + '" aria-label="' + c.n + '" style="border-color:' + W.TIER[c.t] + (ek && ek.stil ? ';' + ek.stil : '') + '"><img class="pt" src="' + c.av + '" alt=""><span class="f">F' + c.F + '</span><img class="ci" src="../assets/ikon/' + W.SINIF[c.c] + '.png" alt=""><span class="lv">' + c.lv + '</span></button>';
    },
    komutan: function (s) { return (window.WS_KOMUTAN || []).filter(function (c) { return c.s === s; })[0]; }
  };
  $('moX').addEventListener('click', W.kapa);
  $('mo').addEventListener('click', function (e) { if (e.target === $('mo')) W.kapa(); });
})();
