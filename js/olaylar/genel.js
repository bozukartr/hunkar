/* genel.js — her dönem olayları. Biçim için olaylar/motor.js başındaki açıklamaya bak. */
EVS.push(
['cariyeEv','sp',16,55,'Harem','Harem\'de {z} adında bir cariye dikkatini çekti. Musikiye yatkın ve zeki biri.',[
 {l:'Haseki yap',fn:d=>{addHaseki(d.z);FX('hap+6');if(S.mother.alive&&chance(.3))FX('mrel-6');return'{z} Hatun artık hasekin.'}},
 ['İlgilenme','','Bir şey demeden yürüyüp gittin.']],{c:s=>s.harem.filter(h=>h.alive).length<5,w:2}],
['kuyumcu','*',12,99,'Hüner','Kuyumcubaşı sana zanaatını öğretmek istiyor.',[
 ['Öğren','hu.kuyum+8 hap+2','İlk yüzüğünü kendi ellerinle yaptın.'],
 ['Gerek yok','','Kuyumcubaşı eğilip çekildi.']]],
['hayalet','*',8,99,'Saray','Harem\'de geceleri bir hayalet görüldüğü konuşuluyor.',[
 ['Bizzat araştır','hap+3 ch+2','Hayalet, rüzgârda sallanan bir perdeymiş!','sm','hap-4','Bir şey bulamadın; sen de tedirgin oldun.'],
 ['Okut-üflet','hap+1','Hoca dualar okudu.']]],
['sandik','*',10,99,'Saray','Kimliği belirsiz biri sana kilitli bir sandık gönderdi.',[
 ['Aç','akce+80','İçinden altın çıktı! Gönderen hâlâ meçhul.',.7,'hp-8','Sandıktan zehirli bir iğne fırladı!'],
 ['Yaktır','hap-1','Sandık yakıldı. İçinde ne vardı, hiç bilmeyeceksin.']]],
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
 ['Başka bir hassa hekimine danış','','İkinci hekim hiçbir şey olmadığını söyledi.','hp','hp-6','Vakit kaybettin; hastalık ilerledi.'],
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
 ['Zamanım yok','','Hattat eğilip çekildi.']]]
);
