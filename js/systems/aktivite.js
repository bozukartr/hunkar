/* aktivite.js — faaliyetler: hünerler, zihin ve beden, eğlence, av, gezi, hekim, entrika, harem, tebdil */
function aktiviteScr(){const p=S.p,a=p.age,pad=isSultan(),kf=p.phase==='kafes';
 if(a<4)return{t:'Faaliyet',items:[{t:'Bunun için çok küçüksün',s:'Faaliyetler 4 yaşında açılır.'}]};
 return{t:'Faaliyet',items:[
 {sec:'Kendini geliştir'},
 {t:'Hünerler',s:'Kılıç, okçuluk, hat, şiir, musiki, kuyumculuk',ic:'H',icc:'var(--cob)',go:hunerScr},
 {t:'Zihin ve beden',s:'Kütüphane, tefekkür, idman, perhiz, hamam',ic:'Z',icc:'var(--cob)',go:zihinScr},
 {sec:'Keyif'},
 {t:'Eğlence',s:'Satranç, cirit, musiki meclisi, kayık',ic:'E',icc:'var(--tur)',go:eglenceScr},
 A({k:'av',t:'Ava çık',s:'Av yeri seç',ic:'A',icc:'var(--tur)',dis:a<12||kf,go:avScr}),
 A({k:'gezi',t:'Gezi',s:'Bursa, Edirne, Boğaz...',ic:'G',icc:'var(--tur)',dis:a<10||kf,go:geziScr}),
 {t:'Hekim',s:'Sağlığın için',ic:'+',icc:'var(--red)',go:hekimScr},
 {sec:'Saray hayatı'},
 {t:a<12?'Yaramazlık':'Saray entrikası',s:a<12?'Helva aşır, kalem sakla...':'Dedikodu, sahte mektup, casus, zehir',ic:'E',icc:'var(--red)',go:entrikaScr},
 A({k:'harem',t:'Harem\'i ziyaret et',s:'Yeni bir haseki?',ic:'♡',icc:'var(--red)',dis:a<16||kf,fn:()=>{if(S.harem.filter(h=>h.alive).length<5&&chance(.5)){S.q.push({id:'cariye',d:{z:pick(FN)}});return null}FX('hap+3');return'Harem\'de musiki meclisine katıldın.'}}),
 ...(pad?[A({k:'tebdil',t:'Tebdil-i kıyafet gez',s:'Kılık değiştirip halkın arasına karış',ic:'T',icc:'var(--red)',fn:()=>{const r=R(1,6);
  if(r===1){FX('halk+6 itb+3');return'Bir kadının rüşvet aldığını gördün; hemen azlettirdin.'}
  if(r===2){FX('halk+2 sm+2');return'Kahvehanede halkın ekmek fiyatından şikâyet ettiğini duydun.'}
  if(r===3){FX('hap+4');return'Bir bozacıyla sohbet ettin; seni tanımadı.'}
  if(r===4){FX('vsad-5 halk+3');return'Sadrazamın adamlarının esnaftan haraç topladığını gördün.'}
  if(r===5){S.q.push({id:'tuccar',d:mkTuccar()});return null}
  FX('hp-8');return'Karanlık bir sokakta eşkıyalar seni soymaya kalktı; hafif yaralandın.'}})]:[])]}}
function hunerScr(){const p=S.p,a=p.age;const H=(k,hk,amin,t,txt,mg)=>A({k,t,s:HU[hk]+' '+p.hu[hk]+mini(p.hu[hk],'var(--cob)'),dis:a<amin,fn:()=>{if(mg){miniOk({title:t,shots:3,speed:1+p.hu[hk]/120},sc=>{DL=[];S.done[k]=1;FX(`hu.${hk}+${Math.round(2+sc*7)} hap+1`+(sc>.8?' ch+2':''));const tx=`${t}: ${Math.round(sc*100)} puan.`;L(tx,'',DL.slice());toast(tx,DL.slice());afterAct()});return undefined}FX(`hu.${hk}+${R(3,6)} hap+1`);return txt()}});
 return{t:'Hünerler',note:'Hünerler bazı olaylarda başarıyı belirler ve lakap kazandırır. Okçuluk ve kılıç bir mini oyunla çalışılır.',items:[
 H('hkilic','kilic',6,'Kılıç talimi',null,1),H('hok','ok',6,'Okçuluk talimi',null,1),
 H('hhat','hat',7,'Hüsn-i hat',()=>pick(['Kamış kalemle bir besmele yazdın.','Bir celî sülüs levha meşk ettin.'])),
 A({k:'siir',t:'Şiir yaz',s:'Şiir '+p.hu.siir+mini(p.hu.siir,'var(--cob)'),dis:a<10,fn:()=>{S.f.siir++;FX(`hu.siir+${R(3,6)} hap+2`);return`Bir gazel yazdın: "${pick(BEYIT)}"`}}),
 H('hmusiki','musiki',8,'Musiki meşki',()=>pick(['Bir peşrev meşk ettin.','Udunla yeni bir semai çaldın.'])),
 H('hkuyum','kuyum',12,'Kuyumculuk',()=>'Altın bir yüzüğe zümrüt kakmaya çalıştın.')]}}
function zihinScr(){const a=S.p.age;return{t:'Zihin ve beden',items:[
 A({k:'kitap',t:'Kütüphanede kitap oku',dis:a<6,f:'sm+3',r:'Bir tarih kitabına daldın.'}),
 A({k:'tefekkur',t:'Tefekkür et',f:'hap+4 sm+1',r:'Bir saat sessizce oturup düşündün.'}),
 A({k:'idman',t:'Güreş ve idman',dis:a<8,f:'hp+4 ch+1',r:'Pehlivanlarla idman yaptın.',p:.95,ff:'hp-5',fr:'İdmanda omzunu incittin.'}),
 A({k:'perhiz',t:'Perhiz et',dis:a<12,f:'hp+5 hap-3',r:'Bir ay sade yemekle yetindin.'}),
 A({k:'hamam',t:'Hamama git',dis:a<6,f:'hap+3 hp+1',r:'Kurnaların başında uzun uzun yıkandın.',p:.95,ff:'hp-6',fr:'Mermerde kayıp düştün.'}),
 A({k:'ziyaret',t:'Türbe ziyaret et',dis:a<8,f:'hap+2 itb+1 '+(isSultan()?'ulm+2':'destek+1'),r:'Ecdadının türbesinde dua ettin.'})]}}
function eglenceScr(){const a=S.p.age,kf=S.p.phase==='kafes';return{t:'Eğlence',items:[
 A({k:'satranc',t:'Satranç oyna',dis:a<8,f:'sm+2 hap+2',r:'Nedimini üç hamlede mat ettin.',p:'sm',ff:'hap-1',fr:'Kaybettin; rövanş istedin.'}),
 A({k:'cirit',t:'Cirit oyna',dis:a<10||kf,f:'hp+3 ch+2',r:'Ciritte rakiplerini atından düşürdün.',p:.92,ff:'hp-12',fr:'Cirit başına isabet etti; günlerce yattın.'}),
 A({k:'fasil',t:'Musiki meclisi',dis:a<8,f:'hap+5 hu.musiki+1',r:'Gece boyunca fasıl dinledin.'}),
 A({k:'kayik',t:'Boğaz\'da kayık gezisi',dis:kf,f:'hap+5',r:'Kayıkçılar seni Boğaz\'ın ucuna kadar götürdü.'}),
 A({k:'karagoz',t:'Karagöz oyunu izlet',f:'hap+4',r:'Karagöz ile Hacivat\'ın atışması seni güldürdü.'}),
 A({k:'bahce',t:'Has bahçede gezin',f:'hap+4',r:'Lâle tarhları arasında gezindin.'})]}}
function avScr(){const go=(t,s,fx,risk,txt)=>({t,s,fn:()=>{S.done.av=1;S.f.av++;pop();if(chance(risk*(S.own.includes('at')?.5:1)*(has('Avcı')?.5:1))){FX('hp-'+R(8,16));return'Av sırasında atından düştün.'}FX(fx+(has('Avcı')?' hap+3':'')+(S.own.includes('sahin')?' hap+2':''));return txt()}});
 return{t:'Av yeri',items:[
 go('Kâğıthane','Yakın, güvenli · keklik ve tavşan','hap+4 hp+2',.02,()=>`Kâğıthane'de ${pick(['iki keklik','bir tavşan','bir sülün'])} vurdun.`),
 go('Edirne ormanları','Geyik ve yaban domuzu','hap+7 hp+3 hu.ok+2',.06,()=>`Edirne ormanlarında ${pick(['heybetli bir geyik','bir yaban domuzu'])} avladın.`),
 go('Bursa, Uludağ','Ayı avı · tehlikeli','hap+10 ch+4 hu.ok+3 itb+2',.14,()=>'Uludağ\'da bir ayı avladın! Hikâyesi dilden dile dolaşıyor.'),
 go('Şahinle kuş avı','Zarif bir av','hap+5 hu.ok+1',.01,()=>'Şahinin havada bir turna yakaladı.')]}}
function geziScr(){const p=S.p,go=(t,s,c,fx,txt)=>({t,s:s+' · '+c+' akçe',e:c+'',dis:p.akce<c,fn:()=>{S.done.gezi=1;FX('akce-'+c+' '+fx);pop();return txt}});
 return{t:'Gezi',items:[
 go('Bursa','Ecdat türbeleri ve kaplıcalar',20,'hap+6 hp+3','Bursa\'da ecdadının türbelerini ziyaret edip kaplıcada dinlendin.'),
 go('Edirne Sarayı','Av ve şenlikler',30,'hap+8','Edirne Sarayı\'nda şenliklerle bir yaz geçirdin.'),
 go('Konya','Mevlânâ dergâhı',20,'hap+5 sm+2 hu.musiki+2','Dergâhta semâ izledin.'),
 go('Halkın arasında bayram namazı','Halk ve ulema seni görsün',5,(isSultan()?'halk+3 ulm+2':'destek+2')+' itb+2','Bayram namazında halk seni alkışladı.')]}}
function hekimScr(){const p=S.p;const h=(k,t,s,c,fx,risk,txt)=>A({k:'hk',t,s:s+(c?` · ${c} akçe`:''),e:c?c+'':'',dis:p.akce<c,fn:()=>{FX('akce-'+c);if(chance(risk)){FX('hp-6');return'Tedavi işe yaramadı; daha kötü oldun.'}FX(fx);return txt}});
 return{t:'Hekim',note:`Sağlığın <b>${p.hp}</b>.`,items:[
 h('hk','Hekimbaşı','Saray hekimi',20,'hp+'+R(6,10),.03,'Hekimbaşı sana macun ve şerbet verdi.'),
 h('hk','Yahudi hekim','Avrupa usulü · pahalı',45,'hp+'+R(10,16),.05,'Yeni usul bir tedavi gördün; kendini çok iyi hissediyorsun.'),
 h('hk','Halk hekimi','Ucuz · riskli',5,'hp+'+R(3,8),.2,'Otlarla bir merhem hazırladı.'),
 h('hk','Kaplıca kürü','Bursa kaplıcaları',25,'hp+8 hap+3',.02,'Kaplıcada bir ay kaldın.')]}}
