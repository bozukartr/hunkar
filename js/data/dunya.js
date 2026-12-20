/* dunya.js — coğrafya, devletler, makamlar, dönemler */
const CORE=['Hüdavendigâr','Anadolu','Rumeli','Karaman','Rûm','Bosna','Silistre','Mora','Teke','Kastamonu','Trabzon','Aydın','Saruhan','Menteşe'];
const NATS=[ /* y0–y1: devletin tarihte var olduğu yıllar; oyun başlarken o yıl var olanlar gelir */
 {n:'Bizans İmparatorluğu',p:['Gelibolu','Selanik','İstanbul'],sea:1,y1:1453},
 {n:'Karamanoğulları',p:['Konya','Karaman','Larende'],sea:0,y1:1487},
 {n:'Sırp Krallığı',p:['Niş','Üsküp','Semendire'],sea:0,y1:1459},
 {n:'Bulgar Çarlığı',p:['Tırnova','Vidin','Sofya'],sea:0,y1:1396},
 {n:'Candaroğulları',p:['Kastamonu','Sinop'],sea:1,y1:1461},
 {n:'Germiyanoğulları',p:['Kütahya'],sea:0,y1:1428},
 {n:'Macar Krallığı',p:['Budin','Temeşvar','Eğri','Estergon','Zigetvar'],sea:0},
 {n:'Venedik',p:['Eğriboz','Kıbrıs','Girit','Dalmaçya'],sea:1},
 {n:'Safevî Şahlığı',p:['Tebriz','Revan','Şirvan','Bağdat'],sea:0,y0:1501},
 {n:'Memlûk Sultanlığı',p:['Halep','Şam','Kudüs','Mısır'],sea:0,y1:1517},
 {n:'Lehistan',p:['Kamaniçe','Podolya'],sea:0},
 {n:'Habsburglar',p:['Kanije','Uyvar','Yanık'],sea:0,y0:1438},
 {n:'Akkoyunlular',p:['Diyarbekir','Erzurum','Van'],sea:0,y0:1378,y1:1503},
 {n:'Gürcü Beylikleri',p:['Tiflis','Kars','Batum'],sea:0},
 {n:'Rodos Şövalyeleri',p:['Rodos','İstanköy'],sea:1,y0:1310,y1:1522},
 {n:'Eflak Voyvodalığı',p:['Eflak','Boğdan'],sea:0},
 {n:'Rus Çarlığı',p:['Azak','Kılburun','Hotin'],sea:0,y0:1547}
];
const SANCAK=['Manisa','Kütahya','Kastamonu','Sinop','Konya','Amasya','Teke','Trabzon'];
const NEAR={Manisa:14,Kütahya:11,Kastamonu:8,Sinop:6,Konya:5,Amasya:4,Teke:3,Trabzon:0};
const OFF=[['sadr','Sadrazam'],['def','Defterdar'],['kap','Kaptan-ı Derya'],['seyh','Şeyhülislâm'],['aga','Yeniçeri Ağası']];
const SEHIR={ /* y0: şehrin Osmanlı'ya geçtiği yıl */
 'İstanbul':{d:'Saray-ı Hümâyun · babanın gözü önünde',f:'frel+8',y0:1453},
 'Edirne':{d:'Edirne Sarayı · av ve şenlik',f:'hp+5 hap+5',y0:1365},
 'Bursa':{d:'Ecdadın şehri · ulema sever',f:'destek+4 sm+3',y0:1326},
 'Manisa':{d:'Şehzadeler şehri · erken tecrübe',f:'ch+5',y0:1410},
 'Amasya':{d:'Âlimler şehri',f:'sm+6',y0:1392}
};
const ANNE={
 'Haseki':{d:'Babanın gözdesi · harem desteği güçlü',f:'mrel+5',destek:6},
 'Cariye':{d:'Sıradan bir cariye · desteğin zayıf, hırsın büyük',f:'tr:Hırslı',destek:0},
 'Prenses':{d:'Yabancı bir prenses · diplomasiye yatkın',f:'sm+4 ch+3',destek:3},
 'Türkmen beyi kızı':{d:'Anadolu beyleri arkanda',f:'hp+4',destek:8}
};
const SIRA={
 'İlk oğul':{d:'Rakibin yok, gözler sende',ag:0},
 'Ortanca':{d:'Bir ağabeyin var',ag:1},
 'En küçük':{d:'İki üç ağabeyin var · zor yol',ag:3}
};
const ERA={
 kurulus:{t:'Kuruluş',y:1326,d:'Küçük ama hırslı bir beylik',core:['Hüdavendigâr','Sultanönü','Kocaeli','Söğüt','Yenişehir'],st:{hz:35,ord:45,don:15,halk:65,yen:40,ulm:50},pw:-10,ext:[]},
 yukselme:{t:'Yükselme',y:1455,d:'İstanbul yeni fethedildi; cihan devleti yolunda',core:['Hüdavendigâr','Anadolu','Rumeli','Rûm','Silistre','Teke','Aydın','Saruhan','Menteşe','Kocaeli','Karesi','Germiyan','Sırp Despotluğu','İstanbul'],st:{hz:55,ord:55,don:45,halk:55,yen:55,ulm:55},pw:0,ext:[]},
 duraklama:{t:'Duraklama',y:1603,d:'Geniş ama yorgun bir imparatorluk',core:[...CORE,'İstanbul'],st:{hz:45,ord:55,don:50,halk:45,yen:40,ulm:60},pw:8,ext:['Budin','Mısır','Şam','Halep','Bağdat','Kıbrıs','Rodos','Eflak']},
 gerileme:{t:'Gerileme',y:1730,d:'Toprak kaybeden, reform bekleyen bir devlet',core:[...CORE,'İstanbul'],st:{hz:30,ord:40,don:35,halk:40,yen:30,ulm:55},pw:18,ext:['Mısır','Şam','Halep','Bağdat','Kıbrıs','Girit','Rodos']}
};
