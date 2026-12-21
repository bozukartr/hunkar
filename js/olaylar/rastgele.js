/* rastgele.js — her seferinde farklı üretilen olaylar: tüccar, seyyah, arzuhal, kehanet, düello */
const MAL=[['Çin porseleni',40,'hap+4 ch+1'],['Hint baharatı',20,'hp+2 hap+2'],['Venedik aynası',35,'ch+3'],['Acem halısı',50,'hap+5'],['Yemen kahvesi',15,'hap+3 sm+1',1555],['Frenk saati',60,'sm+4',1500],['Semerkant kâğıdı',25,'hu.hat+4'],['Mısır keteni kaftan',30,'ch+2 hap+1'],['Eski bir harita',30,'sm+3'],['Habeş fildişi',45,'ch+2 hap+3']];
function mkTuccar(){const m=pick(MAL.filter(x=>!x[3]||S.year>=x[3]));return{it:m[0],w:m[1]+R(-5,15),fx:m[2],y:pick(['Ragusalı','Halepli','Venedikli','Yahudi','Ermeni','Hintli'])}}
SP.tuccar={cat:'Çarşı',t:d=>`${d.y} bir tüccar sana ${d.it} getirdi. "Sadece sizin için, ${d.w} akçe" diyor.`,o:d=>[
 {l:`Satın al (${d.w} akçe)`,need:s=>s.p.akce>=d.w,nl:'Akçen yetmiyor',fn:()=>{FX(`akce-${d.w} ${d.fx}`);return`${d.it} artık senin.`}},
 {l:'Pazarlık et',hint:'Karizma belirler',fn:()=>{const w=Math.round(d.w*.55);if(chance(prob('ch'))&&S.p.akce>=w){FX(`akce-${w} ${d.fx} ch+1`);return`Tüccarı ikna ettin: ${d.it} sadece ${w} akçeye senin.`}FX('hap-1');return'Tüccar kırıldı ve malını toplayıp gitti.'}},
 ['İstemem','','Tüccar başka kapılara gitti.']]};
SP.seyyah={cat:'Misafir',t:d=>`${d.y} adında bir seyyah ${pick(['Hindistan','Habeşistan','Çin','Frengistan','Kafkasya'])}'dan dönmüş; sana anlatacakları var.`,o:d=>[
 ['Saatlerce dinle','sm+3 hap+2','Dünyanın öbür ucundaki şehirleri hayal ettin.'],
 ['Ona yol parası ver','akce-10 itb+1 sm+1','Seyyah seyahatnamesine senin cömertliğini yazacağını söyledi.'],
 ['Casusluk için gönder','sm+2','Seyyah yıllar sonra işe yarar haberlerle döneceğine söz verdi.',.8,'itb-2','Seyyah ortadan kayboldu.']]};
const ARZ=[['köylüler, sancakbeyinin zulmünden şikâyetçi','halk+5 itb+3'],['bir dul kadın, mirasının gasp edildiğini söylüyor','halk+3 itb+3'],['esnaf, vergi tahsildarının fazla aldığını iddia ediyor','halk+4 hz-3 itb+2'],['bir yetim, babasının şehit düştüğünü ve aç kaldığını söylüyor','halk+3 itb+4 akce-10'],['medrese talebeleri burslarının kesildiğini söylüyor','ulm+4 hz-3']];
SP.arzuhal={cat:'Arzuhal',t:d=>`${d.pv}'den gelen ${ARZ[d.i][0]}.`,o:d=>[
 [`Davayı bizzat incele`,ARZ[d.i][1],'Arzuhal sahibinin hakkı verildi; haber dilden dile dolaştı.'],
 ['Kadıya havale et','','Arzuhal kadıya gönderildi.'],
 ['Görmezden gel','itb-3 halk-2','Arzuhal sahibi kapıdan ağlayarak döndü.']]};
SP.duello={cat:'Meydan okuma',t:d=>`Genç bir sipahi, ${d.y}, kılıç hünerinin seninkinden üstün olduğunu herkesin önünde iddia etti.`,o:d=>[
 {l:'Kılıçla karşılık ver',hint:'Mini oyun · kılıç hünerin',fn:()=>{miniOk({title:`${d.y} ile kılıç düellosu`,sub:'Her vuruşu tam zamanında yap.',shots:3,speed:1.1},sc=>{DL=[];const w=sc+S.p.hu.kilic/300>.55;FX(w?'ch+5 itb+4 hu.kilic+4':'hap-4 hu.kilic+2 itb-2');if(w)S.f.duello=(S.f.duello||0)+1;const t=w?`${d.y}'i düelloda yendin; kılıcını yere attı.`:`${d.y} seni düelloda yendi; ama kimse yaralanmadı.`;L(t,'e',DL.slice());toast(t,DL.slice());afterEvent()});return null}},
 ['Gülüp geç','itb+1','"Kılıcını düşmana sakla" dedin.'],
 ['Onu cezalandır','itb-3 ch+1','Sipahi zindana atıldı; bazıları korkaklık dedi.']]};
function rastgeleYear(){const p=S.p;if(p.age<10||!chance(.3))return;const o=[];
 if(!['kafes'].includes(p.phase))o.push(()=>({id:'tuccar',d:mkTuccar()}));
 o.push(()=>({id:'seyyah',d:{y:pick(MN)+' Çelebi'}}));
 if(['sancak','padisah'].includes(p.phase))o.push(()=>({id:'arzuhal',d:{pv:pick(S.prov).n,i:R(0,ARZ.length-1)}}));
 if(p.age>=14&&p.age<=50&&p.phase!=='kafes')o.push(()=>({id:'duello',d:{y:pick(MN)+' Bey'}}));
 S.q.push(pick(o)())}
