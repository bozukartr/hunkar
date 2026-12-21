/* kanunlar.js — kanun havuzu
 k: anahtar · c: kategori · t: ad · d: ne yapar · y: çıkarıldığı an etki · yr: her yıl etki
 gel / gid: devlet gelirine / giderine yüzde etki · ilga: kaldırılınca etki · y0,y1: geçerli yıllar · ist: İstanbul gerekir
 fetva: şeyhülislâmın fetvası gerekir · req: ek koşul · zit: birlikte olamayacağı kanunlar · n: tarihî not */
const KCAT=['Maliye','Toprak','Ordu','Donanma','Adalet','Din ve ilim','Çarşı','Saray','Taşra','Reaya'];
const KICO={Maliye:'coins',Toprak:'tulip',Ordu:'sword',Donanma:'ship',Adalet:'scales','Din ve ilim':'book','Çarşı':'chest',Saray:'palace','Taşra':'castle',Reaya:'kin'};
const LAWS=[
 /* Maliye */
 {k:'iltizam',c:'Maliye',t:'İltizam usulü',d:'Vergi kaynakları mukataa olarak mültezimlere ihale edilir; hazine akçeyi peşin ve kesin alır.',y:'halk-3',yr:'halk-1',gel:8,ilga:'hz-6',n:'15. yüzyıldan itibaren mukataalar iltizamla işletildi.'},
 {k:'malikane',c:'Maliye',t:'Malikâne sistemi',d:'Mukataalar ömür boyu kiralanır; peşin muaccele hazineyi bir anda doldurur ama yıllık gelir azalır.',y:'hz+30 halk-2',yr:'halk-1',gel:-5,y0:1695,req:()=>S.laws.includes('iltizam'),rq:'İltizam usulü yürürlükte olmalı',n:'1695\'te başlatıldı.'},
 {k:'esham',c:'Maliye',t:'Esham',d:'Mukataa gelirleri hisselere bölünüp halka satılır; devlet iç borçlanır.',y:'hz+25',gid:4,y0:1775,n:'1775\'te uygulamaya kondu.'},
 {k:'avariz',c:'Maliye',t:'Avarızın her yıl toplanması',d:'Olağanüstü zamanlar için konan avarız vergisi her yıl düzenli toplanır.',y:'halk-4',yr:'halk-1',gel:6,y0:1560,n:'16. yüzyıl sonunda olağan bir vergiye dönüştü.'},
 {k:'ayar',c:'Maliye',t:'Sikke ayarının korunması',d:'Darphaneler akçenin gümüş ayarını düşüremez; tağşiş yasaklanır.',y:'halk+3 yen+2',yr:'halk+1',gel:-2,zit:['tagsisK']},
 {k:'tagsisK',c:'Maliye',t:'Ayarı düşük sikke basımı',d:'Darphane her yıl daha az gümüşle akçe basar. Hazine rahatlar, fiyatlar fırlar.',y:'hz+15 halk-5 yen-6',yr:'halk-2 yen-1',gel:6,zit:['ayar']},
 {k:'gumruk',c:'Maliye',t:'Gümrük resminin artırılması',d:'Limanlarda ve kara gümrüklerinde alınan resim yüzde beşe çıkar.',y:'halk-1',yr:'nrel-1',gel:4},
 {k:'cizyeK',c:'Maliye',t:'Cizyenin kişi başı toplanması',d:'Cizye hane yerine her yetişkin gayrimüslimden ayrı ayrı alınır; kâğıtlar merkezden basılır.',y:'halk-3',gel:5,y0:1691,n:'1691 cizye reformu.'},
 {k:'tahrir',c:'Maliye',t:'Düzenli tahrir',d:'Her otuz yılda bir bütün sancaklar sayılıp vergi defterleri yenilenir.',y:'hz-4 sm+1',gel:3},
 {k:'surat',c:'Maliye',t:'Sürsat bedeli',d:'Ordunun erzakı için köylüden ayni yerine nakdî bedel alınır.',y:'halk-2',yr:'halk-1',gel:3,y0:1550},
 {k:'iane',c:'Maliye',t:'İâne-i umumiye',d:'Sefer zamanı devlet adamları ve zenginlerden yardım toplanır.',y:'hz+8 vsad-6 itb-2',y0:1700},
 /* Toprak */
 {k:'timar',c:'Toprak',t:'Tımar kanunnamesi',d:'Toprak gelirleri savaşa giden sipahilere dirlik olarak bölünür; ordu maaşsız beslenir.',y:'ord+4',yr:'ord+1',gid:-4,zit:['timarKaldir']},
 {k:'timarKaldir',c:'Toprak',t:'Boşalan tımarların mukataaya çevrilmesi',d:'Sahibi ölen tımarlar yeniden dağıtılmaz, hazineye mukataa olarak bağlanır.',y:'ord-5 hz+6',yr:'ord-1',gel:5,y0:1580,zit:['timar']},
 {k:'vakifD',c:'Toprak',t:'Vakıf ve mülk topraklarının denetimi',d:'Belgesiz vakıf ve mülk toprakları mîrîye geri alınır.',y:'hz+14 ulm-10 halk-3',gel:3,fetva:1,n:'Fatih döneminde binlerce köy mîrîye geçirildi.'},
 {k:'ciftbozan',c:'Toprak',t:'Çiftbozan resmi',d:'Toprağını terk eden köylüden ceza vergisi alınır; köylü yerinden kolay kopmaz.',y:'halk-3',yr:'',gel:1},
 {k:'miri',c:'Toprak',t:'Mîrî arazi kanunu',d:'Ekilebilir toprağın mülkiyeti devlette kalır; köylü yalnızca tasarruf eder.',y:'halk-1 itb+2',gel:2},
 {k:'iskan',c:'Toprak',t:'Sürgün ve iskân',d:'Kalabalık yerlerden yeni fethedilen sancaklara aileler yerleştirilir.',y:'halk-4',yr:'huz-2',gel:2},
 /* Ordu */
 {k:'devsirmeK',c:'Ordu',t:'Devşirme kanunu',d:'Rumeli köylerinden düzenli aralıklarla oğlan devşirilip Acemi Ocağı\'na alınır.',y:'halk-4 yen+5',yr:'yen+1 ord+1',y0:1380,zit:['turkOglan']},
 {k:'turkOglan',c:'Ordu',t:'Ocağa dışarıdan asker alınması',d:'Yeniçeri Ocağı\'na devşirme dışından, Müslüman ahaliden de asker yazılır.',y:'yen+6 halk+2 ord-3',yr:'ord-1',gid:3,y0:1580,zit:['devsirmeK']},
 {k:'evlilik',c:'Ordu',t:'Yeniçerilere evlilik izni',d:'Kışlada yaşayan yeniçerilerin evlenmesine ve esnaflık yapmasına izin verilir.',y:'yen+8',yr:'ord-1',gid:2,y0:1560},
 {k:'sekban',c:'Ordu',t:'Tüfekli sekban bölükleri',d:'Anadolu\'dan ücretli tüfekli piyade yazılır; seferden dönünce dağıtılır.',y:'ord+6',yr:'halk-1',gid:4,y0:1590,n:'Celâlî isyanlarının kaynaklarından biri oldu.'},
 {k:'nizam',c:'Ordu',t:'Nizâm-ı Cedîd ocağı',d:'Avrupa usulü talim gören yeni bir ordu kurulur.',y:'ord+8 yen-14 ulm-4',yr:'ord+1',gid:6,y0:1792},
 {k:'cebeci',c:'Ordu',t:'Topçu ve cebeci ocaklarının genişletilmesi',d:'Topçu, top arabacı ve cebeci ocaklarına yeni nefer yazılır.',y:'ord+5',gid:3,y0:1440},
 {k:'yoklama',c:'Ordu',t:'Ocak yoklaması',d:'Esame defterleri her yıl yoklanır; ölmüş neferin ulufesi kesilir.',y:'yen-5',yr:'',gid:-4,y0:1580},
 {k:'akinci',c:'Ordu',t:'Akıncı teşkilatı',d:'Uç beylerine bağlı akıncılar ganimet karşılığı düşman topraklarına akın eder.',y:'ord+3',yr:'nrel-1 hz+1',y1:1600},
 {k:'kale',c:'Ordu',t:'Serhad kalelerine ulufeli muhafız',d:'Sınır kalelerine yerli ulufeli asker yazılır.',y:'ord+3',yr:'huz-1',gid:3},
 /* Donanma */
 {k:'tersaneK',c:'Donanma',t:'Tersane kanunnamesi',d:'Tersanenin ustaları, azapları ve kereste tedariki kanuna bağlanır.',y:'don+4',yr:'don+1',gid:2,y0:1390},
 {k:'kalyon',c:'Donanma',t:'Kalyon inşası',d:'Kadırga yerine yelkenli kalyon yapımına geçilir.',y:'don+6',yr:'don+1',gid:3,y0:1682},
 {k:'levent',c:'Donanma',t:'Levent yazımı',d:'Kıyı kazalarından ücretli deniz askeri yazılır.',y:'don+4 halk-1',gid:1,y0:1500},
 {k:'korsan',c:'Donanma',t:'Korsan reislere berat',d:'Mağrip korsan reisleri padişah adına sefer eder; ganimetin beşte biri hazineye girer.',y:'don+5 itb+1',yr:'nrel-1',gel:2,y0:1500,y1:1700},
 {k:'kurek',c:'Donanma',t:'Kürek cezası',d:'Ağır suçlar idam yerine kadırgada kürek çekmekle cezalandırılır.',y:'don+2 halk+1',yr:''},
 /* Adalet */
 {k:'kardes',c:'Adalet',t:'Nizâm-ı âlem kanunu',d:'Tahta çıkan hükümdar düzen için kardeşlerini katledebilir.',y:'yen+4 ulm-3 itb-3',fetva:1,y0:1470,zit:['ekber'],n:'Fatih Kanunnamesi\'nde yer alır.'},
 {k:'ekber',c:'Adalet',t:'Ekberiyet usulü',d:'Taht, hanedanın en yaşlı erkeğine geçer; şehzadeler Kafes\'te yaşar.',y:'ulm+4 itb+3',y0:1610,zit:['kardes']},
 {k:'adaletK',c:'Adalet',t:'Rüşvet ve irtikâp yasağı',d:'Kadı, subaşı ve tahsildarların rüşvet alması ağır cezaya bağlanır.',y:'halk+4 vsad-3',yr:'halk+1',gel:1},
 {k:'mulazemet',c:'Adalet',t:'Mülâzemet usulü',d:'Kadılar ancak medrese bitirip sıra bekledikten sonra tayin edilir.',y:'ulm+4 sm+1',yr:'halk+1',y0:1540},
 {k:'cezaK',c:'Adalet',t:'Ceza kanunnamesi',d:'Hafif suçlara bedenî ceza yerine para cezası (cerime) konur.',y:'halk+2',gel:1,y0:1460},
 {k:'musadere',c:'Adalet',t:'Müsadere usulü',d:'Ölen ya da azledilen devlet adamlarının servetine el konur.',y:'vsad-8',yr:'hz+2',gel:2},
 {k:'sicil',c:'Adalet',t:'Şer\'iye sicilleri',d:'Her kadı bütün davaları ve hüccetleri deftere kaydeder.',y:'ulm+2 halk+2 sm+1'},
 {k:'ihtisab',c:'Adalet',t:'İhtisab kanunnamesi',d:'Muhtesip çarşıda tartı, ölçü ve hileyi denetler.',y:'halk+3',yr:'halk+1',gel:1},
 /* Din ve ilim */
 {k:'sahn',c:'Din ve ilim',t:'Sahn-ı Semân medreseleri',d:'Fatih Camii etrafındaki sekiz medrese ilmiye teşkilatının zirvesi olur.',y:'ulm+6 sm+2',yr:'ulm+1',gid:2,y0:1470,ist:1},
 {k:'tutun',c:'Din ve ilim',t:'Tütün yasağı',d:'Tütün içmek yasaklanır; yakalananlar ağır cezalandırılır.',y:'ulm+5 halk-5',yr:'halk-1',gel:-1,y0:1610,ilga:'halk+3 ulm-3'},
 {k:'kahve',c:'Din ve ilim',t:'Kahvehane yasağı',d:'Kahvehaneler fitne yuvası sayılıp kapatılır.',y:'ulm+6 halk-6',yr:'halk-1',gel:-1,y0:1555,ilga:'halk+3'},
 {k:'meyhane',c:'Din ve ilim',t:'Meyhane yasağı',d:'Şehirlerde meyhaneler kapatılır, şarap satışı yasaklanır.',y:'ulm+5 halk-3 yen-2',gel:-2,ilga:'halk+2 ulm-3'},
 {k:'matbaa',c:'Din ve ilim',t:'Matbaa izni',d:'Din dışı kitapların Arap harfleriyle basılmasına izin verilir.',y:'sm+4 ulm-6',yr:'sm+1',fetva:1,y0:1726,n:'1727\'de İbrahim Müteferrika\'ya izin verildi.'},
 {k:'kilise',c:'Din ve ilim',t:'Kilise onarım izni',d:'Gayrimüslimler harap kiliselerini izinle onarabilir.',y:'halk+4 ulm-5',yr:'',fetva:1},
 {k:'kilik',c:'Din ve ilim',t:'Kılık kıyafet nizamnamesi',d:'Herkes dinine ve sınıfına göre giyinmek zorundadır.',y:'ulm+3 halk-3',y0:1560},
 {k:'tekke',c:'Din ve ilim',t:'Tekkelerin denetimi',d:'Tarikat tekkeleri kadılarca denetlenir, sapkın zikir yasaklanır.',y:'ulm+4 halk-2'},
 {k:'kadizade',c:'Din ve ilim',t:'Bid\'atlerle mücadele',d:'Türbe ziyareti, devran ve musiki ile yapılan zikir yasaklanır.',y:'ulm+6 halk-4 hap-2',yr:'halk-1',y0:1630,y1:1700},
 /* Çarşı */
 {k:'lonca',c:'Çarşı',t:'Lonca imtiyazları',d:'Esnaf loncaları bazı vergilerden muaf tutulur, kendi işlerini kendileri düzenler.',y:'halk+6',yr:'halk+1',gel:-2},
 {k:'narh',c:'Çarşı',t:'Narh usulü',d:'Ekmek, et ve temel malların en yüksek fiyatını kadı belirler.',y:'halk+4',yr:'halk+1',gel:-1},
 {k:'gedik',c:'Çarşı',t:'Gedik usulü',d:'Dükkân açma hakkı sınırlı sayıda gediğe bağlanır.',y:'halk+2',gel:1,y0:1720},
 {k:'kapitulasyon',c:'Çarşı',t:'Ahidname imtiyazları',d:'Frenk tüccarlarına düşük gümrük ve konsolosluk hakkı tanınır.',y:'halk-1 itb+1',yr:'',gel:3,y0:1535},
 {k:'ihrac',c:'Çarşı',t:'Hububat ihraç yasağı',d:'Buğday, arpa ve pamuğun yabancı ülkelere satışı yasaklanır.',y:'halk+3',gel:-2},
 {k:'kadinT',c:'Çarşı',t:'Kadınların çarşıda ticareti',d:'Kadınlar çarşıda dükkân açıp alım satım yapabilir.',y:'halk+3 ulm-4',gel:1},
 /* Saray */
 {k:'enderunK',c:'Saray',t:'Enderun nizamı',d:'Saray okulunda yetişen gençler devlet hizmetine sırayla çıkarılır.',y:'sm+2 vyet+5',yr:'',gid:1,y0:1430},
 {k:'kafesK',c:'Saray',t:'Şehzadelerin sarayda tutulması',d:'Şehzadeler artık sancağa çıkarılmaz; sarayda yaşarlar.',y:'itb+2 ulm+2',y0:1595},
 {k:'israf',c:'Saray',t:'Saray masraflarının kısılması',d:'Matbah, ahır ve harem harcamaları kısılır.',y:'hap-4',gid:-3},
 {k:'kanunname',c:'Saray',t:'Teşkilat kanunnamesi',d:'Devlet erkânının sırası, unvanı ve maaşları tek kanunda toplanır.',y:'itb+4 vyet+4',y0:1450},
 /* Taşra */
 {k:'derbent',c:'Taşra',t:'Derbent teşkilatı',d:'Geçitlerde köylüler vergi muafiyeti karşılığı yol bekçiliği yapar.',y:'halk+2',yr:'huz-1',gel:-1},
 {k:'menzilK',c:'Taşra',t:'Menzil teşkilatı',d:'Ana yollara menzilhaneler kurulur; ulaklar ve ordu hızlanır.',y:'ord+2',gid:2,y0:1453},
 {k:'yurtluk',c:'Taşra',t:'Yurtluk-ocaklık',d:'Doğudaki aşiret beylerine sancakları babadan oğula geçmek üzere verilir.',y:'itb+2',yr:'huz-1',gel:-1,y0:1515},
 {k:'ayan',c:'Taşra',t:'Âyanlık seçimi',d:'Şehirlerin ileri gelenleri halk tarafından seçilip kadıya yardım eder.',y:'halk+4',yr:'huz-1',y0:1726},
 {k:'teftis',c:'Taşra',t:'Düzenli teftiş',d:'Merkezden müfettişler her yıl eyaletleri dolaşır.',yr:'huz-2',gid:2},
 {k:'cizgi',c:'Taşra',t:'Celâlîlere istimâlet',d:'Teslim olan eşkıya liderlerine affedilip devlet hizmetinde görev verilir.',y:'halk+3 itb-2',yr:'huz-1',y0:1595,y1:1660},
 /* Reaya */
 {k:'karantina',c:'Reaya',t:'Karantina',d:'Salgın zamanı limanlar ve şehir kapıları kapatılır.',y:'hp+3 halk+2',gid:1,y0:1838},
 {k:'imaret',c:'Reaya',t:'İmaretlerde aş dağıtımı',d:'Bütün selâtin imaretlerinde fakirlere günde iki öğün aş dağıtılır.',y:'halk+5',yr:'halk+1',gid:2},
 {k:'koyluKoru',c:'Reaya',t:'Köylünün korunması',d:'Sipahiler köylüden kanunda yazandan fazla vergi alamaz.',y:'halk+5 ord-2',yr:'halk+1',gel:-1},
 {k:'zimmi',c:'Reaya',t:'Zimmîlere hukukî eşitlik',d:'Gayrimüslimlerin şahitliği kadı mahkemesinde kabul edilir.',y:'halk+3 ulm-6',fetva:1,y0:1700},
 {k:'nufus',c:'Reaya',t:'Nüfus sayımı',d:'Bütün erkek nüfus yazılır; asker ve vergi yükü buna göre dağıtılır.',y:'hz-3 sm+1',gel:2,y0:1830}
];
const law=k=>LAWS.find(x=>x.k===k);
const lawOk=l=>!S.laws.includes(l.k)&&inYears(l.y0,l.y1)&&(!l.ist||S.istanbul)&&!(l.zit||[]).some(z=>S.laws.includes(z));
/* kanunların toplam etkisi azalan getiriyle: ilk %15'ten sonrası üçte bir etkili */
const lawYum=x=>x>15?15+(x-15)/3:x<-15?-15+(x+15)/3:x;
const lawGel=()=>lawYum(S.laws.reduce((a,k)=>a+((law(k)||{}).gel||0),0));
const lawGid=()=>lawYum(S.laws.reduce((a,k)=>a+((law(k)||{}).gid||0),0));
