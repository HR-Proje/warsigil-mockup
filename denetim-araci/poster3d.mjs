// Fatih 3D kart posteri (İş 75): komutan3d.js ile 400×600 (2:3) görüntü alır; Komutan Dizini kartında canlı 3D yerine gösterilir.
// Kullanım: node denetim-araci/poster3d.mjs <cikti.png>
import { baslat } from './ortak.mjs';
const [cikti = 'kart_fatih_3d.png'] = process.argv.slice(2);
const d = await baslat();
const baglam = await d.tarayici.newContext({ viewport: { width: 900, height: 700 }, deviceScaleFactor: 2 });
const s = await baglam.newPage(); const hatalar = []; s.on('pageerror', e => hatalar.push(e.message));
await s.goto(d.adres + '/komutan-3d.html', { waitUntil: 'networkidle', timeout: 45000 });
await s.waitForFunction(() => window.WS_3D && window.WS_3D.kamera, null, { timeout: 30000 });
await s.evaluate(async () => {
  window.WS_3D.kapat();
  document.body.innerHTML = '';
  const kap = document.createElement('div');
  kap.id = 'poster'; kap.style.cssText = 'position:fixed;left:0;top:0;width:400px;height:600px;background:radial-gradient(75% 60% at 50% 36%,#5a4636 0%,#2a1f19 55%,#120d0b 100%)';
  document.body.style.cssText = 'margin:0;background:#000'; document.body.appendChild(kap);
  const k = window.WS_K3D.ac(kap, { mod: 'sabit', bak: false, piksel: 2 });
  await k.hazir;
  k.kamera.position.set(0, 0.42, 2.7); k.kamera.lookAt(0, 0.42, 0);
  window.__k = k;
});
await s.waitForTimeout(1500);
await s.locator('#poster').screenshot({ path: cikti });
console.log('hata:', hatalar.join(' | ') || 0);
await baglam.close(); await d.kapat();
