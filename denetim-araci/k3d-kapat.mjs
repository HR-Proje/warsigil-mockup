// Dispose denetimi (İş 75): detay açılır, kapatılır; canlı tuval kalmamalı. Kullanım: node denetim-araci/k3d-kapat.mjs
import { baslat } from './ortak.mjs';
const d = await baslat(); const a = await d.ac('ana-ekran/', 1500); const s = a.sayfa;
const say = () => s.evaluate(() => ({ canvas: document.querySelectorAll('canvas').length, aktif: window.WS_K3D ? !!window.WS_K3D.aktif() : 'modul-yok' }));
await s.click('div.ml:text-is("Komutanlar")'); await s.waitForTimeout(5000);
console.log('detayda', JSON.stringify(await say()));
await s.click('[aria-label="Kapat"], .kdx, .xk', { timeout: 3000 }).catch(() => {});
await s.mouse.click(828, 16); await s.waitForTimeout(2500);
await s.waitForLoadState('load'); await s.waitForTimeout(1500); console.log('kapatinca', JSON.stringify(await say()), 'hata:', a.hatalar.join(' | ') || 0);
await a.kapat(); await d.kapat();
