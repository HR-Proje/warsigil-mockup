// Tek ekran görüntüsü (844×390). Kullanım: node denetim-araci/ekran.mjs <yol> <cikti.png> [tıklama...]
// Tıklama: "text=Yazı" ya da CSS seçici; sırayla tıklanır. Çıktı yoluna PNG yazar; konsola sayfa hataları.
import { baslat } from './ortak.mjs';
const [yol, cikti, ...tik] = process.argv.slice(2);
const d = await baslat(); const a = await d.ac(yol, 2200);
for (const t of tik) { await a.sayfa.click(t, { timeout: 4000 }).catch(e => console.log('tıklanamadı:', t)); await a.sayfa.waitForTimeout(500); }
await a.sayfa.screenshot({ path: cikti });
console.log('hata:', a.hatalar.length ? a.hatalar.join(' | ') : 0);
await a.kapat(); await d.kapat();
