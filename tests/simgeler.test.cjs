const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function load(){
 const ctx=vm.createContext({SP:{}, S:{log:[{l:[]}],p:{age:12,akce:100000},own:[]},
  document:{getElementById:()=>({addEventListener(){}})}, fA:String, kA:n=>1000*n, inYears:y=>!y||y<=1452});
 for(const file of ['core/random','data/items','olaylar/rastgele','ui/simgeler','ui/render','systems/mulk'])
  vm.runInContext(fs.readFileSync(path.join(__dirname,'../js',file+'.js'),'utf8'),ctx);
 return code=>vm.runInContext(code,ctx);
}

test('Her eşya, hediye ve tüccar ürününün ayrı bir çizimi var',()=>{
 const run=load();
 const keys=run("[...ITEMS.map(i=>i.k),...HEDIYE.map(i=>i.resim),...MAL.map(([it])=>olayResmi('tuccar',{it},'Çarşı'))]");
 assert.equal(new Set(keys).size,keys.length);
 assert.equal(keys.length,38);
 assert.equal(run('new Set(SIMGELER).size'),64);
 const pictures=run('SIMGELER.map(simge)');
 assert.equal(new Set(pictures.map(s=>s.split('background-position:')[1])).size,64);
 for(const key of keys)assert.ok(run('SIMGELER').includes(key),key);
 assert.equal(run('[evreSimge,bolumSimge,eylemSimge,olaySimge].every(o=>Object.values(o).every(simge))'),true);
});

test('Vitrin ve dükkân aynı dönem ve gizlilik filtrelerini kullanıyor',()=>{
 const run=load();
 assert.equal(run('ITEMCAT.every(c=>shopScr(c).items.every((r,i)=>r.resim===satilik(c)[i].k&&simge(r.resim)))'),true);
 assert.equal(run("satilik('Atlar').some(i=>i.gizli)"),false);
 assert.equal(run("satilik('Köşkler').some(i=>i.k==='kasir')"),false);
 const first="shopScr('Giyim').items[0]";
 assert.equal(run(first+'.dis'),false);
 for(const [setup,reason] of [['S.p.age=7','8 yaşında'],['S.p.age=8;S.p.akce=0','Akçen yetmiyor'],["S.own=['kaftan']",'Sende']]){
  run(setup);
  const item=run(first);
  assert.ok(item.dis&&item.e&&item.s.includes(reason));
  assert.equal(item.resim,'kaftan');
 }
});

test('Günlük eski kayıtları da açıyor, bilinmeyen simgeyi yok sayıyor',()=>{
 const run=load();
 run("L('Önce');L('Sonra','g',null,'tay')");
 const [old,now]=run('S.log[0].l.map(gunlukSatiri)');
 assert.match(old,/Önce/);
 assert.doesNotMatch(old,/data-simge/);
 assert.match(now,/data-simge="tay"/);
 assert.equal(run("simge('constructor')+simge('<script>')"),'');
});
