// Denetim betiklerinin ortak parçası: yerel sunucu, tarayıcı, sayfa listesi, 844×390 açılış.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), http = require('http');

export const KOK = path.resolve(import.meta.dirname, '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.json': 'application/json', '.glb': 'model/gltf-binary' };

export const sayfalar = () => fs.readdirSync(KOK).filter(d => !['denetim', 'denetim-araci', 'assets'].includes(d) && fs.existsSync(path.join(KOK, d, 'index.html'))).sort();

export async function baslat(kok = KOK) {
  const sunucu = http.createServer((q, r) => {
    let p = path.join(kok, decodeURIComponent(new URL(q.url, 'http://x').pathname));
    if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
    if (!p.startsWith(kok) || !fs.existsSync(p)) { r.writeHead(404); return r.end(); }
    r.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(r);
  });
  await new Promise(ok => sunucu.listen(0, '127.0.0.1', ok));
  const adres = `http://127.0.0.1:${sunucu.address().port}`;
  const tarayici = await chromium.launch({ channel: 'msedge', headless: true, args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  return {
    adres, tarayici,
    async ac(yol, bekle = 1500) {
      const baglam = await tarayici.newContext({ viewport: { width: 844, height: 390 }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const sayfa = await baglam.newPage(); const hatalar = [];
      sayfa.on('pageerror', e => hatalar.push(e.message));
      await sayfa.goto(`${adres}/${yol}`, { waitUntil: 'networkidle', timeout: 45000 }).catch(e => hatalar.push('goto: ' + e.message.split('\n')[0]));
      await sayfa.waitForTimeout(bekle);
      return { sayfa, hatalar, kapat: () => baglam.close() };
    },
    async kapat() { await tarayici.close(); sunucu.close(); }
  };
}
