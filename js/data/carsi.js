/* Fiyatlar mevcut katalogla aynı ölçekte. Etki eşyayı kullanınca uygulanır.
   Satır: kalıcı anahtar, ad, fiyat, eylem, günlük metni, etki, ilk yıl, kuşanma gücü. */
const TEZGAH={
 Silahlar:[
 ['pala','Rumeli palası',6,'Pala talimi yap','Palanla tek hamlede hasır demetini ikiye ayırdın.','hu.kilic+3',0,3],
 ['kilic','Bursa çeliği kılıç',14,'Ustayla vuruş çalış','Bursalı ustayla akşama kadar vuruş çalıştın.','hu.kilic+4',0,4],
 ['gaddare','Gaddâre',18,'Kesme talimi yap','Gaddâreyle talim ederken bileğin güçlendi.','hu.kilic+3 hp+1',0,4],
 ['kemankes','Menzil yayı',12,'Menzil oku at','Menzil okun son taşın ötesine düştü.','hu.ok+4',0,3],
 ['tir','Tatar yayı',7,'At üstünde nişan al','Atın dörtnala giderken hedefi tutturdun.','hu.ok+3',0,2],
 ['yatag','Gümüş saplı yatağan',28,'Yatağanla gösteri yap','Gümüş saplı yatağanınla meydana çıktın.','hu.kilic+2 ch+2',1500,5]],
 Giyim:[
 ['sal','Keşmir şalı',4,'Kış meclisinde kuşan','Keşmir şalına sarınıp kış meclisine katıldın.','ch+2 hp+1'],
 ['cepken','Sırmalı cepken',2,'Cirit meydanında giy','Cirit meydanında sırmalı cepkenin dikkat çekti.','ch+2'],
 ['bini','Çuhadan biniş',3,'Alaya katıl','Çuha binişinle alayın başında yer aldın.','itb+1 ch+1'],
 ['cizme','Sahtiyan çizme',1.5,'Kır gezisine çık','Yeni çizmelerinle kırlarda uzun bir yürüyüş yaptın.','hp+2'],
 ['kemer','İşlemeli kuşak',2.5,'Bayramda bağla','Bayram sabahı işlemeli kuşağını bağladın.','ch+1 hap+2'],
 ['seraser','Seraser hilat',35,'Kabul merasiminde giy','Konuklarını seraser hilatinle karşıladın.','itb+2 ch+2']],
 Mücevher:[
 ['akik','Akik mühür yüzüğü',7,'Mührünle mektup gönder','Mektubunun balmumuna akik mührünü bastın.','itb+2'],
 ['firuze','Firuze iğne',3,'Sarığına iliştir','Firuze iğneyi sarığının kıvrımına tutturdun.','ch+2'],
 ['incidizi','Basra incileri',22,'İncileri sergile','Basra incilerini mecliste sergiledin.','itb+1 ch+2'],
 ['zumrut','Zümrütlü pazubent',45,'Ziyafette tak','Ziyafette zümrüt pazubendin konuşuldu.','ch+3'],
 ['yakut','Yakut kakmalı toka',17,'Kakma işini incele','Tokanın üzerindeki yakut kakmayı büyüteçle inceledin.','hu.kuyum+3'],
 ['zincir','Burma altın zincir',13,'Halka örmeyi dene','İnce altın tellerden bir zincir ördün.','hu.kuyum+2 hap+1']],
 Musiki:[
 ['tanbur','Ceviz tanbur',4,'Tanbur çal','Tanburunla hüzzam makamında bir eser çaldın.','hu.musiki+3 hap+1'],
 ['kanun','Sedefli kanun',8,'Kanunla taksim yap','Kanunla uzun bir taksim yaptın.','hu.musiki+4'],
 ['rebap','Deri gövdeli rebap',2,'Rebapla ilahi çal','Rebabın eşliğinde bir ilahi söyledin.','hu.musiki+2 hap+2'],
 ['kudum','Bakır kudüm',1.4,'Usul çalış','Kudümle ağır bir usul çalıştın.','hu.musiki+2'],
 ['bendir','Kasnaklı bendir',.6,'Ritim tut','Bendirinle faslın ritmini tuttun.','hu.musiki+1 hap+1'],
 ['kemence','Yaylı kemençe',3,'Fasla eşlik et','Kemençenle saz heyetine katıldın.','hu.musiki+2 ch+1']],
 Kitaplar:[
 ['mesnevi','Mesnevî nüshası',8,'Beyitleri yorumla','Mesnevî’den birkaç beyti hocanla yorumladın.','hu.siir+3 sm+1'],
 ['siyaset','Siyasetnâme',12,'Hükümdar öğütlerini oku','Siyasetnâme’nin kenarına kendi notlarını düştün.','sm+2 itb+1'],
 ['tib','Resimli tıp risalesi',11,'Şifalı bitkileri araştır','Tıp risalesindeki otları bahçende aradın.','hp+2 sm+1'],
 ['bahriye','Kitâb-ı Bahriye',32,'Limanları incele','Kitâb-ı Bahriye’deki limanları karşılaştırdın.','sm+3',1526],
 ['tarihce','Hanedan vekayinâmesi',6,'Atalarını araştır','Vekayinâmede büyük dedenin seferlerini okudun.','sm+2'],
 ['lugat','Farsça lügat',3,'Yeni kelimeler öğren','Farsça lügatinden yeni kelimeler öğrendin.','hu.siir+1 sm+1']],
 'Hat ve nakış':[
 ['kamis','Kamış kalem',.1,'Harf meşk et','Kamış kaleminle bir sayfa harf meşk ettin.','hu.hat+2'],
 ['hokka','Pirinç hokka',.7,'İs mürekkebi karıştır','Hokkanda is mürekkebini kıvamına getirdin.','hu.hat+1 sm+1'],
 ['makta','Kemik makta',.4,'Kalem ağzını düzelt','Maktanın üzerinde kaleminin ağzını düzelttin.','hu.hat+1'],
 ['divit','Gümüş divit',4,'Mektup yaz','Gümüş divitinle bir mektup yazdın.','hu.hat+2 ch+1'],
 ['muhur','Mühre taşı',.5,'Kâğıt parlat','Kâğıdı mühreyle parlatıp yazıya hazırladın.','hu.hat+1 hap+1'],
 ['cetvel','Abanoz cetvel',.3,'Satır düzeni kur','Cetvelinle sayfanın satırlarını belirledin.','hu.hat+1 sm+1'],
 ['firca','Samur fırça',1,'Minyatür boya','Samur fırçanla bir av minyatürü boyadın.','hu.hat+2 hap+1'],
 ['ebru','Ebru teknesi',3,'Lale ebrusu yap','Teknedeki laleyi kâğıda aktardın.','hap+3 hu.hat+1'],
 ['rahle','Kündekâri rahle',5,'Kitabe kopyala','Rahlenin başında eski bir kitabeyi kopyaladın.','hu.hat+2 sm+1'],
 ['tezhip','Tezhip takımı',12,'Bir sayfayı tezhiple süsle','Yazmanın ilk sayfasına altın bezemeler işledin.','hu.hat+2 hu.kuyum+2']],
 Sofra:[
 ['sini','Dövme bakır sini',1.2,'Yer sofrası kur','Bakır sininin çevresine minderleri dizip sofra kurdun.','hap+2'],
 ['ibrik','Tombak ibrik',3,'Konuklara su ikram et','Tombak ibrikle konuklarına su ikram ettin.','itb+1'],
 ['kase','İznik çini kâse',2,'Hoşaf sun','İznik kâsesinde kayısı hoşafı sundun.','ch+1 hap+1'],
 ['surahi','Beykoz camı sürahi',9,'Gül şerbeti dağıt','Gül şerbetini cam sürahiden kadehlere doldurdun.','itb+1 ch+2',1800],
 ['sahan','Kapaklı gümüş sahan',8,'Saray aşçılarını ağırla','Aşçıları kendi sofranda ağırladın.','itb+2'],
 ['kupa','Seladon kupa',4,'Sakin bir akşam geçir','Seladon kupan elinde, avluda sakin bir akşam geçirdin.','hap+3'],
 ['cezve','Uzun saplı cezve',.5,'Kahve pişir','Kahvenin köpüğünü taşırmadan cezveyi ateşten aldın.','hap+2',1555],
 ['fincan','Zarflı kahve fincanı',2,'Kahve sohbeti düzenle','Zarflı fincanlarla kahve ikram ettin.','ch+2',1555],
 ['kasik','Sedefli kaşık takımı',2,'Sedef işini çalış','Kaşık saplarındaki sedef desenlerini çalıştın.','hu.kuyum+2'],
 ['guld','Gülabdan',5,'Meclise gül suyu serp','Gülabdandan konuklarının avucuna gül suyu serptin.','ch+2 hap+1']],
 Dokuma:[
 ['usak','Uşak madalyon halısı',25,'Kabul odasına ser','Uşak halısını kabul odasına serdirdin.','itb+2 ch+1',1500],
 ['kilim','Yörük kilimi',.8,'Çayırda dinlen','Kilimini çayıra serip dinlendin.','hap+2'],
 ['atlasK','Bursa ipek perdesi',4,'Odayı gölgele','Bursa ipeğinden perdelerle odayı gölgeledin.','hap+2 hp+1'],
 ['minder','Kadife minder',1,'Dinlen','Kadife minderine yaslanıp dinlendin.','hp+1 hap+1'],
 ['yorgan','Yün yorgan',1.5,'Erken uyu','Yün yorganının altında erkenden uyudun.','hp+2'],
 ['pes','Peştamal takımı',.3,'Hamama git','Peştamalını alıp hamama gittin.','hp+1'],
 ['bohca','Sırma bohça',.7,'Çeyiz hazırlat','Sırma bohçayla çeyiz hazırlattın.','hap+2'],
 ['cad','İşlemeli otağ',45,'Kırda meclis topla','Otağını kırda kurdurup dostlarını topladın.','itb+2 hap+2'],
 ['seccade','Gördes seccadesi',6,'Sessizliğe çekil','Gördes seccadeni serip sessizliğe çekildin.','hap+3',1600],
 ['sedir','Şam kumaşlı sedir',11,'Şairleri ağırla','Şairleri Şam kumaşlı sedirinde ağırladın.','hu.siir+2 ch+1']],
 'Bahçe':[
 ['gulf','Isparta gülü',.5,'Gül suyu çıkar','Topladığın gül yapraklarından gül suyu çıkardın.','hap+2'],
 ['lales','Lale soğanı sandığı',2,'Tarh düzenle','Laleleri renklerine göre tarhlara ayırdın.','hap+2 ch+1'],
 ['servi','Servi fidanları',3,'Servili yol açtır','Bahçede iki yanı servili bir yol açtırdın.','itb+1 hap+1'],
 ['narag','Nar fidanı',.6,'Nar topla','Daldan taze nar topladın.','hp+1 hap+1'],
 ['yasemin','Yasemin çardağı',5,'Çardakta şiir yaz','Yasemin çardağında iki beyit yazdın.','hu.siir+2 hap+2'],
 ['fis','Mermer fıskiye',16,'Havuz başında serinle','Mermer fıskiyenin yanında serinledin.','hp+2 hap+2'],
 ['kus','Oymalı kuş evi',1.2,'Kuşlara yem ver','Kuş evinin önüne bir avuç yem bıraktın.','hap+2'],
 ['limon','Limon ağacı',1,'Limonata yap','Ağacından topladığın limonlarla limonata yaptın.','hp+2'],
 ['bahmak','Bağ makası',.2,'Gülleri buda','Bağ makasınla gülleri budadın.','hp+1'],
 ['salin','Ahşap salıncak',1.5,'Bahçede eğlen','Salıncağında akşam serinliğinin tadını çıkardın.','hap+3']],
 'İlim':[
 ['usturlap','Pirinç usturlap',12,'Yıldız yüksekliği ölç','Usturlapla Kutup Yıldızı’nın yüksekliğini ölçtün.','sm+3'],
 ['pusula','Denizci pusulası',4,'Rota çiz','Pusulanla bir deniz rotası çizdin.','sm+2'],
 ['kum','Kum saati',1,'Zaman tut','Kum saatiyle talim süreni ölçtün.','sm+1'],
 ['kure','Gök küresi',18,'Takımyıldızları ara','Gök küresindeki takımyıldızları gökyüzünde buldun.','sm+3 hap+1'],
 ['pergel','Çelik pergel',.5,'Geometrik desen çiz','Pergelinle sekiz köşeli bir yıldız çizdin.','sm+1 hu.hat+1'],
 ['terazi','Hassas sarraf terazisi',5,'Ayar ölç','Sarraf terazisinde altın tarttın.','hu.kuyum+2 sm+1'],
 ['rub','Rub‘ tahtası',2,'Vakit hesapla','Rub‘ tahtasıyla öğle vaktini hesapladın.','sm+2'],
 ['mercek','Kristal büyüteç',7,'Taş kusurlarını incele','Merceğinle zümrüdün içindeki ince çatlağı gördün.','hu.kuyum+3'],
 ['durbin','Pirinç dürbün',30,'Ufku gözle','Dürbününle ufuktaki yelkenleri saydın.','sm+2 hap+2',1610],
 ['saat','Çalar masa saati',55,'Dişli düzenini çöz','Masa saatinin dişli düzenini çözdün.','sm+3 hu.kuyum+1',1550]],
 'Oyun ve spor':[
 ['satranc','Fildişi satranç takımı',9,'Satranç oyna','Fildişi taşlarla uzun bir satranç oyunu oynadın.','sm+2 hap+2'],
 ['tavla','Sedef kakmalı tavla',3,'Tavla turnuvası kur','Tavla turnuvası için eşleşmeleri belirledin.','hap+3'],
 ['mangala','Ceviz mangala',.7,'Hamle hesapla','Mangala taşlarını sayıp son hamleni yaptın.','sm+1 hap+1'],
 ['cirit','Dişbudak cirit',1,'Cirit at','Dişbudak ciridini meydanın öbür ucuna attın.','hp+2 ch+1'],
 ['gurz','Talim gürzü',2,'Kol gücü çalış','Talim gürzüyle kollarını çalıştırdın.','hp+2 hu.kilic+1'],
 ['kalkan','Hasır kalkan',3,'Savunma çalış','Hasır kalkanınla kılıç darbelerini karşıladın.','hu.kilic+3'],
 ['hedefTahta','Hasır hedef',.6,'Nişan çalış','Hasır hedefin merkezine üç ok gönderdin.','hu.ok+2'],
 ['zihgir','Boynuz zihgir',1,'Kiriş bırakma çalış','Zihgirle kirişi bırakmayı çalıştın.','hu.ok+2'],
 ['top','Meşin top',.2,'Avluda top oyna','Avluda meşin topla oynadın.','hp+1 hap+1'],
 ['ucurtma','İpek uçurtma',.3,'Uçurtma uçur','İpek uçurtmanı çatıların üzerine çıkardın.','hap+2']],
 Kiler:[
 ['bal','Karakovan balı',.25,'Bal ye','Kahvaltıda karakovan balını yedin.','hp+2'],
 ['lokum','Güllü lokum',.35,'Lokum ikram et','Güllü lokumu konuklarına ikram ettin.','ch+2',1770],
 ['macun','Baharatlı macun',.5,'Macundan tat','Baharatlı macundan bir kaşık tattın.','hp+2 hap+1'],
 ['incir','Aydın inciri',.12,'İncir ye','Aydın incirlerini yedin.','hap+1'],
 ['hurma','Medine hurması',.45,'İftarda paylaş','İftarda hurmanı paylaştın.','itb+1 hap+1'],
 ['zerde','Safranlı zerde',.8,'Zerde dağıt','Mahalleye safranlı zerde dağıttın.','itb+2'],
 ['kaymak','Manda kaymağı',.25,'Kahvaltıya katıl','Sıcak ekmeğin üzerine manda kaymağı sürdün.','hap+2'],
 ['sorbe','Vişne şerbeti',.2,'Şerbet iç','Soğuk vişne şerbetini içtin.','hp+1 hap+1'],
 ['kahveci','Yemen kahvesi kesesi',.65,'Kahve kavur','Yemen kahvesini ağır ateşte kavurdun.','sm+1 hap+2',1555],
 ['badem','Badem ezmesi',.4,'Tatlı ikram et','Badem ezmesini misafirlerine ikram ettin.','ch+1 hap+2']]
};
for(const [c,rows] of Object.entries(TEZGAH)){
 if(!ITEMCAT.includes(c))ITEMCAT.push(c);
 for(const [id,t,p,action,sonuc,use,y0,guc] of rows){
  const tek=c==='Kiler';
  ITEMS.push({k:'mal_'+id,c,t,p,action,sonuc,use,y0,guc,tek,s:action+(tek?' · tek kullanımlık':'')});
 }
}
