# warsigil-mockup

Warsigil arayüz taslakları (HTML). Yayın: https://hr-proje.github.io/warsigil-mockup/

- Her ekran kendi klasöründe tek dosyadır: `<ekran-adi>/index.html` (844×390 yatay telefon ölçeği, dokunmatik).
- Kök `index.html` ekran listesidir; yeni ekran oraya bir satırla eklenir.
- Ortak görseller `assets/` altındadır; taslaklar `../assets/<dosya>.png` ile kullanır.
- Düzen referans ekrandan, görünüş Warsigil'in arayüz kurallarından gelir (oyun reposunda `Docs/GDD/Arayuz_Tasarimi.md`). Onaylanan taslak Unity'ye aktarılır.

## Eski ekran stili (2026-12-01)
- Yeni sayfalar eski 12 ekranın stilinde yazılır: `<link rel="stylesheet" href="../assets/tuval/eski-stil.css">` ve `<script src="../assets/tuval/kabuk.js"></script>`; iskelet `#alan > #sahne > #oyun.ws` (844×390, oran korunarak ölçeklenir) ve `#dondur` (dik tutuşta "Telefonu yatay çevir"). Örnek: `kadro-hazirlik/`, `hikaye/`.
- Üst çubuk, para hapları, kapatma X, düğme ailesi (`b-gold`, `b-crim`, `b-ghost`), salon arka planları (`assets/tuval/img/*.webp`, 1536×710), komutan portreleri (2:3) ve Grup 22 simgeleri (`assets/ikon/`) eldeki görsellerdir.
- Kaydırılan listede görsellere `-webkit-user-drag:none` gerekir (stil dosyasında var); yoksa tarayıcı sürüklemeyi iptal eder.
- Kapat (X) tek bileşendir (2026-12-02): `<button class="ws-x" aria-label="Kapat">`, tanımı yalnız `assets/tuval/kabuk.js` içinde. Sağ üst köşe (844×390'da 800,0), 44×44, fildişi #F4ECD8 2 px, zemin ve daire yok, şekil merkezi sağdan ve üstten 16 px; pencerelerde pencerenin sağ üst köşesi. Sayfaya özel X kodu yazılmaz. Doğrulama: `node denetim-araci/kapat.mjs`. `← Liste` yalnız küçük bağlantıdır.
- Ortak veri: `assets/tuval/ornek-veri.js` (Madalya, Arena ve Sezon Jetonu, boşta birikim), `hikaye-veri.js`, `komutan-veri.js`; ortak yardımcılar `yardimci.js`. Oyun görsellerinin kopyaları `assets/oyun/`.
