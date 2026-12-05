/* Tarihçe: tek veri, tek düğme, tek pencere. Oyundaki komutan detayı (Main.dc.html) ve Medeniyetler detayı
   aynı öğeyi kullanır: <ws-tarihce data-s="CengizHan" data-t="İmparator" data-av="…" data-civ="Moğol" style="left:…;top:…">
   Verisi olmayan komutanda düğme hiç görünmez. */
(function () {
  /* anahtar: komutan kodu -> [tam ad, yıllar, metin] */
  var V = window.WS_TARIHCE = {
 "CengizHan": [
  "Cengiz Han",
  "1162–1227",
  "Moğol İmparatorluğu'nun kurucusu. Bozkır boylarını birleştirdi; atlı okçu ordularıyla Çin'den Hazar'a uzanan bir devlet kurdu."
 ],
 "Augustus": [
  "Caesar Augustus",
  "MÖ 63 – MS 14",
  "Roma'nın ilk imparatoru. İç savaşları bitirdi; uzun Pax Romana barış döneminin temelini attı."
 ],
 "TarikBinZiyad": [
  "Tarık bin Ziyad",
  "ö. 720",
  "Emevi komutanı. 711'de Cebelitarık'tan İspanya'ya geçti ve Guadalete'de Vizigotları yendi; Cebelitarık adını ondan alır."
 ],
 "Leonidas": [
  "Leonidas",
  "ö. MÖ 480",
  "Sparta kralı. Termopylai geçidinde küçük bir kuvvetle Pers ordusunu günlerce durdurdu."
 ],
 "Surena": [
  "Surena",
  "MÖ 1. yüzyıl",
  "Part generali. MÖ 53'te Karrhae'de atlı okçularla Crassus'un Roma lejyonlarını bozguna uğrattı."
 ],
 "JoanOfArc": [
  "Joan of Arc",
  "1412–1431",
  "Fransız halk kahramanı. 1429'da Orléans kuşatmasını kaldırdı; Yüz Yıl Savaşı'nın gidişini değiştirdi."
 ],
 "Barbaros": [
  "Barbaros Hayreddin Paşa",
  "1478–1546",
  "Osmanlı kaptan-ı deryası. 1538'de Preveze'de Avrupa devletlerinin birleşik donanmasını yendi; Akdeniz'de Osmanlı üstünlüğünü kurdu."
 ],
 "BjornIronside": [
  "Björn Ironside",
  "9. yüzyıl",
  "İskandinav deniz akıncısı. Akdeniz'e uzanan ünlü bir sefere çıktı; sonradan İsveç'te hüküm sürdüğü anlatılır."
 ],
 "SunBin": [
  "Sun Bin",
  "MÖ 4. yüzyıl",
  "Çinli strateji ustası. MÖ 342'de Maling'de kurduğu pusuyla Wei ordusunu yendi."
 ],
 "MiyamotoMusashi": [
  "Miyamoto Musashi",
  "1584–1645",
  "Japon kılıç ustası. İki kılıçla dövüşen Niten Ichi-ryū okulunu kurdu; Beş Halka Kitabı'nı yazdı."
 ],
 "WilliamMarshal": [
  "William Marshal",
  "1146–1219",
  "İngiliz şövalye ve naip. Beş krala hizmet etti; 1217'de Lincoln'de orduyu zafere taşıdı."
 ],
 "Berlichingen": [
  "Gottfried von Berlichingen",
  "1480–1562",
  "Alman şövalye ve paralı asker. Savaşta kaybettiği elinin yerine demir bir el kullandı."
 ]
};
  var TC = { 'Bronz': '#C47A3E', 'Gümüş': '#C9D4E2', 'Altın': '#F0C24F', 'İmparator': '#A55CF0' }, TY = { 'Bronz': '#1A0E04', 'Gümüş': '#141A26', 'Altın': '#2A1D06', 'İmparator': '#FFFFFF' };
  var img = new URL('img/', document.currentScript.src).href;
  var st = document.createElement('style');
  st.textContent = [
    'ws-tarihce{position:absolute;display:block;width:36px;height:36px;z-index:2}',
    'ws-tarihce[hidden]{display:none}',
    '.wst-b{position:absolute;inset:0;width:100%;height:100%;border:0;margin:0;padding:0;background:none;cursor:pointer;color:#fff;font-family:"Barlow Semi Condensed",system-ui,sans-serif}',
    '.wst-b:active{transform:scale(.95)}',
    '.wst-b::after{content:"";position:absolute;left:-12px;right:-12px;top:-6px;bottom:-18px}',
    '.wst-o{position:absolute;inset:0;border-radius:50%;background:radial-gradient(80% 80% at 50% 30%,#1A2647,#0B1224);box-shadow:inset 0 0 0 2px #C9A04E,inset 0 0 0 3px rgba(6,10,22,.7),0 2px 4px rgba(0,0,0,.5)}',
    '.wst-i{position:absolute;left:6px;top:6px;width:24px;height:24px;background:url(' + img + 'be5d982cbeea83b066514b5734f5c64d.png) 0 -24px/120px 48px no-repeat}',
    '.wst-l{position:absolute;left:-30px;right:-30px;top:37px;text-align:center;font-size:var(--y-kucuk);font-weight:700;line-height:13px;white-space:nowrap;text-shadow:0 1px 0 #000,0 0 2px #000,0 0 6px rgba(0,0,0,.75)}',
    '.wst-p{font-family:"Barlow Semi Condensed",system-ui,sans-serif}',
    '.wst-p *{box-sizing:border-box}',
    '.wst-v{position:absolute;left:0;top:0;width:844px;height:390px;border:0;padding:0;background:rgba(3,5,12,.45);z-index:7}',
    '.wst-c{position:absolute;left:120px;top:82px;display:flex;align-items:center;gap:6px}',
    '.wst-ci{width:14px;height:14px;background:url(' + img + 'd297669fbc6f271256355bac769b229b.png) -98px -28px/112px 70px no-repeat}',
    ".kdpar{position:absolute;left:122px;top:8px;width:600px;height:374px;z-index:8;animation:popIn .18s ease-out;border-radius:6px;background:radial-gradient(120% 95% at 50% 45%,#F1E5C6,#E3D0A4 62%,#CDB17C);box-shadow:inset 0 0 22px rgba(120,80,30,.5),0 10px 26px rgba(0,0,0,.65)}",
    ".kdpar:after{content:\"\";position:absolute;right:30px;bottom:24px;width:30px;height:30px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#D8424F,#8A1220 72%);box-shadow:0 1px 3px rgba(0,0,0,.5),inset 0 0 0 3px rgba(110,15,28,.6)}",
    ".kdparr{position:absolute;left:-12px;right:-12px;height:18px;border-radius:9px;background:linear-gradient(180deg,#6A4428,#2E1C10 60%,#4A2E1A);box-shadow:0 2px 5px rgba(0,0,0,.55)}",
    ".kdparr.t{top:-9px}.kdparr.b{bottom:-9px}",
    ".kdparr:before,.kdparr:after{content:\"\";position:absolute;top:-3px;width:12px;height:24px;border-radius:5px;background:linear-gradient(180deg,#EAD29A,#C9A04E 50%,#6B4E1C)}",
    ".kdparr:before{left:-5px}.kdparr:after{right:-5px}",
    ".kdparav{position:absolute;left:44px;top:30px;width:58px;height:87px;background-size:100% 100%;border-radius:6px;box-shadow:0 0 0 2px #C9A04E,0 0 0 3px #6B4E1C,0 3px 6px rgba(0,0,0,.35)}",
    ".kdparn{position:absolute;left:120px;top:32px;font-family:'Cinzel',Georgia,serif;font-size:var(--y-baslik);font-weight:900;color:#3A2410;letter-spacing:.02em}",
    ".kdpart{position:absolute;left:120px;top:60px;height:16px;padding:0 7px;display:flex;align-items:center;font-size:var(--y-etiket);font-weight:800;border-radius:8px}",
    ".kdparc{position:absolute;left:120px;top:82px;display:flex;align-items:center;gap:6px;font-size:var(--y-govde);font-weight:700;color:#3A2410}",
    ".kdpary{position:absolute;left:120px;top:102px;font-size:var(--y-govde);font-weight:700;color:#7A4A1A}",
    ".kdpartx{position:absolute;left:44px;right:44px;top:136px;bottom:30px;overflow:hidden;font-size:var(--y-govde);font-weight:500;line-height:1.55;color:#2E2014}"
  ].join('\n');
  document.head.appendChild(st);

  function ac(d) {
    var sahne = document.getElementById('sahne'), v = V[d.s];
    if (!sahne || !v || sahne.querySelector('.wst-p')) return;
    var p = document.createElement('div');
    p.className = 'wst-p';
    p.innerHTML = '<button class="wst-v" aria-label="Kapat"></button><div class="kdpar"><i class="kdparr t"></i><i class="kdparr b"></i>' +
      '<div class="kdparav" style="background-image:url(\'' + (d.av || '') + '\')"></div><div class="kdparn">' + v[0] + '</div>' +
      '<div class="kdpart" style="background:' + TC[d.t] + ';color:' + TY[d.t] + '">' + d.t + '</div>' +
      '<div class="kdparc"><span class="wst-ci"></span><span>' + d.civ + '</span></div>' +
      '<div class="kdpary">' + v[1] + '</div><div class="kdpartx">' + v[2] + '</div><button class="ws-x" aria-label="Kapat"></button></div>';
    p.addEventListener('click', function (e) { if (e.target.closest('.wst-v,.ws-x')) p.remove(); });
    sahne.appendChild(p);
  }

  customElements.define('ws-tarihce', class extends HTMLElement {
    static get observedAttributes() { return ['data-s']; }
    connectedCallback() {
      var el = this;
      if (!this.firstChild) {
        this.innerHTML = '<button type="button" class="wst-b" aria-label="Tarihçe"><span class="wst-o"></span><span class="wst-i"></span><span class="wst-l">Tarihçe</span></button>';
        this.firstChild.addEventListener('click', function () { ac(el.dataset); });
      }
      this.hidden = !V[this.dataset.s];
    }
    attributeChangedCallback() { this.hidden = !V[this.dataset.s]; }
  });
})();
