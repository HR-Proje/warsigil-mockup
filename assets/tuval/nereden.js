/* Ortak "Nereden Alınır" penceresi (başlık: Komutan Bilgisi). Komutan Dizini ve Kostüm aynı bileşeni kullanır; sayfaya özel stil yoktur.
   Kullanım: WS_NEREDEN.ac(kok, { avatar: '<img…>', renk: '#E2B04A', ad: 'Ad', alt: 'satır', kaynaklar: [[başlık, görsel, açıklama, bağlantı], …] })
   kok: pencerenin açılacağı sahne öğesi (position:relative; 844×390). Kapatma: sağ üst X ya da pencere dışına dokunma. */
(function () {
  var st = document.createElement('style');
  st.textContent = '@keyframes wsnIn{0%{opacity:0;transform:scale(.97)}100%{opacity:1;transform:none}}' +
    '.wsn{position:absolute;inset:0;z-index:12;display:flex;align-items:center;justify-content:center;background:rgba(3,7,16,.8)}' +
    '.wsn-d{position:relative;width:440px;max-height:366px;padding:14px 18px 16px;border:1px solid #C9A04E;border-radius:10px;background:linear-gradient(180deg,rgba(24,36,66,.98),rgba(10,16,32,.98));text-align:center;animation:wsnIn .18s ease-out;color:#F4ECD8;font-family:"Barlow Semi Condensed",system-ui,sans-serif}' +
    '.wsn-d h2{margin:0 0 10px;padding:0 28px;font:900 var(--y-alt) "Cinzel",Georgia,serif;text-transform:uppercase;letter-spacing:.08em;color:#F6D88E}' +
    '.kb1{display:flex;gap:12px;align-items:center;justify-content:center;text-align:left;margin:0 -18px 12px;padding:8px 18px;background:rgba(104,34,52,.42)}' +
    '.kb1 i{position:relative;width:48px;height:72px;flex:none;border:1.5px solid;border-radius:6px;overflow:hidden;background:#0A1226}' +
    '.kb1 i img{width:100%;height:100%;display:block}' +
    '.kb1 i .eksik{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;background:rgba(6,10,22,.35);color:#C9D1E6;font-size:var(--y-kucuk);font-style:normal;font-weight:600;line-height:1.25;text-align:center}' +
    '.kb1 i .eksik b{color:#F6D88E;font-size:var(--y-kucuk)}' +
    '.kb1 div{font-size:var(--y-govde);font-weight:600;line-height:1.35;color:#C9D1E6}' +
    '.kb1 b{display:block;font-size:var(--y-alt);color:#F4ECD8}' +
    '.ky{display:flex;justify-content:center;gap:12px}' +
    '.kk2{width:170px;display:flex;flex-direction:column;align-items:center;border:1px solid #C9A04E;border-radius:10px;background:rgba(8,18,36,.9);overflow:hidden}' +
    '.kk2 h4{align-self:stretch;margin:0;height:28px;line-height:28px;font-size:var(--y-govde);background:rgba(104,34,52,.65);color:#F4ECD8}' +
    '.kk2 img{width:76px;height:76px;object-fit:contain;margin:8px 0 2px}' +
    '.kk2 small{height:30px;display:flex;align-items:center;justify-content:center;padding:0 6px;font-size:var(--y-kucuk);font-weight:600;line-height:1.2;color:#A9B4D0}' +
    '.kk2 a{align-self:stretch;height:44px;display:flex;align-items:center;justify-content:center;gap:8px;border-top:1px solid #C9A04E;background:linear-gradient(180deg,#2A3B68,#141D36);color:#F4ECD8;font-size:var(--y-alt);font-weight:800;text-decoration:none}';
  document.head.appendChild(st);
  var acik = null;
  function kapa() { if (acik) { acik.remove(); acik = null; } }
  window.WS_NEREDEN = {
    kapa: kapa,
    ac: function (kok, o) {
      kapa();
      var e = document.createElement('div'); e.className = 'wsn';
      e.innerHTML = '<div class="wsn-d"><button class="ws-x" aria-label="Kapat"></button><h2>Komutan Bilgisi</h2>' +
        '<div class="kb1"><i style="border-color:' + (o.renk || '#C9A04E') + '">' + o.avatar + '</i><div><b>' + o.ad + '</b>' + o.alt + '<br>' + (o.metin || 'Bu komutan şuralardan elde edilebilir:') + '</div></div>' +
        '<div class="ky">' + o.kaynaklar.map(function (k) { return '<div class="kk2"><h4>' + k[0] + '</h4><img src="' + k[1] + '" alt=""><small>' + k[2] + '</small><a href="' + k[3] + '">Git <span>›</span></a></div>'; }).join('') + '</div></div>';
      e.addEventListener('click', function (ev) { if (ev.target === e || ev.target.closest('.ws-x')) kapa(); });
      kok.appendChild(e); acik = e;
    }
  };
})();
