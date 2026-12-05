// Yazı boyutu dökümü: her sayfada kendi yazısı olan bütün öğelerin (gizli pencereler dahil) font-size değeri.
// Kullanım: node denetim-araci/yazi.mjs [cikti-adi]     Çıktı: denetim-araci/cikti/<cikti-adi>.json
import { baslat, sayfalar, KOK } from './ortak.mjs';
import fs from 'fs';
import path from 'path';

const olc = () => {
  const l = [];
  for (const e of document.body.getElementsByTagName('*')) {
    if (e.closest('script,style,#liste,#dondur,svg,model-viewer')) continue;
    const yazi = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('').trim();
    if (!yazi && e.tagName !== 'INPUT') continue;
    const s = getComputedStyle(e), r = e.getBoundingClientRect();
    let olcek = 1; if (e.offsetWidth && r.width) olcek = r.width / e.offsetWidth;
    const b = e.closest('button,a,[role=button]');
    l.push({ fs: Math.round(parseFloat(s.fontSize) * 10) / 10, olcek: Math.round(olcek * 100) / 100, gorunur: !!(r.width && r.height),
      sinif: e.tagName.toLowerCase() + '.' + String(e.getAttribute('class') || '').trim().split(/\s+/).join('.'),
      dugme: b ? { sinif: String(b.getAttribute('class') || '').trim(), y: b.offsetHeight } : null, yazi: yazi.slice(0, 30) });
  }
  return l;
};

const d = await baslat(); const sonuc = {};
for (const s of sayfalar()) { const a = await d.ac(s + '/', 2400); sonuc[s] = await a.sayfa.evaluate(olc); await a.kapat(); }
await d.kapat();
fs.mkdirSync(path.join(KOK, 'denetim-araci', 'cikti'), { recursive: true });
fs.writeFileSync(path.join(KOK, 'denetim-araci', 'cikti', (process.argv[2] || 'yazi') + '.json'), JSON.stringify(sonuc));
const say = {}; Object.values(sonuc).flat().forEach(x => say[x.fs] = (say[x.fs] || 0) + 1);
console.log('öğe', Object.values(sonuc).flat().length, 'farklı boyut', Object.keys(say).length);
console.log(Object.entries(say).sort((a, b) => a[0] - b[0]).map(([k, v]) => k + ':' + v).join('  '));
