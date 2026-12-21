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
  function tap(){} function toast(){} function yearPop(){} function nextEvent(){save()}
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
  assert(!SP[e.id]);assert(e.o.length>=2);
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
