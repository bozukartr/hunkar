/* Hünkâr — sabit veriler */
const MN=['Ahmed','Mehmed','Selim','Murad','Bayezid','Orhan','Osman','Mustafa','Süleyman','Korkud','Cem','Alaeddin','Kasım','İbrahim','Mahmud','Yusuf','Şehinşah','Abdullah','Halil','Yakub','Ömer','Hasan','Hüseyin','Davud'];
const FN=['Hatice','Gülbahar','Mihrimah','Nurbanu','Safiye','Gülfem','Şehsuvar','Hümaşah','Ayşe','Fatma','Esma','Gevherhan','Hanzade','Dilaşub','Mahfiruze','Gülnuş','Şahhuban','Nilüfer','Şebsefa','Rabia','Emine','Zeynep'];
const PRE=['Kara','Koca','Topal','Damat','Hadım','Çelebi','Gedik','Sarı','Kemankeş','Boşnak','Arnavud','Kuyucu','Hersekzade','Lala','Semiz','Tiryaki'];
const SANCAK=['Manisa','Kütahya','Kastamonu','Sinop','Konya','Amasya','Teke','Trabzon'];
const NEAR={Manisa:14,Kütahya:11,Kastamonu:8,Sinop:6,Konya:5,Amasya:4,Teke:3,Trabzon:0};
const BEYIT=['Gönül bir bülbül olmuş, gül bahçesinde inler','Saray-ı dil yıkıldı, bir bakışın onarır','Kalem ağlar, mürekkep dökülür sabaha dek','Ne taç kalır ne taht; kalır bir hoş sadâ','Bir lâle açtı bahar, felek yine döndü','Ey saba, götür selâmım ol serv-i revâna','Dünya bir han imiş, biz de misafir','Sabah yeli eser, ah ile uyanır gönül'];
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
const OFF=[['sadr','Sadrazam'],['def','Defterdar'],['kap','Kaptan-ı Derya'],['seyh','Şeyhülislâm'],['aga','Yeniçeri Ağası']];
const TR={
 'Cesur':'Seferde +10 güç, tehlikeden kaçmaz',
 'Âlim':'Zekâ artışları +1',
 'Şair':'Şiir ve musiki hızlı gelişir',
 'Hırslı':'Taht desteği daha hızlı artar',
 'Cömert':'Halk sever, kese çabuk boşalır',
 'Sofu':'Ulema desteği daha kolay gelir',
 'Merhametli':'Halk sever, idamlar yıkar',
 'Zalim':'İsyan bastırmak kolay, halk soğuk',
 'Avcı':'Avdan daha çok zevk alır',
 'Hastalıklı':'Sağlığı her yıl biraz daha düşer'
};
const STARTTR=['Cesur','Âlim','Şair','Hırslı','Cömert','Sofu'];
const DIFF={kolay:['Kolay',.7,'Kayıplar hafif'],normal:['Normal',1,'Dengeli'],zor:['Zor',1.35,'Kayıplar ağır']};
const K={hp:'Sağlık',hap:'Mutluluk',sm:'Zekâ',ch:'Karizma',akce:'Akçe',destek:'Destek',hz:'Hazine',ord:'Ordu',don:'Donanma',halk:'Halk',yen:'Yeniçeri',ulm:'Ulema',frel:'Baban',mrel:'Annen',vsad:'Sadrazam',vyet:'Sadrazam ehliyeti',eyalet:'Eyalet'};
const HU={kilic:'Kılıç',ok:'Okçuluk',hat:'Hat',siir:'Şiir',musiki:'Musiki',kuyum:'Kuyumculuk'};
const ITEMS=[
 {k:'at',t:'Arap atı',c:80,s:'Karizma +3, avda kaza riski az',f:'ch+3'},
 {k:'kurk',t:'Samur kürk',c:60,s:'Karizma +4',f:'ch+4'},
 {k:'hancer',t:'Mücevherli hançer',c:50,s:'Karizma +2, mutluluk +3',f:'ch+2 hap+3'},
 {k:'yay',t:'Usta işi Türk yayı',c:40,s:'Okçuluk +6',f:'hu.ok+6'},
 {k:'ud',t:'Sedef kakmalı ud',c:45,s:'Musiki +6',f:'hu.musiki+6'},
 {k:'kutuphane',t:'Özel kütüphane',c:150,s:'Zekâ +5, her yıl +1',f:'sm+5'},
 {k:'sahin',t:'Av şahini',c:70,s:'Avda daha çok av',f:'hap+4'},
 {k:'kasir',t:'Boğaz\'da kasır',c:300,s:'Mutluluk +10, her yıl +1',f:'hap+10'},
 {k:'vakif',t:'Vakıf kur',c:250,s:'Halk ve destek, kalıcı hayır',f:'hap+6 ch+4'}
];
const LAKAP=[
 {k:'Cihangir',d:'Ülkeyi 25 eyaletin üstüne çıkar',f:x=>x.sultan&&x.eyalet>=25},
 {k:'Fatih',d:'Seferlerle en az 4 eyalet fethet',f:x=>x.f.fetih>=4},
 {k:'Yavuz',d:'10 yıldan kısa saltanatta 3 zafer kazan',f:x=>x.f.zafer>=3&&x.reign<=10},
 {k:'Kanuni',d:'15+ yıl hüküm sür, 4 kanunname çıkar, halkı mutlu tut',f:x=>x.f.kanun>=4&&x.reign>=15&&x.st.halk>=60},
 {k:'Derya Sultanı',d:'Donanma 85+, en az 2 zafer',f:x=>x.sultan&&x.st.don>=85&&x.f.zafer>=2},
 {k:'Gazi',d:'En az 5 zafer kazan',f:x=>x.f.zafer>=5},
 {k:'Şehit',d:'Sefer yolunda can ver',f:x=>x.f.sehit},
 {k:'Bânî',d:'En az 4 eser inşa ettir',f:x=>x.f.insa>=4},
 {k:'Adlî',d:'8+ yıl hüküm sür, halk memnuniyeti 80+',f:x=>x.sultan&&x.reign>=8&&x.st.halk>=80},
 {k:'Kanlı',d:'En az 5 idam fermanı ver',f:x=>x.f.idam>=5},
 {k:'Mahlû',d:'Tahttan indiril',f:x=>x.mahlu},
 {k:'Sofu',d:'Ulema desteği 90+',f:x=>x.sultan&&x.st.ulm>=90},
 {k:'Hattat',d:'Hat hünerini 80+ yap',f:x=>x.p.hu.hat>=80},
 {k:'Kemankeş',d:'Okçuluk hünerini 80+ yap',f:x=>x.p.hu.ok>=80},
 {k:'Şair',d:'Şiir hünerini 80+ yap',f:x=>x.p.hu.siir>=80},
 {k:'Bestekâr',d:'Musiki hünerini 80+ yap',f:x=>x.p.hu.musiki>=80},
 {k:'Kuyumcu',d:'Kuyumculuk hünerini 70+ yap',f:x=>x.p.hu.kuyum>=70},
 {k:'Avcı',d:'En az 12 kez ava çık',f:x=>x.f.av>=12},
 {k:'Âlim',d:'Zekânı 95+ yap',f:x=>x.p.sm>=95},
 {k:'Müsrif',d:'Hazineyi 3 yıl borçta bırak',f:x=>x.f.borc>=3},
 {k:'Bereketli',d:'En az 8 çocuk sahibi ol',f:x=>x.kids>=8},
 {k:'Kafes Kuşu',d:'Kafes\'te 10 yıl geçir',f:x=>x.p.kafes>=10},
 {k:'Bahtsız',d:'20 yaşına gelmeden öl',f:x=>x.p.age<20},
 {k:'Genç',d:'30 yaşından önce padişahken öl',f:x=>x.sultan&&x.p.age<30},
 {k:'Muammer',d:'80 yaşını gör',f:x=>x.p.age>=80},
 {k:'Hünkâr',d:'Tahta çık',f:x=>x.sultan},
 {k:'Şehzade',d:'Tahta çıkamadan öl',f:()=>true}
];
