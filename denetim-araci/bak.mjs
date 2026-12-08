// Tek sayfayı verilen görünür alanda açıp görüntü alır: node denetim-araci/bak.mjs <yol> <GxY> <cikti.png> [js]
import { baslat } from './ortak.mjs';
const [yol, boy, cikti, js] = process.argv.slice(2), [width, height] = boy.split('x').map(Number);
const d = await baslat(), a = await d.ac(yol, 2200);
await a.sayfa.setViewportSize({ width, height }); await a.sayfa.waitForTimeout(500);
if (js) { const r = await a.sayfa.evaluate(js); if (r !== undefined) console.log(JSON.stringify(r)); await a.sayfa.waitForTimeout(700); }
await a.sayfa.screenshot({ path: cikti }); if (a.hatalar.length) console.log('HATA', a.hatalar.join(' | '));
await d.kapat();
