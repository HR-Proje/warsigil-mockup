// Kapat (X) denetimi: her sayfa 844×390'da açılır; X'in kutusu, çizilen şeklin yeri ve dokunulabilirliği ölçülür.
// Kullanım: node denetim-araci/kapat.mjs [sayfa ...]      Çıktı: tablo + denetim-araci/cikti/<sayfa>.jpg ; hata varsa çıkış kodu 1
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');

const KOK = path.resolve(import.meta.dirname, '..');
const XSIZ = ['ana-ekran', 'avatar-rozetleri', 'haklar-listesi', 'yapi-yakinlasma', 'savas-hud'];
/* ana ekran üstünde pencere (popup.js): X ekranın değil pencerenin sağ üst köşesinde */
const PENCERE = ['takip-merkezi', 'gunluk-giris-oduller', 'promosyon-kodu'];
/* beklenen: kutu 44×44, sağ üst köşe (0/0); şekil fildişi #F4ECD8, merkezi (828, 16), ~13×13. Tek tanım: assets/tuval/kabuk.js */
const BEKLENEN = { sag: 0, ust: 0, g: 44, y: 44, mx: 828, my: 16 };
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json' };

const sunucu = http.createServer((q, r) => {
  let p = path.join(KOK, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!p.startsWith(KOK) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
  fs.createReadStream(p).pipe(r);
});
await new Promise(ok => sunucu.listen(0, '127.0.0.1', ok));
const ADRES = `http://127.0.0.1:${sunucu.address().port}`;

const sayfalar = process.argv.slice(2).length ? process.argv.slice(2)
  : fs.readdirSync(KOK).filter(d => !['denetim', 'denetim-araci', 'assets'].includes(d) && fs.existsSync(path.join(KOK, d, 'index.html'))).sort();
const cikti = path.join(KOK, 'denetim-araci', 'cikti');
fs.mkdirSync(cikti, { recursive: true });

/* görünür bütün X'ler (ortak sınıf ya da sayfaya özel yazılmış eskisi); tam ekran perde ve yazılı "Kapat" düğmeleri sayılmaz */
const bul = () => [...document.querySelectorAll('button,.ws-x,.xbtn,.xb,.x,.close')].filter(e => {
  const r = e.getBoundingClientRect(), s = getComputedStyle(e), yazi = (e.textContent || '').trim();
  if (!r.width || !r.height || s.visibility === 'hidden' || s.display === 'none') return false;
  for (let n = e; n; n = n.parentElement) if (+getComputedStyle(n).opacity === 0) return false;
  if (r.right <= 0 || r.bottom <= 0 || r.left >= innerWidth || r.top >= innerHeight) return false;
  if (r.width > 80 || r.height > 80) return false;
  return e.matches('.ws-x,.xbtn,.xb') || /^[×✕✖]$/.test(yazi) || (/^Kapat/.test(e.getAttribute('aria-label') || '') && !/[A-Za-zÇĞİÖŞÜçğıöşü]/.test(yazi));
}).map(e => {
  const r = e.getBoundingClientRect(), o = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
  /* pencere X'i: içinde durduğu pencerenin sağ üst köşesinden uzaklık (kenarlık hariç) */
  const p = e.offsetParent, q = p && p.getBoundingClientRect(), k = p && getComputedStyle(p);
  return { sag: +(innerWidth - r.right).toFixed(1), ust: +r.top.toFixed(1), g: +r.width.toFixed(1), y: +r.height.toFixed(1),
    pSag: p ? +(q.right - parseFloat(k.borderRightWidth) - r.right).toFixed(1) : null, pUst: p ? +(r.top - q.top - parseFloat(k.borderTopWidth)).toFixed(1) : null,
    ortak: e.classList.contains('ws-x'), ortulu: !(o === e || e.contains(o)) };
});
const koseMi = k => Math.abs(k.sag - BEKLENEN.sag) <= 1 && Math.abs(k.ust - BEKLENEN.ust) <= 1;

const tarayici = await chromium.launch({ channel: 'msedge', headless: true });
const satirlar = []; let hata = 0;
for (const s of sayfalar) {
  const baglam = await tarayici.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  const sayfa = await baglam.newPage(); const jsHata = [];
  sayfa.on('pageerror', e => jsHata.push(e.message));
  await sayfa.goto(`${ADRES}/${s}/`, { waitUntil: 'networkidle', timeout: 30000 });
  await sayfa.waitForTimeout(1500);
  await sayfa.addStyleTag({ content: '*,*::before,*::after{animation-play-state:paused!important;transition:none!important}' });
  const x = await sayfa.evaluate(bul);
  const tam = await sayfa.screenshot({ type: 'jpeg', quality: 80 });
  fs.writeFileSync(path.join(cikti, s + '.jpg'), tam);
  /* çizilen X: sağ üst 120×120 alanda fildişi piksellerden, düğme gizlenince kaybolanların kutusu */
  let cizim = null;
  if (x.some(k => koseMi(k) && !k.ortulu)) {
    const alan = { x: 724, y: 0, width: 120, height: 120 };
    const acik = await sayfa.screenshot({ clip: alan });
    await sayfa.addStyleTag({ content: 'button.ws-x::before,button.ws-x::after{visibility:hidden!important}' });
    const kapali = await sayfa.screenshot({ clip: alan });
    cizim = await sayfa.evaluate(async ([a, b]) => {
      const oku = async v => { const i = new Image(); i.src = 'data:image/png;base64,' + v; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
      const p = await oku(a), q = await oku(b); let l = 999, t = 999, r = -1, d = -1;
      for (let i = 0; i < p.length; i += 4) {
        const fildisi = Math.abs(p[i] - 244) < 40 && Math.abs(p[i + 1] - 236) < 40 && Math.abs(p[i + 2] - 216) < 40;
        const degisti = Math.abs(p[i] - q[i]) + Math.abs(p[i + 1] - q[i + 1]) + Math.abs(p[i + 2] - q[i + 2]) > 60;
        if (fildisi && degisti) { const px = (i / 4) % 120, py = Math.floor(i / 4 / 120); l = Math.min(l, px); r = Math.max(r, px); t = Math.min(t, py); d = Math.max(d, py); }
      }
      return r < 0 ? null : { mx: 724 + (l + r + 1) / 2, my: (t + d + 1) / 2, g: r - l + 1, y: d - t + 1 };
    }, [acik.toString('base64'), kapali.toString('base64')]);
  }
  satirlar.push({ s, x, cizim, jsHata });
  await baglam.close();
}
await tarayici.close(); sunucu.close();

/* kaynakta ortak bileşen dışında X kodu kalmamalı */
const kaynak = [...fs.readdirSync(KOK).filter(d => fs.existsSync(path.join(KOK, d, 'index.html')) && d !== 'denetim-araci').map(d => d + '/index.html'),
  ...fs.readdirSync(path.join(KOK, 'assets/tuval')).filter(f => /\.(js|css|html)$/.test(f)).map(f => 'assets/tuval/' + f)];
const kalinti = kaynak.filter(f => {
  const t = fs.readFileSync(path.join(KOK, f), 'utf8');
  return /\[aria-label=.?Kapat|xbtn|xmark|kapat\.js|class="(x|xb|close)"|class="ws-x"[^>]*style=/.test(t) || (f !== 'assets/tuval/kabuk.js' && /\.ws-x[^"{}<>]*\{/.test(t));
});

const yakin = (a, b, p = 1) => Math.abs(a - b) <= p;
console.log('sayfa | sayfa X: sağ/üst/g×y | çizim merkezi, boyu | pencere X (pencere köşesinden) | sonuç');
for (const { s, x, cizim, jsHata } of satirlar) {
  const neden = [];
  const sayfaX = x.find(k => koseMi(k) && !k.ortulu);
  const pencere = x.filter(k => !koseMi(k));
  if (XSIZ.includes(s)) { if (x.length) neden.push('X olmamalı'); }
  else if (PENCERE.includes(s)) { if (!pencere.some(k => !k.ortulu)) neden.push('pencerede açık X yok'); }
  else if (!sayfaX) neden.push(x.length ? 'sağ üst köşede açık X yok' : 'X yok');
  else {
    if (!yakin(sayfaX.g, BEKLENEN.g) || !yakin(sayfaX.y, BEKLENEN.y)) neden.push('kutu ölçüsü');
    if (!cizim) neden.push('X çizilmiyor');
    else if (!yakin(cizim.mx, BEKLENEN.mx) || !yakin(cizim.my, BEKLENEN.my) || !yakin(cizim.g, 13, 2) || !yakin(cizim.y, 13, 2)) neden.push('çizim yeri/boyu');
  }
  if (x.some(k => !k.ortak)) neden.push('ortak olmayan X');
  if (pencere.some(k => !yakin(k.pSag, 0) || !yakin(k.pUst, 0) || !yakin(k.g, 44) || !yakin(k.y, 44))) neden.push('pencere X yeri/ölçüsü');
  if (jsHata.length) neden.push('JS hatası: ' + jsHata[0].slice(0, 80));
  if (neden.length) hata++;
  console.log([s, sayfaX ? `${sayfaX.sag}/${sayfaX.ust}/${sayfaX.g}×${sayfaX.y}` : 'X yok', cizim ? `${cizim.mx},${cizim.my} ${cizim.g}×${cizim.y}` : '-',
    pencere.map(k => `${k.pSag}/${k.pUst}`).join(' ; ') || '-', neden.length ? 'HATA: ' + neden.join(', ') : 'tamam'].join(' | '));
}
if (kalinti.length) { hata++; console.log('Ortak bileşen dışında X kodu: ' + kalinti.join(', ')); }
console.log(`toplam ${satirlar.length} sayfa, hata ${hata}`);
process.exitCode = hata ? 1 : 0;
