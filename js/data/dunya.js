/* dunya.js — coğrafya, devletler, makamlar, dönemler */
const CORE=['Hüdavendigâr','Anadolu','Rumeli','Karaman','Rûm','Bosna','Silistre','Mora','Teke','Kastamonu','Trabzon','Aydın','Saruhan','Menteşe'];
const NATS=[
 {n:'Macar Krallığı',p:['Budin','Temeşvar','Eğri','Estergon','Zigetvar'],sea:0},
 {n:'Venedik',p:['Eğriboz','Kıbrıs','Girit','Dalmaçya'],sea:1},
 {n:'Safevî Şahlığı',p:['Tebriz','Revan','Şirvan','Bağdat'],sea:0},
 {n:'Memlûk Sultanlığı',p:['Halep','Şam','Kudüs','Mısır'],sea:0},
 {n:'Lehistan',p:['Kamaniçe','Podolya'],sea:0},
 {n:'Habsburglar',p:['Kanije','Uyvar','Yanık'],sea:0},
 {n:'Akkoyunlular',p:['Diyarbekir','Erzurum','Van'],sea:0},
 {n:'Gürcü Beylikleri',p:['Tiflis','Kars','Batum'],sea:0},
 {n:'Rodos Şövalyeleri',p:['Rodos','İstanköy'],sea:1},
 {n:'Eflak Voyvodalığı',p:['Eflak','Boğdan'],sea:0}
];
const SANCAK=['Manisa','Kütahya','Kastamonu','Sinop','Konya','Amasya','Teke','Trabzon'];
const NEAR={Manisa:14,Kütahya:11,Kastamonu:8,Sinop:6,Konya:5,Amasya:4,Teke:3,Trabzon:0};
const OFF=[['sadr','Sadrazam'],['def','Defterdar'],['kap','Kaptan-ı Derya'],['seyh','Şeyhülislâm'],['aga','Yeniçeri Ağası']];
const SEHIR={
 'İstanbul':{d:'Topkapı Sarayı · babanın gözü önünde',f:'frel+8'},
 'Edirne':{d:'Edirne Sarayı · av ve şenlik',f:'hp+5 hap+5'},
 'Bursa':{d:'Ecdadın şehri · ulema sever',f:'destek+4 sm+3'},
 'Manisa':{d:'Şehzadeler şehri · erken tecrübe',f:'ch+5'},
 'Amasya':{d:'Âlimler şehri',f:'sm+6'}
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
 kurulus:{t:'Kuruluş',y:1326,d:'Küçük ama hırslı bir beylik',np:6,st:{hz:35,ord:45,don:15,halk:65,yen:40,ulm:50},pw:-10,ext:[]},
 yukselme:{t:'Yükselme',y:1451,d:'Cihan devleti yolunda',np:14,st:{hz:55,ord:55,don:45,halk:55,yen:55,ulm:55},pw:0,ext:[]},
 duraklama:{t:'Duraklama',y:1603,d:'Geniş ama yorgun bir imparatorluk',np:14,st:{hz:45,ord:55,don:50,halk:45,yen:40,ulm:60},pw:8,ext:['Budin','Mısır','Şam','Halep','Bağdat','Kıbrıs','Rodos','Eflak']},
 gerileme:{t:'Gerileme',y:1730,d:'Toprak kaybeden, reform bekleyen bir devlet',np:14,st:{hz:30,ord:40,don:35,halk:40,yen:30,ulm:55},pw:18,ext:['Mısır','Şam','Halep','Bağdat','Kıbrıs','Girit','Rodos']}
};
