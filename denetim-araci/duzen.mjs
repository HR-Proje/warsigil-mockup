// Yerleşim denetimi: ekran dışına taşan, kutusundan taşan yazı ve birbirine binen yazılar. 844×390.
// Kullanım: node denetim-araci/duzen.mjs <cikti-adi>            ölçer ve yazar
//           node denetim-araci/duzen.mjs <cikti-adi> <once-adi>  ayrıca öncekinde olmayan sorunları listeler
import { baslat, sayfalar, KOK } from './ortak.mjs';
import fs from 'fs';
import path from 'path';

const olc = () => {
  const O = document.getElementById('sahne') || document.body, S = O.getBoundingClientRect(), sorun = [], metin = [];
  const yol = e => { const p = []; for (; e && e !== O && p.length < 4; e = e.parentElement) p.unshift(e.tagName.toLowerCase() + (e.getAttribute('class') ? '.' + e.getAttribute('class').trim().split(/\s+/)[0] : '')); return p.join('>'); };
  /* kaydırılan ya da kırpan ata: dışında kalan kısım görünmez */
  const kirp = e => { let r = { l: S.left, t: S.top, r: S.right, b: S.bottom }; for (let p = e.parentElement; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflow !== 'visible') { const q = p.getBoundingClientRect(); r = { l: Math.max(r.l, q.left), t: Math.max(r.t, q.top), r: Math.min(r.r, q.right), b: Math.min(r.b, q.bottom), kay: r.kay || /auto|scroll|hidden/.test(s.overflow) }; } } return r; };
  const gorunmez = e => { for (let p = e; p; p = p.parentElement) { const s = getComputedStyle(p); if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return true; } return false; };
  for (const e of O.getElementsByTagName('*')) {
    if (e.closest('script,style,#liste,#dondur,svg,model-viewer')) continue;
    const dugum = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim());
    if (!dugum.length || gorunmez(e)) continue;
    const g = document.createRange(), kutular = [];
    dugum.forEach(n => { g.selectNodeContents(n); kutular.push(...g.getClientRects()); });
    if (!kutular.length) continue;
    const t = { l: Math.min(...kutular.map(k => k.left)), t: Math.min(...kutular.map(k => k.top)), r: Math.max(...kutular.map(k => k.right)), b: Math.max(...kutular.map(k => k.bottom)) };
    const c = kirp(e), ad = yol(e) + ' "' + dugum[0].textContent.trim().slice(0, 18) + '"';
    if (t.r <= c.l || t.l >= c.r || t.b <= c.t || t.t >= c.b) continue;
    /* 1) yazı ekran dışında ya da kırpılıyor (yatay) */
    if (t.r > c.r + 1.5 || t.l < c.l - 1.5) sorun.push({ tur: 'kırpık', ad, px: Math.round(Math.max(t.r - c.r, c.l - t.l)) });
    /* 2) yazı kendi kutusundan ya da düğmesinden taşıyor */
    const b = e.closest('button,.hap,.pill') || e, q = b.getBoundingClientRect(), fs = parseFloat(getComputedStyle(e).fontSize);
    if (q.width && (t.r > q.right + 2 || t.l < q.left - 2)) sorun.push({ tur: 'taşan', ad, px: Math.round(Math.max(t.r - q.right, q.left - t.l)) });
    if (q.height && b !== e && (t.b > q.bottom + fs * .3 || t.t < q.top - fs * .3)) sorun.push({ tur: 'düğmeden taşan', ad, px: Math.round(Math.max(t.b - q.bottom, q.top - t.t)) });
    /* dikey kırpılma: gizli taşmalı kutu (kaydırılmayan) yazının altını ya da üstünü kesiyor */
    for (let p = e; p && p !== O; p = p.parentElement) {
      const s = getComputedStyle(p); if (s.overflowY === 'auto' || s.overflowY === 'scroll') break;
      if (s.overflowY !== 'hidden' && s.overflowY !== 'clip') continue;
      const k = p.getBoundingClientRect(), px = Math.max(t.b - k.bottom, k.top - t.t);
      if (px > fs * .3 && t.t < k.bottom && t.b > k.top) sorun.push({ tur: 'dikey kırpık', ad, px: Math.round(px) });
      break;
    }
    /* üstü örtülü olmayan yazı satırları: bindirme denetimi için */
    for (const k of kutular) {
      const x = Math.max(k.left, c.l), x2 = Math.min(k.right, c.r), y = Math.max(k.top, c.t), y2 = Math.min(k.bottom, c.b);
      if (x2 - x < 2 || y2 - y < 2) continue;
      const o = document.elementFromPoint((x + x2) / 2, (y + y2) / 2);
      if (o && !(o === e || e.contains(o) || o.contains(e))) continue;
      metin.push({ e, ad, x, x2, y: y + k.height * .18, y2: y2 - k.height * .18 });
    }
  }
  for (let i = 0; i < metin.length; i++) for (let j = i + 1; j < metin.length; j++) {
    const a = metin[i], b = metin[j]; if (a.e === b.e || a.e.contains(b.e) || b.e.contains(a.e)) continue;
    const w = Math.min(a.x2, b.x2) - Math.max(a.x, b.x), h = Math.min(a.y2, b.y2) - Math.max(a.y, b.y);
    if (w > 2 && h > 2) sorun.push({ tur: 'binen', ad: a.ad + ' × ' + b.ad, px: Math.round(Math.min(w, h)) });
  }
  return sorun;
};

const d = await baslat(process.env.KOK_ALT || KOK); const sonuc = {};
for (const s of sayfalar()) {
  const a = await d.ac(s + '/', 2600);
  await a.sayfa.addStyleTag({ content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important}' });
  sonuc[s] = await a.sayfa.evaluate(olc); await a.kapat();
}
await d.kapat();
const dizin = path.join(KOK, 'denetim-araci', 'cikti'); fs.mkdirSync(dizin, { recursive: true });
fs.writeFileSync(path.join(dizin, process.argv[2] + '.json'), JSON.stringify(sonuc, null, 1));
const once = process.argv[3] ? JSON.parse(fs.readFileSync(path.join(dizin, process.argv[3] + '.json'), 'utf8')) : null;
let t = 0;
for (const [s, l] of Object.entries(sonuc)) {
  const eski = new Map(); (once?.[s] || []).forEach(x => eski.set(x.tur + x.ad, Math.max(x.px, eski.get(x.tur + x.ad) || 0)));
  const yeni = once ? l.filter(x => !eski.has(x.tur + x.ad) || x.px > eski.get(x.tur + x.ad) + 2) : l;
  if (yeni.length) { t += yeni.length; console.log('## ' + s + ' ' + yeni.length); yeni.slice(0, once ? 12 : 0).forEach(x => console.log('  ' + x.tur + ' ' + x.px + 'px ' + x.ad)); }
}
console.log(once ? 'YENİ sorun' : 'sorun', t);
