// Bak aralığı: dokunulmadan klip geçişlerinin zamanı (İş 75).
import { baslat } from './ortak.mjs';
const d = await baslat(); const a = await d.ac('komutan-3d.html', 500); const s = a.sayfa;
await s.waitForFunction(() => window.WS_3D && window.WS_3D.durum && window.WS_3D.durum().klip === 'Idle', null, { timeout: 30000 });
const t0 = Date.now(); let son = '';
while (Date.now() - t0 < 36000) { const k = await s.evaluate(() => window.WS_3D.durum().klip); if (k !== son) { console.log(((Date.now() - t0) / 1000).toFixed(1) + ' sn → ' + k); son = k; } await s.waitForTimeout(200); }
await a.kapat(); await d.kapat();
