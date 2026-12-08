// İş 74b: görsel konan yuvaları ilgili duruma getirip 844×340'ta görüntü alır ve kırık görseli/hatayı yazar.
import { baslat } from './ortak.mjs';
const cikti = process.argv[2], tik = s => `(()=>{const l=[...document.querySelectorAll('button,[data-e],[data-s],[data-k],[data-civ]')];${s}})()`;
const D = [
  ['profil', 'profil/'], ['rozet', 'profil/', ["[...document.querySelectorAll('button')].find(x=>/Rozet/i.test(x.textContent))?.click()"]],
  ['takip', 'takip-merkezi/'], ['takip-b', 'takip-merkezi/', ["document.querySelector('[data-iz=\"b\"]').click()"]], ['takip-y', 'takip-merkezi/', ["document.querySelector('[data-iz=\"y\"]').click()"]],
  ['teklif', 'sinirli-teklif/'], ['ana', 'ana-ekran/'],
  ['rehber', 'bilgi-rehber/', ["[...document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith('Eşyalar'))?.click()"]],
  ['dukkan', 'dukkan/'], ['dukkan-gel', 'dukkan/', ["document.querySelector('[data-b=\"gelisim\"]').click()"]],
  ['dukkan-para', 'dukkan/', ["[...document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith('Para'))?.click()"]],
  ['dukkan-gunluk', 'dukkan/', ["[...document.querySelectorAll('button')].find(x=>x.textContent.trim().startsWith('Günlük'))?.click()"]],
  ['cagri', 'cagri-otagi/'], ['gorevler', 'gorevler/', ["document.querySelector('[data-s=\"sezon\"]').click()"]],
  ['kostum', 'komutan-dizini/', ["document.querySelector('[data-civ=\"Türk\"]').click()", "[...document.querySelectorAll('[data-k]')].find(x=>x.dataset.ad.startsWith('Kanuni')).click()", "[...document.querySelectorAll('button')].find(x=>x.textContent.trim()==='Kostümler').click()"]],
  ['zhuge', 'komutan-dizini/', ["document.querySelector('[data-civ=\"Çin\"]').click()", "[...document.querySelectorAll('[data-k]')].find(x=>x.dataset.ad.startsWith('Zhuge')).click()"]],
  ['dizin', 'komutan-dizini/'], ['hikaye', 'hikaye/'],
];
const secili = process.argv.slice(3), d = await baslat();
for (const [ad, yol, adim = []] of D) {
  if (secili.length && !secili.includes(ad)) continue;
  const a = await d.ac(yol, 1800); await a.sayfa.setViewportSize({ width: 844, height: 340 });
  for (const j of adim) { await a.sayfa.evaluate(j).catch(e => a.hatalar.push('adım: ' + e.message.split('\n')[0])); await a.sayfa.waitForTimeout(600); }
  await a.sayfa.waitForTimeout(600);
  const kirik = await a.sayfa.evaluate(() => [...document.images].filter(i => i.getAttribute('src') && i.complete && !i.naturalWidth).map(i => i.getAttribute('src')));
  await a.sayfa.screenshot({ path: `${cikti}/k_${ad}.png` });
  if (a.hatalar.length || kirik.length) console.log(ad, a.hatalar.join(' | ').slice(0, 200), kirik.slice(0, 5).join(' '));
  await a.kapat();
}
await d.kapat(); console.log('bitti');
