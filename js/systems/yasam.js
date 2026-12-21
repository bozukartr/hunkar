/* yasam.js — yaşam özgürlüğü: yaşam tarzı, günlük düzen, uğraşlar ve eserler, sosyal hayat */
const TARZ={
 zahid:{t:'Zühd ve takva',s:'Sade giyinir, az yer, ibadete düşkünsün',y:'ulm+1 hp+1 hap-1',m:0},
 sade:{t:'Sade',s:'Gösterişten uzak, tutumlu',y:'hp+1',m:0},
 mutad:{t:'Mutad',s:'Rütbene yakışır ölçüde',y:'',m:.04},
 satafat:{t:'Şatafatlı',s:'Altın sırmalı kaftanlar, gümüş sofralar',y:'hap+2 itb+1',m:.15},
 zevk:{t:'Zevk ü safa',s:'Fasıllar, mesireler, uzun sofralar',y:'hap+3 hp-1 sm-1',m:.12}};
const DUZEN={
 talim:{t:'Sabah talimi',s:'Ok ve kılıç',y:'hp+1 hu.ok+1 hu.kilic+1',a:8},
 kitap:{t:'Gece kitap okumak',s:'Zekâ',y:'sm+1',a:7},
 fasil:{t:'Fasıl geceleri',s:'Musiki ve neşe',y:'hap+1 hu.musiki+1',a:10},
 ibadet:{t:'Vakitlerinde ibadet',s:'Gönül huzuru',y:'hap+1 ulm+1',a:7},
 siir:{t:'Her gece bir beyit',s:'Şiir',y:'hu.siir+2',a:10},
 hat:{t:'Meşk saatleri',s:'Hat',y:'hu.hat+2',a:8},
 binis:{t:'Her sabah at binmek',s:'Sağlık ve karizma',y:'hp+1 ch+1',a:8,need:()=>S.own.some(k=>(itm(k)||{}).c==='Atlar'&&k!=='tay'),nl:'Bir atın olmalı'},
 bahce:{t:'Bahçede çalışmak',s:'Huzur',y:'hap+1 hp+1',a:6},
 divanIs:{t:'Divan işleriyle meşguliyet',s:'Vezirler yakından izlenir',y:'itb+1 hap-1',a:16,need:()=>isSultan(),nl:'Yalnızca padişah'},
 kuyum:{t:'Kuyumcu tezgâhında çalışmak',s:'Kuyumculuk',y:'hu.kuyum+2',a:12}};
const MAHLAS=['Muhibbî','Adlî','Avnî','Selîmî','Bahtî','Fârisî','Cürmî','Şâhî','Kânî','Âşıkî','Ferdî','Mürâdî','Gazâlî','Sabrî'];
const LALE=['Nûr-ı Sabah','Gül-i Rânâ','Hüsn-i Yûsuf','Bâd-ı Sabâ','Mahbûb','Şem-i Şebistân','Nâzik-endâm','Gülnâr','Dürr-i Yektâ','Mâh-ı Münir'];
const tarz=()=>S.tarz||'mutad';const duzen=()=>S.duzen||(S.duzen=[]);
function yasamScr(){const p=S.p,t=TARZ[tarz()];return{t:'Yaşam',note:`Yaşam tarzın: <b>${t.t}</b>. Günlük düzenin: <b>${duzen().map(k=>DUZEN[k].t).join(', ')||'yok'}</b>.${p.mahlas?` Mahlasın: <b>${p.mahlas}</b>.`:''}${(S.lale||[]).length?` Yetiştirdiğin laleler: ${S.lale.join(', ')}.`:''}`,items:[
 {t:'Yaşam tarzı',resim:'kaftan',s:t.t+' · '+t.s,ic:'coat',icc:'var(--gold)',go:tarzScr},
 {t:'Günlük düzen',resim:'saat',s:'En çok iki alışkanlık · her yıl etkisini görürsün',ic:'sun',icc:'var(--tur)',go:duzenScr},
 {t:'Uğraşlar ve eserler',resim:'kalem',s:'Mahlas, divan, lale, nişan taşı, kendi elinle yaptıkların',ic:'pen',icc:'var(--cob)',go:ugrasScr},
 {t:'Sosyal hayat',resim:'sofra',s:'Ziyafet, mesire, iftar, güreş, sohbet meclisi',ic:'kin',icc:'var(--tur)',go:sosyalScr},
 ...(isSultan()?[{t:'Büyük niyetler',resim:'kandil',s:'Hac, inziva, saltanatın yükü',ic:'star',icc:'var(--red)',go:niyetScr}]:[])]}}
function tarzScr(){return{t:'Yaşam tarzı',note:'Şatafat ve zevk ü safa her yıl kesenin bir kısmını tüketir.',items:Object.entries(TARZ).map(([k,v])=>({t:v.t,resim:({zahid:'tespih',sade:'keten',mutad:'kaftan',satafat:'sorguc',zevk:'ud'})[k],s:v.s+(v.y?'<br><span class="fx">Her yıl: '+fxOzet(v.y)+'</span>':'')+(v.m?` · kesenin %${Math.round(v.m*100)}'i`:''),e:tarz()===k?'seçili':'',ic:'coat',icc:tarz()===k?'var(--gold)':'var(--mute)',fn:()=>{S.tarz=k;pop();return`Artık ${v.t.toLowerCase()} bir hayat sürüyorsun.`}}))}}
function duzenScr(){const d=duzen(),p=S.p;return{t:'Günlük düzen',note:'En fazla iki alışkanlık seçebilirsin. Seçili olana dokunursan bırakırsın.',items:Object.entries(DUZEN).map(([k,v])=>{const on=d.includes(k),ok=(!v.need||v.need())&&p.age>=v.a;
 return{t:v.t,resim:({talim:'yay',kitap:'divan',fasil:'ud',ibadet:'tespih',siir:'kalem',hat:'murakka',binis:'at',bahce:'lale',divanIs:'ferman',kuyum:'yuzuk'})[k],s:v.s+'<br><span class="fx">Her yıl: '+fxOzet(v.y)+'</span>'+(ok?'':' · <b>'+(p.age<v.a?v.a+' yaşında açılır':v.nl)+'</b>'),e:on?'✓':'',ic:'sun',icc:on?'var(--tur)':'var(--mute)',dis:!on&&(!ok||d.length>=2),
  fn:()=>{if(on){S.duzen=d.filter(x=>x!==k);return`${v.t} alışkanlığını bıraktın.`}d.push(k);return`${v.t} artık günlük düzeninin parçası.`}}})}}
function ugrasScr(){const p=S.p,h=p.hu,f=S.f;return{t:'Uğraşlar ve eserler',items:[
 {sec:'Şiir'},
 {t:p.mahlas?'Mahlasını değiştir':'Bir mahlas seç',s:p.mahlas?'Şu an '+p.mahlas:'Şiirlerinde kullanacağın takma ad · şiir 30+',ic:'pen',icc:'var(--cob)',dis:h.siir<30,go:()=>({t:'Mahlas seç',items:shuffle(MAHLAS.slice()).slice(0,6).map(m=>({t:m,fn:()=>{p.mahlas=m;pop();FX('hap+2');return`Şiirlerini artık "${m}" mahlasıyla yazıyorsun.`}}))})},
 A({k:'divanD',t:'Divanını derlet',s:'Şiir 60+ ve mahlas gerekir · bir kez',ic:'book',icc:'var(--gold)',dis:h.siir<60||!p.mahlas||f.divanD,fn:()=>{f.divanD=1;FX('itb+5 ch+2 hap+4');return`${p.mahlas} mahlasıyla yazdığın gazeller bir divanda toplandı; nüshaları saraydan saraya dolaşıyor.`}}),
 A({k:'nazire',t:'Ünlü bir gazele nazire yaz',s:'Şiir hünerin konuşur',ic:'pen',icc:'var(--cob)',dis:h.siir<20,fn:()=>{if(chance(prob('hu.siir'))){FX('hu.siir+3 itb+2');return`${pick(['Bâkî','Fuzûlî','Necâtî','Nedîm'])} tarzında yazdığın nazire beğenildi.`}FX('hu.siir+1');return'Nazire pek tutmadı ama çok şey öğrendin.'}}),
 {sec:'El hünerleri'},
 A({k:'yuzukY',t:'Kendi elinle yüzük yap',s:'Kuyumculuk 40+ ise yüzük senin olur',ic:'star',icc:'var(--gold)',dis:p.age<12,fn:()=>{FX(`hu.kuyum+${R(3,5)}`);if(h.kuyum>=40&&!S.own.includes('yuzuk')){S.own.push('yuzuk');esD('yuzuk').ad='Kendi elinden';return'Tezgâhta kendi elinle bir zümrüt yüzük işledin; artık mülkünde.'}return'Kuyumcu ustasının yanında altın işlemeyi öğreniyorsun.'}}),
 A({k:'yayY',t:'Kendi yayını yap',s:'Okçuluk 40+ ise yay senin olur',ic:'bow',icc:'var(--cob)',dis:p.age<12,fn:()=>{FX('hu.ok+2');if(h.ok>=40&&!S.own.includes('yay')){S.own.push('yay');return'Boynuz, ağaç ve sinirle bir yıl uğraştığın yay sonunda kuruldu.'}return'Kirişçi ustasından yay yapmayı öğreniyorsun.'}}),
 A({k:'levha',t:'Bir hat levhası yaz',s:'Hat 50+ · bir camiye asılır',ic:'pen',icc:'var(--cob)',dis:h.hat<50,fn:()=>{FX('itb+2 ulm+2 hu.hat+1');return`Celî sülüs yazdığın levha ${pick(['Ayasofya\'ya','Eyüp Sultan\'a','Bursa Ulu Camii\'ne','Edirne Selimiye\'ye'])} asıldı.`}}),
 A({k:'minyatur',t:'Nakkaşhanede minyatür çiz',s:'Zekâ ve mutluluk',ic:'pen',icc:'var(--cob)',dis:p.age<10,fn:()=>{FX('sm+1 hap+3');return'Bir av sahnesini minyatür olarak resmettin.'}}),
 {sec:'Bahçe ve meydan'},
 A({k:'laleY',t:'Yeni bir lale cinsi yetiştir',s:'Adını sen koyarsın',ic:'tulip',icc:'var(--red)',dis:p.age<14,go:()=>({t:'Lalenin adı',items:shuffle(LALE.filter(l=>!(S.lale||[]).includes(l))).slice(0,6).map(l=>({t:l,fn:()=>{(S.lale=S.lale||[]).push(l);S.done.laleY=1;FX('hap+4 itb+1');pop();return`"${l}" adını verdiğin lale bahçıvanbaşını bile şaşırttı.`}}))})}),
 A({k:'nisan',t:'Okmeydanı\'na nişan taşı diktir',s:'Okçuluk 70+ · menzil rekorun taşa yazılır',ic:'bow',icc:'var(--gold)',dis:h.ok<70||f.nisan,fn:()=>{f.nisan=1;FX('itb+3 ch+3');return`Attığın ok ${R(900,1200)} gez öteye düştü; yerine adının yazılı olduğu bir nişan taşı dikildi.`}})]}}
function sosyalScr(){const p=S.p,ad=p.age;return{t:'Sosyal hayat',items:[
 A({k:'ziyafet',t:'Ziyafet ver',s:'Bütün yakınların davetli · '+fK(3),ic:'gift',icc:'var(--gold)',dis:ad<14||p.akce<kA(3),fn:()=>{FX('akce-3 itb+1 hap+3');PEOPLE().forEach(x=>{if(x&&x.alive&&!x.gone&&x!==S.p)x.rel=cl(x.rel+3)});return'Sofralar kuruldu, şerbetler dağıtıldı; herkes gönlü hoş ayrıldı.'}}),
 A({k:'mesire',t:'Mesireye çık',s:isIst()?'Kâğıthane, Göksu':'Çayırlar ve dere boyları',ic:'sun',icc:'var(--tur)',dis:ad<8,fn:()=>{FX('hap+4 hp+1');return`${isIst()?'Kâğıthane\'de':'Dere boyunda'} salıncaklar kuruldu, helvalar dağıtıldı.`}}),
 A({k:'iftar',t:'İftar sofrası kur',s:'Ramazan · halk ve ulema',ic:'sun',icc:'var(--gold)',dis:ad<12||p.akce<kA(2),fn:()=>{FX('akce-2 hap+2 '+(isSultan()?'halk+2 ulm+2':'itb+2 destek+1'));return'Kapılar açıldı; fakir zengin aynı sofrada oruç açtı.'}}),
 A({k:'gures',t:'Pehlivan güreşi düzenle',s:'Halk toplanır',ic:'shield',icc:'var(--red)',dis:ad<10,fn:()=>{FX('ch+1 itb+1 '+(isSultan()?'halk+2':'hap+2'));return`${pick(['Kırkpınar\'dan gelen','Deliorman\'lı','Tekirdağlı'])} bir pehlivan başpehlivan oldu.`}}),
 A({k:'sohbetM',t:'Âlimlerle sohbet meclisi',s:'Zekâ ve ulema',ic:'book',icc:'var(--cob)',dis:ad<12,fn:()=>{FX('sm+2 '+(isSultan()?'ulm+2':'itb+1'));return`Meclis ${pick(['kelâm','tefsir','tarih','hey\'et (astronomi)'])} üzerine sabaha kadar sürdü.`}}),
 A({k:'bayram',t:'Bayramlaşma',s:'Erkân el öpmeye gelir',ic:'star',icc:'var(--gold)',dis:ad<6,fn:()=>{FX('itb+1 hap+2');if(isSultan())OFF.forEach(([o])=>S.of[o].sad=cl(S.of[o].sad+2));return'Bayram sabahı erkân sırayla tebrike geldi.'}}),
 A({k:'mehter',t:'Mehter dinle',s:'Coşku',ic:'lyre',icc:'var(--red)',fn:()=>{FX('hap+2 ch+1');return'Mehterhâne coşkulu bir peşrev çaldı; davul ve zurna sesi şehri doldurdu.'}})]}}
SP.hacNiyet={cat:'Niyet',t:()=>'Hacca gitmeye niyetlendin. Hiçbir Osmanlı padişahı hacca gitmedi; ocak ve ulema bunu payitahtı terk etmek olarak görebilir.',o:()=>[
 {l:'Yine de yola çık',hint:'Çok riskli',fn:()=>{if(S.st.yen<55&&chance(.5)){FX('yen-20 itb-10 ulm-5');L('Yeniçeriler "padişah bizi bırakıp gidiyor" diye ayaklandı.','b');return'Yola çıkamadan ocak kazan kaldırdı; niyetinden vazgeçmek zorunda kaldın.'}FX('ulm+8 hap+10 itb+3 hz-6');S.f.hac=1;return'Kutsal topraklara ulaştın ve haccını eda ettin. Dönüşünde ocak da halk da coşkuyla karşıladı.'}},
 ['Yerine bir surre alayı gönder','hz-4 ulm+4 hap+2','Kalbin orada; surre alayı adına dualarla yola çıktı.'],
 ['Niyetinden vazgeç','hap-2','Saltanatın yükü seni payitahta bağladı.']]};
function niyetScr(){return{t:'Büyük niyetler',items:[
 A({k:'hac',t:'Hacca gitmeye niyet et',s:'Hiçbir padişah gitmedi · ocak hoş karşılamaz',ic:'star',icc:'var(--red)',dis:!!S.f.hac,fn:()=>{S.q.push({id:'hacNiyet',d:{}});return null}}),
 A({k:'inziva',t:'Bir süre inzivaya çekil',s:'Devleti sadrazama bırak',ic:'sun',icc:'var(--tur)',fn:()=>{const y=S.of.sadr.yet;FX('hap+6 hp+3 sm+2');if(y>=60){FX('itb+1');return'Sadrazam devleti iyi idare etti; sen de dinlendin.'}FX('halk-3 hz-3');return'Dinlendin ama yokluğunda işler karıştı.'}}),
 A({k:'nasihatname',t:'Oğullarına bir nasihatname yaz',s:'Zekâ ve çocuklarınla yakınlık',ic:'pen',icc:'var(--cob)',dis:!S.kids.some(k=>k.alive),fn:()=>{S.kids.forEach(k=>{if(k.alive)k.rel=cl(k.rel+6)});FX('sm+2 itb+1');return'Saltanat tecrübeni bir nasihatnamede topladın.'}})]}}
/* her yıl: tarz, masraf ve düzen etkileri */
function yasamYil(){const t=TARZ[tarz()],p=S.p;if(p.age<10)return;
 if(t.y)FX(t.y);if(t.m&&p.akce>0){const a=Math.round(p.akce*t.m);p.akce-=a}
 if(t.m>=.12&&p.akce<kA(1)){S.tarz='mutad';L('Kesen şatafata yetmez oldu; mutad bir hayata döndün.','b')}
 duzen().forEach(k=>{const d=DUZEN[k];if(d&&p.age>=d.a&&(!d.need||d.need()))FX(d.y)})}
