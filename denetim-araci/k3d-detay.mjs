// Gerçek ekranlarda canlı 3D denetimi (İş 75). Kullanım: node denetim-araci/k3d-detay.mjs <yol> <secici> <cikti-oneki> [tıklama...]
import { baslat } from './ortak.mjs';
const [yol, sec, on, ...tik] = process.argv.slice(2);
const d = await baslat(); const a = await d.ac(yol, 1500); const s = a.sayfa;
for (const t of tik) { await s.click(t, { timeout: 4000 }).catch(() => console.log('tıklanamadı:', t)); await s.waitForTimeout(600); }
await s.waitForTimeout(6000);
const say = () => s.evaluate((q) => ({ tuval: document.querySelectorAll('canvas').length, kap: !!document.querySelector(q), kampos: window.WS_K3D ? 1 : 0 }), sec);
console.log('durum', JSON.stringify(await say()), 'hata:', a.hatalar.join(' | ') || 0);
await s.screenshot({ path: on + '_0.png' });
const kutu = await s.locator(sec + ' canvas').first().boundingBox().catch(() => null); console.log('kutu', JSON.stringify(kutu));
if (kutu) {
  const cx = kutu.x + kutu.width / 2, cy = kutu.y + kutu.height / 2;
  await s.mouse.move(cx, cy); await s.mouse.down(); await s.mouse.move(cx + 90, cy - 30, { steps: 12 }); await s.mouse.up(); await s.waitForTimeout(900);
  await s.screenshot({ path: on + '_1_dondu.png' });
  for (let i = 0; i < 14; i++) await s.mouse.wheel(0, -120); await s.waitForTimeout(1200);
  await s.screenshot({ path: on + '_2_yakin.png' });
  await s.mouse.dblclick(cx, cy); await s.waitForTimeout(1500);
  await s.screenshot({ path: on + '_3_sifir.png' });
}
console.log('hata:', a.hatalar.join(' | ') || 0);
await a.kapat(); await d.kapat();
