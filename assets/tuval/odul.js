/* Ödül pencereleri ailesi (İş 57): Takip ve Günlük Giriş aynı çerçeve, başlık, ödül kutusu ve balonu kullanır.
   kabuk.js ve yardimci.js'ten sonra yüklenir. */
(function () {
  var st = document.createElement('style');
  st.textContent = [
    '.op{position:absolute;z-index:2;border:1px solid #C9A04E;border-radius:10px;background:radial-gradient(90% 110% at 78% 18%,#2B3F6E 0%,#152140 52%,#080D1B 100%);box-shadow:0 0 0 3px rgba(8,13,27,.9),0 0 0 4px rgba(201,160,78,.45),0 12px 30px rgba(0,0,0,.6);animation:fade .18s ease-out}',
    '@keyframes fade{from{opacity:0}to{opacity:1}}',
    '.ob{position:absolute;left:0;right:0;top:0;height:37px;z-index:3;display:flex;align-items:center;justify-content:center;border-radius:9px 9px 0 0;background:linear-gradient(90deg,rgba(24,36,66,.92),rgba(138,100,32,.78) 50%,rgba(24,36,66,.92));box-shadow:inset 0 -1px 0 rgba(255,231,163,.6)}',
    '.ob h2{margin:0;height:auto;padding:0 46px;font-size:var(--y-alt);font-weight:900;color:#F6D88E;letter-spacing:.06em;white-space:nowrap;text-shadow:0 1px 0 #000,0 0 6px rgba(0,0,0,.7)}',
    '.oh{position:absolute;display:block;margin:0;padding:0;border:0;border-radius:6px;background:rgba(6,10,22,.82);box-shadow:inset 0 0 0 1px #C9A04E;color:#F4ECD8;font:700 var(--y-kucuk)/1 "Barlow Semi Condensed",sans-serif;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.oh .gn{position:absolute;left:4px;top:3px;font-size:var(--y-kucuk);font-weight:700;color:#F6D88E;white-space:nowrap;z-index:1;text-shadow:0 1px 0 #000}',
    '.oh img{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:60%;height:56%;object-fit:contain;pointer-events:none}',
    '.oh img.por{width:auto;height:calc(100% - 6px);aspect-ratio:2/3;top:50%;border-radius:4px;object-fit:contain}',
    '.oh .mk{position:absolute;left:0;right:0;bottom:3px;text-align:center;font-size:var(--y-kucuk);font-weight:800;text-shadow:0 1px 0 #000,0 0 3px #000}',
    '.oh.al>img,.oh.al>.mk,.oh.al>.gn{opacity:.45}',
    '.oh.al{box-shadow:inset 0 0 0 1px rgba(201,160,78,.4)}',
    '.oh.al::after{content:"";position:absolute;right:5px;top:2px;width:7px;height:13px;border-right:3px solid #43DDA0;border-bottom:3px solid #43DDA0;transform:rotate(40deg);filter:drop-shadow(0 1px 1px #000);z-index:2}',
    '.oh.bu{box-shadow:inset 0 0 0 2px #FFD37A,0 0 9px rgba(255,200,90,.75);background:linear-gradient(180deg,rgba(138,100,32,.55),rgba(40,30,12,.85))}',
    '.oh .tpl{position:absolute;left:-1px;right:-1px;height:14px;line-height:14px;text-align:center;font-size:var(--y-kucuk);font-weight:800;color:#2A1D06;background:linear-gradient(180deg,#FFE9AE,#F0C25A 60%,#C9902C);z-index:2}',
    '.oh .tpl.ust{top:-13px;bottom:auto;height:14px;border-radius:7px 7px 0 0;box-shadow:none}',
    '.oh .tpl.ic{top:0;border-radius:6px 6px 0 0}',
    '.oh .gor{position:absolute;left:1px;right:1px;bottom:1px;height:14px;line-height:14px;text-align:center;font-size:var(--y-kucuk);font-weight:800;border-radius:0 0 5px 5px;background:rgba(20,34,70,.92);color:#F6D88E;z-index:2}',
    /* F göstergesi komutan kartındakiyle aynı (.kk .f): sol üstte konturlu "F n" */
    '.oh .fs{position:absolute;left:3px;top:14px;font-size:var(--y-kucuk);line-height:11px;font-weight:800;color:#fff;text-shadow:0 1px 0 #000,0 0 3px #000,0 0 4px #000;z-index:2;pointer-events:none}',
    '.oh .fs.tek{top:1px;left:2px}',
    '.balon{position:absolute;z-index:8;max-width:220px;padding:8px 12px;border:1px solid #C9A04E;border-radius:10px;background:rgba(16,24,46,.97);color:#F4ECD8;font:600 var(--y-etiket)/1.35 "Barlow Semi Condensed",sans-serif;text-align:center;box-shadow:0 4px 14px rgba(0,0,0,.6);pointer-events:none;animation:fade .12s ease-out}',
    '.balon b{color:#F6D88E}',
    '.gy{position:absolute;font-size:var(--y-kucuk);font-weight:700;color:#F6D88E;opacity:.8;white-space:nowrap;z-index:2}'
  ].join('');
  document.head.appendChild(st);

  var O = window.ODUL = {
    /* o: {x,y,g,yk,gun,img,mk,portre,f,al,bu,tpl:'ust'|'ic',gor,renk,veri} */
    hucre: function (o) {
      var h = '<button class="oh' + (o.al ? ' al' : '') + (o.bu ? ' bu' : '') + '" ' + (o.veri || '') + ' style="left:' + o.x + 'px;top:' + o.y + 'px;width:' + o.g + 'px;height:' + o.yk + 'px' + (o.renk && !o.bu ? ';box-shadow:inset 0 0 0 2px ' + o.renk : '') + '">';
      if (o.bu && o.tpl) h += '<span class="tpl ' + o.tpl + '">Topla</span>';
      if (o.gun && !(o.bu && o.tpl === 'ic')) h += '<span class="gn">' + o.gun + '</span>';
      h += '<img' + (o.portre ? ' class="por"' : '') + ' src="' + o.img + '" alt="">';
      if (o.f !== undefined) h += '<span class="fs' + (o.gun ? '' : ' tek') + '">F' + o.f + '</span>';
      if (o.mk) h += '<span class="mk">' + o.mk + '</span>';
      if (o.ek) h += o.ek;
      if (o.gor) h += '<span class="gor" data-gor="1">Görüntüle</span>';
      return h + '</button>';
    },
    balonSil: function () { var b = document.querySelector('.balon'); if (b) b.remove(); },
    /* kutunun üstünde balon; yer yoksa altında. pen: balonun bağlandığı pencere */
    balon: function (pen, kutu, html) {
      O.balonSil();
      var b = document.createElement('div'); b.className = 'balon'; b.innerHTML = html; pen.appendChild(b);
      var s = window.WS_OLCEK || 1, p = pen.getBoundingClientRect(), k = kutu.getBoundingClientRect();
      var x = (k.left + k.width / 2 - p.left) / s - b.offsetWidth / 2, y = (k.top - p.top) / s - b.offsetHeight - 8;
      b.style.left = Math.max(4, Math.min(pen.clientWidth - b.offsetWidth - 4, x)) + 'px';
      b.style.top = (y < 2 ? (k.bottom - p.top) / s + 6 : y) + 'px';
      clearTimeout(O.th); O.th = setTimeout(O.balonSil, 2600);
    }
  };
})();
