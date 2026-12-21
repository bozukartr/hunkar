const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');

// Gerçek oyun döngüsünü tarayıcı ve kullanıcı girdisi olmadan çalıştır.
function oyun(){
 const storage=new Map();
 const ctx=vm.createContext({localStorage:{getItem:k=>storage.get(k),setItem:(k,v)=>storage.set(k,v)},assert,
  document:{getElementById:()=>({addEventListener(){}})}});
 const run=code=>vm.runInContext(code,ctx);
 for(const [,f] of read('index.html').matchAll(/<script src="([^"]+)"/g)){
  if(f==='js/core/pwa.js'||f.startsWith('js/ui/')&&!/\/(render|modal)\.js/.test(f))continue;
  run(f==='js/main.js'?read(f).split("$('bAge')")[0]:read(f));
 }
 run(`Math.random=()=>0.81;buildEVM();
  function tap(){} function mini(){return ""} function toast(){} function yearPop(){} function nextEvent(){save()}
  newLife(null,{era:'duraklama',sehir:'Bursa'});
  const yeni=Object.values(EVM).filter(e=>e.x.donem);
  function ilerle(n){SET.adim=n;S.q=[];ageUp()}`);
 return run
}

test('204 farklı öykünün seçenekleri, etkileri ve riskli sonuçları çözülebiliyor',()=>{
 const run=oyun();
 run(`assert.equal(yeni.length,204);
 assert.equal(new Set(yeni.map(e=>e.t)).size,yeni.length);
 for(const e of yeni){
  assert(!SP[e.id]);assert.equal(e.o.length,3);
  S.p.phase=e.ph==='*'?'sancak':Object.keys(PH).find(k=>PH[k]===e.ph[0]);
  S.p.sancak='Manisa';S.p.age=e.a0;
  assert(eligible(e),e.id);
  const d=mkD(e);
  assert(d,e.id);
  assert.doesNotMatch(T(e.t,d),/undefined|[{}]/);
  assert.equal(new Set(e.o.map(c=>c[0])).size,e.o.length);
  for(const choice of e.o){
   const c=norm(choice);assert(c.l&&c.f&&c.r);
   for(const random of c.p==null?[0]:[0,0.999]){
    Math.random=()=>random;
    const outcome=runC(c,d);
    assert(outcome,e.id);assert.doesNotMatch(outcome,/undefined|NaN|[{}]/);
    assert(DL.length>0,e.id);
   }
  }
 }`)
});
test('3 ay × 4, 4 ay × 3 ve 1 yıl aynı yıllık hesabı yalnızca bir defa kapatır',()=>{
 for(const n of [3,4,12]){
  const run=oyun();
  run(`S.p.phase='padisah';S.p.age=22;S.done.av=1;
  const bas=S.year,baba=S.father.age,hazine=S.st.ha;
  S.own=['kosk'];S.kira={kosk:true};
  for(let i=1;i<12/${n};i++){
   ilerle(${n});assert.equal(S.ay,i*${n});assert.equal(S.p.age,22);assert.equal(S.father.age,baba);
   assert.equal(S.p.reign,0);assert.equal(S.st.ha,hazine);assert.equal(S.p.akce,0);assert.equal(S.done.av,1);
   assert.equal(S.q.length,1);const q=S.q[0];assert(EVM[q.id].x.donem);
   ageUp();assert.equal(S.ay,i*${n});assert.equal(q,S.q[0]);
  }
  ilerle(${n});
  assert.equal(S.year,bas+1);assert.equal(S.ay,0);assert.equal(S.p.age,23);assert.equal(S.father.age,baba+1);
  assert.equal(S.p.reign,1);assert.equal(S.done.av,undefined);
  const toplam=S.keseSon[1]+kiraBedeli(itm('kosk'));
  assert.equal(S.p.akce,toplam-Math.round(toplam*TARZ[tarz()].m));
  assert.equal(S.st.ha,hazine+S.butce.net)`)
 }
});
test('Eski v3 kayıt, karma aralıklar, ayın ve bekleyen kararın saklanması',()=>{
 const run=oyun();
 run(`delete S.ay;delete S.log[0].ay;save();S=loadSave();hazineBagla();
 assert.equal(gecenAy(),0);assert.equal(adimAy(),12);const bas=S.year;
 ilerle(3);ilerle(3);ilerle(3);ilerle(4);saveSet();
 const karar=S.q[0].id;S=loadSave();hazineBagla();
 assert.equal(S.q[0].id,karar);assert.equal(S.ay,1);assert.equal(S.p.age,1);
 assert(!eligible(EVM[karar]));assert.equal(JSON.parse(localStorage.getItem(SETK)).adim,4);
 ilerle(12);assert.equal(S.ay,1);assert.equal(S.year,bas+2);
 assert.equal(S.log.at(-1).ay,1);assert.equal(S.p.age,2)`)
});
test('3 aylık oyunda okul, sınav ve sancak geçişleri doğru yaşta ve bir kez gerçekleşir',()=>{
 const run=oyun();
 run(`let sinav=0;const bebek=new Set();
 for(let i=1;i<=56;i++){
  ilerle(3);
  assert.equal(S.p.age,Math.floor(i/4));
  assert.equal(S.p.phase,i<24?'bebek':i<56?'cocuk':'sancak');
  if(i<24){assert.equal(S.q.length,1);bebek.add(S.q[0].id)}
  if(S.q.some(x=>x.id==='imtihan'))sinav++;
 }
 assert.equal(bebek.size,23);assert.equal(sinav,3)`)
});
test('Yıl ortasında başlayan inşaatın ayı korunur, teslim bir defa yapılır',()=>{
 const run=oyun();
 run(`S.p.age=21;S.p.phase='padisah';S.p.akce=1e9;S.ay=4;
 insaatBaslat(yeniPlan());const ev=S.santiye;
 S.year=ev.teslim-1;S.ay=9;ilerle(3);
 assert.equal(insaatKalan(ev),4);assert(S.santiye);
 ilerle(4);assert(!S.santiye);assert(S.own.includes(ev.k));
 ilerle(12);assert.equal(S.own.filter(k=>k===ev.k).length,1)`)
});
test('Olay havuzu yalnızca adım içinde görülen mevsimleri kullanır',()=>{
 const run=oyun();
 run(`S.p.phase='sancak';S.p.age=15;
 const say=()=>yeni.filter(e=>e.x.c&&eligible(e)).length;
 S.ay=7;SET.adim=3;assert.equal(say(),6);assert(eligible(EVM.dv_yazSes));
 SET.adim=4;assert.equal(say(),12);assert(eligible(EVM.dv_baharGul));
 SET.adim=12;assert.equal(say(),24)`)
});

test('Ferman bekleme süresi, gecikmiş etki ve rehin için başlangıç ayı hesaba katılır',()=>{
 const run=oyun();
 run(`S.p.phase='padisah';S.p.age=22;S.ay=8;
 const x={k:'ornek',cd:2,r:['Yürürlüğe girdi.'],son:[2,1,'hu.hat+3','Süre doldu.']};
 ferUygula(x,{});S.year+=2;S.ay=4;
 const once=S.p.hu.hat;
 S.rehin={kosk:{y:S.year,ay:8},kasir:{y:S.year}};
 assert(ferBekliyor(x));fermanSonuclari();assert.equal(S.p.hu.hat,once);
 ilerle(4);assert.equal(S.p.hu.hat,once+3);assert(!ferBekliyor(x));assert(S.rehin.kosk);
 ilerle(3);assert.equal(S.p.hu.hat,once+3);assert(!S.rehin.kosk);assert(S.rehin.kasir);
 S.fcd[x.k]=S.year+1;assert(ferBekliyor(x));S.year++;S.ay=0;rehinKontrol();
 assert(!ferBekliyor(x));assert(!S.rehin.kasir)`)
});
test('Bir kararın tekrarından önce tam yedi yıl geçer',()=>{
 const run=oyun();
 run(`S.p.phase='sancak';S.p.age=20;S.ay=9;
 const e=EVM.dv_kopru;assert(enq(e.id));S.year+=7;S.ay=8;
 assert(!eligible(e));S.ay=9;assert(eligible(e))`)
});

test('204 kararda önizleme var, bütçe boşken de en az bir yol açık',()=>{
 const run=oyun();
 run(`S.p.akce=0;S.st.ha=0;S.p.sancak='Manisa';
 for(const e of yeni){
  const it={id:e.id,d:mkD(e)},ops=e.o.map(norm);
  const arac=kararAraclari(it,ops);
  assert.equal(arac.ozet.match(/<p>/g).length,3,e.id);
  assert.doesNotMatch(arac.ozet,/undefined|NaN|[{}]/);
  assert(ops.some(o=>!ferYeter(o)),e.id)
 }`)
});
test('Karar bekletme sırayı korur, kayıt açılınca zaman geçmeden aynı olaya döner',()=>{
 const run=oyun();
 run(`function modalClose(){} function afterEvent(){save()}
 enq('dv_kopru');enq('dv_degirmen');
 const beklet=()=>kararAraclari(curEv=S.q[0],EVM[curEv.id].o.map(norm)).beklet;
 const ilk=beklet();ilk();ilk();
 assert.equal(S.q.length,1);assert.equal(S.q[0].id,'dv_degirmen');assert.equal(beklet(),null);
 S=loadSave();S.q=[];curEv=null;
 const y=S.year;ageUp();assert.equal(S.year,y);assert.equal(S.ay,0);
 assert.equal(S.q[0].id,'dv_kopru');assert(!S.ertelenen)`)
});
test('15 ortak planın güvenli, başarılı ve başarısız yolları farklı sonuç verir',()=>{
 const run=oyun();
 run(`const x=S.mother,d={x:x.id};assert.equal(Object.keys(PLANLAR).length,15);
 for(const k of Object.keys(PLANLAR)){
  const p=PLANLAR[k];
  for(const [i,z,metin,guven] of [[0,0,6,1],[1,0,9,2],[1,0.99,10,0]]){
   Math.random=()=>z;x.guven=0;S.soz={x:x.id,k,ad:x.name,yol:'esit'};
   const ops=SP.sozVakti.o(d);
   assert.equal(ops.length,4);
   assert(!ops[i].hint.includes('undefined'));
   const out=runC(ops[i],d);
   assert(out.includes(p[metin]),k);
   assert.equal(x.guven,guven);assert(!S.soz);
   assert(x.sonSoz.includes(p[0]))
  }
 }`)
});
test('Ortak plan bir tur sonra gelir, bir kez uzar, sözden dönmek yalnızca ortağın güvenini azaltır',()=>{
 for(const n of [3,4,12]){
  const run=oyun();
  run(`function closeAll(){} const x=S.mother;
  const a=teklifScr(x,'bez').items.filter(i=>i.fn);
  assert.equal(a.length,2);a[0].fn();assert(S.soz);
  const hazir=aktifSozScr().items.find(i=>i.fn);
  hazir.fn();assert.equal(S.soz.hazir,6);
  save();S=loadSave();hazineBagla();
  ilerle(${n});assert.equal(S.q[0].id,'sozVakti');assert(S.q.length>=2);
  const d=S.q[0].d;
  runC(sozKararlari(d)[2],d);assert(S.soz.uzadi);
  ilerle(${n});assert.equal(S.q[0].id,'sozVakti');
  const ops=sozKararlari(d);assert.equal(ops.length,3);
  runC(ops.at(-1),d);assert(!S.soz);
  assert.equal(ortakGuven(S.mother),-2);assert.equal(ortakGuven(S.father),0)`)
 }
});
test('Ortak tercihi, masraf, yaş sınırları ve artık katılamayan kişiler',()=>{
 const run=oyun();
 run(`function closeAll(){} const x=S.mother;
 assert(!projeler(x).includes('ordu'));assert(!projeler(x).includes('divan'));
 S.p.age=22;S.p.phase='padisah';assert(projeler(x).includes('divan'));
 x.hy='Hırslı';x.rel=55;assert.equal(ortakTercihi(x)[0],'lider');
 const teklifler=()=>teklifScr(x,'divan').items.filter(i=>i.fn);
 assert(teklifler()[2].dis);teklifler()[2].fn();assert(!S.soz);
 S.p.akce=kA(1);teklifler()[2].fn();assert.equal(S.p.akce,0);
 assert.equal(S.soz.destek,20);x.gone=true;sozVakti();assert(!S.soz);assert.equal(S.q.length,0);
 x.gone=false;teklifler()[1].fn();assert.equal(S.soz.destek,8+Math.round(x.sm/6));
 x.alive=false;sozVakti();assert(!S.soz);assert(!sozKisi(x))`)
});
