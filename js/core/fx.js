/* fx.js — efekt dili, metin belirteçleri, şans ve seçenek çalıştırma
 Efekt dizgisi: "sm+3 hap-2 hz-10 hu.ok+4 krel+5 tr:Cesur"
 Hedefler: kişisel statlar, devlet statları, hünerler, ilişkiler, eyalet sayısı, huy ekleme */
let DL=[];
function addTrait(t){if(!has(t)&&S.p.tr.length<5){S.p.tr.push(t);DL.push(['Huy: '+t,'+'])}}
function FX(str,d){if(!str)return;d=d||{};const p=S.p,st=S.st;
 for(const tk of String(str).split(/\s+/)){if(!tk)continue;
  if(tk.startsWith('tr:')){addTrait(tk.slice(3));continue}
  const m=tk.match(/^([a-z.]+)([+-]\d*\.?\d+)$/);if(!m)continue;let k=m[1],v=+m[2];
  if(v<0&&!['hz','akce','eyalet','huz','pvu','pvw'].includes(k))v=Math.round(v*DIFF[S.diff][1]);
  if(v>0){if(k==='sm'&&has('Âlim'))v++;if((k==='hu.siir'||k==='hu.musiki')&&has('Şair'))v+=2;if(k==='destek'&&has('Hırslı'))v++;if(k==='halk'&&(has('Cömert')||has('Merhametli')))v++;if(k==='ulm'&&has('Sofu'))v++}
  if(v===0)continue;let lb=K[k];
  if(['hp','hap','sm','ch','destek','itb','not'].includes(k))p[k]=cl((p[k]||0)+v);
  else if(k==='akce'){const a=Math.max(-p.akce,kA(v));p.akce+=a;if(a)DL.push(['Kese',(a>0?'+':'−')+fA(Math.abs(a),1)]);continue}
  else if(k==='hz'){const b0=st.ha;st.hz=st.hz+v;const a=st.ha-b0;if(a)DL.push(['Hazine',(a>0?'+':'−')+fA(Math.abs(a),1)]);continue}
  else if(k==='huz'){S.prov.forEach(x=>x.u=Math.max(0,Math.min(100,x.u+v)));lb='Huzursuzluk'}
  else if(k==='pvu'||k==='pvw'){const x=S.prov[d.pvIndex]?.n===d.pv&&d.pv!=null?S.prov[d.pvIndex]:S.prov.find(y=>y.n===d.pv);if(!x)continue;if(k==='pvu')x.u=Math.max(0,Math.min(100,x.u+v));else x.w=Math.max(1,x.w+v);lb=x.n+(k==='pvu'?' huzursuzluk':' geliri')}
  else if(k in st)st[k]=cl(st[k]+v);
  else if(k.startsWith('hu.')){const h=k.slice(3);p.hu[h]=cl(p.hu[h]+v);lb=HU[h]}
  else if(k==='frel'){if(!S.father.alive)continue;S.father.rel=cl(S.father.rel+v)}
  else if(k==='mrel'){if(!S.mother.alive)continue;S.mother.rel=cl(S.mother.rel+v)}
  else if(k==='krel'){const x=sib(d.k||d.kk);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='hrel'){const x=hrm(d.h);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='crel'||k==='drel'){const x=kid(k==='crel'?(d.c||d.cc):d.dk);x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='xrel'){const x=byId(d.x);if(!x)continue;x.rel=cl(x.rel+v);lb=x.name}
  else if(k==='nrel'){const x=nat(d.n);x.rel=Math.max(-100,Math.min(100,x.rel+v));lb=x.n}
  else if(k==='vsad')S.of.sadr.sad=cl(S.of.sadr.sad+v);
  else if(k==='vyet')S.of.sadr.yet=cl(S.of.sadr.yet+v);
  else if(k==='eyalet'){for(let i=0;i<Math.abs(v);i++)v>0?addProv():loseProv()}
  else continue;
  DL.push([lb||k,v])}}
function chips(dl){return dl&&dl.length?`<div class="chips">${dl.map(([l,v],i)=>`<span style="--i:${i}" class="chip${(typeof v==='number'&&v<0)||(typeof v==='string'&&v[0]==='−')?' n':''}">${esc(l)} ${v==='+'?'':typeof v==='string'?v:v>0?'+'+v:'−'+Math.abs(v)}</span>`).join('')}</div>`:''}
function T(str,d){if(str==null)return str;d=d||{};
 return String(str).replace(/\{(\w+)\}/g,(m,k)=>{
  if(k==='k'||k==='kk')return sib(d[k]).name;if(k==='h')return hrm(d.h).name;
  if(k==='c'||k==='cc'||k==='dk')return kid(d[k]).name;if(k==='n')return nat(d.n).n;
  if(k==='x'){const x=byId(d.x);return x?x.name:'?'}
  if(k==='pv')return d.pv;if(k==='y'||k==='z'||k==='it'||k==='w')return d[k];if(k==='v')return S.of.sadr.name;
  if(k==='m')return S.mother.name;if(k==='f')return S.father.name;if(k==='r')return S.ruler;
  if(k==='s')return S.p.sancak;if(k==='pay')return pay();if(k==='payL')return payL();if(k==='atm')return atm();if(k==='atmL')return atmL();if(k==='edu')return edu();if(k==='eduL')return eduL();if(k==='eduAbl')return eduAbl();if(k==='EduL')return cap1(eduL());if(k==='EduAbl')return cap1(eduAbl());if(k==='me')return S.p.name;if(k==='hoca')return d.hoca||pick(HOCA);return m})}
function statVal(k){if(k.startsWith('hu.'))return S.p.hu[k.slice(3)];if(k in S.p)return S.p[k];if(k in S.st)return S.st[k];return 50}
function prob(p){return typeof p==='number'?p:.15+.75*statVal(p)/100}
function hint(c){const h=[];
 String(c.f||'').split(/\s+/).forEach(t=>{const m=t.match(/^(hz|akce)-(\d*\.?\d+)$/);if(m)h.push(m[1]==='hz'?`Hazine −${fA(m[2]*birim(),1)}`:`Kese −${fA(kA(+m[2]),1)}`)});
 if(c.p!=null)h.push(typeof c.p==='number'?(c.p<.7?'Riskli':'Küçük risk'):`${c.p.startsWith('hu.')?HU[c.p.slice(3)]:K[c.p]||c.p} belirler`);
 return h.join(' · ')}
function norm(c){return Array.isArray(c)?{l:c[0],f:c[1],r:c[2],p:c[3],ff:c[4],fr:c[5]}:c}
function runC(c,d){DL=[];let t;
 if(c.fn)t=c.fn(d);else{const ok=c.p==null||chance(prob(c.p));FX(ok?c.f:c.ff,d);t=ok?c.r:c.fr}
 return t==null?t:T(t,d)}
