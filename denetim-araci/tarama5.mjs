// Telefon taraması (İş 74b): bütün sayfalar 5 görünür alanda, telefon taklidiyle (isMobile); sekmeler de gezilir.
// Kullanım: node denetim-araci/tarama5.mjs <cikti-adi> [sayfa ...]
import { baslat, sayfalar, KOK } from './ortak.mjs';
import fs from 'fs';
import path from 'path';

const ALAN = [[844, 390], [844, 340], [780, 360], [915, 412], [1743, 740]];
const olc = () => {
  const O = document.querySelector('#sahne,#scene,#oyun,#stage') || document.body, S = O.getBoundingClientRect(), sorun = [], metin = [];
  const kat = S.width / 844 || 1;
  if (S.left < -1 || S.top < -1 || S.right > innerWidth + 1 || S.bottom > innerHeight + 1) sorun.push({ tur: 'sahne ekran dışı', ad: O.id || 'body', px: Math.round(Math.max(-S.left, -S.top, S.right - innerWidth, S.bottom - innerHeight)) });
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
    /* ekran (görünür alan) dışı */
    if (Math.min(t.r, c.r) > innerWidth + 1 || Math.min(t.b, c.b) > innerHeight + 1 || Math.max(t.l, c.l) < -1 || Math.max(t.t, c.t) < -1) sorun.push({ tur: 'ekran dışı', ad, px: 0 });
    /* açılışta üstten kırpık: kaydırılmamış kutu yazının üstünü kesiyor */
    for (let p = e.parentElement; p && p !== O; p = p.parentElement) { const s = getComputedStyle(p); if (s.overflowY === 'visible') continue; const k = p.getBoundingClientRect(); if (p.scrollTop < 1 && k.top - t.t > 2 * kat) sorun.push({ tur: 'üstten kırpık', ad, px: Math.round((k.top - t.t) / kat) }); break; }
    /* üst çubuğun altında kalan yazı */
    { const o = document.elementFromPoint((t.l + t.r) / 2, Math.max(t.t, c.t) + 1); const bar = o && o.closest('[data-wsbar]'); if (bar && !bar.contains(e) && !e.closest('[data-wsbar],.ust,.top,.ubas')) sorun.push({ tur: 'çubuk altında', ad, px: 0 }); }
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

const d = await baslat();
const hepsi = process.argv.slice(3).length ? process.argv.slice(3) : [...sayfalar().map(s => s + '/'), 'index.html', 'komutan-3d.html'];
const sonuc = {};
async function tara(yol, [width, height]) {
  const baglam = await d.tarayici.newContext({ viewport: { width, height }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const s = await baglam.newPage(), l = [], hata = [];
  s.on('pageerror', e => hata.push(e.message));
  await s.goto(`${d.adres}/${yol}`, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await s.waitForTimeout(1500);
  await s.addStyleTag({ content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important}' });
  const ekle = async durum => (await s.evaluate(olc)).forEach(x => l.push({ ...x, durum }));
  await ekle('açılış');
  const SEK = '.tab,button.sek,.skm .btn';
  const n = Math.min(await s.locator(SEK).count(), 8);
  for (let i = 0; i < n; i++) {
    const b = s.locator(SEK).nth(i);
    if (!await b.isVisible().catch(() => false)) continue;
    const ad = (await b.innerText().catch(() => '')).trim().slice(0, 14);
    await b.click({ timeout: 1000 }).catch(() => {}); await s.waitForTimeout(300);
    await ekle('sekme ' + ad);
  }
  await baglam.close();
  return { l, hata };
}
for (const yol of hepsi) {
  const r = await Promise.all(ALAN.map(a => tara(yol, a)));
  const tek = new Map();
  r.forEach((x, i) => x.l.forEach(y => { const k = y.tur + '|' + y.ad; const v = tek.get(k) || { ...y, alan: new Set() }; v.alan.add(ALAN[i].join('x')); tek.set(k, v); }));
  sonuc[yol] = { sorun: [...tek.values()].map(v => ({ ...v, alan: [...v.alan] })), hata: [...new Set(r.flatMap(x => x.hata))] };
}
await d.kapat();
const dizin = path.join(KOK, 'denetim-araci', 'cikti'); fs.mkdirSync(dizin, { recursive: true });
fs.writeFileSync(path.join(dizin, process.argv[2] + '.json'), JSON.stringify(sonuc, null, 1));
let t = 0;
for (const [s, v] of Object.entries(sonuc)) {
  if (!v.sorun.length && !v.hata.length) continue;
  t += v.sorun.length;
  console.log('## ' + s + ' ' + v.sorun.length + (v.hata.length ? ' HATA ' + v.hata[0] : ''));
  v.sorun.slice(0, 7).forEach(x => console.log('  ' + x.tur + ' ' + x.px + ' [' + x.alan.length + '/5 ' + x.durum + '] ' + x.ad.slice(0, 110)));
}
console.log('sayfa', hepsi.length, 'sorun', t);
