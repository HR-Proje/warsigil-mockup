// komutan-3d.html: yükleme, orbit, zoom, çift dokunuş, klipler (İş 75). Kullanım: node denetim-araci/k3d-dene.mjs <sayfa> <cikti-oneki>
import { baslat } from './ortak.mjs';
const [yol = 'komutan-3d.html', on = 'k3d'] = process.argv.slice(2);
const d = await baslat(); const a = await d.ac(yol, 6000); const s = a.sayfa;
const dur = () => s.evaluate(() => window.WS_3D && window.WS_3D.durum());
console.log('hata:', a.hatalar.join(' | ') || 0);
console.log('ilk', JSON.stringify(await dur()));
await s.screenshot({ path: on + '_0_ilk.png' });
// sürükleme: yatay
await s.mouse.move(380, 200); await s.mouse.down(); await s.mouse.move(520, 200, { steps: 12 }); await s.mouse.up(); await s.waitForTimeout(900);
console.log('yatay', JSON.stringify(await dur()));
await s.screenshot({ path: on + '_1_yatay.png' });
// dikey: yukarıdan bak
await s.mouse.move(380, 200); await s.mouse.down(); await s.mouse.move(380, 300, { steps: 12 }); await s.mouse.up(); await s.waitForTimeout(900);
console.log('dikey', JSON.stringify(await dur()));
await s.screenshot({ path: on + '_2_dikey.png' });
// zoom (tekerlek)
await s.mouse.move(380, 200); for (let i = 0; i < 12; i++) await s.mouse.wheel(0, -120); await s.waitForTimeout(1200);
console.log('yakin', JSON.stringify(await dur()));
await s.screenshot({ path: on + '_3_yakin.png' });
for (let i = 0; i < 25; i++) await s.mouse.wheel(0, 120); await s.waitForTimeout(1200);
console.log('uzak', JSON.stringify(await dur()));
// çift tık: sıfırla
await s.mouse.dblclick(380, 200); await s.waitForTimeout(1500);
console.log('sifir', JSON.stringify(await dur()));
await s.screenshot({ path: on + '_4_sifir.png' });
await s.click('text=Hasar'); await s.waitForTimeout(300);
console.log('hasar', JSON.stringify(await dur()));
await s.waitForTimeout(2200); console.log('hasar sonrasi', JSON.stringify(await dur()));
await s.click('text=Saldırı'); await s.waitForTimeout(220);
await s.screenshot({ path: on + '_5_saldiri.png' });
console.log('hata:', a.hatalar.join(' | ') || 0);
await a.kapat(); await d.kapat();
