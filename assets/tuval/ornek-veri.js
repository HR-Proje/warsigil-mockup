/* Bütün sayfaların ortak örnek verisi. Değer yalnız burada değişir. */
window.WS_ORNEK = {
  altin: 4950000,
  zumrut: 1260,
  madalya: 412,
  arena: 2400,
  sezon: 160,
  /* Envanter (örnek; Kışla ile aynı) */
  kitap: { kucuk: 46, orta: 12, buyuk: 5 },
  fmat: { altin: 3, imparator: 1 },
  destek: 1,
  /* Hikâye Birikim (GDD 12 Bölüm 5, taslak oranlar): sahne başına saatte ~15 Altın, ~0,5 Zümrüt; günde en çok 5 Madalya; üst sınır 10 saat. */
  birikimVeri: { sahne: 18, altinSaat: 15, zumrutSaat: 0.5, madalyaGun: 5, ust: 10, saat: 6.4 },
  /* Toplanmamış birikim. Topla'dan sonra süre gerçek saatle yeniden dolar (yalnız bu tarayıcıda). */
  birikim: function () {
    var b = this.birikimVeri, t = 0;
    try { t = +localStorage.getItem('ws_birikim') || 0; } catch (e) {}
    var saat = t ? Math.min(b.ust, (Date.now() - t) / 36e5) : b.saat;
    return { saat: saat, altin: Math.floor(saat * b.sahne * b.altinSaat), zumrut: Math.floor(saat * b.sahne * b.zumrutSaat), madalya: Math.floor(saat / 24 * b.madalyaGun) };
  },
  topla: function () {
    var r = this.birikim();
    try { localStorage.setItem('ws_birikim', String(Date.now())); } catch (e) {}
    return r;
  },
  /* kırmızı nokta: en az 1 saatlik birikim varsa */
  birikimVar: function () { return this.birikim().saat >= 1; },
  /* Çağrı Otağı'nda açılmayı bekleyen paketler (örnek) ve Sezon Komutan Paketi'nin açılış sayacı (Kilometre Taşı Görevi) */
  otag: { normal: 3, altinp: 1, gumus: 12 },
  kilometre: 7,
  /* Sezon Bileti (örnek) */
  bilet: { sv: 42, puan: 37, gun: 12 },
  /* Medeniyetler detayı (İş 75b): komutan-taban.js'te olmayan taban değerleri [Can, Saldırı, Savunma], F0 · Sv 1 (GDD 06, 07).
     Kanuni Sultan Süleyman ve Themistokles'in GDD'de stat değeri yok: "—" kalır. */
  tabanEk: {
    'Kılıç Arslan': [1000, 144, 80], 'Demir Duvar': [1250, 78, 125], 'Siper Muhafızı': [1150, 82, 115], 'Azimli Er': [1400, 70, 135],
    'Keskin Nişancı': [700, 140, 55], 'Alev Okçusu': [720, 128, 58], 'Zırh Delen': [730, 132, 60], 'Hızlı Kılıç': [820, 118, 65],
    'Gölge Süvari': [800, 122, 62], 'Kasırga Atlısı': [850, 116, 68]
  },
  /* Ekipmansız ikincil statlar: Kritik Hasar tabanı ×1,5 (GDD 02 Savaş Motoru); diğer üçü yalnız ekipman/yetenekten gelir (GDD 02).
     Kritik Şans için GDD'de taban değer yok. */
  ikincil: { kritikHasar: '×1,5', ofke: '%0', azaltma: '%0', zirhKirma: '%0' }
};

/* Çağrı Otağı stoğu (Bekleyen_Sistemler Bölüm 2): alınan paket açılmaz, stoğa girer; kısa bildirim + "Otağa Git". Yalnız bu tarayıcıda saklanır. */
(function () {
  var AD = { normal: 'Normal Paket', elite: 'Elite İmparator Paketi', altinp: 'Altın Komutan Paketi', gumus: 'Gümüş Paket', sezon: 'Sezon Komutan Paketi', medeniyet: 'Medeniyet Elite Paketi', sinif: 'Sınıf Elite Paketi', komutanh: 'Günlük Komutan Hediyesi', haftalik: 'Haftalık Ücretsiz Paket', gizemli: 'Gizemli Paket' };
  var bellek = {}, zaman = 0;
  function oku(a, bos) { try { var s = localStorage.getItem(a); if (s !== null) return JSON.parse(s); } catch (e) {} return a in bellek ? bellek[a] : bos; }
  function yaz(a, v) { bellek[a] = v; try { localStorage.setItem(a, JSON.stringify(v)); } catch (e) {} }
  function stoklar() { return Object.assign({}, window.WS_ORNEK.otag, oku('ws_otag', {})); }
  var O = window.WS_OTAG = {
    AD: AD,
    stok: function (k) { return stoklar()[k] || 0; },
    toplam: function () { var s = stoklar(); return Object.keys(AD).reduce(function (t, k) { return t + (s[k] || 0); }, 0); },
    degis: function (k, n) { var s = stoklar(); s[k] = Math.max(0, (s[k] || 0) + n); yaz('ws_otag', s); },
    ekle: function (k, n) { O.degis(k, n); O.bildir(n + ' × ' + AD[k] + ' Çağrı Otağı’na eklendi'); },
    acilan: function () { return oku('ws_km', window.WS_ORNEK.kilometre); },
    acildi: function (n) { yaz('ws_km', O.acilan() + n); },
    /* Kilometre Taşı Görevi eşikleri: 5, sonra her 10 (GDD 03) */
    esik: function () { var n = O.acilan(), e = 5; while (e <= n) e += 10; return e; },
    bildir: function (m) {
      var sahne = document.getElementById('sahne') || document.getElementById('scene'), b = document.getElementById('otagB');
      if (!b) {
        var st = document.createElement('style');
        st.textContent = '#otagB{position:absolute;left:50%;bottom:6px;transform:translateX(-50%);z-index:60;height:44px;display:flex;align-items:center;gap:12px;padding:0 6px 0 18px;border-radius:999px;background:rgba(4,7,16,.97);box-shadow:inset 0 0 0 1px #C9A04E,0 6px 16px rgba(0,0,0,.6);font:700 var(--y-govde) "Barlow Semi Condensed",system-ui,sans-serif;color:#F4ECD8;white-space:nowrap}#otagB a{position:relative;height:32px;padding:0 16px;border-radius:999px;background:linear-gradient(180deg,#FFE9AE,#F0C25A 46%,#B98222);box-shadow:inset 0 0 0 1px #EAD29A;color:#2A1D06;font-weight:800;line-height:32px;text-decoration:none}#otagB a::after{content:"";position:absolute;left:0;right:0;top:-6px;bottom:-6px}';
        document.head.appendChild(st);
        b = document.createElement('div'); b.id = 'otagB'; b.innerHTML = '<span></span><a href="../cagri-otagi/">Otağa Git</a>'; sahne.appendChild(b);
      }
      b.firstChild.textContent = m; b.style.display = 'flex';
      clearTimeout(zaman); zaman = setTimeout(function () { b.style.display = 'none'; }, 4000);
    }
  };
})();

/* Eşya tanımı tablosu (GDD 03 "Eşya Bilgi Kartı"): Eşya Bilgi Kartı ve Rehber aynı tabloyu okur. Eşya metni yalnız burada durur.
   c: kategori. img yoksa yuva "Görsel gerekli". adet: envanter (otag: Çağrı Otağı stoğu). nc: nereden çıkar [metin, sayfa, şansla]. nk: nerede kullanılır. eksik: veri gerekli.
   Kaynaklar: GDD 03, 04, 11, 12, 24. Sayfa yolu '../' ekranına göredir. */
(function () {
  var I = '../assets/ikon/', O = '../assets/oyun/', W = window.WS_ORNEK;
  var GOREV = '../gorev-modu/', GUNLUK = '../gorevler/?sekme=gunluk', BASARIM = '../gorevler/?sekme=basarimlar', ILERLEME = '../vazifeler-basarimlar/?v=64',
    ARENA = '../arena/?v=64', HIKAYE = '../hikaye/?v=65', KULE = '../medeniyet-kulesi/?v=64', MEYDAN = '../meydan-okuma/?v=64', KUSATMA = '../kusatma/', BILET = '../sezon-bileti/?v=64',
    GIRIS = '../gunluk-giris-oduller/?v=64&sekme=gunluk', SVODUL = '../gunluk-giris-oduller/?v=64&sekme=seviye', ETKINLIK = '../etkinlikler/', POSTA = '../posta/', DAVET = '../davet-promosyon/',
    DUKKAN = '../dukkan/', PAZAR = '../pazar/?v=64', SEZOND = '../pazar/?sekme=sezon', ARENAM = '../pazar/?sekme=arena', CEPHANE = '../pazar/?sekme=cephanelik',
    OTAG = '../cagri-otagi/', KISLA = '../kisla/', DETAY = '../komutan-detayi/', TECHIZAT = '../techizat-depo/', SANCAK = '../sancak-salonu/', OCAK = '../zumrut-ocagi/', TEKLIF = '../sinirli-teklif/', ROZET = '../avatar-rozetleri/';
  var sayi = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); };
  window.WS_ESYA = [
    { c: 'para', n: 'Altın', img: I + 'Cur_Altin.png', adet: sayi(W.altin), ac: 'Yükseltme, yetenek ve pazar harcamalarının ana parası.',
      nc: [['Görev Modu seferleri', GOREV], ['Arena · Zafer Zinciri', ARENA], ['Hikâye sahneleri ve Birikim', HIKAYE], ['Medeniyet Kulesi katları', KULE], ['Meydan Okuma kule ödülleri', MEYDAN], ['Kuşatma hasar sandıkları', KUSATMA], ['Sezon Bileti', BILET], ['Günlük Giriş', GIRIS], ['Komutan Seviyesi ödülleri', SVODUL], ['Fetih Yarışı', ETKINLIK], ['Günlük Teklifler (Zümrütle de alınır)', DUKKAN], ['Sezon Dükkânı sandıkları', SEZOND]],
      nk: [['Ekipman yükseltme', TECHIZAT], ['Yetenek geliştirme', DETAY], ['Medeniyet Kartı geliştirme', SANCAK], ['Gümüş Paket', OTAG], ['Pazar rafı ve yuva açma', PAZAR], ['Ek Kule savaş hakkı ve Hikâye atlama', KULE]] },
    { c: 'para', n: 'Zümrüt', img: I + 'Cur_Zumrut.png', adet: sayi(W.zumrut), ac: 'Premium para; paket açar, süre ve hak satın alır.',
      nc: [['Görev Modu seferleri', GOREV], ['Günlük görevler', GUNLUK], ['Başarımlar', BASARIM], ['Arena haftalık ödülü', ARENA], ['Hikâye Bölüm Finali ve Birikim', HIKAYE], ['Medeniyet Kulesi ödül havuzu', KULE, 1], ['Meydan Okuma ödül havuzu', MEYDAN, 1], ['Günlük Giriş', GIRIS], ['Sezon Bileti', BILET], ['Etkinlikler', ETKINLIK], ['Zümrüt Ocağı', OCAK], ['Posta hediyeleri', POSTA], ['Reklam izleme ve satın alma', DUKKAN]],
      nk: [['Komutan paketleri', OTAG], ['Karakter Enerjisi doldurma', KISLA], ['Kule savaş hakkı ve atlama', KULE], ['Pazar yenileme ve yuva açma', PAZAR], ['Sezon Bileti seviye atlama', BILET], ['Tecrübe Desteği ve Altın', DUKKAN], ['Zümrüt Ocağı', OCAK]] },
    { c: 'para', n: 'Madalya', img: I + 'Cur_Madalya.png', adet: sayi(W.madalya), ac: 'Ekipmanın tek parası; parça alır ve rengini dönüştürür.',
      nc: [['Günlük görevler', GUNLUK], ['Görev Modu (4, 8, 24 saat)', GOREV], ['Medeniyet Kulesi katları', KULE], ['Kuşatma hasar sandıkları', KUSATMA], ['Arena görevi ve lig ödülü', ARENA], ['Meydan Okuma', MEYDAN], ['Fetih Yarışı', ETKINLIK], ['Sezon Bileti', BILET], ['Hikâye Birikim ve büyük sandıklar', HIKAYE], ['Günlük Giriş', GIRIS], ['Ekipman eritme (yarısı geri)', TECHIZAT]],
      nk: [['Cephanelik: ekipman parçası', CEPHANE], ['Ekipman rengini dönüştürme', TECHIZAT]] },
    { c: 'para', n: 'Arena Jetonu', img: I + 'Cur_ArenaJetonu.png', adet: sayi(W.arena), ac: 'Arena Mağazası’nda komutan alınan jeton.',
      nc: [['Haftalık lig ödülü', ARENA], ['Lige ilk terfi bonusu', ARENA], ['Günlük Arena görevi', GUNLUK]],
      nk: [['Arena Mağazası: komutanlar', ARENAM]] },
    { c: 'para', n: 'Sezon Jetonu', img: I + 'Cur_SezonJetonu.png', adet: sayi(W.sezon), ac: 'Sezon Dükkânı’nda harcanan, sezonlar arası biriken jeton.',
      nc: [['Sezon Bileti seviyeleri', BILET], ['Meydan Okuma · Kule 5 ilk tamamlama', MEYDAN], ['Medeniyet Kulesi boss katları', KULE], ['Davet Programı', DAVET], ['Jeton paketi (gerçek para)', DUKKAN]],
      nk: [['Sezon Komutan Paketi', SEZOND], ['Geliştirme Rafı', SEZOND], ['Sefer Sandığı ve Sezon Hazinesi', SEZOND]] },
    { c: 'materyal', n: 'Sefer Mühürü', img: I + 'Icon_SeferMuhuru.png', dosya: 'Icon_SeferMuhuru', adet: '3 mühür · Sv 1', ac: 'Görev Modu’nun üç koleksiyon kartı; bütün seferlere etki eder.',
      nc: [['Görev Modu ganimeti', GOREV, 1]],
      nk: [['Görev Modu: süre, ganimet şansı, sabit ödül', GOREV]] },
    { c: 'materyal', n: 'Altın Tier F-Materyali', img: I + 'Item_FMateryal_Altin.png', adet: sayi(W.fmat.altin), ac: 'Altın komutanların F seviyesini ilerletir.',
      nc: [['Görev Modu · 24 saatlik sefer', GOREV, 1], ['Meydan Okuma kuleleri', MEYDAN], ['Sezon Bileti', BILET], ['Geliştirme Rafı ve sandıklar', SEZOND], ['Etkinlik Giriş Ödülü', ETKINLIK], ['Davet Programı', DAVET], ['Günlük Giriş · Zhuge Liang F10 sonrası: gün 330+ ve 271+ tekrarında 1', GIRIS]],
      nk: [['Kışla: Altın komutanda F yükseltme', KISLA]] },
    { c: 'materyal', n: 'İmparator Tier F-Materyali', img: I + 'Item_FMateryal_Imparator.png', adet: sayi(W.fmat.imparator), ac: 'İmparator komutanların F seviyesini ilerletir.',
      nc: [['Sezon Bileti · Premium yol', BILET], ['Geliştirme Rafı ve Sezon Hazinesi', SEZOND], ['Meydan Okuma · Kadim Kule 5 (İmparator haftası)', MEYDAN]],
      nk: [['Kışla: İmparator komutanda F yükseltme', KISLA]] },
    { c: 'kitap', n: 'Küçük Tecrübe Kitabı', img: I + 'Item_KucukKitap.png', adet: sayi(W.kitap.kucuk), ac: 'Bir komutana 500 tecrübe verir.',
      nc: [['Görev Modu (1 ve 4 saat)', GOREV], ['Arena · Zafer Zinciri', ARENA], ['Medeniyet Kulesi ödül havuzu', KULE, 1], ['Pazar rafı', PAZAR, 1], ['Geliştirme Rafı ve Sefer Sandığı', SEZOND], ['Davet Programı', DAVET]],
      nk: [['Kışla: komutan seviyesi atlatma', KISLA]] },
    { c: 'kitap', n: 'Orta Tecrübe Kitabı', img: I + 'Item_OrtaKitap.png', adet: sayi(W.kitap.orta), ac: 'Bir komutana 2.000 tecrübe verir.',
      nc: [['Görev Modu (8 saat)', GOREV], ['Medeniyet Kulesi ödül havuzu', KULE, 1], ['Pazar rafı', PAZAR, 1], ['Geliştirme Rafı ve Sezon Hazinesi', SEZOND], ['Etkinlik Giriş Ödülü', ETKINLIK], ['Davet Programı', DAVET]],
      nk: [['Kışla: komutan seviyesi atlatma', KISLA]] },
    { c: 'kitap', n: 'Büyük Tecrübe Kitabı', img: I + 'Item_BuyukKitap.png', adet: sayi(W.kitap.buyuk), ac: 'Bir komutana 8.000 tecrübe verir.',
      nc: [['Görev Modu (24 saat)', GOREV], ['Pazar rafı', PAZAR, 1], ['Geliştirme Rafı', SEZOND], ['Sınırlı Teklifler', TEKLIF], ['Davet Programı', DAVET]],
      nk: [['Kışla: komutan seviyesi atlatma', KISLA]] },
    { c: 'kitap', n: 'Tecrübe Desteği', img: I + 'Icon_TecrubeDestegi.png', dosya: 'Icon_TecrubeDestegi', adet: sayi(W.destek), ac: 'Süresi boyunca savaştan gelen komutan tecrübesini ikiye katlar.',
      nc: [['Dükkân · Özel Teklifler', DUKKAN], ['Komutan Seviyesi 3, 6 ve 9', SVODUL], ['Sezon Bileti 8. seviye', BILET], ['İlerleme Vazifeleri', ILERLEME]],
      nk: [['Ana ekran rozetinden kullanılır', ROZET]] },
    { c: 'paket', n: 'Normal Paket', img: O + 'paket_NormalPaket.webp', otag: 'normal', ac: 'Gümüş, Altın ya da İmparator komutan veren Zümrüt paketi.',
      nc: [['Dükkân · 100 Zümrüt', DUKKAN]], nk: [['Çağrı Otağı’nda açılır', OTAG]] },
    { c: 'paket', n: 'Elite İmparator Paketi', img: O + 'paket_EliteImparatorPaketi.webp', otag: 'elite', ac: 'İmparator şansı %10 olan paket; 50 çekilişte bir İmparator garantidir.',
      nc: [['Dükkân · 300 Zümrüt', DUKKAN]], nk: [['Çağrı Otağı’nda açılır', OTAG]] },
    { c: 'paket', n: 'Altın Komutan Paketi', img: O + 'paket_GoldKarakterPaketi.webp', otag: 'altinp', ac: 'Garanti bir Altın komutan verir.',
      nc: [['Dükkân · 150 Zümrüt, haftada 1', DUKKAN], ['Meydan Okuma · Kadim Kule 3', MEYDAN], ['Davet Programı', DAVET], ['Sınırlı Teklifler', TEKLIF]], nk: [['Çağrı Otağı’nda açılır', OTAG]] },
    { c: 'paket', n: 'Gümüş Paket', img: O + 'paket_GumusPaket.webp', otag: 'gumus', ac: 'Bronz ya da Gümüş komutan veren Altın paketi.',
      nc: [['Dükkân · 20.000 Altın', DUKKAN], ['Meydan Okuma · Kule 4', MEYDAN], ['Etkinlik Giriş Ödülü', ETKINLIK], ['Komutan Seviyesi ödülleri', SVODUL], ['Günlük Teklifler (dönen teklif)', DUKKAN], ['Davet Programı', DAVET]], nk: [['Çağrı Otağı’nda açılır', OTAG]] },
    { c: 'paket', n: 'Sezon Komutan Paketi', img: O + 'paket_SezonKarakterPaketi.webp', otag: 'sezon', ac: 'Sezonun İmparator komutanını da verebilen sezon paketi.',
      nc: [['Sezon Dükkânı · 15 Sezon Jetonu', SEZOND]], nk: [['Açılış sayacı sezon komutanının kopyasını getirir', OTAG]] },
    { c: 'paket', n: 'Mühürlü Komutan', img: I + 'Item_MuhurluKomutan.png', adet: '0', ac: 'Satın alınınca açılır; Gümüş (%85) ya da Altın (%15) komutan çıkar.',
      nc: [['Pazar rafı · 90.000 Altın', PAZAR, 1]], nk: [['Alındığı anda Pazar’da açılır', PAZAR]] },
    { c: 'paket', n: 'Haftalık Sefer Sandığı', img: I + 'Icon_SeferSandigi.png', dosya: 'Icon_SeferSandigi', adet: '0', ac: '1 Altın komutan, 1 Altın Tier F-Materyali, 10 Küçük Kitap ve 100.000 Altın verir.',
      nc: [['Sezon Dükkânı · 60 Sezon Jetonu, haftada 1', SEZOND]], nk: [['Satın alınınca açılır', SEZOND]] },
    { c: 'paket', n: 'Sezon Hazinesi', img: I + 'Icon_SezonHazinesi.png', dosya: 'Icon_SezonHazinesi', adet: '0', ac: 'İmparator ve Altın komutanlar, F-Materyali, kitap ve 500.000 Altın verir.',
      nc: [['Sezon Dükkânı · 250 Sezon Jetonu, sezonda 1', SEZOND]], nk: [['Satın alınınca açılır', SEZOND]] }
  ];
})();
