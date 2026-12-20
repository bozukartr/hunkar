/* Hünkâr — olay havuzu
 Biçim: [id, evreler, minYaş, maxYaş, kategori, metin, seçenekler, {c:koşul, w:ağırlık, once:1}]
 Evreler: b bebek, c Enderun, s sancak, p padişah, k kafes, * hepsi (bebek hariç)
 Seçenek: [etiket, etki, sonuç, şans, başarısızEtki, başarısızSonuç, zincir] ya da {l, fn, need, nl}
 Şans: sayı (0-1) ya da stat adı ('sm', 'hp', 'ord', 'hu.siir'...)
 Belirteçler: {k} kardeş, {kk} kafesteki kardeş, {h} haseki, {c} yetişkin oğul, {dk} evlenecek kız,
  {cc} herhangi çocuk, {n} komşu devlet, {pv} eyalet, {y} erkek adı, {z} kadın adı, {v} sadrazam,
  {m} anne, {f} baba, {r} hükümdar, {s} sancak, {me} sen */
const EVS=[
/* ---------- bebeklik ---------- */
['ilkSoz','b',2,4,'Aile','İlk kelimeni söylemek üzeresin. Dadın ve annen başında bekliyor.',[
 ['"Ana"','mrel+8 hap+2','Annen sevinçten ağladı.'],
 ['"Taht"','frel+6 ch+2','Baban bunu duyunca kahkahayla güldü; saray günlerce konuştu.'],
 ['"Helva"','hap+4','Helvahane ustası sana özel helva gönderdi.']],{once:1}],
['bebekHasta','b',1,5,'Sağlık','Ateşlendin. Saray hekimleri başında nöbet tutuyor.',[
 ['Hekimbaşına güven','','Ateşin düştü, toparlandın.','hp','hp-12','Uzun süre hasta yattın; bünyen zayıfladı.'],
 ['Annenin şifalı otları','mrel+4','Annenin hazırladığı ıhlamur ve bal iyi geldi.',.8,'hp-8','Otlar işe yaramadı; hastalık uzadı.']]],
['oyuncak','b',3,5,'Saray','Babanın gönderdiği oyuncak kılıç ile tahta at arasında seçim yapman gerekiyor.',[
 ['Tahta kılıç','hu.kilic+3 ch+1','Bütün gün lalanla kılıç oynadın.'],
 ['Tahta at','hp+2 hap+3','Atına "Yıldırım" adını verdin.']],{once:1}],

/* ---------- Enderun ---------- */
['hoca','c',6,13,'Eğitim','Hocan Molla {y} derslerde dalgın olduğunu babana bildirmekle tehdit ediyor.',[
 ['Daha çok çalışacağına söz ver','sm+5 hap-3','Söz verdin ve tuttun. Hocan memnun.'],
 ['Umursama','hap+2','Hoca bir şey demedi. Şanslısın.',.5,'frel-8','Hoca babana şikâyet etti. Baban hiddetlendi.']]],
['yaris','c',8,13,'Aile','Kardeşin {k} seninle at yarışına girmek istiyor. Bütün saray izleyecek.',[
 ['Yarış','ch+4 destek+2 krel-4','{k}\'i geçtin! Saray halkı alkışladı.','hp','hap-4','{k} yarışı kazandı.'],
 ['Kibarca reddet','krel+3','Yarışmadın. Aranız iyi.']]],
['yilan','c',6,12,'Saray','Harem bahçesinde, havuz kenarında bir yılan gördün!',[
 ['Bağırarak kaç','hap-2','Bağırışını duyan baltacılar yılanı yakaladı.'],
 ['Taşla kovala','ch+3 tr:Cesur','Yılanı kovdun. Cesaretin dillere düştü.',.8,'hp-10','Yılan seni ısırdı! Hekimler zor kurtardı.']]],
['lala','c',6,12,'Eğitim','Lalan {y} Ağa sana Şam işi gerçek bir kılıç hediye etti.',[
 ['Hemen talime başla','hu.kilic+6 hp+2','Kılıçla yaptığın ilk talimde lalanı şaşırttın.'],
 ['Duvara as, hayran hayran bak','hap+3','Her gece kılıca bakarak uyudun.']],{once:1}],
['fil','c',6,13,'Saray','Hint diyarından saraya bir fil hediye geldi!',[
 ['Fili besle','hap+5','Fil hortumuyla elinden şeker aldı.'],
 ['Fil\'e bin','ch+5 hap+5','Filin sırtında bahçede tur attın; herkes seni konuştu.','hp','hp-8 hap-3','Filin sırtından düşüp kolunu incittin.']],{once:1}],
['oruc','c',7,11,'Saray','Ramazan geldi. İlk kez bütün gün oruç tutmak istiyorsun.',[
 ['Oruç tut','hap-2 ch+2 frel+4','İftarda babanın yanında oturdun; seninle gurur duydu.'],
 ['Henüz küçüğüm','hap+2','Annen, seneye tutarsın dedi.']],{once:1}],
['kopya','c',9,13,'Eğitim','Enderun\'dan arkadaşın {y} imtihanda sana kopya vermeyi teklif etti.',[
 ['Kabul et','hap+3','Kimse fark etmedi.',.6,'frel-8 sm-1','Hocan yakaladı ve babana söyledi.'],
 ['Reddet, kendin çalış','sm+3','Zor oldu ama imtihanı kendi bilginle geçtin.']]],
['sunnet','c',7,10,'Saray','Senin ve kardeşlerinin sünnet düğünü için Atmeydanı\'nda haftalarca şenlik yapılacak.',[
 ['Cambazları ve hokkabazları izle','hap+8','Hayatının en eğlenceli haftasıydı.'],
 ['Halka şeker ve akçe saçtır','ch+4 destek+2','Halk "Şehzademiz çok yaşa!" diye bağırdı.']],{once:1}],
['sahin','c',7,13,'Saray','Has bahçede kanadı kırık bir şahin buldun.',[
 ['Kendin bakıp iyileştir','hap+4 sm+1','Haftalar sonra şahin elinden uçtu, geri döndü.'],
 ['Şahincibaşına ver','sm+1','Şahincibaşı sana şahin terbiyesini anlattı.']]],
['zorba','c',8,13,'Aile','{k} seni Enderun\'da herkesin önünde küçük düşürdü.',[
 ['Kavgaya tutuş','ch+5 krel-10','{k}\'i yere serdin. Artık senden çekiniyor.','hp','hp-6 hap-5 krel-4','Kavgayı kaybettin; burnun kanadı.'],
 ['Hocalara şikâyet et','krel-5 frel+2','Hocalar {k}\'i cezalandırdı.'],
 ['Sabret','hap-3 sm+1','Sustun. İçinde bir kin büyüdü.']]],
['dil','c',8,13,'Eğitim','Saraydaki bir tercüman sana İtalyanca öğretmeyi teklif ediyor.',[
 ['Öğren','sm+4','Artık Venedik mektuplarını okuyabiliyorsun.'],
 ['Farsça ve Arapça yeter','hu.siir+3','Acem şairlerini okumaya devam ettin.']]],
['yuzuk','c',7,13,'Harem','Annen {m} Hatun\'un yüzüğü kayboldu; bir cariye suçlanıyor.',[
 ['Gerçeği araştır','mrel+6 ch+3','Yüzüğü bir saksağanın yuvasında buldun! Cariye kurtuldu.','sm','hap-2','Bir şey bulamadın.'],
 ['Karışma','mrel-2','Cariye Eski Saray\'a sürüldü.']]],
['bayram','c',6,13,'Aile','Bayram. Babanın elini öpme sırası sende.',[
 ['Hediyeyle git','frel+6','Baban hediyeni beğendi.'],
 ['Ezberlediğin bir şiiri oku','frel+10 ch+3 hu.siir+2','Baban gözleri dolarak dinledi.','sm','frel-3 hap-3','Şiirin ortasında unuttun; kekeledin.']]],
['cicek','c',6,13,'Sağlık','Sarayda çiçek hastalığı salgını başladı.',[
 ['Dayan','','Hastalığı hafif atlattın.','hp','hp-18','Çiçek hastalığı seni haftalarca yatağa düşürdü.'],
 ['Saraydan uzaklaş','hap-2','Topkapı\'dan Edirne\'ye götürüldün; hastalık sana uğramadı.']]],
['satranc','c',9,13,'Eğitim','Babanın veziri seni satranca davet etti.',[
 ['Bütün dikkatinle oyna','sm+3 ch+2','Veziri mat ettin! Baban bunu duydu.','sm','hap-2 sm+1','Kaybettin ama çok şey öğrendin.'],
 ['Kasten kaybet','vsad+5','Vezir sana sıcak davranmaya başladı.']]],

/* ---------- sancak ---------- */
['kurak','s',14,99,'Sancak','Sancağında kuraklık oldu. Köylüler vergi indirimi istiyor.',[
 ['Vergiyi indir','akce-20 destek+5','Vergiyi indirdin. Halk sana dua ediyor.'],
 ['Vergiyi topla','akce+20 destek-3','Vergiyi topladın. Köylüler küskün.']]],
['aga','s',14,99,'Sancak','Bir yeniçeri ağası gizlice sana bağlılık sözü vermek istiyor. Babanın haberi olursa kızar.',[
 ['Kabul et','destek+8','Ağa artık senin adamın.',.75,'destek+8 frel-15 hap-6','Baban durumu öğrendi; sert bir name gönderdi.'],
 ['Reddet ve babana bildir','frel+8','Baban sadakatini takdir etti.']]],
['dedikodu','s',14,99,'Sancak','Kardeşin {k}\'in adamları sancağında senin aleyhine dedikodu yayıyor.',[
 ['Adamlarını sancaktan kov','destek+3 krel-10','Casusları sancaktan sürdün.'],
 ['Onun sancağına da adam gönder','destek+5 krel-15','Şimdi o da rahat uyuyamayacak.',.7,'frel-10','Baban kardeşler arasındaki bu oyunu duydu ve öfkelendi.'],
 ['Görmezden gel','destek-2','Dedikodular yayılmaya devam etti.']]],
['eskiya','s',14,99,'Sancak','Sancak sınırında eşkıyalar bir köyü bastı.',[
 ['Bizzat at sür','destek+8 ch+3 hu.kilic+3','Eşkıyayı bizzat dağıttın. Adın her yerde.','hu.kilic','hp-15 destek+4','Eşkıyayı dağıttın ama kolundan ok yarası aldın.'],
 ['Beylerini gönder','destek+2','Beylerin eşkıyayı yakaladı.']]],
['vezirPara','s',14,99,'Sancak','Babanın sadrazamı {v}, desteği karşılığında 50 akçe istiyor.',[
 {l:'Öde',f:'akce-50 destek+9 vsad+10',r:'Paşa artık senin tarafında.',need:s=>s.p.akce>=50,nl:'50 akçe gerekiyor'},
 ['Reddet','vsad-10','Paşa seni unutmayacak.']]],
['lalaOgut','s',14,30,'Sancak','Lalan {y} Paşa, babana karşı sabırsız davrandığını söylüyor.',[
 ['Öğüdünü dinle','sm+2 frel+3','Babana daha hürmetli mektuplar yazmaya başladın.'],
 ['"Ben şehzadeyim!"','ch+2 frel-3','Lalan başını önüne eğdi.']]],
['tuccar','s',14,99,'Sancak','Sancağına gelen Venedikli tüccarlar pazar yeri açmak istiyor.',[
 ['İzin ver','akce+30 destek-1','Pazar kuruldu; kesen doldu.'],
 ['Reddet','destek+1','Yerli esnaf memnun.']]],
['akin','s',14,99,'Sancak','Uç beyleri senin adınla sınır ötesine akın yapmak istiyor.',[
 ['İzin ver','akce+40 destek+6 ch+3','Akıncılar ganimetle döndü; adın uçlarda yayıldı.',.6,'frel-12 destek+2','Baban izinsiz akına çok kızdı.'],
 ['Yasakla','frel+3','Baban sağduyunu takdir etti.']]],
['kadi','s',14,99,'Sancak','Sancağının kadısının rüşvet aldığı ortaya çıktı.',[
 ['Azlet','destek+4 ch+1','Yeni kadı adil biri çıktı.'],
 ['Payını al, sus','akce+15 destek-2','Kesen doldu, vicdanın değil.']]],
['dervis','s',14,99,'Ulema','Bir derviş tekkesi senin için "Bu şehzade padişah olacak" diye dua ediyor.',[
 ['Tekkeyi ziyaret et','destek+4 hap+2','Dervişler semâ ederken sana dua ettiler.'],
 ['Tekkeye vakıf bağışla','akce-30 destek+7','Söylenti bütün Anadolu\'ya yayıldı.'],
 ['Önemseme','','Dervişler küstü.']]],
['divanCagri','s',14,99,'Aile','Baban seni İstanbul\'a, divan toplantısına çağırdı.',[
 ['Hemen yola çık','frel+6 sm+2 destek+3','Divanda yaptığın konuşma çok beğenildi.'],
 ['Hastalığını bahane et','frel-8','Baban gelmediğine çok kızdı.']]],
['ittifak','s',14,99,'Aile','{k} sana gizli bir mektup gönderdi: "Babamız ölünce birbirimize kılıç çekmeyelim."',[
 ['Kabul et','krel+15','Kardeşinle aranızda gizli bir ahit var artık.'],
 ['Reddet','krel-10 destek+2','{k}\'in yüzü asıldı.'],
 ['Mektubu babana göster','frel+8 krel-25','Baban {k}\'i azarladı.']]],
['sel','s',14,99,'Sancak','Sancağında sel felaketi oldu; köprüler yıkıldı.',[
 {l:'Kendi kesenden yardım et',f:'akce-40 destek+7 hap+2',r:'Yıkılan köprüleri kendi akçenle yaptırdın.',need:s=>s.p.akce>=40,nl:'40 akçe gerekiyor'},
 ['Beylere yükle','destek-2','Beyler homurdandı ama yaptılar.']]],
['vezirKizi','s',16,40,'Harem','Babanın vezirlerinden biri kızı {z} Hanım\'ı sana vermek istiyor.',[
 {l:'Kabul et',fn:d=>{addHaseki(d.z);FX('destek+6 hap+4');return'{z} Hanım ile evlendin. Vezir artık senin tarafında.'}},
 ['Kibarca reddet','destek-1','Vezir biraz bozuldu.']]],
['kemankes','s',14,99,'Hüner','Sancağına ünlü bir kemankeş geldi.',[
 ['Ondan ders al','hu.ok+8','Okun her gün biraz daha uzağa gidiyor.'],
 ['Yarışma düzenle','akce-10 ch+3 destek+2','Halk yarışmayı çok sevdi.']]],
['hafiye','s',14,99,'Saray','Babanın hafiyelerinin seni izlediği söyleniyor.',[
 ['Dikkatli ol, hürmetini artır','hap-2 frel+2','Sözlerine dikkat ettin.'],
 ['Hafiyeyi yakala','destek+3','Hafiyeyi yakalayıp parayla kendi tarafına çektin.','sm','frel-6','Yakalamaya çalışırken iş büyüdü; baban kırıldı.']]],
['sancakKiz','s',16,40,'Harem','Sancakta, av dönüşü bir köy pınarında {z} adında güzel bir kızla karşılaştın.',[
 {l:'Onu saraya al',fn:d=>{addHaseki(d.z);FX('hap+6');return'{z} artık senin hasekin.'}},
 ['Sadece selam ver','hap+1','Yoluna devam ettin.']]],

/* ---------- saltanat ---------- */
['yangin','p',0,99,'Halk','Büyük İstanbul yangını! Mahalleler kül oldu.',[
 ['Hazineden yardım et','hz-15 halk+12','Yanan evler hazineden yeniden yaptırıldı.'],
 ['Yeniçerileri söndürmeye gönder','yen-4 halk+6','Yeniçeriler yangını söndürdü ama yağma da yaptılar.'],
 ['Halk kendi baksın','halk-12','Halk sarayın kayıtsızlığını konuşuyor.']]],
['elci','p',0,99,'Diplomasi','{n} elçisi bir ticaret ahitnamesi önerdi.',[
 ['İmzala','hz+10 ulm-3 nrel+15','Gümrük gelirleri artacak.'],
 ['Daha iyi şartlar iste','hz+16 nrel+5','Elçi şartlarını kabul etti!','sm','nrel-10','Elçi gücenip gitti.'],
 ['Reddet','nrel-8','Elçi eli boş döndü.']]],
['rusvet','p',0,99,'Devlet','Sadrazam {v}\'nın rüşvet aldığı konuşuluyor.',[
 {l:'Soruştur',fn:()=>{const v=S.of.sadr;if(v.sad<50){const o=v.name;S.of.sadr=newOff();FX('hz+10 halk+5');return`Suç sabit görüldü. ${o}'nın malına el konuldu.`}FX('vsad-8');return'Paşa temize çıktı ama gücendi.'}},
 ['Görmezden gel','hz-5 halk-3','Dedikodular sürüyor; hazineden akçe eksiliyor.']]],
['sinir','p',0,99,'Ordu','{n} sınır kalelerine baskın yaptı.',[
 {l:'Sefer ilan et',fn:d=>{chain({id:'sefer',d:{n:d.n}});return'Ordu sefere hazırlanıyor.'}},
 ['Elçi gönder','nrel+10','Elçin ustaca konuştu; tazminat alındı.','sm','halk-4 nrel-10','Elçilik sonuçsuz kaldı. Sınır boyu tedirgin.'],
 ['Sınır kalelerini tahkim et','hz-8 ord+3','Kaleler güçlendirildi.']]],
['kanun','p',0,99,'Ulema','Ulema, son kanunnamenin bazı maddelerinin şer\'e aykırı olduğunu söylüyor.',[
 ['Maddeleri geri çek','ulm+8 halk-3','Ulema memnun.'],
 ['Israr et','ulm-12 halk+4','Kanun yürürlükte kaldı. Medreselerde homurtu var.'],
 ['Şeyhülislâmdan fetva al','ulm+2 halk+2','Fetva çıktı; tartışma kapandı.','sm','ulm-6','Şeyhülislâm fetva vermedi.']],{c:s=>s.f.kanun>0}],
['sair','p',0,99,'Saray','Acem diyarından gelen bir şair, seni öven bir kaside sundu.',[
 ['Ödüllendir','hz-3 ch+4 hap+3','Şaire bir kese altın ve kürk verdin.'],
 ['Ona nazire yaz','ch+6 hu.siir+4','Nazirene şair bile hayran kaldı.','hu.siir','hap-3','Nazire pek tutmadı; şair kibarca güldü.'],
 ['Dinleyip gönder','','Şair biraz bozuldu.']]],
['sehzade','p',0,99,'Aile','Oğlun Şehzade {c} adını duyuruyor. Yeniçeriler onu çok seviyor.',[
 ['Gurur duy','hap+5 crel+6','Oğlunla gurur duyuyorsun.',.85,'yen-8 hap+2','Ocak arasında "genç padişah" lafları dolaşmaya başladı.'],
 ['Onu yakından izlet','crel-10','Hafiyeler şehzadenin peşinde.'],
 {l:'Onu veliaht ilan et',fn:d=>{S.veliaht=d.c;FX('crel+15 yen+3',d);return'{c} artık resmen veliahdın.'}}]],
['cariyeEv','sp',16,55,'Harem','Harem\'de {z} adında bir cariye dikkatini çekti. Musikiye yatkın ve zeki biri.',[
 {l:'Haseki yap',fn:d=>{addHaseki(d.z);FX('hap+6');if(S.mother.alive&&chance(.3))FX('mrel-6');return'{z} Hatun artık hasekin.'}},
 ['İlgilenme','','Bir şey demeden yürüyüp gittin.']],{c:s=>s.harem.filter(h=>h.alive).length<5,w:2}],
['kizEvlilik','p',0,99,'Aile','Kızın {dk} Sultan\'ı evlendirme vakti geldi.',[
 {l:'Sadrazamla evlendir',fn:d=>{kid(d.dk).wed=1;FX('vsad+18');return'{dk} Sultan, {v} ile evlendi. Paşa artık damadın.'}},
 {l:'Kaptan-ı Deryayla evlendir',fn:d=>{kid(d.dk).wed=1;S.of.kap.sad=cl(S.of.kap.sad+18);FX('don+4');return`{dk} Sultan, ${S.of.kap.name} ile evlendi.`}},
 {l:'Sevdiği genç bir beyle evlendir',fn:d=>{kid(d.dk).wed=1;FX('drel+12 hap+3');return'Kızın sevdiği beyle evlendi; çok mutlu.'}}]],
['tagsis','p',0,99,'Devlet','Defterdar, akçenin gümüş ayarını düşürmeyi öneriyor. Hazine hemen dolar ama esnaf ve yeniçeri anlarsa...',[
 ['Uygula','hz+18 halk-6 yen-8','Yeni akçeler basıldı. Çarşıda homurtu var.'],
 ['Kabul etme','','Akçenin ayarı korundu.']]],
['kitlik','p',0,99,'Halk','Anadolu\'da kıtlık var. Ekmek fiyatları uçtu.',[
 ['Devlet ambarlarını aç','hz-10 halk+10','Halk karnını doyurdu.'],
 ['Narhı yükselt','hz+5 halk-8','Fırıncılar memnun, halk değil.'],
 ['Mısır\'dan buğday getirt','hz-6 don-2 halk+7','Kadırgalar buğdayla döndü.']]],
['kuyrukluYildiz','p',0,99,'Ulema','Gökyüzünde kuyruklu yıldız göründü. Müneccimbaşı uğursuzluk diyor.',[
 ['Rasathane kurdur','hz-10 sm+4 ulm-6','Rasathane kuruldu; bazı ulema itiraz etti.'],
 ['Dualar okut','ulm+5 halk+2','Bütün camilerde dualar okundu.'],
 ['Gülüp geç','hap+1','Yıldız birkaç gece sonra kayboldu.']]],
['matbaa','p',0,99,'Devlet','Bir Avrupalı usta İstanbul\'a matbaa kurmak istiyor.',[
 ['İzin ver','sm+3 ulm-8 halk+2','İlk kitaplar basıldı. Hattatlar huzursuz.'],
 ['Sadece gayrimüslimlere izin ver','ulm-2 hz+3','Matbaa Galata\'da kuruldu.'],
 ['Reddet','ulm+4','Hattatlar sevindi.']]],
['kahve','p',0,99,'Halk','Kahvehaneler çoğaldı. Ulema kapatılmalarını istiyor; hafiyeler oralarda hükümetin çekiştirildiğini söylüyor.',[
 ['Hepsini kapat','ulm+6 halk-6','Kahvehanelerin kapısına kilit vuruldu.'],
 ['Serbest bırak','halk+4 ulm-4','Kahve kokusu şehri sardı.'],
 ['Vergi koy','hz+6 halk-2','Kahveden de vergi alınıyor artık.']]],
['mimar','p',0,99,'Saray','Mimarbaşı muhteşem bir camii planı sundu: dört minareli, geniş kubbeli.',[
 {l:'İnşa et',f:'hz-25 ulm+10 halk+6',fn:d=>{FX('hz-25 ulm+10 halk+6');addBuild('Camii');return'Temeli atıldı. Yıllarca konuşulacak bir eser yükseliyor.'},need:s=>s.st.hz>=25,nl:'Hazine 25 gerekiyor'},
 ['Daha küçük bir mescit yeter','hz-8 ulm+3','Mahalle mescidi yapıldı.'],
 ['Şimdi değil','','Mimarbaşı planlarını sardı.']]],
['korsan','p',0,99,'Ordu','Kuzey Afrikalı ünlü bir korsan reis hizmetine girmek istiyor.',[
 {l:'Onu Kaptan-ı Derya yap',fn:()=>{S.of.kap={name:pick(['Turgut','Kılıç','Piyale','Seydi'])+' Reis',sad:R(50,75),yet:R(75,95)};FX('don+10 ulm-3');return`${S.of.kap.name} Kaptan-ı Derya oldu. Donanmada yeni bir ruh var.`}},
 ['Donanmaya kat','don+6 hz-4','Reis ve gemileri donanmaya katıldı.'],
 ['Reddet','','Reis başka bir kapıya gitti.']]],
['venedikGemi','p',0,99,'Ordu','Venedik gemileri Ege\'de bir kadırganı batırdı.',[
 ['Misilleme yap','don-4 hz+8 ch+3','Donanma üç Venedik gemisini zapt etti!','don','don-12 halk-3','Misilleme başarısız; donanma hırpalandı.'],
 ['Tazminat iste','hz+10','Venedik tazminatı ödedi.','sm','ch-3','Venedik cevap bile vermedi.'],
 ['Sineye çek','don-2 ch-2','Denizlerde itibarın sarsıldı.']]],
['hakaret','p',0,99,'Diplomasi','{n} hükümdarı sana hakaret dolu bir mektup gönderdi.',[
 {l:'Savaş ilan et',fn:d=>{chain({id:'sefer',d:{n:d.n}});return'Sefer ilan edildi!'}},
 ['Daha ağır bir mektupla cevap ver','ch+4 nrel-10','Mektubun dillere destan oldu.','sm','ch-2','Mektubun pek etkili olmadı.'],
 ['Görmezden gel','yen-4 ch-2','Yeniçeriler bu sessizliği beğenmedi.']]],
['yenEvlilik','p',0,99,'Ordu','Yeniçeriler evlenmek ve çarşıda esnaflık yapmak için izin istiyor.',[
 ['İzin ver','yen+12 ord-6','Ocak memnun ama disiplin gevşedi.'],
 ['Reddet','yen-8 ord+2','Kışlalarda homurtu var.']]],
['devsirme','p',0,99,'Ordu','Defterdar yeni bir devşirme yapılmasını öneriyor.',[
 ['Devşirme yap','ord+8 yen+4 halk-4','Rumeli\'den yeni acemi oğlanlar geldi.'],
 ['Yapma','','Ocak eski kadrosuyla devam ediyor.']]],
['esnaf','p',0,99,'Halk','Kapalıçarşı esnafı bozuk akçe yüzünden dükkânlarını kapattı.',[
 ['Akçeyi düzelt','hz-10 halk+8','Çarşı yeniden açıldı.'],
 ['Zorla açtır','halk-6 yen+2','Dükkânlar açıldı ama esnaf küskün.'],
 ['Esnaf kethüdalarıyla görüş','halk+4','Uzlaşma sağlandı.','ch','halk-3','Görüşme kavgayla bitti.']]],
['fetva','p',0,99,'Ulema','Şeyhülislâm, sarayda musiki meclislerine karşı fetva vermeye hazırlanıyor.',[
 ['Meclisleri kaldır','ulm+6 hap-5','Saray sessizleşti.'],
 {l:'Şeyhülislâmı azlet',fn:()=>{S.of.seyh=newOff('Efendi');FX('ulm-10');return`Yeni şeyhülislâm ${S.of.seyh.name} atandı.`}},
 ['İkna et','ulm+2','Şeyhülislâm fetvadan vazgeçti.','sm','ulm-5','İkna edemedin; fetva çıktı.']]],
['entrika','p',0,99,'Harem','Hasekin {h}, sadrazamın sana ihanet ettiğini fısıldıyor.',[
 {l:'İnan ve azlet',fn:()=>{const o=S.of.sadr.name;S.of.sadr=newOff();FX('hrel+8');return`${o} azledildi. Mühr-i hümâyun ${S.of.sadr.name}'ya verildi.`}},
 ['Gizlice araştır','vsad+3','Sadrazam temiz çıktı; hasekin kıskançlıktan konuşmuş.','sm','vsad-10','Araştırma duyuldu; sadrazam kırıldı.'],
 ['Hasekini azarla','hrel-10','Hasekin sustu ama kin besliyor.']]],
['valide','p',0,99,'Harem','Valide Sultan {m} devlet işlerine karışıyor; vezirler ona danışmaya başladı.',[
 ['Ona danış','mrel+8 sm+1','Annenin tecrübesi işine yaradı.'],
 ['Sınır çiz','mrel-10 ch+3','Annen sustu ama kırıldı.'],
 ['Eski Saray\'a gönder','mrel-25 ch+5','Valide Sultan Eski Saray\'a taşındı.']],{c:s=>s.mother.alive}],
['harita','p',0,99,'Saray','Bir denizci, batıda yeni keşfedilen topraklardan bir harita getirdi.',[
 ['Haritayı satın al','hz-4 sm+4','Harita kütüphanene kondu.'],
 ['Kaptan-ı Deryaya göster','don+3','Kaptanlar haritayı inceledi.']],{once:1}],
['arzuhal','p',0,99,'Halk','Yaşlı bir kadın yolunu kesip arzuhal verdi: oğlu haksız yere zindana atılmış.',[
 ['Davayı bizzat incele','halk+5 sm+1','Genç adam serbest kaldı; hikâye bütün şehre yayıldı.'],
 ['Kadıya havale et','','Dava kadıya gönderildi.'],
 ['Muhafızlara kadını uzaklaştırt','halk-4','Kalabalık bunu gördü.']]],
['zurafa','p',0,99,'Saray','Habeşistan\'dan bir zürafa hediye geldi.',[
 ['Halka göster','halk+4 hap+3','Bütün İstanbul zürafayı görmeye geldi.'],
 ['Has bahçede sakla','hap+5','Zürafa bahçenin incisi oldu.']],{once:1}],
['lale','p',0,99,'Saray','Saray halkı lâle soğanlarına servet ödüyor.',[
 ['Lâle bahçesi kur','hz-8 hap+8 halk-2','Sâdâbad\'da lâleler açtı.'],
 ['Narh koy','hz+3 hap-2','Lâle fiyatları devletçe belirlendi.']]],
['istifa','p',0,99,'Devlet','Sadrazam {v} yaşlandığını söyleyip istifa etmek istiyor.',[
 {l:'Kabul et, yenisini ata',fn:()=>{const o=S.of.sadr.name;S.of.sadr=newOff();return`${o} emekliye ayrıldı. Yerine ${S.of.sadr.name} geldi.`}},
 ['Kalması için ısrar et','vsad+10','Paşa gözyaşlarıyla kalmayı kabul etti.']]],
['top','p',0,99,'Ordu','Macar bir dökümcü, kale surlarını yıkacak dev bir top dökmeyi teklif ediyor.',[
 ['Döktür','hz-15 ord+12','Dev top döküldü. Düşman kaleleri titresin.'],
 ['Reddet','','Dökümcü başka kapıya gitti.']]],
['casus','p',0,99,'Devlet','Saray mutfağında yabancı bir casus yakalandı.',[
 ['Sorgula','sm+2 ord+4','Casus düşman ordusunun yerini söyledi.','sm','','Casus tek kelime etmedi.'],
 ['Esirlerle takas et','hz+5','Casus esirlerle takas edildi.'],
 {l:'İdam ettir',fn:()=>{S.f.idam++;FX('yen+3 halk+1');if(has('Merhametli'))FX('hap-6');return'Casus Bâb-ı Hümâyun önünde idam edildi.'}}]],
['agaGuc','p',0,99,'Ordu','Yeniçeri ağası {y} Ağa çok güçlendi; ocak ona senden çok bağlı.',[
 {l:'Azlet',fn:()=>{S.of.aga=newOff('Ağa');FX('yen-10');return`Yeni ağa ${S.of.aga.name} atandı. Ocak kızgın.`}},
 ['Terfi ettirip vezir yap','yen+8 hz-4','Ağa vezir oldu; ocak memnun.'],
 ['Gönlünü hediyeyle al','hz-5 yen+4','Ağa şimdilik sakin.']]],
['nikris','p',45,99,'Sağlık','Nikris (gut) ağrıların başladı.',[
 ['Hekimlerin perhizine uy','hp+6 hap-4','Ağrıların azaldı.'],
 ['Ziyafetlere devam','hap+4 hp-8','Sofra güzel, ayakların değil.']]],
['medrese','p',0,99,'Ulema','Medreseler yeni hocalar ve vakıf istiyor.',[
 ['Vakıf bağışla','hz-10 ulm+10 sm+1','Medreseler sana dua ediyor.'],
 ['Bütçe yok','ulm-5','Müderrisler küstü.']]],
['gaza','p',0,99,'Ulema','Ulema, {n} üzerine gaza fetvası verdi.',[
 {l:'Sefere hazırlan',fn:d=>{FX('ulm+5');chain({id:'sefer',d:{n:d.n}});return'Sefer hazırlıkları başladı.'}},
 ['Barışı koru','ulm-6 nrel+5','Ulema hoşnutsuz.']]],
['esir','p',0,99,'Diplomasi','{n} esir değişimi teklif ediyor.',[
 ['Kabul et','halk+4 nrel+10','Esirler ailelerine kavuştu.'],
 ['Fidye iste','hz+8 nrel-5','Fidye ödendi.']]],
['evlilikIttifak','p',16,55,'Diplomasi','{n} hükümdarı, barışın nişanesi olarak kızını haseki olarak göndermek istiyor.',[
 {l:'Kabul et',fn:d=>{addHaseki(pick(['Despina','Mara','Tamara','Olivera','Elena','Mariya']));nat(d.n).rel=Math.min(100,nat(d.n).rel+30);FX('ulm-3');return'Yeni hasekin saraya geldi. {n} ile aranız iyi.'},need:s=>s.harem.filter(h=>h.alive).length<5,nl:'Harem dolu'},
 ['Reddet','nrel-10','Elçi gücendi.']]],
['harac','p',0,99,'Diplomasi','{n}, barış karşılığında yıllık haraç ödemeyi teklif etti.',[
 {l:'Kabul et',fn:d=>{nat(d.n).trib=1;nat(d.n).rel=Math.min(100,nat(d.n).rel+10);return'{n} artık her yıl haraç ödeyecek.'}},
 {l:'Daha fazlasını iste',fn:d=>{if(S.st.ord+R(0,40)>nat(d.n).pw+20){nat(d.n).trib=1;FX('hz+10');return'{n} hem haraç hem bir defalık tazminat ödedi.'}nat(d.n).rel-=15;return'{n} teklifini geri çekti.'}}]],
['soytari','p',0,99,'Saray','Saray soytarısı herkesin önünde vezirleri taklit etti.',[
 ['Kahkahayla gül','hap+5 vsad-4','Bütün saray güldü; sadrazam hariç.'],
 ['Soytarıyı cezalandır','vsad+3 hap-1','Soytarı bir hafta saraya giremedi.']]],
['muşaere','p',0,99,'Hüner','Saray şairleriyle bir müşaere (şiir atışması) yapılacak.',[
 ['Katıl','ch+5 hu.siir+4 hap+4','Son beyti sen söyledin; meclis ayağa kalktı.','hu.siir','hap-3 hu.siir+1','Bir şair seni zarifçe alt etti.'],
 ['Dinle','hap+2','Güzel bir geceydi.']]],
['kuyumcu','*',12,99,'Hüner','Kuyumcubaşı sana zanaatını öğretmek istiyor.',[
 ['Öğren','hu.kuyum+8 hap+2','İlk yüzüğünü kendi ellerinle yaptın.'],
 ['Gerek yok','','Kuyumcubaşı eğilip çekildi.']]],
['menzil','p',0,99,'Hüner','Okmeydanı\'nda menzil atışı düzenleniyor.',[
 ['Bizzat at','ch+6 yen+4 hu.ok+3','Okun rekor mesafeye gitti; yerine menzil taşı dikildi.','hu.ok','hap-3','Okun rüzgâra kapıldı.'],
 ['İzle','hap+2','Kemankeşleri ödüllendirdin.']]],
['pehlivan','p',0,60,'Halk','Pehlivanlar senin huzurunda güreşecek.',[
 ['Ödül koy','hz-3 halk+4 hap+3','Başpehlivana altın kemer verdin.'],
 ['Kendin güreş','ch+6 halk+5','Rakibini sırtüstü getirdin!','hp','hp-10 ch-3','Rakibin seni yere serdi; herkes sustu.']]],
['seferIsrar','p',0,99,'Devlet','{v}, {n} üzerine sefer açılmasında ısrar ediyor.',[
 {l:'Kabul et',fn:d=>{chain({id:'sefer',d:{n:d.n}});return'Sefer kararı alındı.'}},
 ['Reddet','vsad-8','Sadrazam küstü.']]],
['suKemeri','p',0,99,'Halk','İstanbul\'da su sıkıntısı var.',[
 {l:'Su kemeri yaptır',fn:()=>{FX('hz-15 halk+10');addBuild('Su Kemeri');return'Mimarlar yeni bir su kemeri yaptı.'},need:s=>s.st.hz>=15,nl:'Hazine 15 gerekiyor'},
 ['Sakalar yeter','halk-4','Halk kuyruklarda bekliyor.']]],
['mehdi','p',0,99,'Halk','Bir dervişin peşine takılan kalabalık "Mehdi geldi!" diye bağırıyor.',[
 ['Dervişi sürgün et','ulm+3 halk-2','Kalabalık dağıldı.'],
 ['Asker gönder','yen+2','Kalabalık dağıtıldı.','ord','halk-8','Asker halka karşı ağır davrandı; öfke büyüdü.'],
 ['Görmezden gel','','Hareket kendiliğinden söndü.',.5,'halk-6 ulm-4','Hareket büyüdü; iki kasaba ayaklandı.']]],
['hayalet','*',8,99,'Saray','Harem\'de geceleri bir hayalet görüldüğü konuşuluyor.',[
 ['Bizzat araştır','hap+3 ch+2','Hayalet, rüzgârda sallanan bir perdeymiş!','sm','hap-4','Bir şey bulamadın; sen de tedirgin oldun.'],
 ['Okut-üflet','hap+1','Hoca dualar okudu.']]],
['sandik','*',10,99,'Saray','Kimliği belirsiz biri sana kilitli bir sandık gönderdi.',[
 ['Aç','akce+80','İçinden altın çıktı! Gönderen hâlâ meçhul.',.7,'hp-8','Sandıktan zehirli bir iğne fırladı!'],
 ['Yaktır','hap-1','Sandık yakıldı. İçinde ne vardı, hiç bilmeyeceksin.']]],
['komsuOlum','p',0,99,'Diplomasi','{n} hükümdarı öldü; yerine genç ve tecrübesiz oğlu geçti.',[
 {l:'Fırsatı değerlendir: sefer!',fn:d=>{nat(d.n).pw=Math.max(20,nat(d.n).pw-15);chain({id:'sefer',d:{n:d.n}});return'Ordu harekete geçti.'}},
 ['Taziye gönder','nrel+15','Genç hükümdar nezaketini unutmayacak.']]],
['kafesAf','p',0,99,'Aile','Kafes\'teki kardeşin {kk} affını istiyor.',[
 {l:'Affet, sancağa gönder',fn:d=>{sib(d.kk).status='sancak';FX('krel+20 halk+3');return'{kk} sancağına gönderildi.'}},
 ['Reddet','krel-5','{kk} Kafes\'te kaldı.'],
 {l:'İdam fermanı ver',fn:d=>{const b=sib(d.kk);b.alive=false;S.f.idam++;FX('ulm-3 yen+2 hap-4');if(has('Merhametli'))FX('hap-10');return`${b.name} Kafes'te idam edildi. Saray sessizliğe gömüldü.`}}]],
['ogulIsyan','p',50,99,'Aile','Şehzade {c} senin yaşlandığını söyleyip yeniçerileri kışkırtıyor.',[
 ['Onu affet','crel+10 yen-4','Oğlun özür diledi.'],
 {l:'Kafes\'e kapat',fn:d=>{kid(d.c).kafes=1;FX('crel-30 yen-4 ulm+2');return'{c} Kafes\'e kapatıldı.'}},
 {l:'Tahtı ona bırak',fn:d=>{abdicate(d.c);return null}}]],
['haremKavga','p',0,99,'Harem','Hasekin {h} ile diğer haseki arasında saç saça kavga çıktı.',[
 ['{h}\'nin tarafını tut','hrel+10','{h} memnun.'],
 ['İkisini de Eski Saray\'a göndermekle tehdit et','ch+2 hrel-4','Harem\'de sessizlik.']],{c:s=>s.harem.filter(h=>h.alive).length>=2}],
['veba','*',4,99,'Sağlık','Şehirde veba salgını başladı.',[
 {l:'Edirne Sarayı\'na çekil',fn:()=>{if(S.p.phase==='padisah'){FX('halk-4');return'Edirne\'ye çekildin. Halk başkentten kaçtığını konuşuyor.'}return'Salgın bitene kadar Edirne\'de kaldın.'}},
 {l:'Kal ve darüşşifalara yardım et',fn:()=>{FX('ch+4');if(S.p.phase==='padisah')FX('halk+6');if(chance(.15)){FX('hp-'+R(15,30));return'Hastalara yardım ederken sen de hastalandın.'}return'Halkın arasında kaldın. Bu unutulmayacak.'}}]],
['ruya','*',8,99,'Saray','Rüyanda dedeni gördün. Elinde bir kılıç ve bir kitap vardı.',[
 ['Rüyayı tabir ettir','sm+2 hap+3','Tabirci, "İlim ve kılıç seninle olacak" dedi.'],
 ['Unut gitsin','','Sabah olunca rüyayı unuttun.']]],
['tatli','*',5,99,'Saray','Helvahane ustası senin için yeni bir tatlı icat etti.',[
 ['Hemen tat','hap+4','Muhteşem! Adını sen koydun.',.9,'hp-3 hap+2','Fazla kaçırdın, gece karnın ağrıdı.'],
 ['Ustayı ödüllendir','ch+2 akce-5','Saray mutfağı sana hayran.']]],
['hekim','*',40,99,'Sağlık','Hekimbaşı, yüzünde ve gözlerinde bir hastalık alameti gördüğünü söylüyor.',[
 ['Tedaviye başla','hp+6 hap-2','Acı şuruplar içtin ama kendini daha iyi hissediyorsun.'],
 ['Başka hekime danış','akce-15','İkinci hekim hiçbir şey olmadığını söyledi.','hp','hp-6','Vakit kaybettin; hastalık ilerledi.'],
 ['Önemseme','hp-7','Bir süre sonra yorgunluk başladı.']]],
['deprem','*',10,99,'Halk','Şiddetli bir deprem oldu; sarayın kubbelerinden biri çatladı.',[
 ['Bahçede çadır kurdur','hap-2','Günlerce çadırda kaldın.'],
 ['Sarayda kal','','Bir şey olmadı. Gönlün rahat.',.88,'hp-15','Artçı sarsıntıda düşen bir taş seni yaraladı.']]],
['muneccim','*',8,99,'Saray','Müneccimbaşı yıldızlarına baktı ve geleceğini okumak istiyor.',[
 ['Dinle','hap+5','"Uzun ve şanlı bir ömür" dedi.',.5,'hap-5','"Önünde karanlık günler var" dedi.'],
 ['Kov','sm+1','Müneccim söylene söylene gitti.']]],
['kedi','*',6,99,'Saray','Odana tekir bir kedi girdi ve çıkmak istemiyor.',[
 ['Sahiplen','hap+6','Kediye "Mırnav" adını verdin.'],
 ['Kovdur','','Kedi bir daha görünmedi.']],{once:1}],
['ressam','*',14,99,'Saray','Venedikli bir ressam senin portreni yapmak istiyor.',[
 ['Poz ver','ch+4 hap+2','Portren Venedik\'te bile konuşuldu.',.9,'ulm-4','Ulema suret yapılmasına itiraz etti.'],
 ['Nakkaşhane yapsın','ch+2','Saray nakkaşları minyatürünü yaptı.']]],
['kitap','*',14,99,'Saray','Bir âlim yazdığı tarih kitabını sana ithaf etti.',[
 ['Ödüllendir','akce-20 sm+3 ch+2','Âlim kitabına seni öven bir bölüm ekledi.'],
 ['Teşekkür et','sm+1','Kitabı kütüphanene koydun.']]],
['atUrktu','*',10,99,'Sağlık','Gezintide atın bir yılandan ürktü ve şaha kalktı!',[
 ['Dizginlere asıl','ch+3 hu.kilic+1','Atını ustaca durdurdun.','hp','hp-10','Attan düştün; kaburgaların zedelendi.'],
 ['Atla','hp-4','Kendini yere attın; hafif sıyrıklarla kurtuldun.']]],
['musikiMeclis','*',12,99,'Hüner','Saraya ünlü bir neyzen geldi ve seninle fasıl yapmak istiyor.',[
 ['Ud ile eşlik et','hu.musiki+5 hap+4 ch+2','Fasıl sabaha kadar sürdü.','hu.musiki','hap-2 hu.musiki+2','Biraz detone oldun; neyzen nazikçe gülümsedi.'],
 ['Sadece dinle','hap+4','Ney sesi içini açtı.']]],
['hatHoca','*',10,99,'Hüner','Devrin en ünlü hattatı sana ders vermeyi kabul etti.',[
 ['Ders al','hu.hat+7 sm+1','Hocan "Elinde kalem kararlı" dedi.'],
 ['Zamanım yok','','Hattat eğilip çekildi.']]],

/* ---------- kafes ---------- */
['kfCariye','k',0,99,'Kafes','Kafes\'e, sana hizmet etmesi için yaşlı bir cariye verildi.',[
 ['Onunla dertleş','hap+6','Yaşlı cariye sana eski sultanların hikâyelerini anlattı.'],
 ['Sessiz kal','sm+1','Günler sessizce geçti.']]],
['kfZehir','k',0,99,'Kafes','Akşam yemeğinin tadı tuhaf geliyor.',[
 ['Yeme','hap-2 hp-1','Aç yattın.'],
 ['Önce kedine ver','hap-3','Kedi hiçbir şey olmadan yedi. Belki de evhamlısın.'],
 ['Ye','','Hiçbir şey olmadı.',.75,'hp-25','Gece kıvranarak uyandın. Hekim zor kurtardı.']]],
['kfMektup','k',0,99,'Kafes','Dışarıdan gizli bir mektup geldi: "Taraftarların hazır, işaret bekliyoruz."',[
 ['Cevap yaz','destek+8','Mektup yerine ulaştı.',.8,'destek-5 hap-8','Mektup yakalandı! Nöbetçiler sıkılaştırıldı.'],
 ['Mektubu yak','hap-1','Tehlikeye girmedin.']]],
['kfHat','k',0,99,'Kafes','Sana bir hat hocası verilmesine izin çıktı.',[
 ['Gece gündüz çalış','hu.hat+8 sm+2','Levhaların Kafes\'in duvarlarını süslüyor.'],
 ['İsteksizce çalış','hu.hat+3','Yine de bir şeyler öğrendin.']]],
['kfBunalim','k',0,99,'Kafes','Kafes\'in duvarları üstüne geliyor.',[
 ['Kendini musikiye ver','hu.musiki+6 hap+4','Ney üflemeyi öğrendin.'],
 ['Pencereden Boğaz\'ı seyret','hap+2','Gemileri saydın.'],
 ['Duvarlara bak','hap-6 sm+1','Günler birbirine karıştı.']]]
];
