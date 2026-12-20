# Hünkâr

BitLife tarzında, metin tabanlı bir padişah hayat simülasyonu. Web tabanlı, native mobil uygulama hissi veren bir oyun.

Şehzade olarak doğ, taht kavgasından sağ çık, imparatorluğu yönet. Her yıl bir karar.

## Oynanış

- **Yeni hayat:** Rastgele hayat ya da özel hayat. Ad, doğum yeri, anne, doğum sırası, dönem (Kuruluş, Yükselme, Duraklama, Gerileme), huy, zorluk ve 12 kader puanı.
- **Evreler:** Bebeklik → Enderun (not, imtihan, hocalar, arkadaşlar) → Sancak (beyler, taht desteği) → Taht kavgası → Saltanat ya da Kafes / Sürgün.
- **Kişiler:** Her kişinin huyu ve kişilik statları var (sadakat, hırs, dindarlık, cömertlik, huysuzluk). Sohbet (konu seçerek), iltifat, vakit geçirme, birlikte etkinlik, hediye, sarılma, sır paylaşma, nasihat isteme, akçe isteme, şaka, tartışma, hakaret, güreş, dedikodu ve role özgü eylemler. Kişiler de kendiliğinden olay başlatır.
- **Hünkârlık:** Halka hizmet, halkı hiçe sayma, unvan seçme, kanun tasarıları, siyaset fermanı, nedimler (ünlülerle tanışma). Hepsi **itibar** göstergesini etkiler.
- **Devlet:** Divan, beş vezir makamı (aday seçimi), eyaletler (gelir ve huzursuzluk), vergi, 10 komşu devletle diplomasi, kanunlar.
- **Sefer:** Hedef → komutan → ordu düzeni → öncü → meydan muharebesi → sonuç. Beş adımlı, her adımda karar.
- **Saray entrikası:** Yaramazlık, dedikodu, sahte mektup, casus, rüşvet, zimmet, zehir.
- **Mini oyunlar:** Okçuluk ve kılıç (zamanlama), düello, Kafes'ten kaçış (labirent ve muhafız).
- **Mülk:** 8 kategoride 21 eşya, satış, vakıf, hazine ile kese arası aktarım.
- **Lakaplar:** 31 lakap ve hanedan şeceresi.

## Dosya yapısı

```
index.html            kabuk ve betik sırası
style.css             tüm görünüm (native liste, ekran yığını, olay kartı, mini oyunlar)
js/
  core/
    random.js         rastgelelik yardımcıları, isim havuzları
    state.js          oyun durumu, kayıt, ortak sorgular, olay kayıtları (EVS, SP, XACTS)
    fx.js             efekt dili ("sm+3 hap-2 hz-10"), metin belirteçleri, şans
  data/
    dunya.js          eyaletler, devletler, sancaklar, makamlar, dönemler, doğum seçenekleri
    huylar.js         oyuncu ve NPC huyları, zorluk, etiketler, unvanlar
    lakaplar.js       mezar taşı lakapları
    items.js          eşya kataloğu, hediyeler
  ui/
    app.js            ekran yığını (push/pop), liste hücreleri, dokunma geri bildirimi, kenardan kaydırma
    render.js         üst çubuk, günlük, stat paneli, avatarlar, toast
    modal.js          olay kartı
    minigame.js       ok atışı ve kaçış labirenti
    create.js         Yeni Hayat ekranı
    tomb.js           ölüm, mezar taşı, veraset
    menu.js           menü, profil, ayarlar, ilişkiler listesi
  systems/
    npc.js            kişi üretimi, etkileşim menüsü, kişi kaynaklı olaylar
    egitim.js         bebeklik ve Enderun
    sancak.js         sancakbeyliği
    kafes.js          Kafes ve sürgün
    royal.js          saltanat, hünkârlık, vezirler, eyaletler, kanunlar
    economy.js        yıllık devlet hesabı
    diplomasi.js      komşu devletler
    sefer.js          sefer planı
    savas.js          muharebe ve baskınlar
    harem.js          haseki ve doğumlar
    entrika.js        saray entrikası
    aktivite.js       faaliyetler
    mulk.js           çarşı ve mülk
  olaylar/
    motor.js          olay motoru ve olay biçiminin açıklaması
    ozel.js           taht kavgası, cülus, isyanlar
    rastgele.js       her seferinde farklı üretilen olaylar
    bebek.js, enderun.js, sancak.js, saltanat.js, kafes.js, genel.js, yeni.js
  main.js             yeni hayat, yıl döngüsü, açılış
```

Yeni olay eklemek için ilgili `js/olaylar/*.js` dosyasına `EVS.push([...])` ile bir satır eklemek yeterli; biçim `motor.js` başında anlatılıyor.
