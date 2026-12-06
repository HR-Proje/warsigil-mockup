// Taşan düğme yazısı taraması (İş 69): her sayfada görünen düğmelerde yazı, düğmeden geniş mi.
// Kullanım: node denetim-araci/sigmayan.mjs [cikti-adi]   Çıktı: denetim-araci/cikti/<cikti-adi>.json
import { baslat, sayfalar, KOK } from './ortak.mjs';
import fs from 'fs';
import path from 'path';

const olc = () => {
  const l = [];
  for (const b of document.body.querySelectorAll('button,a[href],[role=button]')) {
    if (b.closest('#liste,#dondur,svg') || b.classList.contains('ws-x')) continue;
    const br = b.getBoundingClientRect(); if (!br.width || !br.height) continue;
    const dugme = b.offsetWidth ? br.width / b.offsetWidth : 1;
    const parcalar = [b, ...b.querySelectorAll('*')].filter(x => [...x.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()));
    for (const x of parcalar) {
      const r = document.createRange(); r.selectNodeContents(x);
      const rr = r.getBoundingClientRect(); if (!rr.width) continue;
      const bw = br.width, bh = br.height;
      // gerçek taşma: yazı düğmenin dışına çıkıyor (satır kırılsa da) ya da yüksekliği aşıyor
      const tasan = rr.width > bw + 0.5 || rr.height > bh + 1 || rr.left < br.left - 0.5 || rr.right > br.right + 0.5;
      if (tasan) l.push({ yazi: x.textContent.trim().slice(0, 28), yazi_genislik: Math.round(rr.width), dugme_genislik: Math.round(bw), yazi_yukseklik: Math.round(rr.height), dugme_yukseklik: Math.round(bh), sinif: String(b.className).slice(0, 40) });
    }
  }
  return l;
};

const d = await baslat(); const sonuc = {};
const liste = process.argv[3] ? process.argv[3].split(',') : sayfalar();
for (const s of liste) { const a = await d.ac(s + '/', 2400); sonuc[s] = await a.sayfa.evaluate(olc); await a.kapat(); }
await d.kapat();
fs.mkdirSync(path.join(KOK, 'denetim-araci', 'cikti'), { recursive: true });
fs.writeFileSync(path.join(KOK, 'denetim-araci', 'cikti', (process.argv[2] || 'sigmayan') + '.json'), JSON.stringify(sonuc, null, 1));
let top = 0;
for (const [s, l] of Object.entries(sonuc)) if (l.length) { top += l.length; console.log(s, l.length, l.slice(0, 8).map(x => `"${x.yazi}" ${x.yazi_genislik}x${x.yazi_yukseklik}>${x.dugme_genislik}x${x.dugme_yukseklik}`).join(' | ')); }
console.log('taşan düğme yazısı:', top);
