/* sancak.js — sancakbeyliği olayları. Biçim için olaylar/motor.js başındaki açıklamaya bak. */
EVS.push(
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
['vezirPara','s',14,99,'Sancak','Babanın sadrazamı {v}, desteği karşılığında 200 bin akçe istiyor.',[
 {l:'Öde',f:'akce-200 destek+9 vsad+10',r:'Paşa artık senin tarafında.',need:s=>s.p.akce>=kA(200),nl:'Kesen yetmiyor'},
 ['Reddet','vsad-10','Paşa seni unutmayacak.']]],
['lalaOgut','s',14,30,'Sancak','Lalan {y} Paşa, babana karşı sabırsız davrandığını söylüyor.',[
 ['Öğüdünü dinle','sm+2 frel+3','Babana daha hürmetli mektuplar yazmaya başladın.'],
 ['"Ben şehzadeyim!"','ch+2 frel-3','Lalan başını önüne eğdi.']]],
['tuccarS','s',14,99,'Sancak','Sancağına gelen Venedikli tüccarlar pazar yeri açmak istiyor.',[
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
['divanCagri','s',14,99,'Aile','Baban seni payitahta, divan toplantısına çağırdı.',[
 ['Hemen yola çık','frel+6 sm+2 destek+3','Divanda yaptığın konuşma çok beğenildi.'],
 ['Hastalığını bahane et','frel-8','Baban gelmediğine çok kızdı.']]],
['ittifak','s',14,99,'Aile','{k} sana gizli bir mektup gönderdi: "Babamız ölünce birbirimize kılıç çekmeyelim."',[
 ['Kabul et','krel+15','Kardeşinle aranızda gizli bir ahit var artık.'],
 ['Reddet','krel-10 destek+2','{k}\'in yüzü asıldı.'],
 ['Mektubu babana göster','frel+8 krel-25','Baban {k}\'i azarladı.']]],
['sel','s',14,99,'Sancak','Sancağında sel felaketi oldu; köprüler yıkıldı.',[
 {l:'Kendi kesenden yardım et',f:'akce-100 destek+7 hap+2',r:'Yıkılan köprüleri kendi akçenle yaptırdın.',need:s=>s.p.akce>=kA(100),nl:'Kesen yetmiyor'},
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
 ['Sadece selam ver','hap+1','Yoluna devam ettin.']]]
);
