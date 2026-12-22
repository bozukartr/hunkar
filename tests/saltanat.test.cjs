const {test}=require('node:test');
const {oyun}=require('./oyun.js');

function saray(){
 const run=oyun();
 run(`function pop(){} function motif(k){return k}
 function yukle(){save();S=loadSave();hazineBagla()}
 S.p.phase='padisah';S.p.age=24;S.st.hz=80;S.p.akce=kA(100);
 S.p.tr=[];S.q=[];
 for(const [k] of OFF)S.of[k].id=k+'1';`);
 return run
}

test('Beş makamın 15 vazifesi ve üçer yetki seçeneği gösterilen ihtimalle işlenir',()=>{
 saray()(`let say=0;
 for(const [k] of OFF){
  const o=S.of[k];
  assert.equal(vezirIliskiScr(k).items.length,6);
  assert.equal(yuzlesmeScr(k).items.length,4);
  assert.equal(emirScr(k).items.length,3);
  for(const is of Object.keys(VAZIFE[k])){
   say++;
   for(let i=0;i<3;i++){
    S.done={};S.emirler={};o.sad=45;S.st.hz=80;
    const once=S.st.ha,sec=emirVerScr(k,is).items[i];
    assert(!sec.dis);assert(sec.nb);sec.fn();
    assert.equal(emirBul(k).is,is);assert.equal(sec.e,'%'+emirOran(k,emirBul(k)));
    assert.equal(S.st.ha,once-(i===1?Math.round(2*birim()):0));
    assert(emirVerScr(k,is).items.every(x=>x.dis));
    assert(o.sicil.length<=5)
   }
  }
 }
 assert.equal(say,15)`)
});

test('Vazife 3, 4 ve 12 ayın sonunda bir kez gelir ve kayıt yüklenince sonucu değişmez',()=>{
 for(const n of [3,4,12]){
  saray()(`emirVerScr('kap','havuz').items[0].fn();yukle();ilerle(${n});
   emirRaporlari();const raporlar=S.q.filter(x=>x.id==='vezirRapor');
   assert.equal(raporlar.length,1);assert(!emirBul('kap'));
   const d=raporlar[0].d;yukle();
   assert.equal(S.q.find(x=>x.id==='vezirRapor').d.ok,d.ok);
   S.st.don=30;d.ok=true;
   const sec=raporSec(d);assert.equal(sec.length,3);runC(sec[0],d);
   assert.equal(S.st.don,36);assert.match(S.of.kap.sicil[0],/Hakkını teslim et/)`)
 }
});

test('Emri izleme, bir defalık ek süre, geri alma ve makam değişimi',()=>{
 saray()(`emirVerScr('aga','kazan').items[0].fn();
 const oran=emirOran('aga',emirBul('aga'));emirScr('aga').items[1].fn();
 assert(emirOran('aga',emirBul('aga'))>oran);
 emirRaporlari();let d=S.q.shift().d;d.ok=false;assert.equal(raporSec(d).length,4);
 raporSec(d)[0].fn();assert(emirBul('aga').tekrar);emirRaporlari();
 d=S.q.shift().d;d.ok=false;assert.equal(raporSec(d).length,3);
 S.of.aga=newOff();assert.equal(raporSec(d).length,1);
 emirVerScr('def','ambar').items[0].fn();S.of.def=newOff();emirRaporlari();assert.equal(S.q.length,0);
 emirVerScr('seyh','vakif').items[0].fn();emirScr('seyh').items.at(-1).fn();
 assert(!emirBul('seyh'));emirRaporlari();assert.equal(S.q.length,0)`)
});

test('Karar hakkı konu ve döneme bağlı, yetersiz hazineden veya keseden çekim yok',()=>{
 saray()(`assert.equal(Object.keys(MESELE).length,17);
 for(const k in MESELE){
  const ops=meseleSatir(k).go().items;
  assert.equal(ops.length,3);
  for(const a of ops){
   DL=[];S.done={};assert(!a.dis);assert(a.fn());assert(DL.length>0,k);
   assert(meseleSatir(k).go().items.every(x=>x.dis))
  }
 }
 S.done={};S.st.ha=Math.round(2*birim())-1;S.p.akce=0;
 const h=S.st.ha,sec=emirVerScr('def','ulufe').items[1];
 assert(sec.dis);sec.fn();assert.equal(S.st.ha,h);assert(!emirBul('def'));
 assert(vezirIliskiScr('aga').items[3].dis);
 meseleSatir('halk').go().items[1].fn();SET.adim=4;
 assert(meseleSatir('halk').go().items[2].dis);
 S.ay=4;assert(!meseleSatir('halk').go().items[2].dis)`)
});

test('Şehzade yazışması yalnız olumlu yanıtla ahde dönüşür ve cülusta karşılık istenir',()=>{
 saray()(`S.p.phase='sancak';S.p.age=17;S.p.sancak='Manisa';
 const ha=S.st.ha;assert(!hamiSatir('sadr').fn);
 Math.random=()=>0;const satir=mektupScr().items[0].go().items[0];assert(!satir.nb);satir.fn();
 assert(hamiSatir('sadr').dis);S.ay=3;hamiSatir('sadr').fn();
 assert.equal(S.st.ha,ha);yukle();assert.equal(hami(),S.of.sadr);assert(!hamiSatir('def').fn);
 S.sibs=[{alive:true,sex:'e',age:14,destek:1,name:'Ali'}];S.p.destek=80;
 curEv={id:'tahtBos'};S.q=[curEv];const ops=SP.tahtBos.o();
 assert(ops[0].l.includes(hami().name));ops[0].fn();assert(isSultan());
 assert.deepEqual(S.q.map(x=>x.id),['tahtBos','kardesler','culus','ahd']);
 const o=S.of.sadr;o.sad=40;SP.ahd.o()[0].fn();assert.equal(o.sad,52);
 assert.equal(S.st.ha,ha-Math.round(4*birim()));assert(!hami())`)
});

test('Dört şehzade evresinin gündemi var, olumsuz yanıt şahsi destek açmıyor',()=>{
 saray()(`Math.random=()=>.999;
 for(const ph of ['cocuk','sancak','kafes','surgun']){
  S.p.phase=ph;S.done={};S.p.sancak='Manisa';
  assert.equal(sehzadeSatirlar()[1].go().items.length,3);
  mektupScr().items[1].go().items[0].fn();assert(!hamiSatir('def').fn);
  assert(mektupScr().items[2].go().items[1].dis)
 }`)
});

test('Sefer düzeni muharebeye hemen, bütçe ve himaye yıl hesabına yansır',()=>{
 saray()(`S.nat[0].sea=false;S.nat[1].sea=true;
 const net=butce().net,kara=power('v',0),deniz=power('k',1);
 siyasetSatir('ordu').go().items[1].fn();yukle();
 assert.equal(power('v',0),kara);assert.equal(power('k',1),deniz+8);
 assert.equal(butce().net,net-Math.round(birim()*3));
 siyasetSatir('maliye').go().items[0].fn();assert.equal(butce().net,net);
 siyasetSatir('saray').go().items[0].fn();
 const h=S.p.hu.hat;ilerle(4);assert.equal(S.p.hu.hat,h);
 ilerle(4);ilerle(4);assert.equal(S.p.hu.hat,h+2);
 assert(S.butce.c.some(a=>a[0]==='Nakkaşhane'));
 siyasetSatir('ordu').go().items.at(-1).fn();assert.equal(seferBonusu(S.nat[1]),0)`)
});

test('Heyetler, fermanlar ve kanun görüşmeleri seçilen hedefe uygulanır',()=>{
 saray()(`S.prov[1].u=60;const u=S.prov[0].u;
 eyaletHeyet(1).items[0].fn();assert.equal(S.prov[1].u,52);assert.equal(S.prov[0].u,u);
 assert(eyaletHeyet(0).items[0].dis);
 S.nat[1].rel=-20;devletHeyet(1).items[0].fn();assert.equal(S.nat[1].rel,-17);
 const e={};fermanScr(e).items[0].go().items[1].fn();fermanScr(e).items[1].go().items[2].fn();
 assert.equal(e.hedef.pv,S.prov[1].n);assert.equal(e.hedef.n,2);
 S.of.seyh.sad=40;S.st.ulm=35;const p=fetvaP();
 tasariHazirlik().go().items[0].fn();assert.equal(fetvaP(),p+.15);
 assert(tasariHazirlik().go().items.every(x=>x.dis));
 const l=LAWS.find(x=>!x.y&&lawOk(x))||LAWS.find(lawOk);
 lawCikar(l);assert(!S.muzakere);assert(S.laws.includes(l.k))`)
});

test('Kardeşe divan eğitimi vermek zekâ, yakınlık ve taht rekabetini etkiler',()=>{
 saray()(`const x=person('e',16,'kardes');x.sm=30;x.rel=40;x.destek=10;S.sibs=[x];
 hanedanDersi().go().items[0].go().items[1].fn();
 assert.equal(x.sm,33);assert.equal(x.rel,41);assert.equal(x.destek,14)`)
});

test('Düşük destek ve hazine, görüşme gündemlerini değiştirir. İki makam da yüzleşmeyi hatırlar',()=>{
 saray()(`S.prov[0].u=70;Object.assign(S.st,{hz:10,don:20,ulm:20,yen:30});
 for(const [k] of OFF){
  assert.notEqual(makamDosya(k)[0],MAKAM_TALEP[k][0]);
  const a=makamGundemi(k);assert.equal(a.items.filter(x=>x.fn).length,3);
  assert.equal(vezirSatirlari(k)[0].s,makamDosya(k)[0]);
 }
 const a=S.of.sadr,b=S.of.def;a.sad=40;b.sad=50;Math.random=()=>0;
 yuzlesmeScr('sadr').items[0].fn();assert.equal(a.sad,42);assert.equal(b.sad,51);
 assert(a.sicil[0].includes(b.name));assert(b.sicil[0].includes(a.name));
 assert(makamGundemi('sadr').items[0].dis)`)
});

test('Aynı adı taşıyan iki eyalette heyet ve ferman seçilen yere gider',()=>{
 saray()(`S.prov.push({n:'Uç Beyliği',u:50,w:3},{n:'Uç Beyliği',u:45,w:2});
 const i=S.prov.length-1;
 eyaletHeyet(i).items[0].fn();assert.equal(S.prov[i].u,37);assert.equal(S.prov[i-1].u,50);
 const e={};fermanHedefleri(e)[0].go().items[i].fn();
 ferUygula({k:'deneme',f:'pvu-6',r:['{pv}']},e.hedef);
 assert.equal(S.prov[i].u,31);assert.equal(S.prov[i-1].u,50)`)
});

test('Haritada şehzade yalnızca kendi sancağında karar verebilir',()=>{
 saray()(`S.p.phase='sancak';
 for(const v of sancaklar()){
  S.p.sancak=v;
  const rows=atlasRows(2);assert.equal(rows.at(-1).name,v);
  assert.equal(atlasHeyeti(2,rows.at(-1)).t,'Sancak divanı');
  assert(!atlasHeyeti(2,rows[0]));
 }
 assert(!atlasHeyeti(0,atlasRows(0)[0]));assert(!atlasHeyeti(1,atlasRows(1)[0]))`)
});
