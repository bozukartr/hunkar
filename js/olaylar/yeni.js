/* yeni.js — itibar, kişiler, sürgün, Enderun arkadaşları ve saray hayatı için ek olaylar */
EVS.push(
['icoglan','c',7,13,'Enderun','{EduL}ki arkadaşın {x} geceleyin seni yatakhanede uyandırdı: "Bahçeye kaçıp incir toplayalım mı?"',[
 ['Git','hap+6 xrel+8','Bütün gece incir yediniz; kimse fark etmedi.',.7,'xrel+4 not-5 frel-4','Kapıağası ikinizi de yakaladı.'],
 ['Gitme, onu da vazgeçir','xrel-3 not+2','Arkadaşın söylene söylene yattı.'],
 ['Hocaya haber ver','xrel-15 not+4 itb-2','Arkadaşın cezalandırıldı; diğerleri sana "muhbir" diyor.']]],
['ilkSavas','c',10,13,'Eğitim','Lalan seni ilk kez gerçek bir sefer ordugâhına götürmek istiyor.',[
 ['Git','ch+4 hu.kilic+3 sm+2','Ordugâhın gürültüsü, davullar, atlar... Hayatın değişti.'],
 ['Annen izin vermesin','mrel+4','Sarayda kaldın.']],{once:1}],
['hediyeBaba','c',8,13,'Aile','Babanın doğum gününde ona ne hediye edeceksin?',[
 ['Kendi elinle yazdığın bir levha','frel+8 hu.hat+2','Baban levhayı tahtının arkasına astırdı.','hu.hat','frel+2','Harfler biraz eğri çıktı ama baban gülümsedi.'],
 ['Avladığın bir keklik','frel+5 hu.ok+2','Baban seni övdü.'],
 ['Hiçbir şey','frel-5','Baban bir şey demedi ama gözünden kaçmadı.']],{once:1}],
['annesiyle','c',6,13,'Aile','Annen {m} Hatun haremdeki rakiplerinden korkuyor ve seni yanından ayırmak istemiyor.',[
 ['Annenin yanında kal','mrel+8 hap+2','Annenin yanında güvende hissettin.'],
 ['"Ben büyüdüm" de','ch+3 mrel-3','Annen hem gururlandı hem üzüldü.']]],
['enderunYarisma','c',9,13,'Enderun','{EduL} hat yarışması var. Ödül: padişahın huzurunda okunmak.',[
 ['Katıl','hu.hat+5 not+5 frel+6 ch+3','Birinci oldun!','hu.hat','hu.hat+2 hap-2','Derece alamadın ama çok şey öğrendin.'],
 ['Katılma','','Arkadaşın {x} birinci oldu.']]],
['beyHediye','s',14,99,'Sancak','Sancak beylerinden {x} sana bir Arap atı hediye etti; karşılığında bir iyilik bekliyor.',[
 ['Kabul et ve iyiliğini yap','xrel+12 destek+3 itb-2','Bey memnun; kadı biraz söylendi.'],
 ['Kabul et ama iyilik yapma','xrel-10 ch+2','At güzel ama bey küstü.'],
 ['Kibarca geri çevir','itb+4 xrel-4','Rüşvete kapı kapattın; adın dürüste çıktı.']]],
['kadiDavasi','s',14,99,'Sancak','Kadı, sancaktaki zengin bir tüccarın fakir bir köylüye haksızlık ettiğini söylüyor; ama tüccar senin dostun.',[
 ['Köylünün hakkını ver','itb+6 destek+4 akce-10','Halk adaletini konuşuyor.'],
 ['Tüccarı koru','akce+30 itb-6 destek-3','Tüccar minnettar; halk değil.']]],
['babaHasta','s',14,99,'Aile','Baban hastalandı. Saray hekimleri endişeli. Payitahta gitmek, tahta yakın olmak demek; ama izinsiz gidersen baban kızabilir.',[
 ['İzinsiz payitahta git','destek+6 frel-8','Kapıkulu seni payitahtta gördü; baban öfkelendi.'],
 ['Mektupla şifa dile','frel+6','Baban mektubunu okuyup gözleri doldu.'],
 ['Hiçbir şey yapma','','Hekimler babanı ayağa kaldırdı.']],{c:s=>s.father.alive&&s.father.age>50}],
['sancakVeba','s',14,99,'Sancak','Sancağında salgın başladı. Halk kaçmak istiyor.',[
 ['Şehri karantinaya al','itb+5 destek+3 hp-2','Salgın sınırlı kaldı.'],
 ['Sen kaç, beyler baksın','itb-8 destek-4','Halk kaçışını unutmayacak.']]],
['kardesMektup','sk',14,99,'Aile','Kafes\'teki ya da sancaktaki kardeşin {k} sana el altından bir mektup gönderdi: "Birlikte olursak ikimiz de kurtuluruz."',[
 ['Cevap ver','krel+12 destek+3','Gizli bir ittifak kuruldu.',.75,'destek-6 itb-4','Mektup yakalandı!'],
 ['Mektubu yak','krel-5','Kimse bir şey öğrenmedi.']]],
['halkSevgisi','p',0,99,'Halk','Halk seni Cuma selamlığında coşkuyla karşıladı; bir ihtiyar atının dizginini tutup dua etti.',[
 ['Atından inip elini öp','itb+6 halk+4 ulm+2','Bu sahne yıllarca anlatıldı.'],
 ['Kesenden altın ver','akce-10 itb+3 halk+2','İhtiyar ağlayarak teşekkür etti.'],
 ['Yoluna devam et','itb-1','Alay yürümeye devam etti.']],{c:s=>s.p.itb>=60}],
['itibarDusuk','p',0,99,'Halk','Sokaklarda senin hakkında hicivler okunuyor; çocuklar bile alay ediyor.',[
 ['Hicivcileri yakalat','itb-3 halk-4 yen+2','Birkaç şair zindana atıldı; hicivler çoğaldı.'],
 ['Halka hizmet et','hz-8 itb+6 halk+4','Aşevleri açtırdın; sesler azaldı.'],
 ['Kendin de bir hiciv yaz','itb+4 hu.siir+3','Kendinle dalga geçmen halkın hoşuna gitti.','hu.siir','itb-4','Hicvin pek tutmadı.']],{c:s=>s.p.itb<35}],
['elciSovgu','p',0,99,'Diplomasi','{n} elçisi huzurunda yer öpmeyi reddetti.',[
 ['Elçiyi zindana at','nrel-25 itb+3 yen+3','Elçi zindana atıldı. Savaş kokusu var.'],
 ['Görmezden gel, nezaket göster','nrel+8 itb-3','Elçi şaşırdı; saray homurdandı.'],
 ['Ona hediye ver ve utandır','hz-4 nrel+12 itb+2','Elçi hediyeleri görünce yere eğildi.']]],
['nedimEntrika','p',0,99,'Saray','Nedimlerinden {x} diğer nedimleri kıskanıyor ve onlar hakkında dedikodu yapıyor.',[
 ['Dinle','xrel+5 itb-1','Sarayın bütün kirli çamaşırlarını öğrendin.'],
 ['Sustur','xrel-6 itb+2','Nedimin sustu.']],{c:s=>(s.nedim||[]).filter(x=>x.alive).length>=2}],
['valideTavsiye','p',0,99,'Aile','Valide Sultan {m} sana yeni bir sadrazam adayı öneriyor: kendi kethüdası.',[
 {l:'Kabul et',fn:()=>{const o=S.of.sadr.name;S.of.sadr={id:uid(),name:pick(PRE)+' '+pick(MN)+' Paşa',sad:R(60,85),yet:R(30,70)};FX('mrel+12');return`${o} azledildi; annenin adamı ${S.of.sadr.name} sadrazam oldu.`}},
 ['Reddet','mrel-10 itb+2','Annen kırıldı; ama kimsenin kuklası olmadığını gösterdin.']],{c:s=>s.mother.alive}],
['donanmaGeri','p',0,99,'Ordu','Kaptan-ı Derya, Akdeniz\'de bir fırtınada on kadırga kaybettiğini bildirdi.',[
 ['Kaptanı azlet','don-8','Kaptan azledildi; donanma yasta.'],
 ['Hemen yeni gemi yaptır','hz-12 don-2','Tersane gece gündüz çalışıyor.'],
 ['"Rüzgâr Allah\'ın, gemi bizim; yenisini yaparız"','don-8 itb+4','Sözün dillere düştü.']]],
['cocukHasta','p',0,99,'Aile','Çocuğun {cc} ağır hastalandı.',[
 {l:'Hekimbaşını ve hassa hekimlerini çağır',fn:d=>{if(chance(.7+(S.hekim?S.hekim.yet:50)/400)){FX('crel+8 hap+2',d);return'{cc} iyileşti.'}kid(d.cc).alive=false;FX('hap-15');return'Hekimler çabaladı ama {cc}\'i kurtaramadılar.'}},
 {l:'Dua ettir',fn:d=>{FX('ulm+2');if(chance(.7)){FX('crel+4',d);return'{cc} birkaç hafta sonra ayağa kalktı.'}kid(d.cc).alive=false;FX('hap-15');return'{cc} vefat etti.'}}]],
['sehzadeEgitim','p',0,99,'Aile','Oğlun {c}\'in hocası onun derslerde parladığını söylüyor.',[
 ['Ödüllendir','crel+8 akce-10','Oğluna kendi kılıcını hediye ettin.'],
 ['"Daha çok çalışsın"','crel-4','Oğlun omuz silkti.']]],
['gecelik','*',16,99,'Saray','Uykusuz bir gece. Saray sessiz.',[
 ['Kütüphaneye in','sm+2','Sabaha kadar okudun.'],
 ['Pencereden yıldızları say','hap+2','Bir kayan yıldız gördün.'],
 ['Nöbetçilerle sohbet et','itb+2 hap+1','Nöbetçiler yıllarca bu geceyi anlattı.']]],
['eskiDost','*',20,99,'Kişiler','{EduAbl} eski arkadaşın {x} seni ziyarete geldi.',[
 ['Kucakla, ziyafet ver','xrel+12 hap+5 akce-5','Eski günleri yâd ettiniz.'],
 ['Kısa tut','xrel-3','Arkadaşın biraz bozuldu.']],{c:s=>(s.arkadas||[]).some(x=>x.alive)}],
['sgPrenses','g',14,99,'Sürgün','Sürgünde misafiri olduğun hükümdarın kızı sana ilgi gösteriyor.',[
 {l:'Onunla evlen',fn:()=>{addHaseki(pick(['Elena','Mariya','Pari','Ana']));FX('hap+8 destek+4');return'Sürgünde evlendin; artık bir ailen var.'}},
 ['Uzak dur','sm+1','Vatana dönme hayalini bozmak istemedin.']]],
['sgTuzak','g',14,99,'Sürgün','Kardeşinin elçileri, seni teslim etmesi için hükümdara altın teklif etmiş.',[
 ['Kaç','destek-4 hap-4','Başka bir saraya sığındın.',.8,'hp-10','Kaçarken yaralandın.'],
 ['Hükümdarla konuş','ch+2','Hükümdar seni teslim etmeyeceğine söz verdi.','ch','destek-6','Hükümdar seni sıkı nezarete aldı.']]],
['kfSiir','k',0,99,'Kafes','Kafes\'in penceresinden içeri bir kâğıt düştü: senin yazdığın bir şiir, halk arasında okunuyormuş.',[
 ['Yeni bir şiir yaz','hu.siir+4 destek+3 itb+3','Şiirlerin elden ele dolaşıyor.'],
 ['Sessiz kal','','Bir süre sonra unutuldu.']]]
);
