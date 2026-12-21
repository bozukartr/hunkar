# Hünkâr

BitLife tarzında, metin tabanlı bir padişah hayat simülasyonu. Web tabanlı, native mobil uygulama hissi veren bir oyun.

Şehzade olarak doğ, taht kavgasından sağ çık, imparatorluğu yönet. Her yıl bir karar.

## Oynanış

- **Yeni hayat:** Rastgele hayat ya da adım adım ilerleyen "Kader Defteri". Ad, doğum yeri, anne, doğum sırası, dönem (Kuruluş, Yükselme, Duraklama, Gerileme), huy, zorluk ve 12 kader puanı.
- **Evreler:** Bebeklik → Enderun (not, imtihan, hocalar, arkadaşlar) → Sancak (beyler, taht desteği) → Taht kavgası → Saltanat ya da Kafes / Sürgün.
- **Kişiler:** Her kişinin huyu ve kişilik statları var (sadakat, hırs, dindarlık, cömertlik, huysuzluk). Sohbet (konu seçerek), iltifat, vakit geçirme, birlikte etkinlik, hediye, sarılma, sır paylaşma, nasihat isteme, akçe isteme, şaka, tartışma, hakaret, güreş, dedikodu ve role özgü eylemler. Kişiler de kendiliğinden olay başlatır.
- **Hünkârlık:** Halka hizmet, halkı hiçe sayma, unvan seçme, kanun tasarıları, siyaset fermanı, nedimler (ünlülerle tanışma). Hepsi **itibar** göstergesini etkiler.
- **Devlet:** Divan, beş vezir makamı (aday seçimi), eyaletler (gelir ve huzursuzluk), vergi, 10 komşu devletle diplomasi, kanunlar.
- **Sefer:** Hedef → komutan → ordu düzeni → öncü → meydan muharebesi → sonuç. Beş adımlı, her adımda karar.
- **Saray entrikası:** Yaramazlık, dedikodu, sahte mektup, casus, rüşvet, zimmet, zehir.
- **Mini oyunlar:** Okçuluk ve kılıç (zamanlama), düello, Kafes'ten kaçış (labirent ve muhafız).
- **Mülk:** 8 kategoride 21 satılık eşya ve ahırda yetişen 2 at. Çarşıda, envanterde ve günlükte aynı eşyanın simgesi değişmez. 5 hediye ve 10 tüccar ürünü de ayrı çizimlere sahiptir.
- **Lakaplar:** 31 lakap ve hanedan şeceresi.

## Hünkâr Atlası

Payitahtın yanındaki **Harita** düğmesine dokunarak veya menüden atlası aç. Haritayı sürükle, iki parmağınla veya + ve − düğmeleriyle yakınlaştır. Masaüstünde fare tekeri ve ok tuşları da çalışır. Yakın konumların tamamına alttaki yer listesinden ulaşabilirsin.

- **Eyaletler** gelir ve huzursuzluğu gösterir. Padişahken seçtiğin eyaletin yönetim ekranını açabilirsin.
- **Devletler** ilişkileri, güç düzeyini ve fethedilebilir eyalet sayısını gösterir. Padişahken diplomasi ekranından elçi gönderebilir veya sefer ilan edebilirsin.
- **Hanedan** payitahtı, doğduğun şehri ve sancakbeyliğin sırasında görev yerini gösterir.

Atlas, oyundaki kayda göre güncellenir. İşaretler temsili merkezleri gösterir. Kesin tarihî sınırlar çizilmez. Konumu belirsiz kurgusal eyaletler yalnızca listede görünür.

Fizikî zemin [Natural Earth](https://www.naturalearthdata.com/) 1:10m kara, göl, akarsu ve gölgeli rölyef verilerinden hazırlandı. Görsel 9°–55° doğu ve 25°–53° kuzeyi kapsar. Her derece boylam 60, her derece enlem 75 pikseldir. Harita çevrimdışı çalışır.

Testleri çalıştırmak için `node --test tests/*.cjs` komutunu kullan.

## Tarihi doğruluk

- **Hekimler:** Saray hekimleri hekimbaşının emrinde, hazineden maaş alan görevlilerdi; muayene ücretsizdir. Hekimin ehliyeti tedaviyi ve ömrü etkiler; ihsan (ödül) isteğe bağlıdır. Hekim; çocuklukta hassa hekimi, sancakta şehzade hekimi, saltanatta senin atadığın hekimbaşıdır (hassa tabibi, Yahudi hekim, Acem tabip, 1650 sonrası Frenk hekim).
- **Yıl sınırları** (`js/data/tarih.js`): Olaylar, kanunlar, eşyalar ve tüccar malları yalnızca tarihte var oldukları yıllarda çıkar (ör. kahvehane 1555, matbaa izni 1720, Lâle 1690).
- **Payitaht:** Bursa → Edirne (1365) → İstanbul (fethedilince). Atmeydanı, Haliç, Kâğıthane, Boğaz gibi yerler yalnızca İstanbul Osmanlı'dayken anılır.
- **Doğum yeri ve sancaklar** şehrin Osmanlı'ya geçtiği yıla göre açılır; **komşu devletler** dönemin devletleridir (Kuruluş'ta Bizans, Karamanoğulları, Sırp Krallığı...; Safevîler 1501 sonrası).
- **Saray mektebi:** Enderun 1430'lardan önce "saray mektebi" olarak geçer. Hocalar kurgusal kişilerdir.

## PWA (ana ekrana ekleme)

Oyun, iOS ve Android'de ana ekrana eklenebilen bir PWA'dır: `manifest.webmanifest`, çevrimdışı önbellek (`sw.js`), iOS ana ekran ikonları ve 11 iPhone boyutu için açılış ekranları (`icons/`). iOS'ta Safari'den Paylaş → Ana Ekrana Ekle ile tam ekran açılır. Service worker yalnızca HTTPS üzerinden kendi alan adında (ör. GitHub Pages) çalışır.

## Dosya yapısı

```
index.html            kabuk, PWA etiketleri ve betik sırası
manifest.webmanifest  PWA tanımı
sw.js                 çevrimdışı önbellek
art/                  kavuk, 64 simgelik çizim tablosu ve atlas zemini
icons/                uygulama ikonları ve iOS açılış ekranları
style.css             tüm görünüm (native liste, ekran yığını, olay kartı, mini oyunlar)
js/
  core/
    random.js         rastgelelik yardımcıları, isim havuzları
    state.js          oyun durumu, kayıt, ortak sorgular, olay kayıtları (EVS, SP, XACTS)
    pwa.js            service worker, ana ekrana ekleme, iOS titreşimi, kayıt güvenliği
    fx.js             efekt dili ("sm+3 hap-2 hz-10"), metin belirteçleri, şans
  data/
    atlas.js          şehir, eyalet ve devlet konumları
    dunya.js          eyaletler, devletler, sancaklar, makamlar, dönemler, doğum seçenekleri
    huylar.js         oyuncu ve NPC huyları, zorluk, etiketler, unvanlar
    lakaplar.js       mezar taşı lakapları
    items.js          eşya kataloğu, hediyeler
    tarih.js          yıl sınırları, payitaht ve yer adları
  ui/
    atlas.js          atlas katmanları, yakınlaştırma ve seçim
    ornaments.js      ortak SVG simgeleri
    app.js            ekran yığını (push/pop), liste hücreleri, dokunma geri bildirimi, kenardan kaydırma
    render.js         üst çubuk, günlük, stat paneli, avatarlar, toast
    modal.js          animasyonlu olay kartı
    minigame.js       ok atışı ve kaçış labirenti
    create.js         Yeni Hayat: giriş ekranı ve 8 adımlı Kader Defteri sihirbazı
    tomb.js           ölüm, mezar taşı, veraset
    menu.js           menü, profil, ayarlar, ilişkiler listesi
  systems/
    npc.js            kişi üretimi, etkileşim menüsü, kişi kaynaklı olaylar
    egitim.js         bebeklik ve Enderun
    sancak.js         sancakbeyliği
    kafes.js          Kafes ve sürgün
    royal.js          saltanat, hünkârlık, vezirler, eyaletler, kanunlar
    saglik.js         hekim sistemi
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
