/* Rehber metinleri (İş 65). Çeviri için bütün yazılar burada; eşya metinleri ornek-veri.js içindeki WS_ESYA tablosunda.
   Sayılar GDD 01, 02, 03, 04, 11, 12 ve 24'ten. */
window.WS_REHBER = {
  yazi: {
    baslik: 'Rehber', sekme: { esya: 'Eşyalar', sistem: 'Sistemler', ekipman: 'Ekipman' },
    kategori: { para: 'Para Birimleri', materyal: 'Materyal', kitap: 'Kitap', paket: 'Paket' },
    veriYok: 'veri gerekli', gorselYok: 'Görsel gerekli', envanter: 'Envanterde', nereden: 'Nereden çıkar', nerede: 'Nerede kullanılır', git: 'Git', sansla: 'şansla',
    silahlar: 'Silahlar', setler: 'Setler', ikili: '2’li', dortlu: '4’lü', anaStat: 'Ana stat', set: 'Set', yuva: 'Yuva', silah: 'Silah', saldiri: 'Saldırı %', techizat: 'Teçhizata Git'
  },
  /* [başlık, kısa bilgi] */
  sistemler: [
    ['F Seviyesi', 'Her komutan F0’dan F10’a yükselir; her kademe can, saldırı ve savunmayı artırır. Komutanın aynı kopyası gelince F kendiliğinden 1 kademe ilerler. Altın ve İmparator komutanlar F-Materyaliyle de yükselir: F0–F3 arası kademe başına 1, F4–F6 arası 2, F7–F10 arası 3 materyal. Bronz ve Gümüş yalnız kopyayla ilerler. F10’da seviye tavanı 50’den 60’a çıkar.'],
    ['Komutan Seviyesi ve Tecrübe', 'Komutan Lv1’de başlar; tavan Lv50’dir, F10’da Lv60 olur. Seviye yalnız tecrübeyle atlanır: savaş kazanan komutan 40, kaybeden 10 tecrübe alır, asıl kaynak Zafer Zinciri’dir. Küçük, Orta ve Büyük Tecrübe Kitabı 500, 2.000 ve 8.000 tecrübe verir. Seviye sıfırlanırsa harcanan tecrübenin tamamı kitap olarak geri gelir. Profildeki Komutan Seviyesi ise hesabının seviyesidir (1–60) ve yeni içerikleri açar.'],
    ['Sefer Yorgunluğu', 'Art arda savaştıkça kadronun performansı düşer: 5–9. savaşta %5, 10–14. savaşta %10, 15 ve sonrasında %15. Sırasıyla 5, 12 ve 20 dakika dinlenmek ya da başka bir savaş moduna geçmek yorgunluğu sıfırlar. Zafer Zinciri’nin tamamı tek savaş sayılır. Görev Modu sayaca girmez.'],
    ['Karakter Enerjisi', 'Her komutanın kendi 10 enerjisi vardır. Savaşa giren komutandan 1 enerji düşer; bazı etkinliklerde 2. Enerji 12 dakikada 1 dolar, tamamı 2 saatte gelir. Beklemek istemezsen komutan başına 3 Zümrütle doldurursun. Enerjisi yetmeyen komutan savaşa giremez.'],
    ['Zafer Zinciri', 'Arena’da 1, 3, 5 ya da 7 savaşlık zincir seçilir ve rakipler gittikçe güçlenir. 7’lik zincir tamamlanırsa 21.000 Altın, her komutana 3.300 tecrübe ve 7 Küçük Tecrübe Kitabı verir. Yenilgi zinciri bitirir; o ana kadar kazanılan ödül kalır. İlk savaştan sonra kadroya komutan eklenmez. Zincirin tamamı komutan başına 1 enerji ve 1 yorgunluk sayılır.'],
    ['Görev Uyum Oranı', 'Her görevin 1–3 koşulu vardır ve koşul ağırlıklarının toplamı %100’dür. Gönderdiğin 1–5 komutanın karşıladığı koşullar Uyum Oranı’nı belirler. Hiç koşul tutmasa da ödülün %40’ı gelir; %100 uyumda tamamı gelir. Ganimet şansı da uyumla orantılıdır. Görevde savaş yoktur, enerji harcanmaz.'],
    ['Atlama', 'Yenemediğin savaşı bedel ödeyip atlayabilirsin. Kule katı 60 Zümrüt’tür ve günlük savaş hakkından 1 düşer; boss ve Kilometre Taşı katları atlanamaz. Hikâye sahnesi Normal 15.000 Altın, Zor 30.000 Altın, Kahraman 40 Zümrüt’tür. Meydan Okuma’da dövüş başına 20.000–35.000 Altın ya da 40–80 Zümrüt ödenir. Bölüm Finali ve her kulenin son dövüşü atlanamaz.'],
    ['Yakınlık (Piyade, Okçu, Süvari)', 'Piyade Süvari’ye, Süvari Okçu’ya, Okçu Piyade’ye üstündür. Üstün sınıfın vuruşu ×1,2, ters yöndeki vuruş ×0,8 hasar verir. Aynı sınıflar arasında çarpan ×1,0’dır. Bu çarpanı hiçbir yetenek ya da medeniyet bonusu değiştirmez.'],
    ['Başkomutan', 'Beş kişilik kadronun bir komutanı Başkomutandır. Takımın medeniyet bonusunu yalnız onun medeniyeti belirler. Diğer dört komutan kendi sınıfı ve yeteneğiyle savaşır. Farklı medeniyetlerden komutanlar aynı kadroda serbestçe durabilir.'],
    ['Hikâye Yıldızları ve Sandıklar', 'Her sahne her zorlukta en çok 3 yıldız verir: kazanmak, kimse düşmeden kazanmak ve süre hedefinin altında kazanmak. Atlanan sahne yıldız vermez. Alttaki çubukta her 10 yıldızda bir sandık açılır; bir zorlukta en çok 360 yıldız vardır. 90, 180, 270 ve 360. yıldız sandıkları büyüktür; Madalya yalnız onlardadır.'],
    ['Birikim', 'Tamamladığın her Hikâye sahnesi saatte yaklaşık 15 Altın ve 0,5 Zümrüt biriktirir; günde en çok 5 Madalya gelir. Oyun kapalıyken de birikir, 10 saatte dolar ve durur. Hikâye ekranındaki Birikim düğmesinden Topla deyince hesaba geçer. Birikim F-Materyali vermez.'],
    ['Kule', 'Medeniyet Kulesi 200 katlıdır ve 30 günlük sezonla döner. Günde 10 savaş hakkı vardır; kaybedilen savaş haktan düşmez. 51. kattan itibaren kadroda kulenin medeniyetinden en az 1, 101. kattan itibaren en az 3 komutan gerekir. Her 10. kat boss katıdır. İlk geçilen her kat 2, boss katı ek 20 Madalya verir; sezonda en çok 800.'],
    ['Kuşatma', 'Tarihî bir kaleye ya da savaş makinesine saldırırsın; ödül verdiğin toplam hasara göre gelir. Günde 3 hak vardır ve hak satın alınmaz. Geçtiğin her hasar eşiği Altın ve Madalya sandığı verir; günde en çok yaklaşık 30 Madalya. Boss her pazartesi değişir: Kale Kapısı, Savaş Filleri, Mancınık Bataryası.'],
    ['Arena ve Zafer Puanı', 'Arena’da diğer oyuncuların kayıtlı savunmasına saldırırsın; günlük saldırı sınırı yoktur. Sıralama Arenası’nda her galibiyet 20 Zafer Puanı verir, yenilince puan kaybetmezsin. Lig Er’den Mareşal’e yükselir. Haftalık ödül ulaştığın lige göre Arena Jetonu ve Madalya olarak gelir. Hafta sonunda yalnız bir alt kademeye inersin.'],
    ['Sezon Bileti', 'Sezon 30 gün sürer; 50 seviyenin her biri 100 Sezon Puanı ister. Puan savaşlardan, Görev Modu’ndan ve günlük görevlerden gelir. Ücretsiz yol 60, Premium yol 90 Sezon Jetonu verir; Premium yalnız gerçek parayla alınır (9,99 $). 50. seviyeden sonra 10 bonus seviye açılır.'],
    ['Takip Merkezi', 'Süreli giriş takipleri Takip Merkezi’nde toplanır. Her gün oyuna girip sıradaki ödülü alırsın. Barbaros Takibi’nin ikinci aşaması görevlerle Takip Puanı kazandırır. Puan eşikleri ek ödül ve Barbaros’un kopyasını verir.'],
    ['Günlük Giriş', 'Günlük Giriş 30 günlük bir ay ızgarasıdır; oyuna girdiğin gün sıradaki kutunun ödülünü toplarsın. Toplam giriş günün sayılır: günlerin ardışık olması gerekmez, kaçırdığın gün sayacı sıfırlamaz. 10 kademe vardır (30, 60 … 270 ve 271+ gün); kademe ilerledikçe ödüller artar. 30. günde Sadakat Komutanı Zhuge Liang’ın kopyası gelir; bu komutan başka hiçbir kaynaktan çıkmaz. Sezon başında ve özel günlerde ayrıca 21 gün açık kalan 14 ödüllü Etkinlik Giriş Ödülü açılır. Onun 7. günü bir Altın komutan, 14. günü kopyasını verir.']
  ],
  /* Ekipman sekmesi kuralları: [başlık, açıklama, ikonlar] */
  ekipman: [
    ['4 yuva', 'Silah (Saldırı), Zırh (Can), Miğfer (Savunma), Nişan (setin özel statı).', ['Icon_G_Yuva_Silah', 'Icon_G_Yuva_Zirh', 'Icon_G_Yuva_Migfer', 'Icon_G_Yuva_Nisan']],
    ['3 renk', 'Mavi, Mor, Turuncu. Renk, parçanın gelişim aşamasıdır; her parça Mavi alınır.'],
    ['Renk tavanları', 'Mavi en çok +5, Mor en çok +10, Turuncu en çok +15.'],
    ['Parça alma', 'Cephanelik’te her parça 100 Madalya; Mavi +0 gelir. Her komutan her parçayı takabilir.'],
    ['Yükselt', 'Altınla bir sonraki seviye denenir. Tutmazsa Altın gider; parça kırılmaz, seviyesi düşmez.'],
    ['Şans birikimi', 'Tutmayan her deneme sonraki denemenin şansını 10 puan artırır; tutunca sıfırlanır.'],
    ['Dönüştür', 'Renk Madalyayla değişir: Mavi +5 → Mor 200, Mor +10 → Turuncu 400. Her zaman tutar.'],
    ['Set bonusu', 'Aynı setten 2 parça 2’li, 4 parça iki bonusu da açar. Bonus renge ve seviyeye bağlı değildir.'],
    ['Erit', 'Geri gelen: Mavi 50, Mor 150, Turuncu 350 Madalya. Altın geri gelmez; takılı ve kilitli parça eritilmez.']
  ],
  /* [dosya kodu, set adı, 2'li, 4'lü, silah adı] */
  setler: [
    ['Savasci', 'Savaşçı', 'Saldırı +%6', 'Can +%10', 'Savaşçı Silahı'],
    ['Muhafiz', 'Muhafız', 'Can +%8', 'Savaş başında maks. canın %12’si kadar kalkan', 'Muhafız Silahı'],
    ['Akinci', 'Akıncı', 'Saldırı +%6', 'Öfke Kazanımı +%15', 'Akıncı Kılıcı'],
    ['Vatan', 'Vatan', 'Savunma +%8', 'Verilen hasar +%10; Başkomutanla aynı medeniyette +%15', 'Vatan Silahı'],
    ['Gladyator', 'Gladyatör', 'Saldırı +%6', 'Hasar Azaltma +%10', 'Gladyatör Silahı'],
    ['Kocbasi', 'Koçbaşı', 'Zırh Kırma +%6', 'Zırh Kırma +%15', 'Koçbaşı Silahı'],
    ['MuhtesemCag', 'Muhteşem Çağ · Sezon 1', 'Saldırı +%6', 'İlk 10 saniyede verilen hasar +%20', 'Muhteşem Çağ Kılıcı']
  ]
};
