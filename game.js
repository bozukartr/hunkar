/* Hünkâr — oyun motoru ve arayüz */
const $=i=>document.getElementById(i);
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
const chance=p=>Math.random()<p;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=()=>Math.random().toString(36).slice(2,9);
const SAVE='hunkar2.save';

let S=null,ribs={},DL=[],rows=[],back=null,tab='kisi',curEv=null,pickTr='Rastgele',pickDf='normal';
try{ribs=JSON.parse(localStorage.getItem('hunkar.lakap')||'{}')}catch(e){ribs={}}

/* ---------- yardımcılar ---------- */
const has=t=>S.p.tr.includes(t);
function addTrait(t){if(!has(t)&&S.p.tr.length<5){S.p.tr.push(t);DL.push(['Huy: '+t,'+'])}}
function person(sex,age){const av=S?names():[];let n,i=0;do{n=pick(sex==='e'?MN:FN)}while(av.includes(n)&&i++<30);return{id:uid(),name:n,sex,age,rel:R(40,70),alive:true}}
function names(){return[S.p.name,S.father.name,...S.sibs.map(x=>x.name),...S.kids.map(x=>x.name)]}
function newOff(suf){suf=suf||'Paşa';return{name:pick(PRE)+' '+pick(MN)+' '+suf,sad:R(35,80),yet:R(30,85)}}
function newOffices(){const o={};OFF.forEach(([k])=>o[k]=newOff(k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa'));return o}
const sib=id=>S.sibs.find(b=>b.id===id)||{name:'?',rel:0};
const hrm=id=>S.harem.find(b=>b.id===id)||{name:'?',rel:0};
const kid=id=>S.kids.find(b=>b.id===id)||{name:'?',rel:0};
const nat=i=>S.nat[i]||S.nat[0];
const sumW=()=>S.prov.reduce((a,p)=>a+p.w,0);
function addHaseki(n){const h=person('k',R(16,24));if(n)h.name=n;h.rel=R(60,85);S.harem.push(h);return h}
function addBuild(t){S.build.push(`Sultan ${S.p.name} ${t}`);S.f.insa++}
function chain(x){if(curEv)S.q.splice(1,0,x);else S.q.push(x)}
function addProv(n){S.prov.push({n:n||pick(['Yeni Sancak','Uç Beyliği']),u:R(40,65),w:R(3,6)})}
function loseProv(){if(S.prov.length<=4)return null;const i=R(4,S.prov.length-1);return S.prov.splice(i,1)[0].n}
function relWord(r){return r>=50?'Dost':r>=15?'Yakın':r>-15?'Tarafsız':r>-50?'Soğuk':'Düşman'}
function pwWord(p){return p<45?'Zayıf':p<65?'Denk':p<80?'Güçlü':'Çok güçlü'}

/* ---------- efekt sistemi ---------- */
function FX(str,d){if(!str)return;d=d||{};const p=S.p,st=S.st;
 for(const tk of String(str).split(/\s+/)){if(!tk)continue;
  if(tk.startsWith('tr:')){addTrait(tk.slice(3));continue}
  const m=tk.match(/^([a-z.]+)([+-]\d+)$/);if(!m)continue;let k=m[1],v=+m[2];
  if(v<0&&!['hz','akce','eyalet'].includes(k))v=Math.round(v*DIFF[S.diff][1]);
  if(v>0){if(k==='sm'&&has('Âlim'))v++;if((k==='hu.siir'||k==='hu.musiki')&&has('Şair'))v+=2;if(k==='destek'&&has('Hırslı'))v++;if(k==='halk'&&(has('Cömert')||has('Merhametli')))v++;if(k==='ulm'&&has('Sofu'))v++}
  if(v===0)continue;let lb=K[k];
  if(['hp','hap','sm','ch','destek'].includes(k))p[k]=cl(p[k]+v);
  else if(k==='akce'){p.akce=Math.max(0,p.akce+v)}
  else if(k==='hz')st.hz=Math.max(-60,Math.min(100,st.hz+v));
  else if(k in st)st[k]=cl(st[k]+v);
  else if(k.startsWith('hu.')){const h=k.slice(3);p.hu[h]=cl(p.hu[h]+v);lb=HU[h]}
  else if(k==='frel')S.father.rel=cl(S.father.rel+v);
  else if(k==='mrel')S.mother.rel=cl(S.mother.rel+v);
  else if(k==='krel'){const x=sib(d.k||d.kk);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='hrel'){const x=hrm(d.h);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='crel'||k==='drel'){const x=kid(k==='crel'?(d.c||d.cc):d.dk);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='nrel'){const x=nat(d.n);x.rel=Math.max(-100,Math.min(100,x.rel+v));lb=x.n}
  else if(k==='vsad')S.of.sadr.sad=cl(S.of.sadr.sad+v);
  else if(k==='vyet')S.of.sadr.yet=cl(S.of.sadr.yet+v);
  else if(k==='eyalet'){for(let i=0;i<Math.abs(v);i++)v>0?addProv():loseProv()}
  else continue;
  DL.push([lb||k,v])}}
function chips(dl){return dl&&dl.length?`<div class="chips">${dl.map(([l,v])=>`<span class="chip${typeof v==='number'&&v<0?' n':''}">${esc(l)} ${v==='+'?'':v>0?'+'+v:'−'+Math.abs(v)}</span>`).join('')}</div>`:''}
function T(str,d){if(str==null)return str;d=d||{};
 return String(str).replace(/\{(\w+)\}/g,(m,k)=>{
  if(k==='k'||k==='kk')return sib(d[k]).name;if(k==='h')return hrm(d.h).name;
  if(k==='c'||k==='cc'||k==='dk')return kid(d[k]).name;if(k==='n')return nat(d.n).n;
  if(k==='pv')return d.pv;if(k==='y'||k==='z')return d[k];if(k==='v')return S.of.sadr.name;
  if(k==='m')return S.mother.name;if(k==='f')return S.father.name;if(k==='r')return S.ruler;
  if(k==='s')return S.p.sancak;if(k==='me')return S.p.name;return m})}
function statVal(k){if(k.startsWith('hu.'))return S.p.hu[k.slice(3)];if(k in S.p)return S.p[k];if(k in S.st)return S.st[k];return 50}
function prob(p){return typeof p==='number'?p:.15+.75*statVal(p)/100}
function hint(c){const h=[];
 String(c.f||'').split(/\s+/).forEach(t=>{const m=t.match(/^(hz|akce)-(\d+)$/);if(m)h.push(`−${m[2]} ${m[1]==='hz'?'Hazine':'Akçe'}`)});
 if(c.p!=null)h.push(typeof c.p==='number'?(c.p<.7?'Riskli':'Küçük risk'):`${c.p.startsWith('hu.')?HU[c.p.slice(3)]:K[c.p]||c.p} belirler`);
 return h.join(' · ')}
function norm(c){return Array.isArray(c)?{l:c[0],f:c[1],r:c[2],p:c[3],ff:c[4],fr:c[5]}:c}
function runC(c,d){DL=[];let t;
 if(c.fn)t=c.fn(d);else{const ok=c.p==null||chance(prob(c.p));FX(ok?c.f:c.ff,d);t=ok?c.r:c.fr}
 return t==null?null:T(t,d)}

/* ---------- yeni hayat ---------- */
function newNats(){return NATS.map(x=>({n:x.n,p:[...x.p],sea:x.sea,pw:R(35,85),rel:R(-30,30),trib:0,ally:0}))}
function newLife(keep,o){o=o||{};
 const tr=o.tr&&o.tr!=='Rastgele'?o.tr:pick(STARTTR);
 S={v:2,diff:o.df||(keep&&keep.diff)||'normal',gen:keep?keep.gen:1,dyn:keep?keep.dyn:[],year:keep?keep.year:1451,
  p:{name:'?',age:0,hp:R(60,95),hap:R(65,95),sm:R(20,85),ch:R(20,85),akce:0,phase:'bebek',sancak:'',destek:R(8,16),reign:0,kafes:0,born:0,tr:[tr],hu:{kilic:R(0,10),ok:R(0,10),hat:R(0,10),siir:R(0,10),musiki:R(0,10),kuyum:0}},
  father:{id:'f',name:keep&&keep.ruler?keep.ruler:pick(MN),age:R(24,42),alive:true,rel:R(40,70),sex:'e'},
  mother:{id:'m',name:pick(FN),age:R(17,28),alive:true,rel:R(70,95),sex:'k'},
  sibs:[],harem:[],kids:[],own:[],build:keep&&keep.build?keep.build:[],veliaht:null,
  of:keep&&keep.of?keep.of:newOffices(),ruler:'',
  st:keep?keep.st:{hz:55,ord:55,don:45,halk:55,yen:55,ulm:55},vergi:2,
  prov:keep&&keep.prov?keep.prov:CORE.map(n=>({n,u:R(10,35),w:R(2,5)})),
  nat:keep&&keep.nat?keep.nat:newNats(),
  f:{zafer:0,yenilgi:0,fetih:0,insa:0,av:0,siir:0,divan:0,kanun:0,borc:0,idam:0,sehit:0},
  log:[],done:{},seen:{},q:[],dead:false,tomb:null,mahlu:false};
 if(has('Hastalıklı'))S.p.hp=R(40,70);
 S.ruler=S.father.name;S.p.born=S.year;
 const n=R(1,3);for(let i=0;i<n;i++){const s=person(chance(.65)?'e':'k',R(1,10));s.destek=R(5,12)+s.age;S.sibs.push(s)}
 S.p.name=o.nm&&o.nm.trim()?o.nm.trim().slice(0,16):person('e',0).name;
 block();
 L(`Saray-ı Hümâyun'da bir şehzade olarak dünyaya geldin. Adını ${S.p.name} koydular.`);
 L(`Baban Sultan ${S.father.name} Han (${S.father.age}), annen ${S.mother.name} Hatun (${S.mother.age}).`);
 L(`Huyun: ${tr}. ${TR[tr]}.`);
 const b=S.sibs.filter(x=>x.sex==='e').length;
 if(b)L(`${b} ağabeyin var. Taht yolu kalabalık.`,'b');else L('Babanın tek oğlusun. Taht yolu açık görünüyor.','g')}
function block(){S.log.push({a:S.p.age,y:S.year,l:[]});if(S.log.length>120)S.log.shift()}
function L(t,c,dl){S.log[S.log.length-1].l.push([t,c||'',dl&&dl.length?dl:0])}

/* ---------- görünüm ---------- */
function title(){return S.p.phase==='padisah'?`Sultan ${S.p.name} Han`:`Şehzade ${S.p.name}`}
function role(){const p=S.p;return{bebek:'Bebek',cocuk:'Enderun\'da',sancak:p.sancak+' sancakbeyi',padisah:`${p.reign}. saltanat yılı`+(p.age<16?' · naibli':''),kafes:'Kafes\'te'}[p.phase]||''}
function avatar(){const ph=S?S.p.phase:'bebek',age=S?S.p.age:0;
 const tc=ph==='padisah'?'#fff':ph==='kafes'?'#9aa3c4':'#f3e7c7',h=age<6?16:age<14?20:24,beard=age>=16?`<path d="M21 47c3 ${age>40?12:8} 19 ${age>40?12:8} 22 0-4 3-18 3-22 0z" fill="${age>55?'#d8d8d8':'#3b2a20'}"/>`:'';
 return`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="${ph==='padisah'?'#13958f':ph==='kafes'?'#59607a':'#e9edf7'}"/><circle cx="32" cy="42" r="13" fill="#e8b98f"/>${beard}<circle cx="27" cy="41" r="1.6" fill="#222"/><circle cx="37" cy="41" r="1.6" fill="#222"/><ellipse cx="32" cy="${33-h/6}" rx="${h*.72}" ry="${h/2}" fill="${tc}" stroke="#c9b48a" stroke-width="1.4"/>${ph==='padisah'?'<path d="M32 13c3 4 2 8 0 12-2-4-3-8 0-12z" fill="#c4302b"/><circle cx="32" cy="26" r="2.6" fill="#d9a521"/>':ph==='sancak'?'<circle cx="32" cy="27" r="2" fill="#13958f"/>':''}<rect y="56" width="64" height="8" fill="${ph==='padisah'?'#c4302b':'#1b3f9a'}"/></svg>`}
function color(v){return v<25?'var(--red)':v<55?'var(--gold)':'var(--tur)'}
function bar(l,v,neg){const w=Math.max(0,Math.min(100,v));return`<div class="st"><span>${l}</span><b style="color:${color(v)}">${neg&&v<0?'Borç '+(-v):v}</b><i><em style="width:${w}%;background:${color(v)}"></em></i></div>`}
let lastLen=0;
function render(){if(!S)return;const p=S.p;
 $('av').innerHTML=avatar();$('nm').textContent=title();
 $('sub').textContent=`${p.age} yaşında · ${role()} · ${S.year}`;
 const ak=$('ak');if(ak.textContent!==String(p.akce)){ak.textContent=p.akce;ak.classList.remove('bump');void ak.offsetWidth;ak.classList.add('bump')}
 $('taskLbl').textContent={bebek:'Bebek',cocuk:'Enderun',sancak:'Sancak',padisah:'Saltanat',kafes:'Kafes'}[p.phase];
 const pad=p.phase==='padisah';if(!pad&&tab==='devlet')tab='kisi';
 let h=`<div class="tabs"><button data-t="kisi" class="${tab==='kisi'?'on':''}">Şahsî</button><button data-t="huner" class="${tab==='huner'?'on':''}">Hüner</button>${pad?`<button data-t="devlet" class="${tab==='devlet'?'on':''}">Devlet</button>`:''}</div>`;
 if(tab==='kisi')h+=`<div class="bars">${bar('Sağlık',p.hp)}${bar('Mutluluk',p.hap)}${bar('Zekâ',p.sm)}${bar('Karizma',p.ch)}</div>`;
 else if(tab==='huner')h+=`<div class="bars">${Object.keys(HU).map(k=>bar(HU[k],p.hu[k])).join('')}</div>`;
 else{const s=S.st;h+=`<div class="bars">${bar('Hazine',s.hz,1)}${bar('Ordu',s.ord)}${bar('Donanma',s.don)}${bar('Halk',s.halk)}${bar('Yeniçeri',s.yen)}${bar('Ulema',s.ulm)}</div>`}
 $('stats').innerHTML=h;
 const lg=$('log'),isNew=S.log.length!==lastLen;lastLen=S.log.length;
 $('log').innerHTML=S.log.slice(-40).map((b,i,a)=>`<div class="yr${isNew&&i===a.length-1?' new':''}"><h3>${b.a===0?'Doğum':b.a+' yaşında'}<small>${b.y}</small></h3>${b.l.map(x=>`<p class="${x[1]}">${esc(x[0])}${x[2]?chips(x[2]):''}</p>`).join('')}</div>`).join('');
 lg.scrollTop=lg.scrollHeight;
 const ab=$('bAge');ab.disabled=S.dead;ab.classList.toggle('pend',S.q.length>0&&!curEv);
 $('ageLbl').innerHTML=S.q.length&&!curEv?'<b>!</b>Olay':'<b>+</b>Yaş';
 save()}
$('stats').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){tab=t.dataset.t;render()}});
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function toast(t,dl){const el=$('toast');el.innerHTML=esc(t)+chips(dl);el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),2800)}

/* ---------- alt sayfa ---------- */
function sheet(t,list,note,bk){rows=list;back=bk||null;$('shT').textContent=t;$('shBk').classList.toggle('on',!!back);
 $('shB').innerHTML=(note?`<div class="note">${note}</div>`:'')+list.map((r,i)=>r.sec?`<div class="sec">${esc(r.sec)}</div>`:r.html?r.html:`<button class="row" data-i="${i}" ${r.dis||(!r.fn&&!r.f&&!r.r)?'disabled':''}><div><b>${esc(r.t)}</b>${r.s?`<small>${r.s}</small>`:''}</div>${r.e?`<em class="${r.en?'n':''}">${esc(r.e)}</em>`:''}</button>`).join('');
 $('shB').scrollTop=0;$('sheet').classList.add('on');$('dim').classList.add('on')}
function closeSheet(){$('sheet').classList.remove('on');$('dim').classList.remove('on')}
$('shX').onclick=closeSheet;$('dim').onclick=closeSheet;$('shBk').onclick=()=>back&&back();
$('shB').addEventListener('click',e=>{const b=e.target.closest('.row');if(!b||b.disabled)return;const r=rows[+b.dataset.i];if(!r)return;
 DL=[];let out;
 if(r.fn&&!r.f&&!r.r)out=r.fn();else out=runC(r,{});
 if(out!==undefined&&r.k)S.done[r.k]=1;
 if(typeof out==='string'){const dl=DL.slice();L(out,r.c||'',dl);closeSheet();toast(out,dl);after()}
 else if(out===null){closeSheet();after()}});
function after(){if(S.dead)return;if(S.p.hp<=0)return die('Ağır hastalık');render();nextEvent()}
const used=k=>!!S.done[k];
function A(o){const u=o.k&&used(o.k);return{...o,dis:u||o.dis,e:u?'bu yıl yapıldı':o.e}}

/* ---------- görev sayfaları ---------- */
function openTask(){const p=S.p;
 if(p.phase==='bebek')return sheet('Bebek',[{t:'Henüz çok küçüksün',s:'Yaş butonuna bas. 6 yaşında Enderun eğitimi başlar.'}]);
 if(p.phase==='cocuk')return sheet('Enderun',[
  A({k:'ders',t:'Derslerine sıkı çalış',s:'Hat, tarih, fıkıh, Farsça',f:'sm+4 hap-1',r:'Hocalarının önünde diz çöküp sabaha kadar ders çalıştın.'}),
  A({k:'kilic',t:'Kılıç talimi',s:'Kılıç hüneri',f:'hu.kilic+5 hp+1',r:'Lalanla kılıç talimi yaptın.',p:.92,ff:'hp-6',fr:'Talimde elini kestin.'}),
  A({k:'okat',t:'Ok talimi',s:'Okçuluk hüneri',f:'hu.ok+5',r:'Hedefi üç kez tam ortadan vurdun.'}),
  A({k:'binic',t:'Binicilik',s:'Sağlık ve mutluluk',f:'hp+2 hap+3',r:'Seyisbaşıyla Kâğıthane\'ye kadar gittin.'}),
  A({k:'hatc',t:'Hat meşki',s:'Hat hüneri',f:'hu.hat+5',r:'Hocan harflerine "Elif gibi dimdik" dedi.'}),
  A({k:'babaz',t:'Babanın huzuruna çık',s:'Babanın gözüne gir',f:'frel+8',r:'Babanın sorularına parlak cevaplar verdin.',p:'sm',ff:'frel-3',fr:'Babanın huzurunda kekeledin.',dis:!S.father.alive})
 ],'Babanın gözüne girersen 14 yaşında İstanbul\'a yakın bir sancağa gönderilirsin.');
 if(p.phase==='sancak'){const rv=rivals();return sheet(p.sancak+' Sancağı',[
  {sec:'Yönetim'},
  A({k:'adalet',t:'Sancakta adalet dağıt',s:'Destek, karizma',f:'destek+3 ch+1',r:'Kadıyla birlikte şikâyetleri dinledin.'}),
  A({k:'imar',t:'Sancağı imar et',s:'30 akçe · kalıcı destek',f:'akce-30 destek+5',r:'Bir çeşme ve bir köprü yaptırdın.',dis:p.akce<30,e:'30'}),
  A({k:'ziyafet',t:'Beylere ziyafet ver',s:'25 akçe',f:'akce-25 destek+4 hap+2',r:'Beyler sofrandan memnun kalktı.',dis:p.akce<25,e:'25'}),
  {sec:'Taht yolu'},
  A({k:'bahsis',t:'Kapıkulu askerine bahşiş gönder',s:'40 akçe · güçlü destek',f:'akce-40 destek+8',r:'Yeniçeri ağalarına kese kese akçe gönderdin.',dis:p.akce<40,e:'40'}),
  A({k:'ulema',t:'Ulemayla sohbet et',s:'Destek, zekâ',f:'destek+3 sm+1',r:'Müftüyle uzun bir ilmî sohbet ettin.'}),
  A({k:'arz',t:'Babana arz mektubu yaz',s:'Babanın gönlünü kazan',f:'frel+6',r:'Babana hürmet dolu bir mektup gönderdin.',dis:!S.father.alive}),
  A({k:'hafiye',t:'Kardeşlerinin adamlarını kendine çek',s:'30 akçe · rakipler zayıflar',dis:p.akce<30||!rv.length,e:'30',fn:()=>{FX('akce-30 destek+2');const b=rv.sort((a,c)=>c.destek-a.destek)[0];const d=R(3,7);b.destek=Math.max(0,b.destek-d);DL.push([b.name,-d]);return`${b.name}'in adamlarından birkaçını kendi tarafına çektin.`}}),
  A({k:'akin',t:'Uç beylerine akın emri ver',s:'Ganimet ve şöhret · babanı kızdırabilir',f:'akce+35 destek+5 ch+2',r:'Akıncılar ganimetle döndü.',p:.65,ff:'frel-10',fr:'Baban izinsiz akını duydu ve öfkelendi.'})
 ],`Taht desteğin: <b>${p.destek}</b>${rv.length?' · Rakipler: '+rv.map(b=>`${esc(b.name)} <b>${b.destek}</b>`).join(', '):''}`)}
 if(p.phase==='kafes')return sheet('Kafes',[
  A({k:'kfkitap',t:'Kitaplara gömül',s:'Zekâ',f:'sm+3',r:'Kafes\'in loş odasında eski bir tarih kitabını bitirdin.'}),
  A({k:'kfmusiki',t:'Ney üfle',s:'Musiki, mutluluk',f:'hu.musiki+4 hap+2',r:'Ney sesin Kafes\'in duvarlarında yankılandı.'}),
  A({k:'kftesbih',t:'Sabret, tefekkür et',s:'Mutluluk',f:'hap+4',r:'Pencereden Boğaz\'ı seyrederek sabrettin.'}),
  A({k:'kftaraf',t:'Gizlice taraftar topla',s:'Destek artar · yakalanma riski',fn:()=>{if(chance(.1)){die('Kafes\'te idam edildi');return null}FX('destek+5');return'Bir hadım ağa aracılığıyla dışarıya mektuplar gönderdin.'}}),
  A({k:'kfdarbe',t:'Darbe girişiminde bulun',s:'Destek 60+ olmalı',dis:p.destek<60,fn:()=>{S.q.push({id:'darbe'});return null}})
 ],`Kardeşin Sultan ${esc(S.ruler)} hüküm sürüyor. Desteğin: <b>${p.destek}</b>.`);
 const st=S.st,vt=['','Düşük','Orta','Yüksek'][S.vergi];
 sheet('Saltanat',[
  {sec:'Devlet'},
  A({k:'divan',t:'Divan-ı Hümâyun\'u topla',s:'Gündem seç',fn:openDivan}),
  {t:'Vezirler',s:`Sadrazam ${esc(S.of.sadr.name)}`,e:'5 makam',fn:openOffices},
  {t:'Eyaletler',s:`${S.prov.length} eyalet · gelir ${sumW()}`,e:'yönet',fn:openProvs},
  {t:'Dış ilişkiler',s:`${S.nat.filter(n=>n.trib).length} haraçgüzar · ${S.nat.filter(n=>n.ally).length} müttefik`,e:'yönet',fn:openNats},
  {t:'Vergi oranı',s:'Halkı ve hazineyi etkiler',e:vt,fn:openVergi},
  {sec:'Ordu ve donanma'},
  A({k:'sefer',t:'Sefere çık',s:'Hedef seç · hazine −10',dis:st.hz<10,fn:openSefer}),
  A({k:'asker',t:'Asker topla',s:'Ordu artar, halk biraz söylenir',f:'hz-12 ord+10 halk-2',r:'Anadolu\'dan yeni sipahiler yazıldı.',e:'−12',en:1}),
  A({k:'tersane',t:'Tersanede gemi yaptır',s:'Donanma artar',f:'hz-12 don+10',r:'Haliç tersanesinden yeni kadırgalar indi.',e:'−12',en:1}),
  A({k:'bahsis2',t:'Yeniçerilere bahşiş',s:'Sadakat artar',f:'hz-10 yen+12',r:'Ocağa bahşiş dağıtıldı; kazanlar sevinçle vuruldu.',e:'−10',en:1}),
  {sec:'Saray'},
  A({k:'insa',t:'Eser inşa ettir',s:`${S.build.length} eser`,fn:openInsa}),
  A({k:'selamlik',t:'Cuma selamlığına çık',s:'Halk ve ulema',f:'halk+3 ulm+2 ch+1',r:'Selamlık alayında halk yolunu doldurdu.'}),
  A({k:'nedim',t:'Nedimlerinle sohbet meclisi',s:'Mutluluk',f:'hap+5 sm+1',r:'Gece şiir, musiki ve sohbetle geçti.'}),
  {t:'Tahttan feragat et',s:'Bir oğluna tahtı bırak',dis:!S.kids.some(k=>k.alive&&k.sex==='e'&&k.age>=12),fn:openFeragat}
 ],p.age<16?'Henüz genç olduğun için devleti bir naib ile birlikte yönetiyorsun.':'')}
const sub=(fn)=>()=>openTask();
function openDivan(){const f=(t,s,fx,r)=>({t,s,f:fx,r,fn:null,k:'divan'});
 sheet('Divan gündemi',[
  {t:'Adalet divanı',s:'Halkın şikâyetlerini dinle',fn:()=>{S.done.divan=1;S.f.divan++;DL=[];FX('halk+5 sm+1');return'Divanda halkın şikâyetlerini bizzat dinledin.'}},
  {t:'Kanunname hazırlat',s:'Kalıcı düzen · ulema itiraz edebilir',fn:()=>{S.done.divan=1;S.f.divan++;S.f.kanun++;DL=[];FX('halk+3 ulm-'+R(0,4)+' sm+1');return'Nişancıya yeni bir kanunname hazırlattın.'}},
  {t:'Tımar düzenlemesi',s:'Ordu artar',fn:()=>{S.done.divan=1;S.f.divan++;DL=[];FX('ord+6 hz-4');return'Boşalan tımarlar yiğit sipahilere dağıtıldı.'}},
  {t:'Narh belirle',s:'Fiyatları sabitle, halk rahatlar',fn:()=>{S.done.divan=1;S.f.divan++;DL=[];FX('halk+4 hz-3');return'Ekmek ve et fiyatlarına narh kondu.'}},
  {t:'Eyaletleri teftiş ettir',s:'Bütün eyaletlerde huzursuzluk azalır',fn:()=>{S.done.divan=1;S.f.divan++;DL=[];S.prov.forEach(v=>v.u=Math.max(0,v.u-6));FX('hz-5');DL.push(['Huzursuzluk',-6]);return'Müfettişler bütün eyaletleri dolaştı.'}},
  {t:'Şeyhülislâma danış',s:'Ulema desteği',fn:()=>{S.done.divan=1;S.f.divan++;DL=[];FX('ulm+6');return'Şeyhülislâmla devlet işlerini istişare ettin.'}}
 ],'',openTask)}
function openOffices(){sheet('Vezirler',OFF.map(([k,t])=>{const o=S.of[k];return{t:`${t}: ${o.name}`,s:`Sadakat ${o.sad} · Ehliyet ${o.yet}<span class="mini"><i style="width:${o.yet}%;background:var(--tur)"></i></span>`,fn:()=>openOffice(k)}}),'Ehliyetli bir defterdar hazineyi, kaptan donanmayı, ağa ocağı, şeyhülislâm ulemayı besler. Sadrazam seferlerde serdar olur.',openTask)}
function openOffice(k){const o=S.of[k],t=OFF.find(x=>x[0]===k)[1];
 sheet(o.name,[
  A({k:'of'+k+'h',t:'Hil\'at ve hediye ver',s:'Sadakat artar',fn:()=>{DL=[];FX('hz-3');o.sad=cl(o.sad+R(8,14));DL.push([o.name,'+']);return`${o.name}'ya samur kürk giydirdin.`},e:'−3',en:1}),
  {t:'Azlet, yerine birini seç',s:'Üç aday arasından seç',fn:()=>openCands(k)},
  A({k:'of'+k+'i',t:'Siyaseten idam ettir',s:'Malları hazineye geçer · diğer vezirler korkar',fn:()=>{DL=[];S.f.idam++;const g=R(6,16);FX('hz+'+g);OFF.forEach(([x])=>{if(x!==k)S.of[x].sad=cl(S.of[x].sad-6)});if(k==='aga')FX('yen-10');if(k==='seyh')FX('ulm-15');if(has('Merhametli'))FX('hap-10');const nm=o.name;S.of[k]=newOff(k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa');return`${nm} idam edildi; malları müsadere edildi. Yerine ${S.of[k].name} geldi.`}})
 ],`${t} · Sadakat <b>${o.sad}</b> · Ehliyet <b>${o.yet}</b>`,openOffices)}
function openCands(k){const suf=k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa';const cs=[newOff(suf),newOff(suf),newOff(suf)];
 if(S.kids.some(x=>x.wed&&x.alive)&&k==='sadr')cs[0].sad=Math.max(cs[0].sad,80),cs[0].name=cs[0].name.replace(/^\S+/,'Damat');
 sheet('Aday seç',cs.map(c=>({t:c.name,s:`Sadakat ${c.sad} · Ehliyet ${c.yet}`,fn:()=>{const o=S.of[k].name;S.of[k]=c;DL=[];if(k==='aga')FX('yen-3');return`${o} azledildi; yerine ${c.name} atandı.`}})),'',()=>openOffice(k))}
function openProvs(){sheet('Eyaletler',S.prov.map((v,i)=>({t:v.n,s:`Gelir ${v.w} · Huzursuzluk ${v.u}<span class="mini"><i style="width:${v.u}%;background:${v.u>70?'var(--red)':v.u>40?'var(--gold)':'var(--tur)'}"></i></span>`,e:v.u>70?'isyan riski':'',en:1,fn:()=>openProv(i)})),`Toplam gelir <b>${sumW()}</b>. Huzursuzluk 80'i geçerse isyan çıkabilir; ortalama huzursuzluk halk memnuniyetini aşağı çeker.`,openTask)}
function openProv(i){const v=S.prov[i],k='pv'+v.n,d=x=>()=>{S.done[k]=1;DL=[];return x()};
 sheet(v.n,[
  {t:'Beylerbeyini denetle',s:'Huzursuzluk −12',e:'−2',en:1,dis:used(k),fn:d(()=>{v.u=Math.max(0,v.u-12);FX('hz-2');DL.push(['Huzursuzluk',-12]);return`${v.n} beylerbeyi teftiş edildi.`})},
  {t:'Asker yerleştir',s:'Huzursuzluk −20 · ordu −3',dis:used(k),fn:d(()=>{v.u=Math.max(0,v.u-20);FX('ord-3');DL.push(['Huzursuzluk',-20]);return`${v.n} kalelerine asker yerleştirildi.`})},
  {t:'Vergiden muaf tut',s:'Huzursuzluk −25 · gelir −1',dis:used(k)||v.w<=1,fn:d(()=>{v.u=Math.max(0,v.u-25);v.w--;DL.push(['Huzursuzluk',-25],['Gelir',-1]);return`${v.n} bir süre vergiden muaf tutuldu.`})},
  {t:'İmar et (kervansaray, çarşı)',s:'Gelir +1 · huzursuzluk −5',e:'−10',en:1,dis:used(k)||S.st.hz<10,fn:d(()=>{v.w++;v.u=Math.max(0,v.u-5);FX('hz-10');DL.push(['Gelir',1]);return`${v.n}'de kervansaray ve bedesten yaptırıldı.`})}
 ],`Gelir <b>${v.w}</b> · Huzursuzluk <b>${v.u}</b>`,openProvs)}
function openNats(){sheet('Dış ilişkiler',S.nat.map((x,i)=>({t:x.n,s:`${relWord(x.rel)} (${x.rel}) · ${pwWord(x.pw)}${x.trib?' · haraç veriyor':''}${x.ally?' · müttefik':''} · ${x.p.length} eyalet`,e:relWord(x.rel),en:x.rel<-15,fn:()=>openNat(i)})),'Düşman devletler sınırlarına baskın yapabilir. Haraçgüzarlar her yıl hazineye katkı yapar.',openTask)}
function openNat(i){const x=S.nat[i],k='nt'+i;
 sheet(x.n,[
  A({k:k+'e',t:'Elçi gönder',s:'İlişki iyileşir',fn:()=>{DL=[];FX('nrel+'+R(6,12),{n:i});return`${x.n} sarayına elçi gönderdin.`}}),
  A({k:k+'h',t:'Hediye gönder',s:'İlişki çok iyileşir',dis:S.st.hz<6,e:'−6',en:1,fn:()=>{DL=[];FX('hz-6 nrel+15',{n:i});return`${x.n} hükümdarına değerli hediyeler gönderdin.`}}),
  A({k:k+'t',t:'Haraç iste',s:'Ordun çok güçlüyse kabul ederler',dis:!!x.trib,fn:()=>{DL=[];if(S.st.ord+R(0,30)>x.pw+15){x.trib=1;FX('nrel-15 ch+3',{n:i});return`${x.n} haraç ödemeyi kabul etti.`}FX('nrel-20',{n:i});return`${x.n} haraç talebini hakaretle reddetti.`}}),
  A({k:k+'a',t:x.ally?'İttifakı boz':'İttifak teklif et',s:x.ally?'':'İlişki 40+ olmalı',dis:!x.ally&&x.rel<40,fn:()=>{DL=[];if(x.ally){x.ally=0;FX('nrel-25',{n:i});return`${x.n} ile ittifak bozuldu.`}x.ally=1;FX('nrel+10',{n:i});return`${x.n} ile ittifak ahitnamesi imzalandı.`}}),
  {t:'Sefer ilan et',s:x.p.length?`Fethedilebilir: ${x.p.join(', ')}`:'Fethedilecek toprak kalmadı; ganimet seferi',dis:used('sefer')||S.st.hz<10,fn:()=>{S.done.sefer=1;if(x.ally){x.ally=0;x.rel-=40}S.q.push({id:'sefer',d:{n:i}});return null}}
 ],`İlişki <b>${x.rel}</b> · Güç <b>${pwWord(x.pw)}</b>`,openNats)}
function openVergi(){sheet('Vergi oranı',[1,2,3].map(v=>({t:['','Düşük','Orta','Yüksek'][v],s:['','Halk memnun, eyaletler sakin; hazine yavaş dolar','Dengeli','Hazine hızlı dolar; eyaletlerde huzursuzluk artar'][v],e:S.vergi===v?'seçili':'',fn:()=>{S.vergi=v;DL=[];return`Vergi oranı ${['','düşük','orta','yüksek'][v]} olarak belirlendi.`}})),'',openTask)}
function openSefer(){sheet('Sefer hedefi',S.nat.map((x,i)=>({t:x.n,s:`Güç: ${pwWord(x.pw)} · ${x.p.length?x.p.length+' fethedilebilir eyalet':'sadece ganimet'}${x.sea?' · deniz seferi':''}${x.ally?' · müttefikin!':''}`,e:pwWord(x.pw),en:x.pw>=65,fn:()=>{S.done.sefer=1;if(x.ally){x.ally=0;x.rel-=40}S.q.push({id:'sefer',d:{n:i}});return null}})),`Ordu <b>${S.st.ord}</b> · Donanma <b>${S.st.don}</b>`,openTask)}
function openInsa(){const st=S.st;const b=(t,c,fx,s)=>({t:'Sultan '+S.p.name+' '+t,s:`${s} · Hazine −${c}`,e:'−'+c,en:1,dis:st.hz<c,fn:()=>{S.done.insa=1;DL=[];FX('hz-'+c+' '+fx);addBuild(t);return`Sultan ${S.p.name} ${t} inşa edildi.`}});
 sheet('Eser inşa ettir',[
  b('Camii',22,'ulm+10 halk+5','Ulema ve halk'),b('Külliyesi',28,'halk+10 ulm+5 sm+2','Halk, ulema, zekâ'),b('Medresesi',15,'ulm+8 sm+2','Ulema'),
  b('Darüşşifası',15,'halk+7 hp+3','Halk, sağlık'),b('Köprüsü',12,'halk+6','Halk'),b('Tersanesi',20,'don+12','Donanma'),b('Kasrı',18,'hap+10 halk-3','Senin keyfin')
 ],S.build.length?'Eserlerin: '+S.build.slice(-8).map(esc).join(', '):'',openTask)}
function openFeragat(){sheet('Tahttan feragat',S.kids.filter(k=>k.alive&&k.sex==='e'&&k.age>=12).map(k=>({t:'Şehzade '+k.name,s:`${k.age} yaşında · yakınlık ${k.rel}${S.veliaht===k.id?' · veliaht':''}`,fn:()=>{abdicate(k.id);return null}})),'Tahtı bırakırsan bu hayat sona erer ve oyun seçtiğin oğlunla devam eder.',openTask)}

/* ---------- mülk ---------- */
function openAsset(){const p=S.p,pad=p.phase==='padisah';
 const list=[{sec:'Satın al'},...ITEMS.map(it=>{const h=S.own.includes(it.k);return{t:it.t,s:it.s,e:h?'sende':it.c+' akçe',dis:h||p.akce<it.c||p.age<10,fn:()=>{DL=[];FX('akce-'+it.c+' '+it.f);S.own.push(it.k);return`${it.t} edindin.`}}}),
  {sec:'Hayır'},A({k:'sadaka',t:'Fakirlere sadaka dağıt',s:'30 akçe',e:'30',dis:p.akce<30,fn:()=>{DL=[];FX('akce-30 hap+3 '+(pad?'halk+2':'destek+1'));return'İmarethane önünde fakirlere akçe dağıttırdın.'}})];
 if(pad)list.push({sec:'Hazine'},
  A({k:'hz2ak',t:'Devlet hazinesinden keseye aktar',s:'Hazine −10 → 100 akçe · halk duyarsa',dis:S.st.hz<10,fn:()=>{DL=[];FX('hz-10 akce+100');if(chance(.3))FX('halk-3');return'Hazineden kese-i hümâyuna akçe aktarıldı.'}}),
  A({k:'ak2hz',t:'Kesenden hazineye bağışla',s:'100 akçe → Hazine +10',dis:p.akce<100,fn:()=>{DL=[];FX('akce-100 hz+10 halk+1');return'Kendi kesenden devlet hazinesine bağış yaptın.'}}));
 sheet('Mülk',list,`Kese-i hümâyun: <b>${p.akce} akçe</b>.${S.own.length?' Sende: '+S.own.map(k=>ITEMS.find(i=>i.k===k).t).join(', '):''}`)}

/* ---------- ilişkiler ---------- */
function relRole(x){const pad=S.p.phase==='padisah';
 if(x===S.father)return x.alive?(S.p.phase==='padisah'?'Baban · tahtı sana bıraktı':'Baban · Padişah'):'Merhum baban';
 if(x===S.mother)return x.alive?(pad?'Valide Sultan':'Annen'):'Merhum annen';
 if(S.sibs.includes(x))return(x.sex==='e'?'Kardeşin':'Kız kardeşin')+({sultan:' · Padişah',kafes:' · Kafes\'te',surgun:' · Sürgünde',sancak:' · Sancakta'}[x.status]||'');
 if(S.harem.includes(x))return x.gone?'Eski Saray\'da':(x.nikah?'Nikâhlı haseki':'Haseki');
 return(x.sex==='e'?'Şehzade oğlun':'Kızın')+(S.veliaht===x.id?' · veliaht':'')+(x.kafes?' · Kafes\'te':x.sancak?' · '+x.sancak:'')+(x.wed?' · evli':'')}
function openRel(){const g=[['Aile',[S.father,S.mother]],['Kardeşler',S.sibs],['Harem',S.harem.filter(h=>!h.gone)],['Çocuklar',S.kids]];const list=[];
 g.forEach(([t,a])=>{if(!a.length)return;list.push({sec:t});a.forEach(x=>{const ds=x.sex==='e'&&S.sibs.includes(x)&&S.p.phase==='sancak'&&!x.status&&x.age>=14?` · destek ${x.destek}`:'';
  list.push({t:x.name+(x.sex==='k'?(S.harem.includes(x)||x===S.mother?' Hatun':' Sultan'):''),s:`${relRole(x)} · ${x.alive?x.age+' yaşında':'vefat etti'}${ds}${x.alive?`<span class="mini"><i style="width:${x.rel}%;background:${color(x.rel)}"></i></span>`:''}`,dis:!x.alive,fn:()=>openPerson(x)})})});
 sheet('İlişkiler',list)}
function openPerson(x){const p=S.p,pad=p.phase==='padisah',k=a=>x.id+a,isSib=S.sibs.includes(x),isH=S.harem.includes(x),isK=S.kids.includes(x);
 const d=isSib?{k:x.id}:isH?{h:x.id}:isK?(x.sex==='e'?{c:x.id}:{dk:x.id}):{};
 const rk=isSib?'krel':isH?'hrel':isK?(x.sex==='e'?'crel':'drel'):x===S.mother?'mrel':'frel';
 const list=[
  A({k:k('v'),t:'Vakit geçir',fn:()=>{DL=[];FX(`${rk}+${R(4,10)} hap+2`,d);return`${x.name} ile güzel vakit geçirdin.`}}),
  A({k:k('s'),t:'Sohbet et',fn:()=>{DL=[];FX(`${rk}+${R(2,5)} sm+1`,d);return`${x.name} ile ${pick(['Acem şiiri','av hikâyeleri','eski seferler','yıldızlar','satranç','çocukluk anıları'])} üzerine sohbet ettin.`}}),
  A({k:k('h'),t:'Hediye ver',s:'20 akçe',e:'20',dis:p.akce<20,fn:()=>{DL=[];FX(`akce-20 ${rk}+${R(8,14)}`,d);return`${x.name}'e kıymetli bir hediye verdin.`}}),
  A({k:k('t'),t:'Tartış',s:'Karizman yüksekse hak verir',fn:()=>{DL=[];if(chance(prob('ch'))){FX(`ch+2 ${rk}-2`,d);return`${x.name} ile tartıştın; sonunda sana hak verdi.`}FX(`${rk}-8 hap-2`,d);return`${x.name} ile kavga ettiniz.`}})];
 if(isSib&&pad&&x.sex==='e'){
  if(x.status==='kafes')list.push(A({k:k('az'),t:'Kafes\'ten azat et',s:'Sancağa gönder · isyan edebilir',fn:()=>{x.status='sancak';DL=[];FX('krel+20 halk+3',d);return`${x.name} Kafes'ten çıkarılıp sancağa gönderildi.`}}));
  if(x.status==='sancak'||x.status==='surgun'||!x.status)list.push(A({k:k('kf'),t:'Kafes\'e kapat',fn:()=>{x.status='kafes';DL=[];FX('krel-25 ulm+2',d);return`${x.name} Kafes'e kapatıldı.`}}));
  list.push(A({k:k('id'),t:'İdam fermanı ver',s:'Kardeş katli · tahtı güvenceye alır',fn:()=>{x.alive=false;S.f.idam++;DL=[];FX('ulm-3 yen+2 hap-5');if(has('Merhametli'))FX('hap-10');return`${x.name} idam edildi. Saray sessizliğe gömüldü.`}}))}
 if(isH&&!x.nikah)list.push(A({k:k('n'),t:'Nikâh kıy',s:'Haseki çok mutlu olur · annen ve ulema söylenebilir',fn:()=>{x.nikah=1;DL=[];FX('hrel+25 hap+6',d);if(S.mother.alive)FX('mrel-6');if(pad)FX('ulm-2');return`${x.name} Hatun ile nikâhlandın. Saray düğünle çalkalandı.`}}));
 if(isH)list.push({t:'Eski Saray\'a gönder',s:'Haremden ayrılır',fn:()=>{x.gone=1;x.alive=false;DL=[];FX('hap-2');return`${x.name} Hatun Eski Saray'a gönderildi.`}});
 if(isK&&x.alive){
  list.push(A({k:k('e'),t:'Eğitimiyle ilgilen',s:'Zekâsı artar',dis:x.age<5,fn:()=>{x.sm=cl((x.sm||40)+R(3,7));DL=[];FX('crel+3',d);DL.push([x.name+' zekâ','+']);return`${x.name}'in hocalarıyla görüştün.`}}));
  if(x.sex==='e'&&pad&&x.age>=14&&!x.kafes){
   if(!x.sancak)list.push({t:'Sancağa gönder',s:'Tecrübe kazanır, taraftar toplar',fn:()=>{x.sancak=pick(SANCAK);DL=[];FX('crel+8',d);return`Şehzade ${x.name} ${x.sancak} sancağına gönderildi.`}});
   if(S.veliaht!==x.id)list.push({t:'Veliaht ilan et',s:'Öldüğünde tahta o geçer',fn:()=>{S.veliaht=x.id;DL=[];FX('crel+15 yen+2',d);return`Şehzade ${x.name} veliaht ilan edildi.`}});
   list.push(A({k:k('kf'),t:'Kafes\'e kapat',fn:()=>{x.kafes=1;if(S.veliaht===x.id)S.veliaht=null;DL=[];FX('crel-30',d);return`Şehzade ${x.name} Kafes'e kapatıldı.`}}))}
  if(x.sex==='k'&&x.age>=14&&!x.wed)list.push({t:'Evlendir',s:'Damat seç',fn:()=>{S.q.push({id:'kizEvlilik',d:{dk:x.id}});return null}})}
 sheet(x.name,list,`${esc(relRole(x))} · ${x.age} yaşında · Yakınlık <b>${x.rel}</b>`,openRel)}

/* ---------- faaliyet ---------- */
function openAct(){const p=S.p,a=p.age,pad=p.phase==='padisah',kf=p.phase==='kafes';
 if(a<4)return sheet('Faaliyet',[{t:'Bunun için çok küçüksün',s:'Faaliyetler 4 yaşında açılır.'}]);
 const H=(k,t,hk,amin,txt)=>A({k,t,s:HU[hk]+' '+p.hu[hk],dis:a<amin,fn:()=>{DL=[];FX(`hu.${hk}+${R(3,6)} hap+1`);return txt()}});
 const list=[{sec:'Hünerler'},
  H('hkilic','Kılıç talimi','kilic',6,()=>'Kılıç ustasıyla terledin.'),
  H('hok','Okçuluk','ok',6,()=>'Okmeydanı\'nda saatlerce ok attın.'),
  H('hhat','Hüsn-i hat','hat',7,()=>'Kamış kalemle bir besmele yazdın.'),
  A({k:'siir',t:'Şiir yaz',s:'Şiir '+p.hu.siir,dis:a<10,fn:()=>{S.f.siir++;DL=[];FX(`hu.siir+${R(3,6)} hap+2`);return`Bir gazel yazdın: "${pick(BEYIT)}"`}}),
  H('hmusiki','Musiki meşki (ud, ney)','musiki',8,()=>'Bir peşrev meşk ettin.'),
  H('hkuyum','Kuyumculuk','kuyum',12,()=>'Altın bir yüzüğe zümrüt kakmaya çalıştın.'),
  {sec:'Eğlence ve sağlık'},
  A({k:'bahce',t:'Has bahçede gezin',f:'hap+4',r:'Lâle tarhları arasında gezindin.'}),
  A({k:'kitap',t:'Kütüphanede kitap oku',dis:a<6,f:'sm+3',r:'Bir tarih kitabına daldın.'}),
  A({k:'satranc',t:'Satranç oyna',dis:a<8,f:'sm+2 hap+2',r:'Nedimini üç hamlede mat ettin.',p:'sm',ff:'hap-1',fr:'Kaybettin; rövanş istedin.'}),
  A({k:'hamam',t:'Hamama git',dis:a<6,f:'hap+3 hp+1',r:'Kurnaların başında uzun uzun yıkandın.',p:.95,ff:'hp-6',fr:'Mermerde kayıp düştün.'}),
  A({k:'cirit',t:'Cirit oyna',dis:a<10||kf,f:'hp+3 ch+2',r:'Ciritte rakiplerini atından düşürdün.',p:.92,ff:'hp-12',fr:'Cirit başına isabet etti; günlerce yattın.'}),
  A({k:'av',t:'Ava çık',s:'Av yeri seç',dis:a<12||kf,fn:openAv}),
  A({k:'gezi',t:'Gezi',s:'Bursa, Edirne...',dis:a<10||kf,fn:openGezi}),
  A({k:'hekim',t:'Hekimbaşına görün',s:'20 akçe',e:'20',dis:p.akce<20,f:'akce-20 hp+7',r:'Hekimbaşı sana macun ve şerbet verdi.'}),
  A({k:'harem',t:'Harem\'i ziyaret et',dis:a<16||kf,fn:()=>{if(S.harem.filter(h=>h.alive).length<5&&chance(.5)){enq('cariye');return null}DL=[];FX('hap+3');return'Harem\'de musiki meclisine katıldın.'}})];
 if(pad)list.push({sec:'Padişaha mahsus'},A({k:'tebdil',t:'Tebdil-i kıyafet gez',s:'Kılık değiştirip halkın arasına karış',fn:()=>{DL=[];const r=R(1,5);
  if(r===1){FX('halk+6');return'Bir kadının rüşvet aldığını gördün; hemen azlettirdin.'}
  if(r===2){FX('halk+2 sm+2');return'Kahvehanede halkın ekmek fiyatından şikâyet ettiğini duydun.'}
  if(r===3){FX('hap+4');return'Bir bozacıyla sohbet ettin; seni tanımadı.'}
  if(r===4){FX('vsad-5 halk+3');return'Sadrazamın adamlarının esnaftan haraç topladığını gördün.'}
  FX('hp-8');return'Karanlık bir sokakta eşkıyalar seni soymaya kalktı; hafif yaralandın.'}}));
 sheet('Faaliyet',list)}
function openAv(){const go=(t,s,fx,risk,txt)=>({t,s,fn:()=>{S.done.av=1;S.f.av++;DL=[];if(chance(risk*(S.own.includes('at')?.5:1)*(has('Avcı')?.5:1))){FX('hp-'+R(8,16));return'Av sırasında atından düştün.'}FX(fx+(has('Avcı')?' hap+3':'')+(S.own.includes('sahin')?' hap+2':''));return txt()}});
 sheet('Av yeri',[
  go('Kâğıthane','Yakın, güvenli · keklik ve tavşan','hap+4 hp+2',.02,()=>`Kâğıthane'de ${pick(['iki keklik','bir tavşan','bir sülün'])} vurdun.`),
  go('Edirne ormanları','Geyik ve yaban domuzu','hap+7 hp+3 hu.ok+2',.06,()=>`Edirne ormanlarında ${pick(['heybetli bir geyik','bir yaban domuzu'])} avladın.`),
  go('Bursa, Uludağ','Ayı avı · tehlikeli','hap+10 ch+4 hu.ok+3',.14,()=>'Uludağ\'da bir ayı avladın! Hikâyesi dilden dile dolaşıyor.')],'',openAct)}
function openGezi(){const p=S.p,go=(t,s,c,fx,txt)=>({t,s:s+' · '+c+' akçe',e:c+'',dis:p.akce<c,fn:()=>{S.done.gezi=1;DL=[];FX('akce-'+c+' '+fx);return txt}});
 sheet('Gezi',[
  go('Bursa','Ecdat türbeleri ve kaplıcalar',20,'hap+6 hp+3','Bursa\'da ecdadının türbelerini ziyaret edip kaplıcada dinlendin.'),
  go('Edirne Sarayı','Av ve şenlikler',30,'hap+8','Edirne Sarayı\'nda şenliklerle bir yaz geçirdin.'),
  go('Boğaz\'da kayık gezisi','Yalılar ve meltem',10,'hap+5','Kayıkçılar seni Boğaz\'ın ucuna kadar götürdü.'),
  go('Halkın arasında Bayram namazı','Halk ve ulema seni görsün',5,(S.p.phase==='padisah'?'halk+3 ulm+2':'destek+2')+' ch+1','Bayram namazında halk seni alkışladı.')],'',openAct)}

/* ---------- profil ve menü ---------- */
function curLakap(){const ctx={p:S.p,f:S.f,st:S.st,sultan:S.p.phase==='padisah',reign:S.p.reign,eyalet:S.prov.length,kids:S.kids.length,mahlu:S.mahlu};return LAKAP.find(l=>l.f(ctx)).k}
function openProfile(){const p=S.p;
 const tg=p.tr.map(t=>`<div class="tag">${esc(t)}<small>${esc(TR[t])}</small></div>`).join('');
 const sm=[['Yaş',p.age],['Kuşak',S.gen],['Zorluk',DIFF[S.diff][0]],['Saltanat',p.reign+' yıl'],['Eyalet',S.prov.length],['Zafer',S.f.zafer],['Eser',S.build.length],['Çocuk',S.kids.filter(k=>k.alive).length],['İdam',S.f.idam]];
 sheet(title(),[{html:`<div class="sec">Huyların</div><div class="tags">${tg}</div>`},{sec:'Hünerler'},{html:`<div class="bars" style="padding:4px 10px">${Object.keys(HU).map(k=>bar(HU[k],p.hu[k])).join('')}</div>`},{sec:'Kayıtlar'},{html:`<div class="tags">${sm.map(([a,b])=>`<div class="tag">${b}<small>${a}</small></div>`).join('')}</div>`},{t:'Şu anki lakap adayın',s:'Bugün ölsen mezar taşına yazılacak lakap',e:curLakap()}],`${esc(role())} · ${p.born} doğumlu`)}
function openMenu(){sheet('Menü',[
 {t:'Profil',s:'Huylar, hünerler, kayıtlar',fn:openProfile},
 {t:'Lakap koleksiyonu',s:`${Object.keys(ribs).length} / ${LAKAP.length} lakap`,fn:()=>openRibs(openMenu)},
 {t:'Hanedan şeceresi',s:`${S.dyn.length} kayıt · ${S.gen}. kuşak`,fn:openDyn},
 {t:'Nasıl oynanır',fn:openHelp},
 {t:'Yeni hayata başla',s:'Bu hayat silinir',fn:()=>{closeSheet();S=null;try{localStorage.removeItem(SAVE)}catch(e){}showStart()}}])}
function openRibs(bk){sheet('Lakap koleksiyonu',LAKAP.map(l=>({t:l.k,s:l.d,e:ribs[l.k]?ribs[l.k]+'×':'—'})),'Her hayatın sonunda mezar taşına bir lakap yazılır.',bk)}
function openDyn(){sheet('Hanedan şeceresi',S.dyn.length?S.dyn.map(d=>({t:`${d.n} «${d.l}»`,s:`${d.y} · ${d.a} yaşında · ${d.r}`})):[{t:'Henüz kayıt yok',s:'Ölen her hanedan üyesi buraya yazılır.'}],'',openMenu)}
function openHelp(){sheet('Nasıl oynanır',[
 {t:'Yaş butonu',s:'Her basış bir yıl. Altın renge dönerse bekleyen bir olay var.'},
 {t:'Enderun (6–13)',s:'Eğitim al, hüner kazan, babanın gözüne gir. İyi ilişki İstanbul\'a yakın sancak demek.'},
 {t:'Sancak (14+)',s:'Taht desteği topla, rakip kardeşlerini zayıflat. Baban ölünce taht kavgası başlar.'},
 {t:'Saltanat',s:'Hazine, ordu, donanma, halk, yeniçeri ve ulemayı dengede tut. Eyaletleri, vezirleri ve dış ilişkileri yönet.'},
 {t:'Seferler',s:'Hedef seç, komutanı seç, taktiği seç. Zafer eyalet ve ganimet getirir.'},
 {t:'Huylar ve hünerler',s:'Huyun olayları ve sonuçları etkiler. Hünerler bazı olaylarda başarı şansını belirler ve lakap kazandırır.'},
 {t:'Ölüm ve hanedan',s:'Ölünce lakap kazanırsın. Veliahdın ya da başka bir oğlunla hanedanı sürdürebilirsin.'}],'',openMenu)}

/* ---------- olay motoru ---------- */
const EVM={};EVS.forEach(e=>EVM[e[0]]={id:e[0],ph:e[1],a0:e[2],a1:e[3],cat:e[4],t:e[5],o:e[6],x:e[7]||{}});
function tok(k,used){const al=a=>a.filter(x=>x.alive);
 const sel={k:()=>al(S.sibs).filter(b=>b.sex==='e'&&b.status!=='sultan'&&b.status!=='kafes'),kk:()=>al(S.sibs).filter(b=>b.status==='kafes'),h:()=>al(S.harem),
  c:()=>al(S.kids).filter(x=>x.sex==='e'&&x.age>=14&&!x.kafes),cc:()=>al(S.kids),dk:()=>al(S.kids).filter(x=>x.sex==='k'&&x.age>=14&&!x.wed)}[k];
 if(sel){const a=sel();return a.length?pick(a).id:null}
 if(k==='n')return R(0,S.nat.length-1);if(k==='pv')return pick(S.prov).n;if(k==='y')return pick(MN);if(k==='z')return pick(FN);return undefined}
function needToks(e){const s=e.t+JSON.stringify(e.o.map(c=>Array.isArray(c)?[c[0],c[2],c[5]]:[c.l,c.r]));return[...new Set([...s.matchAll(/\{(\w+)\}/g)].map(m=>m[1]))]}
function mkD(e){const d={};for(const k of needToks(e)){const v=tok(k);if(v===null)return null;if(v!==undefined)d[k]=v}return d}
function eligible(e){const p=S.p,ph={bebek:'b',cocuk:'c',sancak:'s',padisah:'p',kafes:'k'}[p.phase];
 if(!(e.ph.includes(ph)||(e.ph==='*'&&ph!=='b')))return false;if(p.age<e.a0||p.age>e.a1)return false;
 if(e.x.once&&S.seen[e.id]!=null)return false;if(S.seen[e.id]!=null&&S.year-S.seen[e.id]<7)return false;
 if(e.x.c&&!e.x.c(S))return false;return true}
function enq(id){const e=EVM[id];const d=mkD(e);if(d){S.q.push({id,d});S.seen[id]=S.year;return true}return false}
function rollEvents(n){const pool=Object.values(EVM).filter(eligible).sort(()=>Math.random()-.5);let c=0;for(const e of pool){if(c>=n)break;if(enq(e.id))c++}}

function nextEvent(){if(!S||curEv||S.dead||!S.q.length){render();return}
 const it=S.q[0];const e=SP[it.id]||EVM[it.id];if(!e){S.q.shift();return nextEvent()}
 curEv=it;const d=it.d||{};
 $('mT').textContent=title();$('mCat').textContent=e.cat||'Olay';
 $('mB').textContent=T(typeof e.t==='function'?e.t(d):e.t,d);
 const ops=(typeof e.o==='function'?e.o(d):e.o).map(norm);
 $('mC').innerHTML=ops.map((o,i)=>{const ok=!o.need||o.need(S);const h=ok?(o.hint||hint(o)):o.nl;return`<button data-o="${i}" ${ok?'':'disabled'}>${esc(T(o.l,d))}${h?`<small>${esc(h)}</small>`:''}</button>`}).join('');
 $('mC').onclick=ev=>{const b=ev.target.closest('[data-o]');if(!b||b.disabled)return;
  const out=runC(ops[+b.dataset.o],d);const dl=DL.slice();S.q.shift();
  if(S.dead){curEv=null;$('modal').classList.remove('on');return}
  if(out)L(out,'e',dl);
  if(!out){$('modal').classList.remove('on');curEv=null;after();return}
  $('mB').innerHTML=esc(out)+chips(dl);$('mC').innerHTML='<button class="p" data-ok>Tamam</button>';
  $('mC').onclick=e2=>{if(!e2.target.closest('[data-ok]'))return;$('modal').classList.remove('on');curEv=null;after()}};
 $('modal').classList.add('on');render()}

const rivals=()=>S.sibs.filter(b=>b.alive&&b.sex==='e'&&b.age>=14&&!b.status);
function power(lead,n){const st=S.st,x=nat(n),p=S.p;
 let base=x.sea?(lead==='k'?st.don:st.ord*.55+st.don*.45):st.ord;
 base+=lead==='p'?8+p.ch*.1+p.hu.kilic*.08+(has('Cesur')?10:0):lead==='v'?S.of.sadr.yet*.15:S.of.kap.yet*.2;
 return base+S.nat.filter(a=>a.ally&&a!==x).length*3}
const SP={
 tahtBos:{cat:'Taht',t:()=>{const r=rivals();return`Baban Sultan ${S.father.name} Han vefat etti. Taht boş!${r.length?` Kardeşlerin ${r.map(b=>b.name).join(', ')} de harekete geçti.`:' Karşında rakip yok.'}`},o:()=>{const r=rivals();
  if(!r.length)return[{l:'Tahta çık',fn:()=>{becomeSultan();return`Kılıç kuşandın. Sultan ${S.p.name} Han olarak tahta çıktın!`}}];
  const go=(l,b,h)=>({l,fn:()=>resolveThrone(b),hint:h});
  return[{l:'Dersaadet\'e at sür',fn:()=>resolveThrone(()=>(NEAR[S.p.sancak]||0)+R(0,15))},{l:'Yeniçerilere cülus bahşişi vaat et',f:'hz-15',fn:()=>resolveThrone(()=>{FX('yen+10 hz-15');return 14})},{l:'Annenin harem desteğini iste',fn:()=>resolveThrone(()=>S.mother.alive?Math.round(S.mother.rel/5)+R(0,6):0)},{l:'Kardeşlerine ortak saltanat teklif et',fn:()=>resolveThrone(()=>S.p.ch>60?R(5,18):R(-5,8))}]}},
 kardesler:{cat:'Taht',t:()=>`Kardeşlerinin akıbetine karar vermelisin: ${S.sibs.filter(b=>b.alive&&b.sex==='e'&&!b.status).map(b=>b.name).join(', ')}.`,o:()=>{const set=(l,st,fx,m)=>({l,fn:()=>{S.sibs.forEach(b=>{if(b.alive&&b.sex==='e'&&!b.status)b.status=st});FX(fx);return m}});return[
  set('Kafes\'e kapat','kafes','ulm+4 halk-2','Kardeşlerin Kafes\'e kapatıldı. Tahtın şimdilik güvende.'),
  set('Sancaklarında bırak','sancak','halk+5','Kardeşlerini affettin. Halk merhametini konuşuyor; ama tehlike geçmedi.'),
  set('Sürgüne gönder','surgun','','Kardeşlerin uzak diyarlara sürüldü.'),
  {l:'Nizam-ı âlem için idam ettir',fn:()=>{let n=0;S.sibs.forEach(b=>{if(b.alive&&b.sex==='e'&&!b.status){b.alive=false;n++}});S.f.idam+=n;FX('yen+5 halk-6 hap-6 ulm-2');if(has('Merhametli'))FX('hap-12');return'Kardeşlerin idam edildi. Taht artık tartışmasız seninki; ama gecelerin uykusuz.'}}]}},
 kaybettin:{cat:'Taht',t:d=>`Kardeşin ${d.r} senden önce davrandı ve tahta çıktı. Akıbetin artık onun elinde.`,o:d=>[
  {l:'Teslim ol',fn:()=>{if(chance(.25)){die('Kardeşi tarafından idam ettirildi');return null}S.p.phase='kafes';S.p.destek=cl(S.p.destek/2);return`Yeni Sultan ${d.r} seni Kafes'e kapattı. Hayattasın.`}},
  {l:'İsyan et',p:'destek',fn:()=>{const b=S.sibs.find(x=>x.name===d.r&&x.status==='sultan');if(S.p.destek+R(0,40)>(b?b.destek:50)+R(10,50)){if(b)b.alive=false;becomeSultan();return'İsyanın başarılı oldu! Kardeşini tahttan indirip tahta çıktın.'}die('Taht kavgasında isyanı bastırıldı');return null}},
  {l:'Yabancı bir hükümdara sığın',fn:()=>{S.p.phase='kafes';S.p.exile=1;FX('hap-8 sm+3');return'Kardeşinin elinden kaçıp yabancı bir sarayda misafir (ve esir) oldun. Bir gün dönmeyi bekliyorsun.'}}]},
 culus:{cat:'Taht',t:()=>'Cülus töreni yapıldı. Yeniçeriler, geleneğe uygun olarak cülus bahşişi bekliyor.',o:()=>[
  ['Cömert davran','hz-15 yen+20','Ocak sevinçle "Padişahım çok yaşa!" diye bağırdı.'],['Az ver','hz-5 yen-5','Yeniçeriler bahşişi az buldu.'],['Hiç verme','yen-20','Kazanlar devrildi! Ocak sana küstü.']]},
 sefer:{cat:'Sefer',t:d=>{const x=nat(d.n);return`${x.n} üzerine sefer hazırlığı tamam. ${x.sea?'Donanma ve ordu':'Ordu'} Üsküdar'da toplandı. Düşman gücü: ${pwWord(x.pw).toLowerCase()}. Kim komuta edecek?`},o:d=>{const go=(l,lead)=>({l,fn:()=>{FX('hz-10');chain({id:'savas',d:{n:d.n,lead}});return null}});
  const o=[go('Bizzat komuta et','p'),go(`Sadrazam ${S.of.sadr.name} serdar olsun`,'v')];if(nat(d.n).sea)o.push(go(`Kaptan-ı Derya ${S.of.kap.name} komuta etsin`,'k'));
  o.push(['Seferden vazgeç','yen-5','Sefer iptal edildi. Yeniçeriler hayal kırıklığında.']);return o}},
 savas:{cat:'Sefer',t:d=>{const x=nat(d.n);return`İki ordu ${x.p.length?pick(x.p):x.n} önlerinde karşı karşıya. ${d.lead==='p'?'Atının üstünde, sancağın altındasın.':'Serdar, emrini bekliyor.'} Nasıl savaşılsın?`},o:d=>{const x=nat(d.n);
  const fight=(mod,kind)=>()=>{const p=S.p;
   if(d.lead==='p'&&chance(.035)){S.f.sehit=1;die('Sefer yolunda şehit düştü');return null}
   const me=power(d.lead,d.n)+mod+R(-15,15),en=x.pw+R(-10,10);
   if(me>en){S.f.zafer++;x.pw=Math.max(20,x.pw-R(5,10));x.rel=Math.max(-100,x.rel-20);let msg;
    if(kind==='akin'){FX(`hz+${R(8,16)} yen+4 ord-${R(1,4)}`);msg=`Akıncılar ${x.n} topraklarını yağmaladı; ganimet büyük.`}
    else{const g=kind==='meydan'?R(1,2):1,won=[];for(let i=0;i<g&&x.p.length;i++){const pn=x.p.splice(R(0,x.p.length-1),1)[0];addProv(pn);won.push(pn)}S.f.fetih+=won.length;
     FX(`hz+${R(4,12)} halk+5 yen+6 ord-${R(3,8)}`+(kind==='kusatma'?' ':''));
     if(won.length)DL.push(['Eyalet',won.length]);msg=won.length?`Zafer! ${won.join(' ve ')} fethedildi.`:`Zafer! ${x.n} ağır bir yenilgi aldı.`}
    if(d.lead==='p')FX('ch+5 hu.kilic+3 hap+5');if(chance(.3)&&!x.trib){x.trib=1;msg+=` ${x.n} barış için haraç ödemeyi kabul etti.`}return msg}
   S.f.yenilgi++;
   if(kind==='akin'){FX(`ord-${R(4,8)} nrel-10`,d);return`Akıncılar pusuya düştü; az kayıpla geri çekildiler.`}
   FX(`ord-${kind==='meydan'?R(12,22):R(8,15)} halk-7 yen-7`);if(d.lead==='p')FX(`hp-${R(0,12)} hap-8`);
   if(kind==='meydan'&&chance(.25)){const l=loseProv();if(l){x.p.push(l);DL.push(['Eyalet',-1]);return`Bozgun! Ordu dağıldı ve ${l} düşmanın eline geçti.`}}
   return`Bozgun! Ordu ${x.n} karşısında ağır kayıp verdi.`};
  return[{l:'Meydan muharebesi',fn:fight(0,'meydan'),hint:'Büyük kazanç, büyük risk'},{l:'Kuşatma ve top ateşi',f:'hz-8',fn:()=>{FX('hz-8');return fight(5,'kusatma')()},need:s=>s.st.hz>=8,nl:'Hazine 8 gerekiyor'},{l:'Akıncılarla yıpratma',fn:fight(12,'akin'),hint:'Güvenli, sadece ganimet'}]}},
 isyanYen:{cat:'İsyan',t:()=>'Yeniçeriler kazan kaldırdı! Atmeydanı\'nda toplanıp saray kapısına yürüyorlar.',o:()=>[
  ['İsteklerini kabul et','hz-20 yen+25 ch-5','İstekleri yerine getirildi. Kazanlar yerine kondu.'],
  {l:'Sipahilerle bastır',p:'ord',fn:()=>{if(S.st.ord+R(0,30)+(has('Zalim')?12:0)>60){FX('yen+10 ord-8');return'İsyan bastırıldı; elebaşları cezalandırıldı.'}if(chance(.6)){FX('ord-15 yen+8 halk-5');return'İsyan kanlı çatışmalarla güçbela bastırıldı.'}S.mahlu=true;die('Yeniçeri isyanında tahttan indirildi');return null}},
  {l:'Sadrazamı feda et',fn:()=>{const o=S.of.sadr.name;S.of.sadr=newOff();FX('yen+15');return`${o} azledilip ocağa teslim edildi. İsyancılar dağıldı.`}}]},
 celali:{cat:'İsyan',t:()=>'Anadolu\'da halk ayaklandı! Celali eşkıyası kasabaları yağmalıyor.',o:()=>[
  {l:'Ordu gönder',fn:()=>{FX('ord-8');if(S.st.ord+(has('Zalim')?10:0)>R(20,70)){FX('halk+8');return'İsyan bastırıldı; Anadolu yeniden sükûnete kavuştu.'}FX('halk-4 eyalet-1');return'Ordu yenildi. Bir eyalet eşkıyanın eline geçti.'}},
  ['Vergileri affet','hz-15 halk+18','Vergiler bir yıl affedildi. Halk yatıştı.'],
  {l:'Elebaşına beylerbeyilik ver',fn:()=>{FX('halk+8 yen-4');return'Eşkıya reisi beylerbeyi oldu; isyan bitti ama ocak bu işi beğenmedi.'}}]},
 eyaletIsyan:{cat:'İsyan',t:d=>`${d.pv} eyaletinde isyan çıktı! Beylerbeyi kaçtı.`,o:d=>{const v=()=>S.prov.find(x=>x.n===d.pv)||{u:0,w:1};return[
  {l:'Ordu gönder',p:'ord',fn:()=>{const x=v();if(S.st.ord+R(0,30)+(has('Zalim')?10:0)>55){x.u=25;FX('ord-5');return`${d.pv} isyanı bastırıldı.`}const i=S.prov.indexOf(x);if(i>3)S.prov.splice(i,1),DL.push(['Eyalet',-1]);FX('ord-10 halk-5');return`Ordu yenildi; ${d.pv} elden çıktı.`}},
  {l:'Taleplerini karşıla',f:'hz-10',fn:()=>{v().u=Math.max(0,v().u-40);FX('hz-10');return`${d.pv} halkının talepleri karşılandı.`}},
  {l:'Vergiden muaf tut',fn:()=>{const x=v();x.u=20;x.w=Math.max(1,x.w-1);DL.push(['Gelir',-1]);return`${d.pv} bir süre vergiden muaf tutuldu.`}}]}},
 baskin:{cat:'Savaş',t:d=>`${nat(d.n).n} ordusu sınırı geçti ve kalelerimizi kuşattı!`,o:d=>{const x=nat(d.n),al=S.nat.filter(a=>a.ally&&a!==x);const o=[
  {l:'Karşı koy',p:'ord',fn:()=>{if(power('v',d.n)+R(-10,15)>x.pw+R(-10,10)){FX('ch+3 ord-5 yen+4');x.pw=Math.max(20,x.pw-5);return'Düşman püskürtüldü!'}FX('ord-10 halk-5');const l=loseProv();if(l){x.p.push(l);DL.push(['Eyalet',-1]);return`Savunma çöktü; ${l} kaybedildi.`}return'Savunma zor durumda kaldı.'}},
  {l:'Barış için haraç öde',f:'hz-15',fn:()=>{FX('hz-15 ch-3 nrel+25',d);return'Barış satın alındı.'}}];
  if(al.length)o.push({l:`Müttefikin ${al[0].n}\'dan yardım iste`,fn:()=>{if(chance(.7)){FX('ord-2');return`${al[0].n} ordusu yetişti; düşman geri çekildi.`}al[0].ally=0;FX('ord-8');return`${al[0].n} sözünü tutmadı! İttifak bozuldu.`}});return o}},
 kafesCikis:{cat:'Taht',t:()=>`Sultan ${S.ruler} öldü ve geride oğul bırakmadı! Ağalar Kafes'in kapısını açtı: Seni tahta çağırıyorlar.`,o:()=>[
  {l:'Tahta çık',fn:()=>{S.sibs.forEach(b=>{if(b.status==='sultan')b.alive=false});becomeSultan();return`Yıllar sonra güneşi gördün. Sultan ${S.p.name} Han olarak tahta çıktın!`}}]},
 darbe:{cat:'Taht',t:()=>`Taraftarların hazır. Bu gece Sultan ${S.ruler}'e karşı harekete geçeceksiniz.`,o:()=>[
  {l:'Harekete geç',p:'destek',fn:()=>{if(chance(.4+S.p.destek/400)){S.sibs.forEach(b=>{if(b.status==='sultan')b.alive=false});becomeSultan();return'Darbe başarılı! Kafes\'ten çıkıp tahta oturdun.'}die('Darbe girişimi sonrası idam edildi');return null}},
  ['Vazgeç','destek-10','Son anda vazgeçtin. Taraftarların dağıldı.']]},
 cariye:{cat:'Harem',t:d=>`Harem'de ${d.z} adında bir cariye dikkatini çekti. Musikiye yatkın ve zeki biri.`,o:d=>[
  {l:'Haseki yap',fn:()=>{addHaseki(d.z);FX('hap+6');if(S.mother.alive&&chance(.3))FX('mrel-6');return`${d.z} Hatun artık hasekin.`}},
  ['İlgilenme','','Bir şey demeden yürüyüp gittin.']]}
};
function enqSpecial(id,d){S.q.push({id,d:d||{}})}
const _enq=enq;
enq=function(id){if(id==='cariye'){S.q.push({id:'cariye',d:{z:pick(FN)}});return true}return _enq(id)};

function resolveThrone(bonusFn){const p=S.p,r=rivals();const bonus=bonusFn();
 const mine=p.destek+p.ch*.25+p.sm*.15+bonus+R(0,25)+(p.age<14?-30:0);
 let best=null,bs=-1;r.forEach(b=>{const s=b.destek+R(0,25)+(b.age>p.age?5:0)+R(0,12);if(s>bs){bs=s;best=b}});
 if(mine>=bs){becomeSultan();chain({id:'kardesler'});return`Taht senin! Sultan ${p.name} Han olarak kılıç kuşandın.`}
 best.status='sultan';S.ruler=best.name;chain({id:'kaybettin',d:{r:best.name}});return`${best.name} İstanbul'a senden önce ulaştı.`}
function becomeSultan(){const p=S.p;p.phase='padisah';p.reign=0;p.exile=0;S.ruler=p.name;if(S.st.hz<20)S.st.hz=30;chain({id:'culus'});tab='devlet'}
function abdicate(id){S.abd=id;S.p.phase='padisah';die('Tahttan feragat etti')}

/* ---------- yıl ---------- */
function economy(){const st=S.st,o=S.of;
 const inc=sumW()*(.12+.08*S.vergi)+S.nat.filter(n=>n.trib).length*3+(o.def.yet>65?2:0),up=st.ord*.1+st.don*.06+6+S.build.length*.15+(has('Cömert')?1:0);
 const before=st.hz;st.hz=Math.max(-60,Math.min(100,Math.round(st.hz+inc-up)));
 let au=0;S.prov.forEach(v=>{v.u=Math.max(0,Math.min(100,v.u+(S.vergi-2)*R(1,3)+R(-3,2)+(st.yen<30?1:0)-(has('Zalim')?1:0)));au+=v.u});au/=S.prov.length;
 const hb=st.halk;st.halk=cl(st.halk+Math.round(((100-au)-st.halk)*.12)+(S.vergi===1?1:S.vergi===3?-2:0)+((has('Cömert')||has('Merhametli'))?1:0)-(has('Zalim')?1:0));
 st.yen=cl(st.yen-R(0,2)+(o.aga.sad>60?1:o.aga.sad<30?-2:0));
 st.ulm=cl(st.ulm+(st.ulm<50?1:st.ulm>65?-1:0)+(o.seyh.sad>60?1:0)+(has('Sofu')?1:0));
 st.don=cl(st.don+(o.kap.yet>70?1:-1));st.ord=cl(st.ord-R(0,2));
 OFF.forEach(([k])=>o[k].sad=cl(o[k].sad-R(0,2)));
 L('Yıllık devlet hesabı','',[['Hazine',st.hz-before],['Halk',st.halk-hb]].filter(x=>x[1]));
 if(st.hz<0){S.f.borc++;FX('yen-4');L('Hazine borçta; yeniçeri ulufeleri gecikti.','b')}
 const hot=S.prov.filter(v=>v.u>80);if(hot.length&&chance(.35))S.q.push({id:'eyaletIsyan',d:{pv:pick(hot).n}});
 S.nat.forEach((x,i)=>{x.rel+=x.rel>0?-1:x.rel<0?1:0;x.pw=Math.max(20,Math.min(95,x.pw+R(-2,3)));
  if(x.trib&&x.rel<-35){x.trib=0;L(`${x.n} haraç ödemeyi kesti.`,'b')}
  if(x.rel<-40&&!x.ally&&chance(.07))S.q.push({id:'baskin',d:{n:i}})})}

function ageUp(){if(!S||S.dead||S.q.length||curEv)return;
 const p=S.p;p.age++;S.year++;S.done={};DL=[];
 [S.father,S.mother,...S.sibs,...S.harem,...S.kids].forEach(x=>{if(x&&x.alive)x.age++});
 block();
 if(p.age>35)p.hp=cl(p.hp-R(0,p.age>60?5:2));if(has('Hastalıklı'))p.hp=cl(p.hp-1);
 p.hap=cl(p.hap+R(-4,3));
 if(S.own.includes('kasir'))p.hap=cl(p.hap+1);if(S.own.includes('kutuphane'))p.sm=cl(p.sm+1);
 if(p.phase==='bebek'&&p.age<=3)L(pick(['İlk adımlarını attın.','Dadın sana ninni söyledi.','Babanın sakalını çektin; herkes güldü.','Bahçede kelebek kovaladın.']));
 if(p.phase==='bebek'&&p.age>=6){p.phase='cocuk';L('Enderun\'da hocalardan ders almaya başladın.','g')}
 if(p.phase==='cocuk'&&p.age>=14&&S.father.alive){p.phase='sancak';const i=Math.max(0,Math.min(7,7-Math.floor((S.father.rel+R(-10,10))/12.5)));p.sancak=SANCAK[i];L(`Baban seni ${p.sancak} sancağına sancakbeyi olarak gönderdi.${NEAR[p.sancak]>9?' İstanbul\'a yakın; büyük avantaj!':''}`,'g')}
 if(p.phase==='sancak')p.akce+=R(15,35)+(S.own.includes('vakif')?5:0);
 if(p.phase==='padisah'){p.akce+=R(40,70);p.reign++;economy()}
 if(p.phase==='kafes'){p.kafes++;p.hap=cl(p.hap-R(1,4));L(p.exile?pick(['Yabancı sarayda bir yıl daha geçti.','Vatan hasreti içini yakıyor.']):pick(['Kafes\'te bir yıl daha geçti.','Pencereden bayram alaylarını seyrettin.','Kafes\'in duvarları seni boğuyor.']))}
 S.sibs.forEach(b=>{if(!b.alive)return;if(b.sex==='e'&&b.age>=14&&!b.status)b.destek=Math.min(100,(b.destek||10)+R(0,4));
  if(chance(.004+(b.age>50?.03:0))){b.alive=false;L(`${b.sex==='e'?'Kardeşin':'Kız kardeşin'} ${b.name} vefat etti.`,'b');p.hap=cl(p.hap-5);
   if(b.status==='sultan'&&p.phase==='kafes'&&chance(.6))S.q.push({id:'kafesCikis'})}});
 if(p.phase==='kafes'&&!S.q.length&&chance(.04+p.destek/1000))S.q.push({id:'kafesCikis'});
 if(S.father.alive&&p.phase==='padisah'&&chance(S.father.age>55?.08:.03)){S.father.alive=false;L(`Baban ${S.father.name} vefat etti.`,'b');p.hap=cl(p.hap-8)}
 if(S.father.alive&&['bebek','cocuk','sancak'].includes(p.phase)){const fa=S.father.age;
  if(chance(fa>44?(fa-40)*.012:.004)){S.father.alive=false;L(`Baban Sultan ${S.father.name} Han vefat etti.`,'b');p.hap=cl(p.hap-10);S.q.push({id:'tahtBos'})}
  else if(fa<56&&chance(.1)){const s=person(chance(.5)?'e':'k',0);s.destek=R(3,8);S.sibs.push(s);L(`Babanın bir ${s.sex==='e'?'oğlu':'kızı'} daha oldu: ${s.name}.`)}}
 if(p.age>=16&&p.age<=66)S.harem.forEach(h=>{if(h.alive&&h.rel>35&&h.age<42&&chance(.18+(h.nikah?.04:0))){const k=person(chance(.5)?'e':'k',0);k.sm=R(20,90);k.mother=h.name;S.kids.push(k);L(`${h.name} Hatun'dan bir ${k.sex==='e'?'oğlun':'kızın'} oldu: ${k.name}.`,'g');p.hap=cl(p.hap+8)}});
 [S.mother,...S.harem,...S.kids].forEach(x=>{if(x.alive&&chance(x.age>55?(x.age-50)*.01:x.age<3?.02:.003)){x.alive=false;L(`${x===S.mother?'Annen '+x.name:x.name} vefat etti.`,'b');p.hap=cl(p.hap-(x===S.mother?15:8));if(S.veliaht===x.id)S.veliaht=null}});
 [S.mother,S.father,...S.sibs,...S.harem,...S.kids].forEach(x=>{if(x.alive)x.rel=cl(x.rel-R(0,3))});
 if(p.phase==='bebek'){if(chance(.4))rollEvents(1)}
 else rollEvents(p.phase==='padisah'?1+(chance(.55)?1:0)+(chance(.2)?1:0):chance(.8)?1:0);
 if(p.phase==='padisah'){const st=S.st;if(st.yen<18&&chance(.75))S.q.unshift({id:'isyanYen'});else if(st.halk<15&&chance(.75))S.q.unshift({id:'celali'});else{if(st.yen<32)L('Ocakta homurtu var; yeniçeriler huzursuz.','b');if(st.halk<28)L('Şehirlerde halk söyleniyor; isyan kokusu var.','b')}}
 if(p.phase==='padisah'&&S.sibs.some(b=>b.alive&&b.sex==='e'&&(b.status==='sancak'||b.status==='surgun'))&&chance(.12)){const b=pick(S.sibs.filter(b=>b.alive&&b.sex==='e'&&(b.status==='sancak'||b.status==='surgun')));S.q.push({id:'kardesIsyan',d:{k:b.id}})}
 const dp=p.hp<=0?1:(p.age>50?((p.age-50)**2)*.0006:0)+(p.hp<20?.08:0)+.002;
 if(chance(dp)){die(p.hp<=0?'Ağır hastalık':p.age>60?pick(['Yaşlılık','Nikris hastalığı','Kalp sektesi']):pick(['Ani bir humma','Zatürre','Kalp sektesi']));return}
 render();nextEvent()}
SP.kardesIsyan={cat:'İsyan',t:d=>`Kardeşin ${sib(d.k).name} ${sib(d.k).status==='surgun'?'sürgünden döndü ve':'sancağında'} asker topluyor. Tahtına göz dikti!`,o:d=>[
 {l:'Ordu gönder',p:'ord',fn:()=>{const b=sib(d.k);FX('hz-6');if(S.st.ord+R(0,40)>60){b.status='kafes';FX('ord-4');return`${b.name}'in ordusu dağıtıldı; kendisi Kafes'e kapatıldı.`}FX('ord-12 halk-6 eyalet-1');return`${b.name} ordunu yendi ve bir eyaleti ele geçirdi!`}},
 ['Barış teklif et','hz-10 krel+15','Kardeşine hil\'at ve akçe gönderdin. Şimdilik sustu.'],
 {l:'Suikastçı gönder',fn:()=>{const b=sib(d.k);if(chance(.55)){b.alive=false;S.f.idam++;FX('hap-5');return`${b.name} esrarengiz bir şekilde öldü. Kimse bir şey soramadı.`}FX('halk-8 ulm-6');return'Suikast başarısız oldu; herkes kimin gönderdiğini biliyor.'}}]};

/* ---------- ölüm ---------- */
function die(cause){if(S.dead)return;const p=S.p;S.dead=true;S.q=[];curEv=null;$('modal').classList.remove('on');closeSheet();
 const sultan=S.ruler===p.name&&p.phase==='padisah';
 const ctx={p,f:S.f,st:S.st,sultan,reign:p.reign,eyalet:S.prov.length,kids:S.kids.length,mahlu:S.mahlu};
 const lk=LAKAP.find(l=>l.f(ctx)).k;ribs[lk]=(ribs[lk]||0)+1;try{localStorage.setItem('hunkar.lakap',JSON.stringify(ribs))}catch(e){}
 S.dyn.push({n:(sultan?'Sultan ':'Şehzade ')+p.name,l:lk,y:`${p.born}–${S.year}`,a:p.age,r:sultan?`${p.reign} yıl saltanat`:cause});
 L(`${p.age} yaşında ${cause==='Tahttan feragat etti'?'tahttan feragat ettin':'vefat ettin. Sebep: '+cause}.`,'b');
 S.tomb={lk,cause,sultan};render();showTomb()}
function showTomb(){const p=S.p,t=S.tomb;
 let heirs=t.sultan?S.kids.filter(k=>k.alive&&k.sex==='e'&&!k.kafes):[];if(S.abd)heirs=heirs.filter(k=>k.id===S.abd);
 heirs.sort((a,b)=>(b.id===S.veliaht)-(a.id===S.veliaht)||b.age-a.age);
 const ep=t.sultan?`${p.reign} yıl hüküm sürdü${S.f.zafer?`, ${S.f.zafer} zafer kazandı`:''}${S.build.length?`, ${S.build.length} eser bıraktı`:''}.`:'Tahtı göremeden göçtü.';
 const sm=[['Yaş',p.age],['Saltanat',p.reign],['Eyalet',S.prov.length],['Zafer',S.f.zafer],['Eser',S.build.length],['Çocuk',S.kids.length]];
 $('tomb').innerHTML=`<div class="stone"><h2>${esc(t.sultan?'Sultan '+p.name+' Han':'Şehzade '+p.name)}</h2><div class="rib">${esc(t.lk)}</div><p>${p.born} – ${S.year}</p><p>${esc(t.cause)}</p><p class="ep">${esc(ep)}</p><div class="sum">${sm.map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('')}</div></div>
 <div class="kids">${heirs.length?'<p style="margin:18px 0 0;opacity:.85">Hanedanı hangi oğlunla sürdüreceksin?</p>'+heirs.map(k=>`<button class="btn r" data-h="${k.id}">Şehzade ${esc(k.name)} (${k.age})${k.id===S.veliaht?' · veliaht':''}</button>`).join(''):''}
 <button class="btn" id="tbNew">Hanedanda yeni bir şehzade olarak doğ</button>
 <button class="btn o" id="tbReset">Hanedanı baştan kur</button></div>`;
 $('tomb').classList.add('on');$('tomb').scrollTop=0;
 $('tomb').onclick=e=>{const h=e.target.closest('[data-h]');if(h)return heir(h.dataset.h);
  if(e.target.id==='tbNew'){newLife({gen:S.gen+1,dyn:S.dyn,year:S.year,st:S.st,prov:S.prov,nat:S.nat,of:S.of,build:S.build,diff:S.diff,ruler:t.sultan?null:S.ruler});begin()}
  if(e.target.id==='tbReset'){newLife(null,{df:S.diff});begin()}}}
function heir(id){const k=S.kids.find(x=>x.id===id),old=S;const mom=old.harem.find(h=>h.name===k.mother);
 newLife({gen:old.gen+1,dyn:old.dyn,year:old.year,st:old.st,prov:old.prov,nat:old.nat,of:old.of,build:old.build,diff:old.diff,ruler:old.p.name});
 const p=S.p;p.name=k.name;p.age=k.age;p.born=old.year-k.age;p.sm=cl(k.sm||R(30,80));p.hp=R(65,95);p.akce=R(50,120);
 if(k.sancak)p.sancak=k.sancak;
 S.father={id:'f',name:old.p.name,age:old.p.age,alive:old.abd===id,rel:k.rel,sex:'e'};
 S.mother=mom&&mom.alive?{...mom,id:'m',rel:R(70,95)}:{id:'m',name:k.mother||pick(FN),age:k.age+R(17,25),alive:true,rel:R(70,90),sex:'k'};
 S.sibs=old.kids.filter(x=>x.id!==id).map(x=>({...x,status:x.kafes?'kafes':x.sex==='e'&&x.alive&&x.age>=14?'':x.status,destek:R(10,30)}));
 S.log=[];lastLen=0;block();
 L(old.abd===id?`Baban Sultan ${old.p.name} Han tahtı sana bıraktı. ${p.age} yaşında padişahsın.`:`Baban Sultan ${old.p.name} Han'ın vefatıyla ${p.age} yaşında hanedanın başına geçtin.`,'g');
 L(`Huyun: ${p.tr[0]}. ${TR[p.tr[0]]}.`);
 becomeSultan();if(S.sibs.some(b=>b.alive&&b.sex==='e'&&!b.status&&b.age>=14))S.q.push({id:'kardesler'});
 begin()}

/* ---------- başlangıç ---------- */
function begin(){$('start').classList.remove('on');$('tomb').classList.remove('on');curEv=null;lastLen=0;render();nextEvent()}
function showStart(){let h=false;try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');h=!!(s&&s.v===2&&s.p&&!s.dead)}catch(e){}
 $('contBtn').style.display=h?'':'none';
 $('trPick').innerHTML=['Rastgele',...STARTTR].map(t=>`<button data-tr="${t}" class="${t===pickTr?'on':''}">${t}<small>${t==='Rastgele'?'Kader seçsin':esc(TR[t])}</small></button>`).join('');
 $('dfPick').innerHTML=Object.keys(DIFF).map(k=>`<button data-df="${k}" class="${k===pickDf?'on':''}">${DIFF[k][0]}<small>${DIFF[k][2]}</small></button>`).join('');
 $('start').classList.add('on')}
$('trPick').onclick=e=>{const b=e.target.closest('[data-tr]');if(b){pickTr=b.dataset.tr;showStart()}};
$('dfPick').onclick=e=>{const b=e.target.closest('[data-df]');if(b){pickDf=b.dataset.df;showStart()}};
$('newBtn').onclick=()=>{newLife(null,{nm:$('nmIn').value,tr:pickTr,df:pickDf});begin()};
$('contBtn').onclick=()=>{try{S=JSON.parse(localStorage.getItem(SAVE))}catch(e){S=null}if(S)begin()};
$('ribBtn').onclick=()=>{if(!S){newLife(null)}openRibs()};
$('bAge').onclick=()=>{if(!S||S.dead)return;if(S.q.length||curEv){nextEvent();return}ageUp()};
$('bTask').onclick=()=>S&&!S.dead&&openTask();
$('bAsset').onclick=()=>S&&!S.dead&&openAsset();
$('bRel').onclick=()=>S&&!S.dead&&openRel();
$('bAct').onclick=()=>S&&!S.dead&&openAct();
$('av').onclick=$('whoBtn').onclick=()=>S&&!S.dead&&openProfile();
$('menuBtn').onclick=()=>S&&openMenu();
addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet()});
function start(d){if(d&&d.v===2&&d.p)S=d;
 if(S&&!S.dead){begin()}else if(S&&S.dead&&S.tomb){render();showTomb()}else{S=null;showStart()}}
window.claude?.hot?.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);
window.__H={ageUp,get S(){return S},set S(v){S=v},die,EVM};
