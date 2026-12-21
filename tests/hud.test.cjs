const {test}=require('node:test');
const assert=require('node:assert/strict');
const vm=require('node:vm');
const fs=require('node:fs');
const path=require('node:path');

function load(){
 const nodes={};
 const document={getElementById:id=>nodes[id]??={addEventListener(){}}};
 const ctx=vm.createContext({document,window:{addEventListener(){}},EMB:{}});
 const run=s=>vm.runInContext(s,ctx);
 for(const f of ['core/random','core/state','data/tarih','core/para','data/huylar','systems/mulk',
  'ui/ornaments','ui/modal','ui/render','ui/hud'])
  run(fs.readFileSync(path.join(__dirname,'../js',f+'.js'),'utf8'));
 run(`S={year:1550,log:[],p:{phase:'bebek',hp:50,hap:61,sm:69,ch:52,itb:12,not:70,destek:10,
  hu:{kilic:10,ok:30,hat:52,siir:23,musiki:0,kuyum:15}},st:{ha:2000000,hz:80,ord:51,don:45,halk:50,yen:58,ulm:38}}`);
 return run
}
test('Her evrenin görev simgesi ve her göstergenin erişilebilir bir adı var',()=>{
 const run=load(),icons=new Set();
 for(const phase of ['bebek','cocuk','sancak','padisah','kafes','surgun']){
  run(`S.p.phase='${phase}'`);
  const svg=run('motif(hudTask(S.p.phase)[0])');
  assert.match(svg,/<svg/);
  icons.add(svg);
  for(const group of ['kisi','huner',...(phase==='padisah'?['devlet']:[])]){
   const html=run(`tab='${group}';renderMeters();$('stats').innerHTML`);
   const n=group==='kisi'&&['bebek','padisah'].includes(phase)?5:6;
   const tabs=phase==='padisah'?3:2;
   assert.equal(html.match(/class="motif"/g).length,n+tabs);
   assert.equal(html.match(/<button [^>]*aria-label="[^"]+"/g).length,n+tabs);
   assert.equal(html.match(/aria-pressed="true"/g).length,1);
   assert.doesNotMatch(html,/undefined|NaN/);
  }
 }
 assert.equal(icons.size,6);
 run("tab='devlet';S.p.phase='surgun';renderMeters()");
 assert.equal(run('tab'),'kisi');
});
test('Hazine halkası puanı, açıklama akçeyi ve yıl içindeki farkı gösteriyor',()=>{
 const run=load();
 run('S.log=[{s:{ha:3000000,hp:40}}]');
 const h=run("hudMeter(hudValues('devlet')[0])");
 assert.match(h,/stroke-dasharray="80 100"/);
 assert.match(h,/Hazine · 2\.000\.000 akçe · Bu yıl -1\.000\.000 akçe/);
 assert.match(h,/>2Mn<i .*class="dn"/);
 assert.match(run("hudMeter(hudValues('kisi')[0])"),/Sağlık · 50 · Bu yıl \+10/);
 assert.doesNotMatch(run("hudMeter(hudValues('huner')[0])"),/Bu yıl/);
});
