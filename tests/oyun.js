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
  if(f==='js/core/pwa.js'||f.startsWith('js/ui/')&&!/\/(render|modal|atlas)\.js/.test(f))continue;
  run(f==='js/main.js'?read(f).split("$('bAge')")[0]:read(f));
 }
 run(`Math.random=()=>0.81;buildEVM();
  function tap(){} function mini(){return ""} function toast(){} function yearPop(){} function nextEvent(){save()}
  newLife(null,{era:'duraklama',sehir:'Bursa'});
  const yeni=Object.values(EVM).filter(e=>e.x.donem);
  function ilerle(n){SET.adim=n;S.q=[];ageUp()}`);
 return run
}
module.exports={oyun};
