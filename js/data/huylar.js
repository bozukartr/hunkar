/* huylar.js — oyuncu huyları, NPC huyları, etiketler, zorluk */
const TR={
 'Cesur':'Seferde +10 güç, tehlikeden kaçmaz',
 'Âlim':'Zekâ artışları +1',
 'Şair':'Şiir ve musiki hızlı gelişir',
 'Hırslı':'Taht desteği daha hızlı artar',
 'Cömert':'Halk sever, kese çabuk boşalır',
 'Sofu':'Ulema desteği daha kolay gelir',
 'Kurnaz':'Entrikalarda yakalanma riski düşük',
 'Merhametli':'Halk sever, idamlar yıkar',
 'Zalim':'İsyan bastırmak kolay, halk soğuk',
 'Avcı':'Avdan daha çok zevk alır',
 'Hastalıklı':'Sağlığı her yıl biraz daha düşer'
};
const STARTTR=['Cesur','Âlim','Şair','Hırslı','Cömert','Sofu','Kurnaz'];
const DIFF={kolay:['Kolay',.7,'Kayıplar hafif'],normal:['Normal',1,'Dengeli'],zor:['Zor',1.35,'Kayıplar ağır']};
const K={hp:'Sağlık',hap:'Mutluluk',sm:'Zekâ',ch:'Karizma',itb:'İtibar',akce:'Kese',huz:'Huzursuzluk',destek:'Destek',not:'Ders notu',hz:'Hazine',ord:'Ordu',don:'Donanma',halk:'Halk',yen:'Yeniçeri',ulm:'Ulema',frel:'Baban',mrel:'Annen',vsad:'Sadrazam',vyet:'Sadrazam ehliyeti',eyalet:'Eyalet'};
const HU={kilic:'Kılıç',ok:'Okçuluk',hat:'Hat',siir:'Şiir',musiki:'Musiki',kuyum:'Kuyumculuk'};
/* NPC huyları: sevdiği konular, iltifata/hakarete tepki, sır saklama */
const NHUY={
 'Neşeli':{k:['av hikâyeleri','rüyalar','at cinsleri'],il:1.2,hk:.8,sir:.7},
 'Hırçın':{k:['eski seferler'],il:.7,hk:1.5,sir:.6},
 'Hırslı':{k:['eski seferler','Frenk diyarı'],il:1,hk:1.1,sir:.4},
 'Sadık':{k:['çocukluk anıları','yıldızlar'],il:1.1,hk:1,sir:.95},
 'Kurnaz':{k:['Frenk diyarı','satranç'],il:.9,hk:1,sir:.3},
 'Sofu':{k:['yıldızlar','rüyalar'],il:1,hk:1.2,sir:.85},
 'Cömert':{k:['Hint baharatları','Acem şiiri'],il:1.1,hk:.9,sir:.8},
 'Cimri':{k:['at cinsleri','satranç'],il:.9,hk:1,sir:.7},
 'Utangaç':{k:['Acem şiiri','yıldızlar'],il:1.3,hk:1.3,sir:.9},
 'Kibirli':{k:['eski seferler','at cinsleri'],il:1.4,hk:1.6,sir:.5}
};
const UNVAN=[
 {t:'Han',d:'Ecdadın sade unvanı',need:()=>true,f:'ulm+1'},
 {t:'Hünkâr',d:'Halkın sevdiği hitap',need:()=>true,f:'halk+2'},
 {t:'Padişah-ı Âlem',d:'Kudretini hatırlatır · ordu sever',need:s=>s.prov.length>=16,f:'yen+3 itb+2'},
 {t:'Gazi',d:'En az bir zafer gerekir',need:s=>s.f.zafer>=1,f:'yen+5 ord+2'},
 {t:'Kayser-i Rûm',d:'Roma\'nın varisi · İstanbul elinde ve 18+ eyalet',need:s=>s.istanbul&&s.prov.length>=18,f:'itb+5 ulm-2'},
 {t:'Hâkânü\'l-Berreyn',d:'İki karanın ve iki denizin hâkimi · donanma 60+',need:s=>s.st.don>=60,f:'don+3 itb+3'},
 {t:'Halife',d:'Ulema 70+ ve Mısır elinde',need:s=>s.st.ulm>=70&&s.prov.some(p=>p.n==='Mısır'),f:'ulm+8 itb+6'}
];
