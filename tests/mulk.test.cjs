const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function load(){
 const ctx=vm.createContext({ICO:{},EMB:{},L(){},A:x=>x,pop(){},push(){}});
 const run=s=>vm.runInContext(s,ctx);
 for(const f of ['core/random','core/state','data/dunya','data/tarih','core/para','data/huylar','data/items',
  'data/carsi','data/konut','core/fx','systems/meclis','systems/esya','systems/mulk','systems/konut','ui/ornaments','ui/mimar'])
  run(fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8'));
 run(`S={year:1810,istanbul:true,own:[],p:{age:22,phase:'padisah',akce:1e9,tr:[],hu:{hat:0,ok:0,kilic:0,musiki:0,siir:0,kuyum:0},hp:40,hap:40},st:{},done:{},diff:'normal'}`);
 return run;
}
test('180 kullanılabilir eşyanın ve 18 konutun anahtarları, etkileri ve satın alma bedelleri geçerli',()=>{
 const run=load();
 assert.equal(run('new Set(ITEMS.map(i=>i.k)).size'),221);
 assert.equal(run('new Set(ITEMS.map(i=>i.t)).size'),221);
 assert.equal(run('ITEMS.filter(i=>i.use).length'),180);
 assert.equal(run('ITEMS.filter(i=>i.arsa).length'),18);
 assert.ok(run(`ITEMS.filter(i=>i.use||i.arsa).every(i=>{
  const once=S.p.akce;
  if(!satinAl(i)||S.p.akce!==once-kA(i.p)||satinAl(i)||S.p.akce!==once-kA(i.p))throw Error(i.k+" "+(once-S.p.akce)+" vs "+kA(i.p));
  if(i.arsa)return kiraBedeli(i)>0&&fxOzet(i.ikamet)&&esyaScr(i.k)().items.length;
  DL=[];
  const a=esyaScr(i.k)().items.find(r=>r.t===i.action);
  if(!a||!a.fn()||DL.length!==i.use.split(' ').length||S.own.includes(i.k)===i.tek)throw Error(i.k+JSON.stringify(DL));return true;
 } )`));
});
test('Dönem, fetih, yaş, rehin ve bakiye kuralları korunur',()=>{
 const run=load();
 run("S.istanbul=false;S.year=1350");
 assert.ok(run("!satisAcik(itm('mal_durbin'))&&!arsaAcik('edirne')&&satisAcik(itm('ev_cinar'))"));
 assert.ok(run("S.year=1610;!satisAcik(itm('ev_cumba'))&&satisAcik(itm('mal_durbin'))"));
 assert.ok(run("S.p.age=7;!satinAl(itm('at'))"));
 assert.ok(run("S.p.age=8;S.rehin={yuzuk:{}};!satinAl(itm('yuzuk'))"));
 assert.ok(run("S.p.akce=0;!satinAl(itm('mal_bal'))&&!insaatBaslat(yeniPlan())&&!S.santiye&&!S.own.length"));
});
test('Yalılar kıyıda, fazla oda isteyen ve döneme uymayan tasarımlar engellenir',()=>{
 const run=load();
 assert.ok(run("const d=yeniPlan('yali');!planEngel(d)&&ARSA[d.arsa][3]"));
 assert.ok(run("d.arsa='manisa';planEngel(d)"));
 assert.ok(run("d.arsa='gol';d.ek=['kabul','hamam','hazine'];planEngel(d)"));
 assert.ok(run("d.oda=10;!planEngel(d)"));
 assert.ok(run("S.year=1500;d.uslup='barok';planEngel(d)"));
 assert.ok(run("d.uslup='erken';d.tip='kosk';d.arsa='bursa';d.ek=['iskele'];planEngel(d)"));
});
test('Şantiye kayıttan devam eder, tek seferde teslim edilir ve özel odalar çalışır',()=>{
 const run=load();
 run("const d=yeniPlan('saray');d.ad='Bahriye';d.ek=['hamam','musiki'];d.malzeme='mermer';const h=yapiHesap(d);insaatBaslat(d)");
 assert.ok(run('S.p.akce===1e9-h.toplam&&!insaatBaslat(d)&&!S.own.length'));
 run('S=JSON.parse(JSON.stringify(S));S.year=S.santiye.teslim-1;insaatYil()');
 assert.equal(run('S.own.length'),0);
 run('S.year++;insaatYil();insaatYil()');
 assert.ok(run("!S.santiye&&S.own.length===1&&itm(S.own[0]).t==='Bahriye'"));
 run("const k=S.own[0],i=itm(k),oda=()=>esyaScr(k)().items.find(x=>x.t==='Hamamda dinlen')");
 assert.ok(run('oda().dis'));
 assert.ok(run('S.ikamet=k;!oda().dis&&oda().fn()&&S.p.hp===44'));
 run("esyaScr(k)().items.find(r=>r.t==='Kiraya ver').fn();const once=S.p.akce;konutYil()");
 assert.ok(run('!S.ikamet&&S.p.akce===once+kiraBedeli(i)-bakimBedeli(i)'));
 assert.ok(run('esCikar(k);!itm(k)&&!S.kira[k]&&!S.own.length'));
});
test('Bakım için yetersiz akçe borç oluşturmaz, eski kayıttaki ev kira üretir',()=>{
 const run=load();
 assert.ok(run("S.own=['kosk'];S.kira={kosk:true};S.p.akce=0;esyaYil();S.p.akce===kA(40)"));
 assert.ok(run("esCikar('kosk');S.p.akce=1e8;insaatBaslat(yeniPlan());S.year=S.santiye.teslim;insaatYil();S.p.akce=0;konutYil();esD(S.own[0]).dur===90&&S.p.akce===0"));
});
test('Usta seçimi hem süreye hem ödemeye yansır, cephe plana göre değişir',()=>{
 const run=load();
 assert.ok(run("const d=yeniPlan('kosk'),h=yapiHesap(d),ilk=cephe(d);d.usta='hizli';yapiHesap(d).yil===h.yil-1&&yapiHesap(d).toplam>h.toplam"));
 assert.ok(run("d.kat++;d.renk='asi';cephe(d)!==ilk&&cephe(d).includes('#d7866b')"));
});
test('Her yapı türü için en küçük ve en geniş plan hesaplanabilir',()=>{
 const run=load();
 assert.ok(run(`Object.keys(YAPI_TIP).every(tip=>{
  const d=yeniPlan(tip),min=yapiHesap(d);
  if(planEngel(d)||min.yil<1)return false;
  Object.assign(d,{arsa:'kandilli',oda:YAPI_TIP[tip].max,kat:4,ek:Object.keys(BOLUMLER),usta:'hassa',uslup:'barok'});
  const max=yapiHesap(d);
  return !planEngel(d)&&max.yil>min.yil&&max.toplam>min.toplam&&max.dolu<=d.oda&&
   max.kalem.reduce((n,[,p])=>n+p,0)===max.p&&cephe(d).includes('4 katlı')
 })`));
});
test('Türkçe arama, tüketim sonrası kilit ve silah gücü çalışır',()=>{
 const run=load();
 assert.ok(run("bulMetin('İşlemeli')==='islemeli'&&bulMetin('Gökyüzü')==='gokyuzu'"));
 assert.ok(run("const bal=itm('mal_bal');satinAl(bal);esyaKullan(bal);!satinAl(bal)&&!S.own.includes(bal.k)"));
 assert.ok(run("S.done={};satinAl(bal)&&S.own.includes(bal.k)"));
 assert.ok(run("const i=itm('mal_yatag');satinAl(i);S.don={silah:i.k};donGuc()===i.guc"));
});

test('Çarşıdaki altı yeni bölümün simgeleri ve dönem sınırları geçerli',()=>{
 const run=load();
 assert.equal(run('ITEMS.filter(i=>i.tek).length'),14);
 assert.ok(run(`['Divan','Denizcilik','Sefer','Hamam','Zanaat','Seyirlik'].every(c=>
  ITEMCAT.includes(c)&&TEZGAH[c].length===10&&motif(malIkon(c)).includes('<path'))`));
 assert.ok(run(`ITEMS.filter(i=>i.use&&i.y0).every(i=>{
  S.year=i.y0-1;if(satisAcik(i))return false;
  S.year++;return satisAcik(i)
 })`))
});

test('On takımın yirmi seçeneği iki parçayı da yılda yalnız bir kez kullanır',()=>{
 const run=load();
 assert.equal(run('TAKIMLAR.length'),10);
 assert.equal(run('new Set(TAKIMLAR.flatMap(t=>t.slice(0,2))).size'),20);
 assert.ok(run(`TAKIMLAR.every(([a,b,...sec])=>{
  const x=itm(a),y=itm(b);
  if(sec.length!==2||x.tek||y.tek||takimEsi(x)!==y||takimEsi(y)!==x)return false;
  if(!satinAl(x)||!takimSatirlari(x)[1].go().hero.includes(y.t)||!satinAl(y))return false;
  return sec.every(([ad,fx,r],j)=>{
   S.done={};DL=[];
   const satir=takimSatirlari(j?x:y).find(z=>z.t===ad);
   if(satir.dis||satir.fn()!==r||DL.length!==fx.split(' ').length)return false;
   return !satir.fn()&&!esyaKullan(x)&&!esyaKullan(y)&&
    [x,y].every(i=>esD(i.k).dur===98-2*j&&takimSatirlari(i).slice(2).every(o=>o.dis))
  })
 })`))
});

test('Tek başına kullanılmış, satılmış veya yıpranmış parça ikinci bir etki vermez',()=>{
 const run=load();
 run("const x=itm('mal_iskandil'),y=itm('mal_portolan');satinAl(x);satinAl(y);esyaKullan(x)");
 assert.ok(run("takimSatirlari(y)[2].dis&&!takimSatirlari(y)[2].fn()"));
 assert.ok(run("S.done={};esD(x.k).dur=0;takimSatirlari(y)[2].dis&&!takimSatirlari(y)[2].fn()"));
 assert.ok(run("esD(x.k).dur=100;const satir=takimSatirlari(y)[2];esCikar(x.k);!satir.fn()&&esD(y.k).dur===100"));
});
