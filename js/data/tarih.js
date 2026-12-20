/* tarih.js — tarihi doğruluk: olayların, kanunların ve eşyaların görülebileceği yıllar; payitaht, saray mektebi ve yer adları
 Bir şeyin gösterilmesi için oyunun o anki yılı (S.year) aşağıdaki sınırların içinde olmalı. */
const YIL={
 /* olay kimliği: [en erken yıl, en geç yıl] */
 kahve:[1555],        /* İstanbul'da ilk kahvehaneler 1550'lerin ortası */
 lale:[1690],         /* lâle tutkusu 17. yy sonu, Lâle Devri 1718–1730 */
 harita:[1500],       /* Yeni Dünya haritaları 1492 sonrası */
 korsan:[1500],       /* Akdeniz korsan reisleri Osmanlı hizmetinde 16. yy */
 top:[1440],          /* büyük kuşatma topları 15. yy ortası */
 yenEvlilik:[1550],   /* yeniçerilerin evlenme izni 16. yy ikinci yarısı */
 devsirme:[1380],     /* devşirme 14. yy sonu */
 ressam:[1470],       /* Venedikli ressamlar saraya 15. yy sonu */
 esnaf:[1461,0,1],    /* Kapalıçarşı (Cevahir Bedesteni) 1461; üçüncü değer 1: İstanbul Osmanlı'da olmalı */
 matbaa:[1490,0,1],   /* İstanbul'da ilk matbaa 1493 (gayrimüslim) */
 menzil:[1453,0,1],   /* Okmeydanı fetihten sonra */
 venedikGemi:[1400],
 suKemeri:[1453],
 zurafa:[1453]
};
const SANCAKY={'İznik':1331,'Karesi':1345,Manisa:1410,'Kütahya':1428,Kastamonu:1460,Sinop:1461,Konya:1468,Amasya:1392,Teke:1390,Trabzon:1461};
const NEARX={'İznik':13,'Karesi':9};
const sancakNear=s=>NEAR[s]!=null?NEAR[s]:(NEARX[s]||5);
function sancaklar(){const y=S?S.year:1500;return Object.keys(SANCAKY).filter(s=>SANCAKY[s]<=y).sort((a,b)=>sancakNear(b)-sancakNear(a))}
const inYears=(y0,y1)=>(!y0||S.year>=y0)&&(!y1||S.year<=y1);
/* payitaht: Bursa (1326) → Edirne (1365) → İstanbul (fethedilince) */
const isIst=()=>!!(S&&S.istanbul);
const pay=()=>isIst()?'İstanbul':S&&S.year>=1365?'Edirne':'Bursa';
const payL=()=>({'İstanbul':"İstanbul'da",Edirne:"Edirne'de",Bursa:"Bursa'da"})[pay()];
const atm=()=>isIst()?'Atmeydanı':'saray meydanı';
const atmL=()=>isIst()?"Atmeydanı'nda":'saray meydanında';
const atmA=()=>isIst()?"Atmeydanı'na":'saray meydanına';
const cap1=s=>s[0].toLocaleUpperCase('tr')+s.slice(1);
/* Enderun, Murad II döneminde (1430'lar) kurumsallaşır; öncesinde saray mektebi */
const hasEnderun=()=>S&&S.year>=1430;
const edu=()=>hasEnderun()?'Enderun':'Saray mektebi';
const eduL=()=>hasEnderun()?"Enderun'da":'saray mektebinde';
const eduAbl=()=>hasEnderun()?"Enderun'dan":'saray mektebinden';
const kirG=()=>isIst()?"Kâğıthane'de gezintiye":'kır gezintisine';
