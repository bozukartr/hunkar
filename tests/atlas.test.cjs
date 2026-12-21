// node --test tests/atlas.test.cjs
const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
function load(){
 const sandbox=vm.createContext({});
 for(const f of ['core/random','core/state','data/dunya','data/tarih','core/para','data/atlas','systems/diplomasi','ui/atlas'])
  vm.runInContext(read('js/'+f+'.js'),sandbox);
 return code=>vm.runInContext(code,sandbox);
}
test('Her başlangıç eyaleti, fetih hedefi, sancak ve devlet haritada',()=>{
 const run=load();
 const locations=run(`[
  ...[...Object.values(ERA).flatMap(e=>[...e.core,...e.ext]),...NATS.flatMap(n=>n.p),
     ...Object.keys(SEHIR),...Object.keys(SANCAKY)].map(n=>[n,places[n]]),
  ...NATS.map(x=>[x.n,statesGeo[x.n]])]`);
 for(const [n,xy] of locations)assert.ok(xy&&xy[0]>=9&&xy[0]<=55&&xy[1]>=25&&xy[1]<=53,n);
});
for(const era of ['kurulus','yukselme','duraklama','gerileme'])test(era+' · ekrandaki kararlar doğru kayda bağlı',()=>{
 const run=load();
 run(`const era=ERA['${era}'];
 S={era:'${era}',p:{phase:'bebek',sehir:'Bursa'},year:era.y,istanbul:era.y>=1453,
    prov:[...era.core,...era.ext].map(n=>({n,u:10,w:4})),nat:newNats(era)};
 function provScr(i){return S.prov[i].n}
 function natScr(i){return S.nat[i].n}`);
 assert.equal(run('atlasRows(0)[0].name'),era==='kurulus'?'Bursa':'İstanbul');
 assert.ok(run('atlasRows(0).every(r=>r.go()===(r.name==="Bursa"?"Hüdavendigâr":r.name))'));
 assert.ok(run('atlasRows(1).every(r=>r.go()===r.name)'));
 assert.equal(run("S.p.phase='sancak';S.p.sancak='İznik';atlasRows(2).at(-1).name"),'İznik');
 assert.equal(run('S.year=1365;S.istanbul=false;atlasRows(0)[0].name'),'Edirne');
 assert.equal(run("S.istanbul=true;atlasRows(0)[0].name"),'İstanbul');
 assert.equal(run("S.prov.push({n:'Uç Beyliği',w:5,u:83});atlasRows(0).at(-1).xy"),undefined);
 assert.equal(run('atlasRows(0).at(-1).go()'),'Uç Beyliği');
});
test('Çevrimdışı paket tüm yerel betikleri ve resimleri içeriyor',()=>{
 const files=vm.runInNewContext(read('sw.js').split('self.addEventListener')[0]+';FILES');
 const assets=[...read('index.html').matchAll(/<script src="(.*?)"/g),...read('style.css').matchAll(/url\((art\/.*?)\)/g)];
 for(const [,file] of assets)assert.ok(files.includes(file),file);
 for(const file of files)assert.ok(fs.existsSync(path.join(__dirname,'..',file)),file);
});
