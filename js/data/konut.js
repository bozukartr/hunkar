/* Kurgusal emlak kataloğu. Arsa: yer, fiyat, ilk yıl, kıyı, Boğaz. */
const ARSA={
 bursa:['Bursa · Çekirge',35,0,0],
 gol:['İznik · Göl kıyısı',45,0,1],
 mudanya:['Bursa · Mudanya',60,0,1],
 edirne:['Edirne · Tunca',90,1365,1],
 amasya:['Amasya · Yeşilırmak',85,1393,1],
 manisa:['Manisa · Spil eteği',65,1410,0],
 konya:['Konya · Meram',70,1470,0],
 trabzon:['Trabzon · Sahil',125,1461,1],
 uskudar:['İstanbul · Üsküdar',250,1453,1,1],
 kandilli:['İstanbul · Kandilli',420,1453,1,1],
 sariyer:['İstanbul · Sarıyer',550,1453,1,1],
 halic:['İstanbul · Haliç',330,1453,1,1],
 camlica:['İstanbul · Çamlıca',230,1453,0,1]
};
const arsaAcik=k=>inYears(ARSA[k][2])&&(!ARSA[k][4]||S.istanbul);
// Kalıcı anahtar, ad, arsa, oda, fiyat, yıllık kira yüzdesi, ikamet etkisi
const KONUTLAR=[
 ['cinar','Çınarlı Bağ Evi','bursa',3,18,5,'hp+2'],
 ['incirli','İncirli Taş Ev','mudanya',4,32,6,'hap+2'],
 ['golyaka','Göl Yaka Köşkü','gol',6,75,5,'hap+1 hp+1'],
 ['hamamli','Hamamlı Konak','bursa',9,145,4,'hp+3'],
 ['sogut','Söğütlü Sahilhane','edirne',7,110,6,'hap+2 hp+1'],
 ['av','Koruluk Av Köşkü','edirne',10,260,5,'hp+1 hu.ok+2'],
 ['nar','Nar Bahçeli Konak','amasya',8,190,5,'hp+2 hap+1'],
 ['sair','Şairler Yalısı','amasya',12,410,4,'hu.siir+2 hap+2'],
 ['lale','Laleli Yazlık','manisa',6,85,6,'hap+2'],
 ['sehzade','Şehzade Konağı','manisa',14,490,5,'itb+1 ch+1'],
 ['revak','Revaklı Taş Konak','konya',10,325,5,'sm+1 hap+2'],
 ['sedir','Sedirli Sahil Köşkü','trabzon',12,580,6,'hp+2 hap+2'],
 ['cumba','Cumbalı Yalı','uskudar',14,950,6,'ch+2 hap+2'],
 ['mermer','Mermer Rıhtım Yalısı','kandilli',20,1950,5,'itb+2 hap+2'],
 ['koru','Koru İçinde Köşk','camlica',16,1280,5,'hp+3 hap+2'],
 ['beste','Beste Yalısı','halic',18,1750,6,'hu.musiki+3 hap+2'],
 ['sahil','Sedefli Sahil Sarayı','sariyer',38,5700,4,'itb+3 ch+2 hap+2'],
 ['gul','Gül Bahçesi Sarayı','camlica',48,7200,4,'itb+3 hp+2 hap+2']
];
for(const [id,t,arsa,oda,p,oran,ikamet] of KONUTLAR){
 ITEMS.push({k:'ev_'+id,c:'Köşkler',t,arsa,oda,p,oran,ikamet,y0:ARSA[arsa][2],s:ARSA[arsa][0]+' · '+oda+' oda'});
}
/* Mimar defteri. Seçenek fiyatları bin akçe cinsinden 1500 tabanındadır. */
const YAPI_TIP={
 kosk:{t:'Köşk',p:95,kat:1,min:4,max:16,yil:2,itb:1,oran:5},
 yali:{t:'Yalı',p:260,kat:2,min:8,max:28,yil:3,itb:2,oran:6},
 saray:{t:'Saray',p:1250,kat:2,min:20,max:64,yil:4,itb:4,oran:4}
};
const MIMARI={
 uslup:['Mimari üslup',{
  erken:['Erken dönem',0,'Sade revaklar ve geniş saçaklar'],
  klasik:['Klasik',90,'Dengeli cephe ve kemerli pencereler',1453],
  barok:['Osmanlı baroğu',250,'Kıvrımlı alınlıklar ve taş bezeme',1740]}],
 malzeme:['Taşıyıcı yapı',{
  ahsap:['Ahşap',0,'Hızlı yapım · yıllık bakım %2'],
  karma:['Taş ve ahşap',120,'Kâgir zemin · yıllık bakım %1,5'],
  mermer:['Kesme taş',310,'Bir yıl daha uzun · yıllık bakım %1']}],
 renk:['Cephe',{
  krem:['Fildişi badana',0,'#ffe6ba'],asi:['Aşı kırmızısı',35,'#d7866b'],mavi:['İndigo mavi',60,'#9dbfda'],yesil:['Adaçayı yeşili',50,'#a6c8b3']}],
 ic:['İç bezeme',{
  sade:['Çam lambri',0,'Sade döşeme'],
  cini:['İznik çinisi',115,'İkamette sanat · Hat +1'],
  sedef:['Sedef ve altın',285,'İkamette gösteriş · Karizma +1']}],
 bahce:['Bahçe',{
  avlu:['Taş avlu',0,'Bakımı kolay'],
  gul:['Gül bahçesi',50,'İkamette mutluluk +1'],
  koru:['Servi korusu',130,'İkamette sağlık +1']}],
 usta:['Usta ve iş programı',{
  yerel:['Mahallî ustalar',0,'Olağan sürede teslim'],
  hizli:['İki usta ekibi',20,'Bedel +%20 · bir yıl erken teslim'],
  hassa:['Saray nakkaşları',30,'Bedel +%30 · bir yıl ek süre · teslimde itibar +3']}]
};
// Başlık, bedel, oda ihtiyacı, eylem ve kullanım etkisi
const BOLUMLER={
 hamam:['Özel hamam',130,2,'Hamamda dinlen','hp+4 hap+2'],
 kitap:['Kütüphane',85,1,'Yazma eserleri incele','sm+3'],
 musiki:['Musiki odası',70,1,'Fasıl düzenle','hu.musiki+3 hap+2'],
 ders:['Meşkhane',65,1,'Hattatlarla çalış','hu.hat+3'],
 kabul:['Elçi salonu',180,3,'Konukları kabul et','itb+3 ch+2'],
 hazine:['Kuyum atölyesi',115,2,'Mücevher işle','hu.kuyum+4'],
 ziyafet:['Ziyafet salonu',120,2,'Sofra kur','ch+2 hap+3'],
 ok:['Ok meydanı',70,0,'Menzil atışı yap','hu.ok+3 hp+1'],
 havuz:['Fıskiyeli havuz',65,0,'Su başında dinlen','hap+4'],
 iskele:['Kayık iskelesi',95,0,'Kayık gezisine çık','hp+2 hap+3'],
 ahir:['Has ahır',105,0,'Binicilik çalış','hp+3 ch+1'],
 kule:['Seyir kulesi',90,1,'Manzaradan ilham al','hu.siir+3']
};
