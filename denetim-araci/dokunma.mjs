// Dokunma alanı denetimi: her sayfa 844×390'da açılır; görünen etkileşimli öğelerin etkin dokunma alanı ölçülür.
// "Önce": yalnız görünen kutu. "Sonra": kabuk.js çözücüsü (window.WS_DOKUN) ile. Eşik 44 px (ölçüm payı 1 px).
// Kullanım: node denetim-araci/dokunma.mjs [sayfa ...]      Çıktı: sayfa tablosu + denetim-araci/cikti/dokunma.json
import { baslat, sayfalar, KOK } from './ortak.mjs';
import fs from 'fs';
import path from 'path';

const olc = () => {
  const D = window.WS_DOKUN, l = D.kucukler();
  const ad = e => (e.getAttribute('aria-label') || e.textContent.trim().replace(/\s+/g, ' ').slice(0, 24) || String(e.className.baseVal ?? e.className).slice(0, 24) || e.tagName);
  const yapi = e => (e.closest('[data-bid]') || {}).dataset?.bid;
  /* aynı yapının etiketi ve çizimi (data-bid) aynı işi açar: tek hedef sayılır */
  const bizim = (h, e) => !!h && (h === e || e.contains(h) || (!!yapi(e) && yapi(h) === yapi(e)));
  const kosu = (k, liste, dikey) => {
    const bas = dikey ? k.y : k.x, boy = dikey ? k.h : k.w, orta = Math.floor((dikey ? k.cy : k.cx) - bas);
    const v = [], kim = [];
    for (let i = 0; i < Math.floor(boy + .01); i++) {
      const h = dikey ? D.coz(k.cx, bas + i + .5, liste) : D.coz(bas + i + .5, k.cy, liste);
      v.push(bizim(h, k.e)); kim.push(h);
    }
    let a = Math.min(orta, v.length - 1); if (!v[a]) return { n: 0, kim: kim[a] };
    let b = a; while (a > 0 && v[a - 1]) a--; while (b < v.length - 1 && v[b + 1]) b++;
    return { n: b - a + 1, kim: a > 0 ? kim[a - 1] : (b < v.length - 1 ? kim[b + 1] : null) };
  };
  let once = 0; const kalan = [];
  for (const k of l) {
    const g = kosu(k, [], false).n >= 43 && kosu(k, [], true).n >= 43;
    if (!g) once++;
    const x = kosu(k, l, false), y = kosu(k, l, true);
    if (x.n < 43 || y.n < 43) {
      const kim = x.n < 43 ? x.kim : y.kim;
      kalan.push({ ad: ad(k.e), gorsel: Math.round(k.r.width) + '×' + Math.round(k.r.height), etkin: x.n + '×' + y.n, komsu: kim && !bizim(kim, k.e) ? ad(kim) : 'örtü/kırpma' });
    }
  }
  return { kucuk: l.length, once, kalan };
};

const d = await baslat();
const liste = process.argv.slice(2).length ? process.argv.slice(2) : sayfalar();
const sonuc = {};
for (const s of liste) {
  const a = await d.ac(s + '/', 2600);
  const r = await a.sayfa.evaluate(olc);
  r.hata = a.hatalar.slice(0, 3); sonuc[s] = r;
  console.log(`${s}\tönce ${r.once}\tsonra ${r.kalan.length}` + (r.hata.length ? '\tHATA ' + r.hata[0] : ''));
  await a.kapat();
}
await d.kapat();
fs.mkdirSync(path.join(KOK, 'denetim-araci', 'cikti'), { recursive: true });
fs.writeFileSync(path.join(KOK, 'denetim-araci', 'cikti', 'dokunma.json'), JSON.stringify(sonuc, null, 1));
const t = k => Object.values(sonuc).reduce((n, r) => n + k(r), 0);
console.log(`TOPLAM ${liste.length} sayfa: önce ${t(r => r.once)}, sonra ${t(r => r.kalan.length)}`);
