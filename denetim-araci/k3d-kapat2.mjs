// Dispose denetimi 2: komutan detayında başka komutan seçilince canlı tuval kapanır; Fatih'e dönünce yeniden açılır.
import { baslat } from './ortak.mjs';
const d = await baslat(); const a = await d.ac('komutan-detayi/', 1500); const s = a.sayfa;
const say = () => s.evaluate(() => ({ canvas: document.querySelectorAll('canvas').length, aktif: !!window.WS_K3D.aktif() }));
await s.waitForTimeout(5000); console.log('fatih', JSON.stringify(await say()));
await s.click('button[aria-label="Cengiz Han"]'); await s.waitForTimeout(1500); console.log('cengiz', JSON.stringify(await say()));
await s.click('button[aria-label="Fatih Sultan Mehmet"]'); await s.waitForTimeout(4000); console.log('fatih2', JSON.stringify(await say()), 'hata:', a.hatalar.join(' | ') || 0);
await a.kapat(); await d.kapat();
