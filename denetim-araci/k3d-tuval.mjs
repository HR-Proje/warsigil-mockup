// Sayfada kaç canlı tuval var? (İş 75: tek canlı 3D tuval). Kullanım: node denetim-araci/k3d-tuval.mjs <yol> [tıklama...]
import { baslat } from './ortak.mjs';
const [yol, ...tik] = process.argv.slice(2);
const d = await baslat(); const a = await d.ac(yol, 1500); const s = a.sayfa;
for (const t of tik) { await s.click(t, { timeout: 4000 }).catch(() => console.log('tıklanamadı:', t)); await s.waitForTimeout(600); }
await s.waitForTimeout(5000);
console.log(JSON.stringify(await s.evaluate(() => [...document.querySelectorAll('canvas')].map(c => ({ w: c.width, h: c.height, ata: c.parentElement && (c.parentElement.id || c.parentElement.className), gl: !!(c.getContext && (c.getContext('webgl2') || c.getContext('webgl'))) })))));
await a.kapat(); await d.kapat();
