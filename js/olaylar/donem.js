/* Her kaydın kalıcı kimliği vardır. Seçenekler motor.js biçimindedir.
   Mevsimlik olaylar, tur sırasında ilgili mevsimden en az bir ay geçtiyse açılır. */
(()=>{
 function grup(ph,min,max,cat,mevsim){
  const c=mevsim==null?null:()=>{
   for(let i=0;i<adimAy();i++)if(Math.floor(((gecenAy()-i+13)%12)/3)===mevsim)return true;
   return false
  };
  return (id,t,...ops)=>EVS.push(['dv_'+id,ph,min,max,cat,t,ops,{donem:true,c}])
 }
 let o=grup('bpkg',0,2,'Beşik');
 o('cira','Kandilin ışığı tavanda titriyor. Dadın gölgesiyle bir kuş yaptı.',['Kuşa uzan','sm+1','Parmakların gölgeyi ikiye böldü.'],['Cıvılda','ch+1','Dadın da sana kuş diliyle cevap verdi.'],
  ['Gölgeye el salla','hap+2','Kuş eline konmuş gibi yaptı.']);
 o('zil','Beşiğinin ucuna iki küçük çıngırak asıldı.',['Sırayla salla','hu.musiki+2','İki ayrı sesle ilk ezgini kurdun.'],['Ayağınla vur','hp+1','Tekmelerinle bütün oda şenlendi.'],
  ['İkisini birden çal','ch+1','Sesini duyan dadılar başına toplandı.']);
 o('ninni','Sütannen ninninin tam ortasında sustu.',['Ezgiye eşlik et','hu.musiki+1','Aynı heceyi uyuyana dek mırıldandın.'],['Gözlerini kapat','hp+1','Sabaha kadar deliksiz uyudun.'],
  ['Ellerini çırp','hap+2','Sütannen ninniyi bir oyuna çevirdi.']);
 o('ayna','Gümüş aynada sana bakan biri var!',['Ona gül','hap+2','O da güldü. İkiniz de duramadınız.'],['Arkasına bak','sm+1','Aynanın ardında yalnızca nakışlar vardı.'],
  ['Aynaya dokun','hap+1','Soğuk gümüş avucunu gıdıkladı.']);
 o('ipek','Yorganının bir yüzü serin ipek, öteki yumuşak pamuk.',['İpeği okşa','hap+1','Kumaşın hışırtısı seni sakinleştirdi.'],['Pamuğa sokul','hp+1','Ayakların ısındı.'],
  ['Yorganı it','hp+1 hap-1','Dizlerini karnına çekip doğrulmaya uğraştın.']);
 o('yanki','Taş kubbede sesin yankılandı.',['Yeniden seslen','ch+1','Avludakiler sesini tanıdı.'],['Yanıtı bekle','sm+1','Sesinin uzaktan geri geldiğini fark ettin.'],
  ['Fısıltıyla karşılık ver','hu.musiki+1','Sesin kubbede ince bir ezgiye dönüştü.']);
 o('yelpaze','Dadın yüzünü tavus tüylü yelpazenin ardına sakladı.',['Elinle arala','sm+1','Saklanan gözleri hemen buldun.'],['Sen de saklan','hap+2','Ce-ee oyunu ikinizi de güldürdü.'],
  ['Tüyleri yakala','hp+1','İki elinle yelpazenin ucunu tuttun.']);
 o('serce','Pencereye konan serçe başını sağa sola çeviriyor.',['Taklit et','ch+1','Seni görenler serçe diye sevmeye başladı.'],['Kıpırdamadan izle','sm+1','Kuşun gagasında ince bir dal gördün.'],
  ['Kuşa seslen','hu.musiki+1','Islığına minicik bir sesle karşılık verdin.']);

 o=grup('bpkg',1,5,'Saray bahçesi');
 o('kedi','Sarı bir kedi minderine kıvrılmış.',['Yanına otur','hap+2','Kedi dizine başını koydu.'],['Ona yer aç','itb+1','Küçük misafirin için bir minder daha geldi.'],
  ['Miyavla','ch+1','Kedi sana cevap verince herkes güldü.']);
 o('havuz','Havuza bir nar yaprağı düştü.',['Üfle','hp+1','Yaprağı karşı kıyıya kadar yüzdürdün.'],['Dalgaları izle','sm+1','Suda iç içe halkalar belirdi.'],
  ['Yaprağı kepçeyle al','hu.ok+1','İlk denemede yaprağı tutturdun.']);
 o('testi','Bahçıvanın küçük testisi delik.',['Çiçeklere götür','itb+1','Yolun iki yanındaki menekşeler sulandı.'],['Deliği kapat','sm+1','Minik parmağın suyu kesti.'],
  ['Suya elini tut','hap+2','İnce su seni gıdıkladı.']);
 o('patik','Bir patiğin çimenlerin arasında kayboldu.',['İzini sür','sm+1','Ezilmiş otlar seni patiğine götürdü.'],['Çıplak ayak koş','hap+2','Çimler ayaklarını gıdıkladı.'],
  ['Öteki patiği de sakla','hap+1 ch+1','Dadıyla bir saklambaç başlattın.']);
 o('top','Bez topun kapının aralığından dışarı yuvarlandı.',['Ardından git','hp+1','Kapı önünde küçük bir koşu yaptın.'],['Nöbetçiye el salla','ch+1','Nöbetçi topu selam vererek geri getirdi.'],
  ['Kapının aralığından bak','sm+1','Topun eğimli yerde hızlandığını gördün.']);
 o('kopuk','Hamamda kurnanın üstünde bir sabun balonu yükseldi.',['Yakala','hp+1','Sıçradın ve burnunda bir damla kaldı.'],['Renklerine bak','hap+2','Bir an için gökkuşağını gördün.'],
  ['Balona üfle','sm+1','Balon nefesinle yön değiştirdi.']);
 o('kumru','İki kumru tek bir ekmek kırıntısını çekiştiriyor.',['Ekmeğini böl','itb+1','Kumrular yan yana yemlendi.'],['Kanat çırp','hap+1','Kuşlar uçunca sen de uçtuğunu sandın.'],
  ['Bir avuç daha kırıntı iste','ch+1','Aşçı pencereden eline ekmek uzattı.']);
 o('desen','Halıdaki kırmızı çiçekler kapıya kadar dizili.',['Çiçeklere bas','hp+1','Bir uçtan öbürüne sekerek gittin.'],['Aynılarını bul','sm+1','Son çiçeğin renginin farklı olduğunu gördün.'],
  ['Halıdaki kuşu adlandır','ch+1','Bütün odadakiler ona senin verdiğin adla seslendi.']);

 o=grup('bpkg',3,5,'Çocuk oyunları');
 o('kayik','Tahta kayığına yelken gerekiyor.',['Mendilini bağla','sm+1','Rüzgâr mendili şişirdi.'],['Kürek çek','hp+1','İki çubukla kayığını yürüttün.'],
  ['Kâğıttan bayrak çiz','hu.hat+2','Gemini uzaktan tanıdın.']);
 o('kukla','Kuklacı sana boş bir kukla uzattı.',['Aslanı konuştur','ch+1','Kükremenle seyirciler sıçradı.'],['Tekerleme söyle','hu.siir+2','Kuklanın kafiyeleri dilden dile dolaştı.'],
  ['Kuklayı dans ettir','hu.musiki+2','Kuklan tefin her vuruşunda döndü.']);
 o('bozukOyun','Oyun arkadaşın yenilince taşları devirdi.',['Oyunu baştan kur','itb+1','Bu defa taşları birlikte dizdiniz.'],['Onu güldür','ch+1','Bir taşı burnunda dengede tuttun.'],
  ['Birlikte yeni kural uydur','sm+1','Yeni oyunda taşları devirmek serbestti.']);
 o('camur','Yağmurun bıraktığı çamur şekil alıyor.',['Bir kule yap','sm+1','Tabanı genişletince kule ayakta kaldı.'],['Bir yüzük yap','hu.kuyum+2','İlk yüzüğün güneşte kurudu.'],
  ['Ayak izlerini yarıştır','hp+1','Çamurda en uzun adımı sen attın.']);
 o('hedef','Lalan bezden bir tavşanı dala bağladı.',['Yumuşak topla nişan al','hu.ok+2','Tavşanı üçüncü atışta salladın.'],['Değnekle dokun','hu.kilic+2','Bir adımda hedefe uzandın.'],
  ['Tavşanı çözüp kucakla','hap+2','O geceden sonra yastığın yanında uyudu.']);
 o('narTane','Sofradaki nar ortadan ikiye ayrıldı.',['Taneleri say','sm+1','Ona kadar bir solukta saydın.'],['Paylaştır','itb+1','En kırmızı taneleri oyun arkadaşına ayırdın.'],
  ['Suyuyla resim yap','hu.hat+2','Kâğıda kırmızı bir güneş çizdin.']);
 o('isYazi','Ocak taşında bir kömür parçası buldun.',['Adını taklit et','hu.hat+2','Eğri çizgilerin ilk harfine benzedi.'],['Bıyık çiz','hap+2','Aynada küçük bir paşa belirdi.'],
  ['İzleri avucunla sil','itb+1','Ocakçı temiz taşa bakıp sana teşekkür etti.']);
 o('masal','Masalcı devin kapısına gelince sonunu sana bıraktı.',['Deve türkü söylet','hu.musiki+2','Devin kalın sesini taklit ettin.'],['Gizli geçit bul','sm+1','Kahramanın taşın altından kaçtı.'],
  ['Devi sofraya çağır','ch+1','Meğer dev yalnızlıktan huysuzlanıyormuş.']);

 o=grup('c',6,13,'Mektep');
 o('hokka','Yanındaki talebenin hokkası devrildi. Ders bitmek üzere.',['Defterini paylaş','itb+2 not-1','Arkadaşın yetişti, senin son satırın eksik kaldı.'],['Leke üstüne motif çiz','hu.hat+2','Mürekkep lekesi bir serviye dönüştü.'],
  ['Kendi hokkanı ona ver','ch+1 hap+1','Sıra arkadaşın yarın sana kalem getirmeye söz verdi.']);
 o('cetvel','Hoca pergelsiz bir daire çizmeni istedi.',['İp kullan','sm+1','İpin ucundaki kalem kusursuz bir çember çizdi.'],['Tek hamlede çiz','not+3','Hoca eline hayran kaldı.','hu.hat','not-1','Çemberin iki ucu birleşmedi.'],
  ['Tasın çevresini çiz','hap+1 not-1','Çemberi bitirdin ama tasın kenarı mürekkeplendi.']);
 o('lugat','Lügatin bir kelimesine iki ayrı anlam yazılmış.',['Eski metinlerde ara','not+2','İki kullanımın da doğru olduğunu gösterdin.'],['İki anlamla beyit kur','hu.siir+2','Hoca cinaslı beytini sınıfa okudu.'],
  ['Tartışmayı sınıfa aç','ch+1','Herkes kelimenin evindeki anlamını anlattı.']);
 o('kusYazi','Bir kuş tüyü yazı tahtana yapıştı.',['Kalem yap','hu.hat+2','İnce uçla küçük harfleri işledin.'],['Kanadını incele','sm+1','Tüyün tek yönde su geçirdiğini gördün.'],
  ['Tüyü kitap ayracı yap','hap+2','Ders aralarında kuşu düşündün.']);
 o('silgi','Tahtada dünün hesabı kalmış. Toplam yanlış görünüyor.',['Sessizce düzelt','not+1','Hoca yeni toplamı başıyla onayladı.'],['Herkese ispat et','ch+2','Çubuklarla farkı gösterdin.','sm','not-2','Bir basamağı sen de atladın.'],
  ['Yanlışı bilmeceye dönüştür','hu.siir+1 ch+1','Kafiyeli soru sınıfın diline dolandı.']);
 o('yildiz','Gecelik gözlem için damda tek kişilik yer var.',['Nöbeti paylaş','itb+1','İki ayrı saatte göğü izlediniz.'],['Sabaha dek kal','sm+2 hap-1','Yıldızların izini kaydettin, derste uykun geldi.'],
  ['Yıldız haritasını evden kopyala','hu.hat+2','Küçük noktalarla göğü defterine işledin.']);
 o('cilt','Bir yazmanın dikişleri söküldü. Sayfalar karışıyor.',['Sayfa sonlarını eşleştir','sm+1','Son kelimeler sırayı ele verdi.'],['Ciltçiye çırak ol','hu.hat+1 not+1','Usta sana forma dikmeyi öğretti.'],
  ['Okuma halkası kur','ch+1','Herkes elindeki sayfayı okuyunca hikâye tamamlandı.']);
 o('ezber','Ezber sırası sende. İlk dize aklına gelmiyor.',['Ritmi parmağınla tut','hu.musiki+2','Vuruşlarla birlikte sözler döndü.'],['Kendi dizeni oku','ch+2 not-1','Sınıf alkışladı ama hoca metni tanımadı.'],
  ['İlk kelimeyi hocadan iste','itb+1 not-1','Takıldığın yeri saklamadın, kalanını eksiksiz söyledin.']);
 o('tartim','Hesap dersinde dokuz akçeden biri hafif. İki tartı hakkın var.',['Üçerli ayır','sm+2','İkinci tartıda hafif akçeyi ayırdın.'],['Teraziyi arkadaşına ver','itb+1','Çözümü birlikte anlattınız.'],
  ['Kendi denge terazini kur','hu.kuyum+2','İnce telin bir yana eğilişini fark ettin.']);
 o('pusula','Mıknatıslı iğne divitin yanında yön şaşırıyor.',['Diviti uzaklaştır','not+2','İğne tekrar kuzeyi gösterdi.'],['Başka metaller dene','sm+1','Demir ile bakırın farkını gördün.'],
  ['Hocaya küçük bir deney göster','ch+1 not+1','İğneyi masanın iki ucundan da çevirebildin.']);
 o('harita','Haritadaki ırmak iki dağ arasında kayboluyor.',['Yolcuya sor','ch+1','Yolcu sana geçidin adını öğretti.'],['Yükseltileri çiz','hu.hat+2','Gölge çizgileriyle vadiyi belirginleştirdin.'],
  ['Geçidi ezberden anlat','not+3','Kervan yolunu eksiksiz tarif ettin.','sm','not-2','Bir vadiyi ötekiyle karıştırdın.']);
 o('satranc','Satrançta hocanın veziri açıkta. Bir tuzak olabilir.',['Veziri al','not+3','İki hamlede matı buldun.','sm','hap-2','At çatalına düştün.'],['Şahını koru','sm+1','Uzun oyun beraberlikle bitti.'],
  ['Beraberlik teklif et','ch+1','Hocan oyunu neden durdurduğunu sordu, tuzağı anlattın.']);
 o('risale','Ders dışı bir seyahat risalesi eline geçti.',['Gizlice oku','sm+2 not-1','Uzak limanları öğrendin, ödev yarım kaldı.'],['Hocana sun','not+1','Yeni okuma parçasını sen seçmiş oldun.'],
  ['Uzak ülkeleri şiire dök','hu.siir+2','Risaleden bir yol türküsü çıktı.']);
 o('yemin','Bir arkadaşın senden sınav cevabını istiyor.',['Birlikte tekrar et','itb+1 not+1','İkiniz de sorunun yolunu öğrendiniz.'],['Kâğıdını göster','hap+1 not-2','Arkadaşın sevindi, aynı yanlış sizi ele verdi.'],
  ['Cevabı vermeyi reddet','not+2 hap-1','Sınavı kendi başına bitirdin, arkadaşın sana darıldı.']);
 o('hutbe','Sınıf önünde bir konuşma yapacaksın. Konun serbest.',['Bir pazar kavgasını canlandır','ch+2','Sesini değiştirerek iki esnafı da oynadın.'],['Adalet üzerine konuş','itb+1','Son cümleni hoca defterine aldı.'],
  ['Konuşma yerine soru al','sm+1','Hiç aklına gelmeyen bir itirazı dinledin.']);
 o('soru','Hoca sana da sınıfa bir soru sorma hakkı verdi.',['Bilmece sor','hu.siir+2','Kafiyenin ardındaki cevabı kimse bulamadı.'],['Kesir sorusu hazırla','not+2','Bir somunu bölerek payları anlattın.'],
  ['Hocayı da yarışa çağır','ch+2','En zor soruyu hocan çözdü, cesaretin alkışlandı.']);

 o=grup('c',6,13,'Hüner dersi');
 o('tel','Meşkte udun bir teli koptu.',['Eksik telle devam et','hu.musiki+3','Ustan yeni düzenini beğendi.','hu.musiki','hap-1','Ezgin yarıda kesildi.'],['Tel sarımını öğren','hu.kuyum+2','Teli koparmadan burguyu çevirdin.'],
  ['Ezgiye sözle devam et','hu.siir+2','Saz sustu ama doğaçlaman meşki kurtardı.']);
 o('okYay','Talimde rüzgâr bir sağa bir sola esiyor.',['Bayrağı izle','hu.ok+2','Bayrak sönünce oku bıraktın.'],['Yakına geç','hp+1','Duruşunu bozmadan çalıştın.'],
  ['Rüzgâra karşı at','hu.ok+4','Oku eğik bıraktın ve merkeze saplandı.','hu.ok','hap-2','Ok çemberi ıskaladı.']);
 o('ayak','Kılıç hocan yalnız ayak hareketlerini tekrarlatıyor.',['Ağır adımla çalış','hu.kilic+2','Dengeni artık kaybetmiyorsun.'],['Rakip iste','ch+1','Meydana ilk sen çıktın.'],
  ['Çiftler halinde çalışmayı öner','itb+1','Yavaş kalanlar da talime yetişti.']);
 o('sedef','Sedef ustası artan parçaları sana ayırdı.',['Kutu kapağını süsle','hu.kuyum+2','Kutunda küçük bir lale açtı.'],['Arkadaşına rozet yap','itb+1','Rozeti yakasından çıkarmadı.'],
  ['Parçalarla bir bilmece kur','sm+1','Üçgenler tek bir kareye dönüştü.']);
 o('makam','Aynı güfte iki makamda okunacak.',['Hüzünlü olanı seç','hu.musiki+2','Uzun perdelerde nefesini tuttun.'],['Neşeli sözler ekle','hu.siir+2','Son dizeyi hep birlikte söylediniz.'],
  ['İki ezgiyi birleştir','ch+2','Geçişin dinleyenleri şaşırttı.','hu.musiki','hap-1','Perdeler birbirine girdi.']);
 o('tay','Binicilik dersinde tay eyerden ürktü.',['Yanında yürü','hp+1','Tay adımlarına uydu.'],['Sesinle yatıştır','ch+1','Tay burnunu omzuna dayadı.'],
  ['Eyeri kontrol et','sm+1','Keçenin altında batan bir diken buldun.']);
 o('kagit','Kâğıtçı yeni cilaladığı tabakayı denemeni istiyor.',['İnce bir dua yaz','hu.hat+2','Mürekkep yüzeye eşit yayıldı.'],['Ustasının adını yaz','itb+1','Kâğıtçı ilk imzasını dükkânına astı.'],
  ['Kâğıdı suyla sına','sm+1','Cila üzerindeki damla kayıp gitti.']);
 o('oyma','Tahta bir mühre işaret kazıyorsun.',['Harfleri ters oy','sm+1','Baskıda adın düz çıktı.'],['Bir yıldız işle','hu.kuyum+2','Beş köşe de aynı boyda oldu.'],
  ['Arkadaşınla ortak arma yap','itb+1','İki harf tek bir mühürde birleşti.']);
 o('dagarcik','Lalan yola çıkmadan dağarcığı sana hazırlatıyor.',['İp ve pusula al','sm+1','Dönüş yolunu sen buldun.'],['Fazladan su al','hp+1','Yokuşta arkadaşlarına da su yetti.'],
  ['Yol günlüğü için kalem al','hu.hat+2','İlk sayfaya dağların çizgisini çektin.']);
 o('yayKirisi','Ustan hangi yay kirişini istediğini soruyor.',['Sert kirişi ger','hu.ok+3','Okun samanı deldi.','hp','hp-1','Kolun erkenden yoruldu.'],['Hafif olanla seri at','hu.ok+1','Atışların aynı çizgide toplandı.'],
  ['Kirişi kendin ör','hu.kuyum+1 sm+1','Lifleri burdukça bağın güçlendiğini gördün.']);
 o('golge','Mektep gösterisinde perde ardında bir yer boşaldı.',['Figürleri oynat','hu.kuyum+1 hap+1','Küçük eklemleri ustalıkla yönettin.'],['Anlatıcı ol','ch+1','Son sahnede fısıltın bile duyuldu.'],
  ['Perde arkasında tef çal','hu.musiki+2','Adımlara vuruşlarınla hayat verdin.']);
 o('yaziHata','Üç gündür yazdığın levhada bir noktayı unuttun.',['Baştan yaz','hu.hat+3 hap-1','Yeni levhada tek kusur kalmadı.'],['Hatayı göster','not+1','Hoca dikkatini övdü.'],
  ['Noktayı bir süslemeye gizle','hu.kuyum+2','Altın yaldız eksik noktayı tamamladı.']);
 o('kemer','Güreş dersinde rakibin senden ağır.',['Dengesini boz','ch+2','Ters adımla rakibini yere aldın.','sm','hap-1','Oyunun sezildi.'],['Savunma çalış','hp+1','Mindere düşmeden süreyi bitirdin.'],
  ['Rakibinden ders iste','itb+1','Güreşten sonra sana tutuşunu gösterdi.']);
 o('bostan','Mektebin küçük bostanı için nöbetçi aranıyor.',['Sabahları sula','hp+1','Her gün açık havada işe koyuldun.'],['Bir sulama çizelgesi yaz','not+2','Herkes sırasını öğrendi.'],
  ['Yağmur suyu topla','sm+1','Çatının altındaki küpler doldu.']);
 o('canak','Fırından çıkan çanağın sırrında çatlaklar var.',['Çatlakları resmet','hu.hat+1','Çizgilerden bir nehir haritası çıktı.'],['Ustaya ısıyı sor','sm+1','Hızlı soğumanın izini öğrendin.'],
  ['Mozaik için kırıkları iste','hu.kuyum+2','Çatlak parçalar yeni bir desende birleşti.']);
 o('ceviri','Konuk bir elçi sana yabancı dilde selam verdi.',['Aynı sözleri tekrarla','ch+1','Elçi telaffuzuna gülümsedi.'],['Tercümandan ders iste','sm+1','Akşama kadar beş yeni söz öğrendin.'],
  ['Kendi dilinde bir beyit sun','hu.siir+2','Tercüman kafiyeni korumak için çok uğraştı.']);

 o=grup('s',14,120,'Sancak meclisi');
 o('degirmen','{s} değirmenine giden suyu iki köy paylaşamıyor.',['Sırayla su ver','itb+2','Her köyün taşına ayrı gün kazındı.'],['Beyin köyüne öncelik ver','destek+2 itb-1','Bey sana bağlılık bildirdi, diğer köy küstü.'],
  ['İkinci bir su kanalı açtır','akce-2 destek+2 itb+1','Kanalı kendi kesenden yaptırınca iki köy de sana bağlandı.']);
 o('kopru','Köprünün ortasındaki tahtalar çürümüş. Pazara bir gün kaldı.',['Yaya geçişi aç','itb+1','Köylüler yüklerini sırtlarında taşıdı.'],['Salcılarla anlaş','destek+1','Yük sahipleri sana kefil oldu.'],
  ['Pazarı iki kıyıya birden kur','sm+1','Mal karşıya geçmeden alıcı buldu.']);
 o('boyaci','Boyacılar suyu mora çevirmiş. Aşağı mahalle kapında.',['Tekneleri taşıt','itb+2 destek-1','Su duruldu, lonca masrafa kızdı.'],['Ortak bir çöktürme havuzu kurdur','sm+1','Boya dibe çökünce su berraklaştı.'],
  ['Boyacılara temizleme nöbeti koy','ch+1','Ustalar kendi atıklarını toplamaya razı oldu.']);
 o('pazarYeri','İki mahalle de haftalık pazarı kendi meydanına istiyor.',['Yeri dönüşümlü belirle','itb+1','İki meydan da müşteri gördü.'],['Han yakınını seç','destek+1','Kervancılar senin tarafına geçti.'],
  ['İki mahalleyi yarıştır','destek+2','En iyi meydanı seçmek için jüri kurdun.','ch','itb-2','Kaybedenler seni taraf tutmakla suçladı.']);
 o('uzengi','Törende üzengini tutmak isteyen iki bey tartışıyor.',['Yardımsız bin','ch+2','Tek hamlede eyere çıktın.','hp','hap-1','İkinci denemede binebildin.'],['Birine sancağı ver','destek+1','İki bey de törene katıldı.'],
  ['Beyleri geri çevirip seyisi çağır','itb+1','Seyis işini yaptı, iki bey de sustu.']);
 o('otlak','Göçer sürüleri hasat öncesi tarlalara yaklaştı.',['Bir geçit çiz','sm+1','Sürüler ekine basmadan geçti.'],['Çiftçilere nöbet ver','destek+1 itb-1','Toprak sahipleri memnun, göçerler tedirgin.'],
  ['Sürüyü kiralık çayıra al','akce-1 itb+2','Hasada kadar ekin korundu.']);
 o('terazi','Çarşıdaki iki kantar aynı çuvalı farklı tartıyor.',['Örnek ağırlık mühürle','itb+2','Alıcılar mühürlü dirhemi arar oldu.'],['İşin aslını araştır','sm+1','Aşınmış bir kanca farkı açıkladı.'],
  ['Eksik tartanı tazmine çağır','ch+2','Tüccar alıcıların zararını karşıladı.','ch','itb-1','Tüccar kusurun kantarda olduğunu ispatladı.']);
 o('firin','Ekmekçiler un kıtlığında somunu küçültmek istiyor.',['Ekmeğin ağırlığını duyur','itb+1','Alıcı ne aldığını gördü.'],['Komşu kazadan un bul','destek+2','İki lonca birlikte sana teşekkür etti.','ch','itb-1','Yükler geç kaldı.'],
  ['İmarete geçici fırın kur','akce-2 itb+3','İhtiyaç sahipleri ekmek sırasından kurtuldu.']);
 o('mezat','Sahipsiz bir kervan yükü mezada çıkacak. Bir çocuk yükü tanıdı.',['Nişanını sordur','sm+1','Çuvaldaki çift düğüm hikâyeyi doğruladı.'],['Mezadı ertele','itb+1','Ailenin vekili yetişti.'],
  ['Çocuğu yükün sahibiyle karşılaştır','ch+1','İkisi aynı kafileden çıktıklarını anlattı.']);
 o('derbend','Dağ geçidinde nöbet tutanlar vergi kolaylığı istiyor.',['Dilekçeyi mühürle','destek+2','Geçit muhafızları yolunu gözlüyor.'],['Nöbet süresini kısalt','itb+1','Aileler yükü paylaştı.'],
  ['Geçitten pay ver','destek+2 itb-1','Muhafızlar kaldı, yolcular geçiş payına itiraz etti.']);
 o('orman','Oduncular korudaki son genç ağaçları kesmek istiyor.',['Kuru dalları ayırt','itb+1','Koruya yeniden kuşlar geldi.'],['Yeni fidan şartı koy','sm+1','Kesilen her ağaç için üç fidan dikildi.'],
  ['Koruyu odunculara emanet et','destek+2','Ustalar genç ağaçlara işaret koydu.','ch','itb-2','Bir gecede en güzel ağaçlar kesildi.']);
 o('coban','Kayıp sürüyü bulan çoban ödül yerine dava hakkı istiyor.',['Kadıyı çağır','itb+2','Davası ilk celsede görüldü.'],['Şikâyetini kendin dinle','ch+1','Çobanın dili çözüldü.'],
  ['Davanın tanıklarını bul','sm+1','Sürünün izi iki şahide ulaştı.']);
 o('muhur','Gece getirilen emrin mührü soluk. Ulak acele ediyor.',['Suretiyle karşılaştır','sm+1','Eksik kıvrım sahte emri ele verdi.'],['Ulağı sorgula','destek+2','Ulak emri değiştiren kâtibi açıkladı.','ch','itb-1','Gerçek ulağı incittin.'],
  ['Ulağı şahitlerle geri yolla','itb+1','Yeni emir iki imzayla geldi.']);
 o('tapu','Bir tarlanın iki farklı tapu kaydı var.',['Eski sınır taşını bul','itb+1','Taş, derenin eski yatağındaydı.'],['Defterleri tarihle','sm+1','Bir kaydın kopya olduğunu buldun.'],
  ['Tarlayı ortak işletmeye aç','destek+2','İki aile hasadı bölüştü.','ch','itb-1','Aileler bu kez ürün payı için çekişti.']);
 o('sel','Taşkın, kervansarayın alt katını bastı.',['Yükleri taşımaya katıl','ch+2 hp-1','Çamur içinde seni görenler işe koştu.'],['Boş ahırları açtır','destek+1','Kervanbaşı hayvanlarını kurtardı.'],
  ['Hanın üst katını kirala','akce-1 itb+2','Yolcular kuru bir yerde uyudu.']);
 o('bag','Bağcılar ürünlerini aynı gün satıp zarara uğradı.',['Kurutma sergisi kurdur','sm+1','Kuru üzüm uzak pazarlara gitti.'],['Kervanla toplu satış yap','destek+1','Bağcılar sana bir sepet ayırdı.'],
  ['Hasadı şıraya çevir','akce+1 hap+1','Şıra satıldı, ilk tasını bağcılarla içtin.']);
 o('sicil','Yeni kâtip borçluların listesini herkesin önünde okuyor.',['Adları gizle','itb+1','Aileler borçlarını sessizce ödedi.'],['Kâtibi değiştir','destek+1','Eski kâtiplerin gönlünü aldın.'],
  ['Borçlulara ek süre tanı','ch+1 destek-1','Borçlular rahatladı, alacaklılar kapına geldi.']);
 o('cesme','Mahalle çeşmesi gece kuruyor ama gündüz akıyor.',['Gece nöbeti tut','sm+1','Bahçeye ayrılan gizli su yolunu gördün.'],['Su ustasını görevlendir','itb+1','Taşan sarnıcın kapağı onarıldı.'],
  ['İki mahalleye su saati koy','destek+1','Muhtarlar sırayı birlikte tuttu.']);

 o=grup('s',14,120,'Şehzadenin maiyeti');
 o('lalamektup','Lalan payitahta gidecek rapora kendi adını koymuş.',['İki imza iste','ch+1','Rapora adın da işlendi.'],['Kendi raporunu yaz','hu.hat+2','Saray iki ayrı görüşü okudu.'],
  ['Rapora sözlü itiraz gönder','destek+2','Kapıdaki tanıdıkların seni dinletti.','itb','destek-2','Lalanın sözü ağır bastı.']);
 o('cirit','Bir bey seni cirit meydanında kendi oğluyla yarıştırmak istiyor.',['Yarışa gir','destek+3','Son atışta kazandın.','hu.ok','hp-2','Atından düştün.'],['Takım kurmayı öner','ch+1','İkiniz aynı renk kuşağı bağladınız.'],
  ['Gençleri seyredip ödül ver','akce-1 itb+2','Kazananın kuşağını sen bağladın.']);
 o('sofra','Şölen sofrasında genç bir sipahi başköşeye oturdu.',['Yanına otur','itb+1 destek-1','Cesaretini övdüler, kıdemliler alındı.'],['Ona kadehleri dağıttır','ch+1','Kimseyi kırmadan yerini değiştirdin.'],
  ['Kendi yerini ona bırak','destek+2','Birlikler küçük jestini yıllarca anlattı.','ch','itb-2','İhtiyar beyler sofrayı terk etti.']);
 o('avci','Avcıbaşın yaralı bir şahini eğitmek istiyor.',['Kuşun bakımını üstlen','hap+2','Şahin bileğinde sakinleşti.'],['Şahinciye bir çırak ver','destek+1','Avcıbaşı yeni yardımcısına kavuştu.'],
  ['Şahini iyileşince doğaya sal','itb+1','Sancak üzerinde bir tur atıp gözden kayboldu.']);
 o('emanet','Sana emanet edilen sandıkta bir rakibinin mektupları var.',['Mührü koru','itb+2','Sandık sahibine dokunulmadan ulaştı.'],['İpuçlarını ara','destek+2 itb-1','Yeni bir ittifakı öğrendin, mühür çatladı.'],
  ['Sandığı rakibine bizzat götür','ch+2','İki kapı arasında ilk görüşme gerçekleşti.']);
 o('kosu','Yorgun haber atı son menzile varamıyor.',['Kendi atını ver','destek+1 hap-1','Haber vaktinde ulaştı, gezintin iptal oldu.'],['İki ulak çıkar','sm+1','Haber iki yoldan da doğrulandı.'],
  ['Haberi kendin götür','hp-1 ch+2','Çamurlu çizmelerinle haberin ciddiyetini gösterdin.']);
 o('gozcu','Sınır kulesindeki gözcü her gece aynı ateşi bildiriyor.',['Gizlice yaklaş','ch+2','Kayıp bir göç kafilesini buldun.','sm','hp-1','Karanlıkta ayağın burkuldu.'],['Dumanla cevap ver','itb+1','Yolunu şaşıranlar kuleye ulaştı.'],
  ['Gözcülerin yerlerini değiştir','sm+1','İkinci kuleden ateşin yeri kesinleşti.']);
 o('tercuman','Bir elçi tercümanın sözlerine itiraz ediyor.',['İkinci tercüman çağır','itb+1','Yanlış çevrilen şart düzeltildi.'],['İşaretlerle anlaş','ch+1','Bir harita bütün cümlelere yetti.'],
  ['Elçiden yazılı beyan al','hu.hat+1 sm+1','Eski ve yeni metni karşılaştırdın.']);
 o('sancakSiir','Seni öven bir kasidede komşu sancakbeyi hicvedilmiş.',['Beyti değiştir','hu.siir+2','Şair senin bulduğun kafiyeyi kullandı.'],['Şiiri olduğu gibi okut','destek+2 itb-2','Adamların alkışladı, komşun alındı.'],
  ['Komşunu öven bir cevap gönder','ch+1 itb+1','İki saray arasında şiir alışverişi başladı.']);
 o('turna','İki bölük de alayda önden yürümek istiyor.',['Yolu iki kola ayır','sm+1','Bölükler meydanda birleşti.'],['Kura çek','itb+1','Kura sonucuna kimse itiraz etmedi.'],
  ['Yürüyüşü atlı bir gösteriye çevir','ch+2','İki kol aynı anda meydana girdi.','ch','hap-2','Bir bölük dönüş işaretini kaçırdı.']);
 o('talim','Askerlerin hep aynı kılıç oyununu çalışıyor.',['Kalkan düzeni göster','hu.kilic+2','İlk kez çift sıra talim yaptınız.'],['Ustalar arası yarış aç','destek+1','Ustalar hünerlerini saklamadı.'],
  ['Kılıçları bırakıp ok talimi yap','hu.ok+2','Siperin gerisinden atış çalıştınız.']);
 o('deri','Eyer ustası yeni bir kayış için gönüllü arıyor.',['Sen dene','hp+1','Uzun yolculukta belin ağrımadı.'],['Sipahilere dağıt','destek+1','Birlikte eksiklerini çıkardılar.'],
  ['Kayıştaki tokayı yeniden tasarla','hu.kuyum+2','Yeni toka tek elle kapandı.']);
 o('kervan','Uzak bir tüccar kervanına adını vermek istiyor.',['İzin ver','akce+1 itb-1','Hediyen geldi, taraf tuttuğun konuşuldu.'],['Yoksul yolcu taşımasını iste','itb+1','Üç yolcu memleketine döndü.'],
  ['Kervanla bir mektup gönder','destek+1','Uzak bir beyden dostça cevap geldi.']);
 o('mirasyuzuk','Ölen bir beyin yüzüğünü kimse parmağına takamıyor.',['Vârisine sakla','destek+1','Ailesi vefanı unutmadı.'],['Kalıbını çıkar','hu.kuyum+2','Eski ustanın inceliğini öğrendin.'],
  ['Yüzüğün hikâyesini yaz','hu.siir+1 itb+1','Ailenin geçmişini anlatan bir destan bıraktın.']);
 o('yanci','Bir sofra arkadaşın seni gizlice taklit ediyormuş.',['Birlikte sahneye çık','ch+1 hap+1','Kimin kimi oynadığı karıştı.'],['Senden neler gördüğünü sor','sm+1','El hareketlerini fark ettin.'],
  ['Onu kendi meclisine çağır','destek+1','Neşeli sohbetlerin yeni çevreler topladı.']);
 o('posta','Her gün aynı kişinin imzasız dilekçesi geliyor.',['Hattını araştır','hu.hat+2','Eğri bir elif seni kâtibe götürdü.'],['Halka açık kabul düzenle','itb+1','Sonunda dilekçe sahibi konuştu.'],
  ['Bir cevap yayımla','ch+1','Kapıya asılan cevap başka şikâyetleri de ortaya çıkardı.']);
 o('silahlik','Cephanelik sayımında bir yay fazla çıktı.',['Sahibini bul','itb+1','Kayıp yay yaşlı bir okçuya döndü.'],['Talim yayı yap','hu.ok+2 itb-1','Yeni yayı sevdin, sahibi söylendi.'],
  ['Baştan sayım emret','sm+1','Bir başka kaydın da eksik olduğunu gördün.']);
 o('otag','Gece otağının ipleri koptu. Maiyetin uyuyor.',['Kendin bağla','hp+1','Gün ağarmadan otağı diktin.'],['Nöbetçileri topla','destek+1 hap-1','Nöbet düzenini kurdun ama uykusuz kaldın.'],
  ['Açıkta askerlerle sabahla','itb+2 hp-1','Bir gece aynı örtüyü paylaştınız.']);

 o=grup('p',6,120,'Divan');
 o('tuz','Tuz nakleden katırlar yolda telef oldu. Depolar boşalıyor.',['Saray stokunu aç','halk+3 hz-1','Pazar fiyatı indi.'],['Nakliyeyi orduya ver','halk+1 ord-1','Kervan yetişti, talim aksadı.'],
  ['Tuzu ihtiyaca göre paylaştır','itb+1 halk-1','Fırınlar çalıştı, turşucuların payı azaldı.']);
 o('vakfiye','Bir vakfın gelirini iki medrese birden istiyor.',['Asıl senedi okut','ulm+2','Kurucunun şartı tartışmayı bitirdi.'],['Ortak derslik aç','sm+1 hz-1 halk+2','İki medresenin talebeleri yan yana oturdu.'],
  ['Geliri öğrenci bursuna çevir','halk+2 ulm-1','Talebeler sevindi, müderrisler itiraz etti.']);
 o('tersaneHalat','Donanmanın halatlarını yapan ustalar daha yüksek ücret istiyor.',['Ücreti artır','don+3 hz-1','Gemiler vaktinde hazırlandı.'],['Kendi imalathaneni kur','don+1 halk-1','Tersane çalıştı, bağımsız ustalar iş kaybetti.'],
  ['Ustalara kârdan pay öner','don+2 halk+1','İlk sipariş erkenden tamamlandı.','ch','don-2','Görüşmeler uzayınca filo bekledi.']);
 o('sicakPara','Darphaneye gelen gümüşün ayarı düşük çıktı.',['Partiyi geri çevir','itb+2 hz-1','Sağlam akçe elden ele geçti.'],['Yeniden arıttır','hz+1 hap-1','Gece boyu tartımı izledin.'],
  ['Madeni saray eşyasında kullan','hu.kuyum+2','Düşük ayarlı gümüş şamdanlara dönüştü.']);
 o('zindan','Bir zindanda hükmünü bekleyenlerle cezası bitenler karışmış.',['Sicilleri baştan okut','itb+2 hap-1','Yedi kişi evine döndü.'],['Kadıları denetime gönder','ulm+1 halk+1','Her kapıya çıkış listesi asıldı.'],
  ['Haksız tutulanlara tazminat öde','hz-2 halk+3 itb+1','Aileler kayıp günleri için ödeme aldı.']);
 o('sinirPazar','Sınırdaki haftalık pazara iki taraf da resim koyuyor.',['Geçişi serbest bırak','halk+2 hz-1','Tezgâhlar yeniden doldu.'],['Tek tahsildar ata','hz+1 halk-1','Gelir arttı, muafiyetler kalktı.'],
  ['Pazarı sınırdan içeri taşı','ord+1 halk-1','Devriye rahatladı, satıcıların yolu uzadı.']);
 o('kundak','Gece yangınında kuyulara ulaşan sokaklar tıkanmış.',['Sarnıç yaptır','hz-1 halk+3','Su taşıyanların yolu kısaldı.'],['Kova zinciri kur','ord-1 halk+2','Askerler kovaları elden ele geçirdi.'],
  ['Dar sokakları genişlet','hz-2 itb+2','Bir sonraki yangında su arabaları sokağa girebildi.']);
 o('iplik','Dokumacılar sarayın bütün ipeği satın aldığından yakınıyor.',['Siparişleri azalt','halk+2 ch-1','Tezgâhlar canlandı, tören sadeleşti.'],['Artan ipeği sat','hz+1','Kalan balyalar açık artırmada alıcı buldu.'],
  ['Dokumacılara saray işi ver','itb+1 hz-1','Mahalle tezgâhlarından saray perdeleri çıktı.']);
 o('seferDefteri','Sefer defterindeki bazı asker adları ikişer kez yazılmış.',['Fazla ödemeyi geri al','hz+2 yen-2','Sandık doldu, ocakta homurtu başladı.'],['Bölükleri yeniden say','ord+1','Serdar gerçek mevcudu öğrendi.'],
  ['Sorumluyu görevden al','itb+2 vsad-2','Kâtibi himaye eden vezir sana küstü.']);
 o('alacak','Hazinenin alacaklarını toplayan memur vadesi gelmeyen borçları da toplamış.',['Erken tahsilatı iade et','halk+2 hz-1','Esnaf sermayesine kavuştu.'],['Gelecek hesaptan düş','hz+1 itb-1','Defter kapandı, borçlular bekledi.'],
  ['Parayı borçlular adına vakfet','ulm+2 halk-1','Vakıf kuruldu, kimi esnaf parasını geri istedi.']);
 o('otFiyat','Ordunun yem alımları yüzünden halk atlarını satıyor.',['Uzak otlaktan yem taşı','hz-1 ord+2','Süvariler atlarını korudu.'],['Saray ahırını küçült','halk+1 hap-1','En sevdiğin atlardan ayrıldın.'],
  ['Ahır sahiplerini ortak alıma çağır','halk+2','Ortak kervan fiyatları düşürdü.','sm','ord-1','Yem menzile geç vardı.']);
 o('yolcuHan','Terk edilmiş bir hanın kapısında yolcular geceliyor.',['Vakıf kur','hz-1 itb+2 halk+1','Han yeniden sıcak çorba dağıttı.'],['Menzil yap','ord+1','Ulakların yolu bir gün kısaldı.'],
  ['Hanı esnafa kirala','hz+1 halk-1','Kira geldi ama ücretsiz konaklama bitti.']);
 o('dalgakiran','Fırtına limanın girişine taş yığdı.',['Kadırgaları işe koş','don-1 halk+2','Ticaret gemileri geçti, devriye aksadı.'],['Yeni bir mendirek ördür','hz-2 don+3','Koyda artık dalga kırılıyor.'],
  ['Ticareti yakındaki koya kaydır','sm+1 hz-1','Yeni yükleme güzergâhını kendin çizdin.']);
 o('arzGun','Divan kapısında dilekçe sırası avludan dışarı taştı.',['İkindiye kadar dinle','hap-2 itb+2','Son çiftçi de derdini anlattı.'],['Vezirlere paylaştır','vsad+2','Her vezir kendi sırasını bitirdi.'],
  ['Meydanı halka açıp kura çek','halk+2 vsad-1','İlk söz bir çırağa düştü.']);
 o('tezhip','Bir hattat yazdığı kitabın bedelini alamamış.',['Saray için satın al','hz-1 ulm+2','Eser kütüphaneye girdi.'],['Alıcıyı huzura çağır','itb+1','Borçlu kesesini açtı.'],
  ['Hattata öğrenciler gönder','ulm+1 itb+1','Ders gelirleri ustanın borcunu kapattı.']);
 o('yolOlcu','Her menzil yol uzunluğunu başka ölçüyle yazıyor.',['Standart ölçü gönder','ord+1','Sefer yürüyüşleri düzene girdi.'],['Yol haritası hazırlat','hz-1 sm+2','Dağ geçitlerini tek levhada gördün.'],
  ['Menzil süresini atla ölçtür','sm+1','En kısa yolun en hızlısı olmadığını gördün.']);
 o('barinak','{pv} ahalisinin evleri heyelanda yıkıldı.',['Yeni köy kurdur','pvu-7 hz-1','Aileler sağlam zemine taşındı.'],['Boş kışlayı aç','pvu-4 ord-1','Kışla doldu, birlikler çadıra çıktı.'],
  ['Köylüleri komşu hanelere dağıt','pvu-2 halk-1','Herkes çatı buldu, evler kalabalıklaştı.']);
 o('gumusOcak','{pv} madeninde yeni damar bulundu. Ustalar dinlenme istiyor.',['Vardiyaları kısalt','pvu-4','İşçiler ailelerine vakit ayırdı.'],['Üretimi artır','hz+2 pvu+5','Külçeler geldi, şikâyetler de arttı.'],
  ['Madeni ustalara ortak işlet','pvu-3 hz+1','Ortaklar işi paylaşıp yeni damar açtı.','ch','pvu+4','Pay kavgası madeni durdurdu.']);
 o('kapan','Hububat kapanında üç tüccar bütün malı topluyor.',['Alım sınırı koy','halk+2','Küçük fırınlar da un buldu.'],['Saray payını açık artır','hz+2 halk-2','Hazine kazandı, fiyatlar yükseldi.'],
  ['Tüccarların depolarını denetlet','itb+2','Saklı stoklar ortaya çıktı.','sm','halk-1','Aramada bir şey bulunmadı.']);
 o('askerDul','Seferde ölenlerin aileleri aynı dilekçeye mühür basmış.',['Ailelere aylık bağla','hz-1 yen+2 itb+1','Aileler ilk ödemelerini aldı.'],['Loncalarda iş bul','halk+1','Dükkânlar çırak kabul etti.'],
  ['Ailelerin dilekçesini divanda okut','itb+1 ulm+1','Vakıflar ailelere kefil oldu.']);

 o=grup('p',6,120,'Saray ve diplomasi');
 o('huzur','{n} elçisi huzura kabul sırasını protokole aykırı buluyor.',['Özel görüşme ver','nrel+4 itb-1','Elçi memnun ayrıldı, diğer heyetler söylendi.'],['Eski merasimi uygula','itb+1 nrel-2','Kapıcıbaşı sırayı bozmadı.'],
  ['Kabulü ortak bir sofraya taşı','ch+1 hz-1 nrel+2','Masada kimin önce girdiği unutuldu.']);
 o('hediyeSaat','Bir elçi, içinde gizli bölme bulunan satranç tahtası getirdi.',['Bölmeyi aç','sm+1','İçinden oyunun eski kuralları çıktı.'],['Ustana benzerini yaptır','hu.kuyum+2','Karşı armağanı kendi elinle süsledin.'],
  ['Elçiyi bir oyuna çağır','ch+2','İlk hamlede dikkatini çektin.','sm','hap-1','Üç hamlede mat oldun.']);
 o('tutsak','{n} sınırında iki tarafın da kayıp askerleri bulunmuş.',['Karşılıklı iade et','nrel+3 ord+1','Askerlerin evine döndü.'],['Önce ifade al','sm+1 nrel-1','Geçidin yerini öğrendin, görüşme uzadı.'],
  ['Ortak bir arama heyeti kur','hz-1 nrel+4','Kayıp iki asker daha bulundu.']);
 o('limanHakki','{n} tacirleri kendi iskelelerini kurmak istiyor.',['Ortak iskele öner','nrel+2 halk+1','Hamallar yükü paylaştı.'],['Yüksek kira iste','hz+1 nrel-3','İlk ödemeyi isteksiz yaptılar.'],
  ['Yerli hamalları şart koş','halk+2 nrel-1','Tacirler yerli işçilere ücret verdi.']);
 o('mektupDil','{n} hükümdarına yazılan mektupta bir unvan eksik.',['Yeni bir mektup yaz','hu.hat+2 nrel+1','Zarif hat dikkat çekti.'],['Unvanı bilerek çıkar','itb+1 nrel-3','Sarayın kararlı mesajı karşıya ulaştı.'],
  ['Sözlü yanıt için elçi yolla','hz-1 nrel+3','Hükümdar selamını elçiden dinledi.']);
 o('asci','Saray aşçıları bir yemeğin kime ait olduğunu paylaşamıyor.',['İki tencereyi de tattır','hap+2','Sofrada iki ayrı tarif kaldı.'],['Tarif defteri açtır','sm+1','Aşçıların isimleri yan yana yazıldı.'],
  ['Tarifi imarette dağıt','halk+2 hz-1','Yemeği o gün yüzlerce kişi tattı.']);
 o('mahya','Saray kapısının üstüne hangi söz yazılsın?',['Adaletle ilgili bir beyit','hu.siir+1 halk+1','Beyti sokaktaki çocuklar bile ezberledi.'],['Zafer duası','ulm+1 ord+1','Askerler duanın altında saf tuttu.'],
  ['Taşı boş bırak','hap+1','Kapının sade biçimi hoşuna gitti.']);
 o('gizliGezi','Tebdil gezerken bir esnaf seni kendi çırağı sandı.',['Tezgâha geç','sm+1 hap+1','Akşama kadar kumaş ölçtün.'],['Kimliğini açıkla','ch+1','Esnaf eğilirken elindeki arşını düşürdü.'],
  ['Çırakların ücretlerini sor','halk+1','Öğrendiğin rakamlar ertesi divana taşındı.']);
 o('nakis','Nakkaş zafer sahnesindeki yüzünü fazla genç çizmiş.',['Olduğu gibi bırak','hap+1','Genç haline bakıp gülümsedin.'],['Yüzündeki çizgileri çizdir','itb+1','Nakkaş gerçeğe sadık kaldı.'],
  ['Kendi yerine askerleri çizdir','ord+1 itb+1','Eserde sancaktarın yüzü öne çıktı.']);
 o('kusEvi','Yeni eserin cephesindeki son taş boş kaldı.',['Kuş evi oydur','halk+1','İlk yuvayı serçeler kurdu.'],['Kitabeyi kendin yaz','hu.hat+2','İmzan taşın köşesine işlendi.'],
  ['Ustanın imzasına yer ayır','itb+1','Mimarın adı taşta kaldı.']);
 o('sarayHali','Divan halısında ince bir dikişin altında bir kâğıt bulundu.',['Yazıyı çöz','sm+2','Eski bir maaş listesiydi.','sm','hap-1','Okunmayan satırlar uykunu kaçırdı.'],['Sadrazama emanet et','vsad+2','Kâğıt arşive kaldırıldı.'],
  ['Halıyı dokuyanı çağır','ch+1','Dikişin eski tamirden kaldığını öğrendin.']);
 o('musahip','Bir musahibin seni eleştiren bir fıkra anlattı.',['Kahkahayla karşıla','ch+1','Sofranın gerginliği çözüldü.'],['Aynı vezinle cevap ver','hu.siir+2','Fıkra bir atışmaya döndü.'],
  ['Fıkrayı tersine çevirip vezire anlat','vsad+2','Sadrazam da kendi kusurlarına güldü.']);
 o('alayYol','Alay güzergâhı dar bir çarşıdan geçiyor.',['Yürüyerek geç','halk+2 hp-1','Dükkânlar kapanmadan seni selamladı.'],['Meydan yoluna sap','ord+1','Birlikler düzenini korudu.'],
  ['Alayı iptal edip esnafı dinle','itb+2 yen-1','Tezgâhların arasında dilek topladın.']);
 o('ocakYemek','Ocakta pişen yemeğin saray sofrasından daha iyi olduğu söyleniyor.',['Kazana kaşık çal','yen+2','Askerler kendi taslarını sana uzattı.'],['İki aşçıya yarış düzenle','hap+2 hz-1','Tencere başında unutulmaz bir gün geçirdin.'],
  ['Aşçıları bir gün değiştir','sm+1 yen+1','İki mutfak yeni usuller öğrendi.']);
 o('velvele','Gece yarısı iç avluda davullar çalındı. Sebep bir talim hatası.',['Talim kodlarını yenile','ord+1','Her vuruşun anlamı kapılara asıldı.'],['Nöbetçileri affet','yen+1','Askerler rahat bir nefes aldı.'],
  ['Gece nöbetine katıl','itb+2 hap-1','Uykusuz kaldın ama asker seni yanında gördü.']);
 o('mimarKemeri','Mimarın tek kemerli cesur bir köprü öneriyor.',['Deneme kemeri yaptır','sm+1 hz-1 itb+1','Küçük model büyük yükü taşıdı.'],['Bilinen usulü koru','halk+1','Yol alışıldık taş ayaklarla açıldı.'],
  ['Köprü yerine kayık hattı aç','don+1 halk+1 hz-1','Kıyılar arasında düzenli sefer başladı.']);
 o('defterdar','İki vezir aynı tasarrufu kendi başarısı diye sunuyor.',['Hesabı kendin denetle','hz+1 hap-1','Aynı gelir iki kez yazılmaktan kurtuldu.'],['Sadrazamı hakem yap','vyet+1','Vezirlerin delillerini tek tek ayırdı.'],
  ['İki veziri aynı hesaba ortak et','vsad+1','İmzaları yan yana gelince tartışma bitti.']);
 o('kulak','Çeşme başında adına yakılmış sert bir türkü duyuldu.',['Sözlerini yazdır','sm+1','Son kıtada halkın derdini buldun.'],['Türkücüyü huzura al','halk+2 itb-1','Açık konuştu, saraylılar şaşırdı.'],
  ['Türküye kendi cevabını yaz','hu.siir+2','Ertesi gün sokakta iki kıta daha söylendi.']);
 o('divanKapi','Divanın ağır kapısı her açılışta görüşmeleri bölüyor.',['Kapıyı açık tut','halk+1 vsad-1','Halk dinledi, vezirler kelimelerini seçti.'],['Menteşeyi incele','hu.kuyum+1','Eğri pimi bulup ustaya gösterdin.'],
  ['Görüşmeyi avluya taşı','ch+1','Saray halkı seni yakından dinledi.']);
 o('sevinc','Bir zafer haberi sandığın mektup aslında küçük bir sınır barışı.',['Askerleri kutla','ord+1','Sınırdaki birlikler takdirini öğrendi.'],['Barışı meydanda duyur','halk+1','Tüccarlar yolların açıldığını öğrendi.'],
  ['Barışı yazılı güvenceye al','sm+1 itb+1','İki mühürlü nüsha sınıra gönderildi.']);

 o=grup('k',6,120,'Kafes');
 o('kDuvar','Duvarın öte yanından üç kısa vuruş geliyor.',['Aynı ritmi vur','hap+2','Görmediğin biriyle uzun bir sohbet başladı.'],['Vuruşları say','sm+1','Her nöbet değişiminde ses kesildi.'],
  ['Duvara küçük bir melodi vur','hu.musiki+2','Karşıdan ezginin devamı geldi.']);
 o('kTepsi','Boş tepsinin altında ters yazılmış bir isim var.',['Aynaya tut','sm+1','Eski bir yandaşının imzasını okudun.'],['Bir işaret ekle','destek+2','Mesajın dışarı ulaştı.','sm','destek-1','Tepsiyi başka bir görevli aldı.'],
  ['İsmi silip tepsiyi iade et','hap+1','Haberciyi ele vermediğini bilerek rahatladın.']);
 o('kNar','Pencerenden görünen nar ağacı duvarı aşmış.',['Bir dalını çiz','hu.hat+2','Kâğıdında bahçe büyüdü.'],['Gölgesinde dinlen','hp+1','Serinlik baş ağrını hafifletti.'],
  ['Meyvesini nöbetçiye bırak','destek+1','Nöbetçi de sana bir kitap getirdi.']);
 o('kKus','Bir güvercin parmaklıkların arasına sıkıştı.',['Kanadını sar','hap+2','İyileşince avluda daireler çizdi.'],['Görevliye seslen','ch+1','Kuşu kurtarırken ilk kez konuştunuz.'],
  ['Kuşun sesini taklit et','hu.musiki+1','Kuş sakinleşip kendini aralıktan kurtardı.']);
 o('kTas','Döşemenin altında eski bir şehzadenin oyun taşlarını buldun.',['Eksik taşları yont','hu.kuyum+2','Yeni taş eskilerden ayırt edilmiyor.'],['Yarım oyunu çöz','sm+1','Son hamleyi yıllar sonra sen yaptın.'],
  ['Nöbetçiyi oyuna çağır','ch+1','Kapı aralığında taşları sırayla oynattınız.']);
 o('kMisra','Kitabın kenarında yarım bir ağıt var.',['Sonunu yaz','hu.siir+2','Son kıtaya kendi özlemini ekledin.'],['Ağıdı bestele','hu.musiki+2 hap-1','Ezgi sana eski günleri hatırlattı.'],
  ['Yazının sahibini araştır','sm+1','Aynı elden çıkmış ikinci bir not buldun.']);
 o('kDavet','Kapıdaki ağa uzaktan bir selam getirdiğini söylüyor.',['Kimden geldiğini sor','sm+1','Mesajın iki el değiştirdiğini öğrendin.'],['Selam gönder','destek+1','Seni unutmayanlara haber gitti.'],
  ['Bir beyitle cevap ver','hu.siir+2','Selamın kafiyeli bir karşılık buldu.']);
 o('kKandil','Gece için yalnız bir kandillik yağ kalmış.',['Sabaha kadar oku','sm+2 hp-1','Kitabı bitirdin, gözlerin yoruldu.'],['Erken uyu','hp+1','Dinlenmiş uyandın.'],
  ['Yağı bitişik odaya gönder','itb+1','Yan odadaki hasta geceyi aydınlıkta geçirdi.']);
 o('kGolge','Kafesin gölgesi her gün aynı çizgiyi geçiyor.',['Güneş saati çiz','sm+1','Vakitleri gölgenden okur oldun.'],['Gölgeye göre egzersiz yap','hp+1','Her çizgide birkaç adım attın.'],
  ['Gölgenin çizgilerini desen yap','hu.hat+2','Kâğıtta kafesin biçimini tersine çevirdin.']);
 o('kDilsiz','Yeni görevli hiç konuşmuyor.',['El işaretleri öğren','ch+1','İsteklerini tek hareketle anlattın.'],['Küçük resimler yap','hu.hat+2','Resimli bir sözlüğünüz oldu.'],
  ['Yanında sessizce otur','hap+1','Konuşmadan da iyi anlaştınız.']);
 o('kYildiz','Gece pencerenin önünde tek bir yıldız görünüyor.',['Yerini her gece işaretle','sm+1','Defterinde küçük bir yay oluştu.'],['Dilek tut','hap+2','Sabaha kadar güzel düşler gördün.'],
  ['Yıldıza mektup yaz','hu.siir+2','Kâğıdı gökyüzüne bakan rafa bıraktın.']);
 o('kFerman','Koridorda adının geçtiği bir ferman okunuyor. Sözler boğuk.',['Kapıya yanaş','destek+2','Sana bağlı bir ağanın adını duydun.','sm','hap-2','Yalnızca korkun büyüdü.'],['İşine dön','hu.hat+1','Titreyen elin yazdıkça duruldu.'],
  ['Ağaya doğrudan sor','ch+1','Yeni oda düzeni için adını okuduklarını öğrendin.']);
 o('kKoku','Buhurdanlıktaki koku eski odanı hatırlatıyor.',['Anılarını kaydet','hu.siir+1 hap+1','Çocukluğunun bir günü kâğıda döküldü.'],['Pencereyi aç','hp+1','Taze hava içeri doldu.'],
  ['Kokuyu taşıyan mendili sakla','hap+2','Mendil eski odanın küçük bir hatırası oldu.']);
 o('kRenk','Nakkaştan üç küçük boya kabı geldi.',['Hayalî bir şehir boya','hap+2','Şehrinin hiç duvarı yoktu.'],['Eski bir haritayı tamamla','sm+1','Eksik yolları hafızandan buldun.'],
  ['Gizli renk alfabesi kur','destek+1','Yakınların ilk renkli pusulayı çözdü.']);
 o('kTespih','Tespihinin ipi koptu. Bir tane eksik.',['Yenisini oy','hu.kuyum+2','Zeytin çekirdeği boşluğu doldurdu.'],['İzi takip et','sm+1','Taneyi kapının altındaki oyukta buldun.'],
  ['Eksik taneye bir dize yaz','hu.siir+1 hap+1','Yitirdiğin her şey için bir mısran oldu.']);
 o('kYorgan','Hizmetkârın yeni yorgan getirdi. Eskisi hâlâ sağlam.',['Eskisini nöbetçiye ver','destek+1','Soğuk taşlıkta bir dost kazandın.'],['İkisini üst üste ser','hp+1','Bu gece sırtın üşümedi.'],
  ['Eski kumaştan minder diktir','hap+1','Pencerenin yanı okuma köşen oldu.']);
 o('kDikim','Bir avuç toprak ve boş bir çanak buldun.',['Nane yetiştir','hp+1','Taze nane kokusu odaya yayıldı.'],['Çiçek tohumu iste','hap+2','Tek çiçeğin odanın rengini değiştirdi.'],
  ['Tohumların gelişimini kaydet','sm+1','İlk iki yaprağın açıldığı günü işaretledin.']);
 o('kPost','Dışarıdan gelen mektubun bazı satırları karalanmış.',['Işığa tut','sm+1','Kâğıttaki kalem izlerini okudun.'],['Üstü kapalı cevap ver','destek+1','Bir beyitle sadık kaldığını bildirdin.'],
  ['Kâğıdı olduğu gibi geri yolla','itb+1','Gönderen sansürü gördü ve haberciyi korudu.']);
 o('kUzak','Avludan kılıç sesleri geliyor.',['Adımları taklit et','hu.kilic+2','Dar odada bile hamle yapabildin.'],['Ritmi tut','hu.musiki+2','Çelik sesinden bir usul çıkardın.'],
  ['Sesleri kimin çıkardığını sor','destek+1','Eski talim arkadaşının saraya döndüğünü öğrendin.']);
 o('kKilit','Kilit değişirken kapı ustası seni tanıdı.',['Hâlini sor','ch+1','Eski mahalleden haber verdi.'],['Yandaşlarını yokla','destek+2','Usta bir isim fısıldadı.','ch','destek-1','Kapı hemen kapandı.'],
  ['Ustanın el hareketlerini izle','hu.kuyum+2','Küçük yayların düzenini kavradın.']);
 o('kBayrak','Uzaktaki sancak indirilmiş. İçeride söylentiler dolaşıyor.',['Haber bekle','sm+1','Sıradan bir onarım olduğunu öğrendin.'],['Hazırlık çağrısı yolla','destek+3','Adamların bağlılıklarını tazeledi.',0.45,'destek-2','Yanlış alarm itimat kaybettirdi.'],
  ['Söylentiyi yatıştır','ch+1','Koridordakiler kapılarından çekildi.']);
 o('kSaz','Bir sazdan geriye yalnız gövdesi kalmış.',['Yeni tel iste','hu.musiki+2','Odan uzun zaman sonra sesle doldu.'],['Üstüne nakış işle','hu.kuyum+2','Gövdeye asma yaprağı işledin.'],
  ['Ses deliğine mektup sakla','destek+1','Saz tamirden gizli bir yanıtla döndü.']);
 o('kAdim','Bir duvardan ötekine tam on iki adım var.',['Her sabah yüz tur yürü','hp+2 hap-1','Bacakların güçlendi, saymaktan sıkıldın.'],['Adımlara mısra uydur','hu.siir+2','Yürüdükçe vezin yerine oturdu.'],
  ['Yürüdüğün yolu zihninde uzat','hap+2','On iki adımda doğduğun bahçeye vardın.']);
 o('kHatira','Eski bir kaftanın cebinden çocukluk oyuncağın çıktı.',['Yastığının altına koy','hap+2','O gece rüyanda özgürce koştun.'],['Koridordaki çocuğa ver','itb+1','Oyuncağın sesi yeniden avluda duyuldu.'],
  ['Oyuncağın eşini yap','hu.kuyum+2','Eski tekerleğe uygun bir çift yonttun.']);

 o=grup('g',6,120,'Sürgün');
 o('gPasaj','Yeni şehirde iki ayrı kapıdan aynı geçiş parası isteniyor.',['Makbuzunu göster','sm+1','İkinci görevli mührü tanıdı.'],['Kalabalığa seslen','ch+1','Yolcular da itiraz etti.'],
  ['Bir daha kullanmamak için geçidi çiz','hu.hat+2','Çıkmaz sokakları işaretledin.']);
 o('gHan','Hancı sana odunlukla mutfak arasında bir yer ayırmış.',['Mutfakta yardım et','hap+1','Akşam ilk sıcak tas sana geldi.'],['Daha iyi bir oda iste','ch+2','Avluya bakan odayı aldın.','ch','hap-1','Yine odunlukta kaldın.'],
  ['Avluda masal anlat','ch+1 akce+1','Yolcular aralarında gecelik ücretini topladı.','ch','hap-1','Dinleyenler erkenden dağıldı.']);
 o('gAd','Yabancı bir bey seni hangi unvanla takdim etsin?',['Gerçek adını kullan','destek+2 hap-1','Haber yandaşlarına da rakiplerine de ulaştı.'],['Gezgin diye tanıt','sm+1','Kimse geçmişini sormadı.'],
  ['Seni bir şair olarak tanıtsın','hu.siir+2','İlk tanışmada senden beyit istediler.']);
 o('gDil','Çarşıda selam yerine yanlışlıkla pazarlık sözü söyledin.',['Kendinle dalga geç','ch+1','Satıcı gülerek doğru kelimeyi öğretti.'],['Sözleri deftere al','sm+1','İlk küçük lügatin oluştu.'],
  ['Satıcıyla kelime oyunu kur','hap+2','İkiniz de ötekinin dilini yanlış söyleyip güldünüz.']);
 o('gDokuma','Memleketinin desenlerini dokuyan bir tezgâh gördün.',['Ustaya desen çiz','hu.hat+2','Eski motifler yeni bir halıya geçti.'],['Dokumacının hikâyesini dinle','hap+2','Aynı yolları geçmiş olduğunuzu öğrendin.'],
  ['Tezgâhın başına geç','akce+1','İlk günlük ücretini dokumacıdan aldın.']);
 o('gKilise','Şehirdeki saat çanı sana yabancı bir makamı hatırlattı.',['Ezgiyi çöz','hu.musiki+2','Çanın sesini bir türküye kattın.'],['Saatleri karşılaştır','sm+1','Yeni şehrin gündelik düzenini öğrendin.'],
  ['Çanın sesini dizelere dök','hu.siir+2','Yabancı şehrin ilk şiirini yazdın.']);
 o('gGemi','Bir kaptan seni memleketine yaklaştıracak bir sefer öneriyor.',['Tayfa ol','hp+1 hap-1','Kürek zor geldi ama kıyılar tanıdıklaştı.'],['Yalnızca mektup ver','destek+1','Kaptan mektubunu kuşağına koydu.'],
  ['Liman defterini incele','sm+1','Daha kısa bir rota buldun.']);
 o('gPara','Bir sarraf cebindeki akçeye yabancı damgası vurmak istiyor.',['Örnek olarak birini bırak','akce+1','Sikke meraklısı sana iyi bir bedel verdi.'],['Damgayı incele','hu.kuyum+2','Yeni bir kalıp tekniği öğrendin.'],
  ['Sikkenin hikâyesini anlat','ch+1','Sarraf paradan çok hikâyeni sevdi.']);
 o('gSair','Bir ozan sürgününü anlatan bir destan yazmış. Sonu yanlış.',['Bir kıta ekle','hu.siir+2','Şimdi destanın iki sonu var.'],['Adını saklamasını iste','sm+1','Sonraki handa kimse seni tanımadı.'],
  ['Ozanla meydanda söyle','ch+2','Kalabalığın önünde kendi hikâyeni anlattın.','ch','itb-1','Kalabalık ozanın yanını tuttu.']);
 o('gYuz','Çeşme başında sana çok benzeyen bir yolcu var.',['Onunla sohbete gir','hap+2','Aynı gülüşe bile sahiptiniz.'],['Yanlış iz bırak','destek+2','Peşindekiler öteki yola saptı.','sm','itb-2','Masum yolcu adına şikâyet geldi.'],
  ['Birbirinizin portresini çizin','hu.hat+1','Aynı yüzü iki farklı çizgiyle gördün.']);
 o('gKervanci','Kervancı geçidi bilen bir kılavuz arıyor.',['Yolcu notlarını oku','sm+1','Kuru dere yatağındaki yolu buldun.'],['Öncülüğü üstlen','akce+2','Yol ücretini aldın.','hp','hp-2','Yokuş gücünü tüketti.'],
  ['Geçidi bilen birini öner','itb+1','Kervan güvenle varınca adına selam geldi.']);
 o('gTercume','Şehir kâtibi iki dilde mektup yazdırmak istiyor.',['Hattı sen çek','hu.hat+2','Satırlar iki sütunda birleşti.'],['Ücretle çevir','akce+1','Bir haftalık han paran çıktı.'],
  ['İki tarafı masaya çağır','ch+2','Mektuba gerek kalmadan anlaşma sağladın.','ch','itb-1','Tartışma daha da büyüdü.']);
 o('gKar','Dağ yolunda bineğin yoruldu.',['Yürüyerek devam et','hp+1','Yokuşun sonuna birlikte vardınız.'],['Çobanla konakla','hap+1','Ateş başında dostluk kurdun.'],
  ['Bineğin yükünü sat','akce+1 hap-1','Heyben hafifledi, bir hatıranı geride bıraktın.']);
 o('gSiginak','Bir hemşerin odanda saklanmak istiyor.',['Yer aç','destek+2 hap-1','İki kişi nöbetleşe uyudunuz.'],['Güvenilir bir han göster','itb+1','Ardından bir teşekkür pusulası geldi.'],
  ['Birlikte başka şehre geç','hp-1 ch+2','Yeni şehirde birbirinize kefil oldunuz.']);
 o('gAy','Hilali seyredenler memleketlerini anlatıyor.',['Kendi şehrini anlat','ch+1','Dinleyenler saray bahçelerini merak etti.'],['Kısa bir ağıt yak','hu.siir+2','Son dizeyi herkes sessizce tekrarladı.'],
  ['Memleketin türküsünü öğret','hu.musiki+2','Ay batana kadar sıra sıra söylediniz.']);
 o('gKilic','Bir muhafız sana yöresel kılıç oyununu gösteriyor.',['Talim et','hu.kilic+2','Yeni bir savuşturma öğrendin.'],['Ona kendi usulünü öğret','ch+1','Etrafınıza meraklılar toplandı.'],
  ['İki usulü birleştir','hu.kilic+4','Beklenmedik hamlen rakibini durdurdu.','hu.kilic','hp-1','Adımlarını karıştırınca bileğin incindi.']);
 o('gOk','Bir handa ok atışıyla yemek kazanabilirsin.',['Yarış','akce+1 hap+1','Ödülün artanını da sattın.','hu.ok','hap-1','Okun çemberin dışına saplandı.'],['Okları düzelt','hu.ok+2','Eğri milleri seçmeyi öğrendin.'],
  ['Bahsi geri çevirip işe gir','hp+1','Han avlusunda çalışarak yemeğini kazandın.']);
 o('gHarita','Eve giden yol haritada kesik çizgiyle gösterilmiş.',['Yolcuları sorgula','sm+1','Geçidin neden kapandığını öğrendin.'],['Yandaşlarına işaret yolla','destek+1','Sınırda bir haberci bekliyor.'],
  ['Haritayı yeniden çiz','hu.hat+2','Anılarındaki köprüleri bir bir ekledin.']);
 o('gMuzik','Bir düğünde memleketinin türküsü çalınıyor.',['Söylemeye katıl','hu.musiki+2','Unutulan nakaratı sen tamamladın.'],['Oyuna kalk','hap+2','Yabancılık hissi bir geceliğine geçti.'],
  ['Müzisyenlerden iş iste','akce+2','Gece sonunda sana da pay düştü.','hu.musiki','hap-1','Ezgilerin topluluğa uymadı.']);
 o('gKagit','Yol iznindeki adın yanlış yazılmış.',['Düzeltme dilekçesi ver','itb+1','Kapıdan başın dik geçtin.'],['Takma adı benimse','sm+1','Yeni adın izini kaybettirdi.'],
  ['Yerel bir kefil bul','ch+1','Han sahibi kimliğine şahitlik etti.']);
 o('gDost','Eski bir saraylı seni görmezden geliyor.',['Peşinden git','destek+2','Gözcüler uzaklaşınca elini öptü.','ch','hap-2','Yüzüne kapıyı kapattı.'],['Uzaktan selam ver','itb+1','Onu zor duruma düşürmedin.'],
  ['Ortak dostunu araya koy','sm+1','Eski saraylının gözetim altında olduğunu öğrendin.']);
 o('gGecim','Küçük bir atölye sana yatacak yer karşılığı iş öneriyor.',['Bakır döv','hu.kuyum+2','Çekicin altında ilk tasın belirdi.'],['Defter tut','sm+1','Kayıp bir ödemeyi buldun.'],
  ['Sipariş toplamaya çık','ch+1','İlk müşteriyi komşu handa buldun.']);
 o('gSofra','Ev sahibin memleketine özgü bir sofra kurmanı istiyor.',['Çorba pişir','hap+2','Kokusu seni çocukluğuna götürdü.'],['Sofra adabını anlat','ch+1','Konuklar sana bakarak yerlerini aldı.'],
  ['Herkesten bir tarif iste','sm+1','Farklı şehirlerin tatları defterine girdi.']);
 o('gHaber','Bir ulak saraydan iki çelişkili haber getirdi.',['İkinci bir kaynak bul','sm+1','Eski tarihli haberi ayıkladın.'],['Hemen çağrı yap','destek+3','Taraftarların adını yeniden andı.',0.5,'destek-2','Yanlış habere inandın.'],
  ['Ulağa tarihleri karşılaştır','ch+1','Ulak ikinci haberin aslını anlattı.']);

 o=grup('*',6,120,'Kış',0);
 o('kisKar','Pencere önünde karın üstüne bir kuş ayak izi bırakmış.',['İzleri kopyala','hu.hat+1','Kâğıdında küçük bir kuş alfabesi belirdi.'],['Önüne yem bırak','hap+1','Ertesi gün sürüyle döndü.'],
  ['İzleri bir bilmeceye çevir','hu.siir+2','Cevabı son dizede gizledin.']);
 o('kisOcak','Ocaktaki son köz sönmek üzere.',['Külü arala','sm+1','Kül altında canlı bir kor buldun.'],['Yorganına sarıl','hp+1','Geceyi sıcak geçirdin.'],
  ['Komşudan köz iste','ch+1','Yeni közle birlikte sohbet de geldi.']);
 o('kisGece','Yılın uzun gecelerinden birinde uyku tutmuyor.',['Masal uydur','hu.siir+2','Gece bitmeden üç kahraman yarattın.'],['Sessizce nefes say','hp+1','Yavaşça uykuya daldın.'],
  ['Gecenin sessizliğinde yazı çalış','hu.hat+2','Sabah ilk sayfan dolmuştu.']);
 o('kisBuz','Pencerenin iç tarafında buz çiçekleri açtı.',['Nakışını çıkar','hu.kuyum+2','Altı köşeli bir süs tasarladın.'],['Nefesinle erit','hap+1','Buzun ortasında küçük bir pencere açtın.'],
  ['Kristalleri karşılaştır','sm+1','Aynı biçimi farklı boylarda buldun.']);
 o('kisCorba','Sofranda iki kâse sıcak çorba var. Kapıda üşüyen biri bekliyor.',['Birini ikram et','itb+1','Boş kâse bir teşekkürle geri döndü.'],['Birlikte iç','ch+1','Önce sustunuz, sonra sohbet uzadı.'],
  ['Çorbayı bir hastaya gönder','hap+1','Boş tasın üstünde bir çiçekle uyandın.']);
 o('kisMektup','Kardan geciken bir mektubun mürekkebi dağılmış.',['Satırları tahmin et','sm+1','Tekrar eden sözlerden anlamı çıkardın.'],['Eksikleri şiirle doldur','hu.siir+2','Haberden geriye güzel bir şiir kaldı.'],
  ['Yeniden yazmasını rica et','ch+1','İkinci mektup çok daha samimiydi.']);

 o=grup('*',6,120,'İlkbahar',1);
 o('baharSaganak','Ansızın bastıran yağmur saçakta üç ayrı ses çıkarıyor.',['Usul tut','hu.musiki+2','Damlaların ritmini ezberledin.'],['Yağmuru kokla','hap+1','Toprak kokusu içini ferahlattı.'],
  ['Saçaktan su biriktir','sm+1','Farklı kaplarla yağış miktarını ölçtün.']);
 o('baharVisne','Bir dal vişne çiçeği sana hediye geldi.',['Kitabında kurut','hap+1','Yapraklar arasında baharı sakladın.'],['Dalı resmet','hu.hat+2','Çiçekler mürekkeple yeniden açıldı.'],
  ['Çiçek için bir türkü söyle','hu.musiki+2','Kısacık nakarat bütün gün aklında kaldı.']);
 o('baharYuva','Bir kırlangıç pencere köşene yuva örüyor.',['Çamur taşımasını izle','sm+1','Gagasıyla sağlam kemerler kurduğunu gördün.'],['Pencereyi ona bırak','hap+2','Sabahları cıvıltıyla uyanıyorsun.'],
  ['Yuvayı bozmamaları için haber sal','itb+1','Görevliler pencereyi özenle temizledi.']);
 o('baharOt','Sofraya ilk taze otlar geldi.',['Yoğurtla ye','hp+1','Hafif bir yemek iyi geldi.'],['Adlarını öğren','sm+1','Nane ile oğul otunu ayırt ettin.'],
  ['Aşçının tarifini kaydet','hu.hat+1','Bir tutam otun yanına tarifini yazdın.']);
 o('baharGul','Bir şişe gül suyu için tek bir etiket hazırlayacaksın.',['Zarifçe tarih düş','hu.hat+2','Şişenin boynuna ince bir şerit bağladın.'],['Güle bir dize yaz','hu.siir+2','Şiirin kokuyla birlikte hatırlanacak.'],
  ['Şişenin ağzına tel süs yap','hu.kuyum+2','Şişenin boynuna bir gül sardın.']);
 o('baharUcurtma','Gökte iki uçurtmanın ipleri birbirine dolandı.',['Yön göster','ch+1','Sesini duyanlar ipleri gevşetti.'],['Rüzgârı incele','sm+1','Yukarıda havanın ters estiğini fark ettin.'],
  ['İki uçurtmaya bir hikâye yaz','hu.siir+1 hap+1','Hikâyende ipler düğüm olunca iki dost tanıştı.']);

 o=grup('*',6,120,'Yaz',2);
 o('yazSerin','Öğle sıcağı taş duvarları bile ısıttı.',['Serin saatte çalış','hp+1','Gün batımında dinçtin.'],['Islak örtü as','sm+1','Pencereden gelen hava serinledi.'],
  ['Öğle uykusuna yat','hap+1','Gölgede kısa bir uyku keyfini yerine getirdi.']);
 o('yazKayisi','Bir sepet kayısı aynı gün olgunlaştı.',['Dilimleyip kurut','sm+1','Güneşte küçülen meyvelerin tadı koyulaştı.'],['Komşulara dağıt','itb+1','Sepet sana incirle döndü.'],
  ['Meyveyi ezip şerbet yap','hp+1','Soğuk şerbet seni canlandırdı.']);
 o('yazSes','Ağustos böcekleri bütün gece susmadı.',['Seslerini taklit et','hu.musiki+2','İnce sesi uzun süre tutabildin.'],['Yatağını içeri taşı','hp+1','Sessizlikte dinlendin.'],
  ['Ses aralıklarını say','sm+1','Hava serinledikçe seslerin seyrekleştiğini fark ettin.']);
 o('yazGok','Yaz gecesinde gökyüzünden peş peşe ışıklar kayıyor.',['Sayılarını tut','sm+1','En yoğun saati kaydettin.'],['Bir dilek paylaş','ch+1','Dileğini duyan sana kendi sırrını söyledi.'],
  ['Gökyüzünü kâğıda işle','hu.hat+2','İncecik çizgiler o geceyi sakladı.']);
 o('yazKarpuz','Soğuk karpuzun en tatlı dilimi sana ayrıldı.',['Dilimleri eşitle','itb+1','Herkese bir parça düştü.'],['Afiyetle ye','hap+2','Serin tat damağında kaldı.'],
  ['Çekirdekleri ekmek için ayır','sm+1','Küçük kesene ilk tohumları doldurdun.']);
 o('yazGunes','Güneş ışığı duvardaki bakır tabağa vurdu.',['Yansımayı yönlendir','sm+1','Odanın karanlık köşesi aydınlandı.'],['İşlemesini incele','hu.kuyum+2','Kazıma çizgilerinin derinliğini gördün.'],
  ['Işığı bir gölge oyununda kullan','ch+1','Küçük gösterine kapıdan alkış geldi.']);

 o=grup('*',6,120,'Sonbahar',3);
 o('guzYaprak','Rüzgâr defterine sarı bir yaprak bıraktı.',['Damarlarını çiz','hu.hat+2','İnce çizgilerin elini açtı.'],['Ardına bir dize yaz','hu.siir+2','Yaprak bir ayrılık şiirine dönüştü.'],
  ['Yaprağı sevdiğin birine yolla','hap+1','Cevap olarak başka bir yaprak geldi.']);
 o('guzSis','Sabah sisi her şeyi görünmez kıldı.',['Seslerden yön bul','sm+1','Adım seslerinden kapıyı buldun.'],['Dinlenmek için fırsat bil','hp+1','Sisle birlikte yorgunluğun dağıldı.'],
  ['Sisin içinden türkü söyle','hu.musiki+2','Görmediğin bir ses sana eşlik etti.']);
 o('guzKestane','İlk kestaneler közde çatlamaya başladı.',['Kabuğunu soyup ikram et','ch+1','Sıcak bir sohbete kapı açtın.'],['Köz başında kal','hap+2','Ellerin ısındı, keyfin yerine geldi.'],
  ['Çatlayan kabuklarla ritim tut','hu.musiki+1','Tencere kapağı tefin oldu.']);
 o('guzTurna','Turnalar göç yolunda dar bir sıra kurdu.',['Dizilişi gözle','sm+1','Öndeki kuşun sık sık değiştiğini gördün.'],['Arkalarından ezgi çal','hu.musiki+2','Ezgin kanat vuruşlarına uydu.'],
  ['Turnalara selam yaz','hu.siir+2','Göç yoluna bir kıta bıraktın.']);
 o('guzFirtina','Sert rüzgâr panjuru sallayıp duruyor.',['Mandalı onar','hu.kuyum+1','Küçük bir tel sorunu çözdü.'],['Rüzgâra bir ad tak','hu.siir+1 hap+1','Koca uğultu, bir masal kahramanı oldu.'],
  ['Rüzgârın yönünü kaydet','sm+1','Yağmurdan önceki dönüşü gördün.']);
 o('guzElma','Kışlık elmaların bir kısmı ezilmiş.',['Sağlamları ayır','sm+1','Sepetin kalanını korudun.'],['Hoşaf yaptır','hap+1','Tarçın kokusu odayı doldurdu.'],
  ['Sağlamları ihtiyacı olanlara ver','itb+1','Kapıdan boş dönen sepetin ardından teşekkür geldi.']);
})();
