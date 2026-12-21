/* hedef.js — hayat hedefleri: her hayatta 3 etkin hedef; biri tamamlanınca ödül verilir ve yerine yenisi gelir.
 Tüm hayatlar boyunca tamamlanan hedefler "Başarımlar" olarak saklanır. */
const HEDEF=[
 {k:'tahtGenc',t:'Tahta 25 yaşından önce çık',ic:'crown',f:s=>s.p.phase==='padisah'&&s.p.age<25,o:'itb+5'},
 {k:'eser',t:'Bir eser inşa ettir',ic:'palace',f:s=>s.f.insa>=1,o:'itb+3 hap+3'},
 {k:'fetih',t:'Bir eyalet fethet',ic:'castle',f:s=>s.f.fetih>=1,o:'itb+5 yen+3'},
 {k:'zafer3',t:'Üç zafer kazan',ic:'sword',f:s=>s.f.zafer>=3,o:'itb+6'},
 {k:'ok60',t:'Okçuluğunu 60\'a çıkar',ic:'bow',f:s=>s.p.hu.ok>=60,o:'ch+3'},
 {k:'siir60',t:'Şiirini 60\'a çıkar',ic:'scroll',f:s=>s.p.hu.siir>=60,o:'ch+3'},
 {k:'hat60',t:'Hattını 60\'a çıkar',ic:'pen',f:s=>s.p.hu.hat>=60,o:'sm+3'},
 {k:'cocuk3',t:'Üç çocuk sahibi ol',ic:'kin',f:s=>s.kids.length>=3,o:'hap+5'},
 {k:'nedim',t:'Bir nedim edin',ic:'chat',f:s=>(s.nedim||[]).some(x=>x.alive),o:'hap+3'},
 {k:'av5',t:'Beş kez ava çık',ic:'bow',f:s=>s.f.av>=5,o:'hp+3'},
 {k:'kanun',t:'Bir kanun çıkar',ic:'scales',f:s=>s.f.kanun>=1,o:'itb+3'},
 {k:'kanun3',t:'Üç kanun çıkar',ic:'scales',f:s=>s.f.kanun>=3,o:'itb+5 sm+2'},
 {k:'ferman10',t:'On ferman ver',ic:'scroll',f:s=>(s.f.ferman||0)>=10,o:'itb+4'},
 {k:'hzMilyar',t:'Hazinede bir yıllık gelir biriktir',ic:'coins',f:s=>s.p.phase==='padisah'&&s.st.hz>=100,o:'itb+4 hap+3'},
 {k:'itb80',t:'İtibarını 80\'e çıkar',ic:'star',f:s=>s.p.itb>=80,o:'hap+4'},
 {k:'hz90',t:'Hazineyi 90\'a çıkar',ic:'coins',f:s=>s.p.phase==='padisah'&&s.st.hz>=90,o:'itb+4'},
 {k:'mezun',t:'Üstün dereceyle mezun ol',ic:'book',f:s=>s.f.mezun===2,o:'destek+5'},
 {k:'nikah',t:'Bir haseki ile nikâh kıy',ic:'heart',f:s=>s.harem.some(h=>h.nikah),o:'hap+4'},
 {k:'duello',t:'Bir düello kazan',ic:'sword',f:s=>(s.f.duello||0)>=1,o:'ch+4'},
 {k:'veliaht',t:'Bir veliaht ilan et',ic:'turban',f:s=>!!s.veliaht,o:'itb+3'},
 {k:'yas50',t:'50 yaşını gör',ic:'sun',f:s=>s.p.age>=50,o:'hap+5'},
 {k:'harac',t:'Bir devleti haraca bağla',ic:'coins',f:s=>s.nat.some(n=>n.trib),o:'itb+4'},
 {k:'muttefik',t:'Bir müttefik edin',ic:'flag',f:s=>s.nat.some(n=>n.ally),o:'itb+3'},
 {k:'vakif',t:'Bir vakıf kur',ic:'gift',f:s=>(s.f.vakif||0)>=1,o:'itb+5'},
 {k:'destek60',t:'Taht desteğini 60\'a çıkar',ic:'turban',f:s=>s.p.phase==='sancak'&&s.p.destek>=60,o:'ch+3'},
 {k:'dost95',t:'Biriyle yakınlığını 95\'e çıkar',ic:'heart',f:s=>PEOPLE().some(x=>x&&x.alive&&x.rel>=95),o:'hap+4'},
 {k:'rusd',t:'Naiplikten erken kurtul',ic:'crown',w:()=>naibli(),f:s=>!!(s.naib&&s.naib.bitti&&s.p.age<16),o:'itb+5 ch+3'}
];
let ACH={};try{ACH=JSON.parse(localStorage.getItem('hunkar.hedef')||'{}')}catch(e){ACH={}}
function hedefNew(){const h=S.hedef,used=[...h.a,...h.d];const pool=HEDEF.filter(x=>!used.includes(x.k)&&!x.f(S)&&(!x.w||x.w()));return pool.length?pick(pool).k:null}
function hedefInit(){S.hedef={a:[],d:[]};for(let i=0;i<3;i++){const k=hedefNew();if(k)S.hedef.a.push(k)}}
function hedefCheck(){if(!S||S.dead)return;if(!S.hedef)hedefInit();const h=S.hedef;
 h.a.slice().forEach(k=>{const x=HEDEF.find(y=>y.k===k);if(!x||!x.f(S))return;
  h.a=h.a.filter(y=>y!==k);h.d.push(k);ACH[k]=(ACH[k]||0)+1;try{localStorage.setItem('hunkar.hedef',JSON.stringify(ACH))}catch(e){}
  DL=[];FX(x.o);const dl=DL.slice();L(`Hedef tamamlandı: ${x.t}`,'g',dl);toast(`Hedef tamamlandı: ${x.t}`,dl);tap(true);
  const n=hedefNew();if(n)h.a.push(n)})}
function hedefScr(){if(!S.hedef)hedefInit();const h=S.hedef;const row=(k,on)=>{const x=HEDEF.find(y=>y.k===k);return{t:x.t,s:on?'Ödül: '+x.o.split(' ').map(t=>{const m=t.match(/^([a-z.]+)([+-]\d+)$/);return m?(K[m[1]]||m[1])+' '+m[2]:t}).join(', '):'Bu hayatta tamamlandı',ic:x.ic,icc:on?'var(--gold)':'var(--tur)',e:on?'':'✓'}};
 return{t:'Hedefler',note:'Her hayatta üç hedefin olur. Biri tamamlanınca ödülünü alırsın ve yerine yenisi gelir.',items:[
 {sec:'Etkin hedefler'},...(h.a.length?h.a.map(k=>row(k,1)):[{t:'Bütün hedefler tamamlandı'}]),
 ...(h.d.length?[{sec:'Bu hayatta tamamlananlar'},...h.d.map(k=>row(k,0))]:[]),
 {sec:`Başarımlar (${Object.keys(ACH).length} / ${HEDEF.length})`},...HEDEF.map(x=>({t:x.t,ic:x.ic,icc:ACH[x.k]?'var(--tur)':'var(--line)',e:ACH[x.k]?ACH[x.k]+'×':''}))]}}
/* çocuk yaşta tahta çıkınca naiplik hedefi gelir */
function hedefNaib(){if(!S.hedef)hedefInit();const h=S.hedef;if(h.a.includes('rusd')||h.d.includes('rusd'))return;if(h.a.length>=3)h.a.pop();h.a.push('rusd')}
