/* saltanat.js — padişahlık olayları. Biçim için olaylar/motor.js başındaki açıklamaya bak. */
EVS.push(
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
['arzuhalP','p',0,99,'Halk','Yaşlı bir kadın yolunu kesip arzuhal verdi: oğlu haksız yere zindana atılmış.',[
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
 ['İkisini de Eski Saray\'a göndermekle tehdit et','ch+2 hrel-4','Harem\'de sessizlik.']],{c:s=>s.harem.filter(h=>h.alive).length>=2}]
);
