// Savaş HUD: Fatih canlı 3D Idle, Hasar klibi, Saldırı efekti (İş 75). Kullanım: node denetim-araci/k3d-savas.mjs <cikti-oneki>
import { baslat } from './ortak.mjs';
const [on = 'savas'] = process.argv.slice(2);
const d = await baslat(); const a = await d.ac('savas-hud/', 1500); const s = a.sayfa;
await s.waitForTimeout(5000);
await s.screenshot({ path: on + '_0_idle.png' });
await s.click('#hasar'); await s.waitForTimeout(350);
await s.screenshot({ path: on + '_1_hasar.png' });
await s.waitForTimeout(1500);
await s.click('#saldiri'); await s.waitForTimeout(230);
await s.screenshot({ path: on + '_2_saldiri.png' });
console.log(JSON.stringify(await s.evaluate(() => [...document.querySelectorAll('canvas')].map(c => ({ w: c.width, h: c.height, r: c.getBoundingClientRect().height })))), 'hata:', a.hatalar.join(' | ') || 0);
await a.kapat(); await d.kapat();
