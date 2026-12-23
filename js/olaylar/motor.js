/* motor.js — olay motoru
 Olay biçimi: [id, evreler, minYaş, maxYaş, kategori, metin, seçenekler, {c:koşul, once:1}]
  Evreler: b bebek, c Enderun, s sancak, p padişah, k kafes, g sürgün, * hepsi (bebek hariç)
  Seçenek: [etiket, etki, sonuç, şans, başarısızEtki, başarısızSonuç] ya da {l, fn, f, need, nl, hint}
  Şans: sayı (0–1) ya da stat adı ('sm', 'hp', 'ord', 'hu.siir'...)
  Belirteçler: {k} kardeş, {kk} kafesteki kardeş, {h} haseki, {c} yetişkin oğul, {dk} evlenecek kız,
   {cc} herhangi çocuk, {x} yakın biri, {n} komşu devlet, {pv} eyalet, {y} erkek adı, {z} kadın adı,
   {v} sadrazam, {m} anne, {f} baba, {r} hükümdar, {s} sancak, {me} sen
 Özel olaylar (SP) sistem dosyalarında tanımlanır: {cat, t:(d)=>metin, o:(d)=>seçenekler} */
let EVM={};
function buildEVM(){EVM={};EVS.forEach(e=>EVM[e[0]]={id:e[0],ph:e[1],a0:e[2],a1:e[3],cat:e[4],t:e[5],o:e[6],x:e[7]||{}})}
/* Ölmüş baba ya da anneyi anan olaylar ve seçenekler gösterilmez */
const RX_F=/frel|\{f\}|[Bb]aban\b|[Bb]abana|[Bb]abanın|[Bb]abanı\b|[Bb]abandan/,RX_M=/mrel|\{m\}|[Aa]nnen\b|[Aa]nnene|[Aa]nnenin|[Aa]nneni\b|[Vv]alide/;
function famFlags(e){if(e._ff==null){const s=e.t+JSON.stringify(e.o.map(c=>Array.isArray(c)?c:[c.l,c.r,c.f,c.ff,c.fr]));e._ff=RX_F.test(s);e._fm=RX_M.test(s)}return e}
const famOk=s=>!((!S.father.alive&&RX_F.test(s))||(!S.mother.alive&&RX_M.test(s)));
const PH={bebek:'b',cocuk:'c',sancak:'s',padisah:'p',kafes:'k',surgun:'g'};
function tok(k){
 const sel={k:()=>alive(S.sibs).filter(b=>b.sex==='e'&&b.status!=='sultan'&&b.status!=='kafes'),kk:()=>alive(S.sibs).filter(b=>b.status==='kafes'),h:()=>alive(S.harem).filter(h=>!h.gone),
  c:()=>alive(S.kids).filter(x=>x.sex==='e'&&x.age>=14&&!x.kafes),cc:()=>alive(S.kids),dk:()=>alive(S.kids).filter(x=>x.sex==='k'&&x.age>=14&&!x.wed),
  x:()=>PEOPLE().filter(p=>p&&p.alive&&!p.gone&&p.age>=6&&p.id!=='f')}[k];
 if(sel){const a=sel();return a.length?pick(a).id:null}
 if(k==='n'){const sec=S.nat.map((_,i)=>i).filter(i=>i!==S.cephe?.n);return sec.length?pick(sec):null}if(k==='pv')return pick(S.prov).n;if(k==='y')return pick(MN);if(k==='z')return pick(FN);return undefined}
const _tokCache={};
function needToks(e){if(_tokCache[e.id])return _tokCache[e.id];const s=e.t+JSON.stringify(e.o.map(c=>Array.isArray(c)?[c[0],c[2],c[5]]:[c.l,c.r]));return _tokCache[e.id]=[...new Set([...s.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))]}
function mkD(e){const d={};for(const k of needToks(e)){const v=tok(k);if(v===null)return null;if(v!==undefined)d[k]=v}return d}
function eligible(e){const p=S.p,ph=PH[p.phase];
 if(!(e.ph.includes(ph)||(e.ph==='*'&&ph!=='b')))return false;
 famFlags(e);if((e._ff&&!S.father.alive)||(e._fm&&!S.mother.alive))return false;if(p.age<e.a0||p.age>e.a1)return false;
 if(e.x.once&&S.seen[e.id]!=null)return false;if(S.seen[e.id]!=null&&kalanAy(S.seen[e.id]+7,S.seenAy?.[e.id])>0)return false;
 const yy=YIL[e.id];if(yy&&(!inYears(yy[0],yy[1])||(yy[2]&&!S.istanbul)))return false;
 if(e.x.c&&!e.x.c(S))return false;return true}
function enq(id){const e=EVM[id];if(!e)return false;const d=mkD(e);if(d){S.q.push({id,d});S.seen[id]=S.year;(S.seenAy??={})[id]=gecenAy();return true}return false}
function rollEvents(n,filter=eligible){const pool=shuffle(Object.values(EVM).filter(filter));let c=0;for(const e of pool){if(c>=n)break;if(enq(e.id))c++}}
// Kısa turlarda önce yeni öyküler. Son yedi yılda görülenleri tekrarlama.
function donemOlayi(){
 if(S.p.age<3)rollEvents(1,e=>e.x.donem&&e.a1===2&&eligible(e));
 if(!S.q.length)rollEvents(1,e=>e.x.donem&&eligible(e));
 if(!S.q.length)rollEvents(1);
 if(!S.q.length)L('Bu dönemi sakin geçirdin.')
}
function chain(x){if(curEv)S.q.splice(1,0,x);else S.q.push(x)}
// Sadece dönem hikâyeleri bekletilebilir. Asıl olay ve seçilmiş kişiler korunur.
function kararAraclari(it,ops){
 const ozet=ops.map(o=>{
  const etkiler=esc(fxOzet(o.f,it.d));
  const s=o.p==null?etkiler:`%${Math.round(100*prob(o.p))} başarı · ${etkiler}<br>Başarısızlık · ${esc(fxOzet(o.ff,it.d))}`;
  return `<p><b>${esc(T(o.l,it.d))}</b>${s}</p>`
 }).join('');
 return {ozet,beklet:S.ertelenen?null:()=>{
  if(curEv!==it||S.q[0]!==it||S.ertelenen)return;
  S.ertelenen=S.q.shift();curEv=null;modalClose();afterEvent()
 }}
}
function nextEvent(){if(!S||curEv||S.dead||!S.q.length){render();return}
 const it=S.q[0];const e=SP[it.id]||EVM[it.id];if(!e){S.q.shift();return nextEvent()}
 curEv=it;const d=it.d||(it.d={});
 const text=T(typeof e.t==='function'?e.t(d):e.t,d);
 let ops=(typeof e.o==='function'?e.o(d):e.o).map(norm).filter(o=>famOk([o.l,o.f,o.ff,o.r,o.fr].join(' ')));
 if(ops.length)ops=ops.concat(ekSecenek(it.id,d,ops).filter(o=>famOk([o.l,o.f,o.r].join(' '))));
 if(!ops.length){S.q.shift();curEv=null;return nextEvent()}
 const karar=e.x?.donem?kararAraclari(it,ops):null;
 tap(true);
 modal({cat:e.cat,karar,...(e.html?{html:text}:{text}),btns:ops.map(o=>{const engel=karar&&ferYeter(o),ok=!engel&&(!o.need||o.need(S));return{l:T(o.l,d),h:ok?(o.hint||hint(o)):engel||o.nl,dis:!ok}}),pick:i=>{
  const out=runC(ops[i],d);const dl=DL.slice();S.q.shift();
  if(S.dead){curEv=null;modalClose();return}
  if(out)L(karar?T(ops[i].l,d)+' — '+out:out,'e',dl);
  if((karar||it.id==='sozVakti'||it.id==='vezirRapor'||it.id==='ozelRapor'||it.id==='eskiDefter'||it.id==='ahd'||it.id==='cepheEmri'||it.id==='baskin')&&S.p.hp>0)save();
  if(!out){modalClose();curEv=null;afterEvent();return}
  modal({cat:e.cat,html:esc(out)+chips(dl),tone:tone(dl),btns:[{l:'Tamam',p:1}],pick:()=>{modalClose();curEv=null;afterEvent()}})}});
 e.mount?.($('mB'),d);
 render()}
function afterEvent(){if(S.dead)return;if(S.p.hp<=0)return die('Ağır hastalık');render();if(S.q.length)setTimeout(()=>{if(!curEv)nextEvent()},260)}
