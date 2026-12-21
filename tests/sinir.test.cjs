// node --test tests/sinir.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function load(year,prov,nat){
 const sb=vm.createContext({});
 for(const f of ['core/random','core/state','data/dunya','data/tarih','data/atlas','data/kara','ui/sinir'])vm.runInContext(read('js/'+f+'.js'),sb);
 sb.__in={year,prov,nat};vm.runInContext('S={year:__in.year,prov:__in.prov.map(n=>({n,u:10,w:3})),nat:__in.nat}',sb);
 return code=>vm.runInContext(code,sb);
}
test('Sahip olunan her eyalet sınır içinde kalır ve çizim geçerlidir',()=>{
 const run=load(1455,['İstanbul','Rumeli','Anadolu','Bosna'],[{n:'Venedik',p:['Girit','Kıbrıs'],trib:0}]);
 const svg=run('sinirSVG()');
 assert.ok(!/NaN|undefined/.test(svg));
 const d=svg.match(/class="sn-of" d="([^"]*)"/)[1];
 assert.ok(d.length>100,'Osmanlı toprağı boş');
 const sites=run('JSON.stringify(sinirSiteleri().filter(s=>s.c===2).map(s=>s.names))');
 for(const n of ['İstanbul','Rumeli','Anadolu','Bosna'])assert.ok(sites.includes(n),n);
});
test('Haraçgüzar devletler ayrı, yabancılar sınır dışında',()=>{
 const run=load(1500,['İstanbul'],[{n:'Venedik',p:['Girit'],trib:1},{n:'Macar Krallığı',p:['Budin'],trib:0}]);
 const s=JSON.parse(run('JSON.stringify(sinirSiteleri().map(s=>[s.names,s.c]))'));
 const c=n=>s.find(x=>x[0].includes(n))[1];
 assert.equal(c('Girit'),1);assert.equal(c('Budin'),0);assert.equal(c('İstanbul'),2);
 assert.equal(c('Tırnova'),2,'1396\'da yıkılan Bulgar toprağı Osmanlı sayılır');
});
