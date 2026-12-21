/* app.js — native benzeri ekran yığını, liste hücreleri, dokunma geri bildirimi, kenardan kaydırma */
const UI={stack:[]};
let AC=null;
function tap(strong){
 if(SET.vib)try{if(navigator.vibrate)navigator.vibrate(strong?18:7);else iosTick()}catch(e){}
 if(SET.ses)try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),g=AC.createGain();o.type='sine';o.frequency.value=strong?520:880;g.gain.setValueAtTime(.035,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+(strong?.12:.05));o.connect(g).connect(AC.destination);o.start();o.stop(AC.currentTime+.13)}catch(e){}}
const topScr=()=>UI.stack[UI.stack.length-1];
function push(build){tap();const el=document.createElement('section');el.className='scr';const e={build,el};
 const prev=topScr();UI.stack.push(e);$('stack').appendChild(el);drawScr(e);
 requestAnimationFrame(()=>requestAnimationFrame(()=>{el.classList.add('in');if(prev)prev.el.classList.add('under')}))}
function drawScr(e){if(e.cleanup)e.cleanup();const c=e.build(e);e.c=c;
 e.el.innerHTML=`<header class="nb"><button class="bk" data-bk aria-label="Geri"><svg viewBox="0 0 12 20" width="12" height="20"><path d="M10 2 2 10l8 8" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>${UI.stack.length>1?'Geri':'Kapat'}</button><h2>${esc(c.t)}</h2><span class="nbr">${c.right?esc(c.right):''}</span></header><div class="sbody">${c.segs?`<div class="sseg" role="tablist">${c.segs.map(([k,l])=>`<button data-seg="${k}" class="${(e.seg||c.segs[0][0])===k?'on':''}">${esc(l)}</button>`).join('')}</div>`:''}${c.hero||''}${c.note?`<p class="snote">${c.note}</p>`:''}${cells(c.items)}</div>`;e.cleanup=c.mount?.(e.el)}
function refresh(){const e=topScr();if(!e)return;const b=e.el.querySelector('.sbody'),y=b?b.scrollTop:0;drawScr(e);const b2=e.el.querySelector('.sbody');if(b2)b2.scrollTop=y}
function pop(){const e=UI.stack.pop();if(!e)return;if(e.cleanup)e.cleanup();tap();e.el.classList.remove('in');e.el.classList.add('out');setTimeout(()=>e.el.remove(),340);const t=topScr();if(t){t.el.classList.remove('under');refresh()}}
function closeAll(){while(UI.stack.length){const e=UI.stack.pop();if(e.cleanup)e.cleanup();e.el.classList.remove('in');e.el.classList.add('out');const el=e.el;setTimeout(()=>el.remove(),340)}}
function cells(items){let h='',open=false;
 const close=()=>{if(open){h+='</div>';open=false}};
 (items||[]).forEach((r,i)=>{
  if(r.sec!=null){close();h+=`<h3 class="gh">${esc(r.sec)}</h3>`;return}
  if(r.html){close();h+=r.html;return}
  if(!open){h+=r.vitrin?'<div class="vitrin">':'<div class="gl">';open=true}
  const picture=simge(r.resim||eylemSimge[r.k]);
  const act=!!(r.fn||r.f||r.r||r.go||r.amt),dis=act&&r.dis;
  h+=`<button class="cell${r.urun?' urun':''}${act?'':' info'}${dis?' dis':''}" data-i="${i}" ${dis||!act?'aria-disabled="true"':''}>${r.vitrin?`<span class="grup-resim">${r.vitrin.map(simge).join('')}</span>`:r.av?`<span class="cav">${r.av}</span>`:picture|| (r.ic?`<span class="cic" style="background:${r.icc||'var(--cob)'}">${motif(r.ic)||esc(r.ic)}</span>`:'')}<span class="ct"><b>${esc(r.t)}${r.nb&&naibli()&&!dis?'<span class="nbt">Naib onayı</span>':''}</b>${r.s?`<small>${r.s}</small>`:''}</span>${r.e!=null&&r.e!==''?`<em class="${r.en?'n':''}">${esc(r.e)}</em>`:''}${r.go?'<i class="chev"></i>':''}</button>`});
 close();return h}
function runItem(r){if(!r||r.dis)return;
 if(r.nb&&!naibKapi(r))return;
 if(r.amt){miktarAc(r);return}
 if(r.go){push(r.go);return}
 if(!(r.fn||r.f||r.r))return;
 tap();DL=[];let out;
 if(r.fn&&!r.f&&!r.r)out=r.fn();else out=runC(r,r.d||{});
 if(out!==undefined&&r.k)S.done[r.k]=1;
 if(typeof out==='string'){const dl=DL.slice();L(out,'',dl,r.resim||eylemSimge[r.k]||r.gunlukResmi);toast(out,dl)}
 if(out!==undefined)afterAct()}
function afterAct(){if(!S||S.dead)return;if(S.p.hp<=0)return die('Ağır hastalık');hedefCheck();render();if(S.q.length){closeAll();nextEvent()}else refresh()}
$('stack').addEventListener('click',e=>{if(e.target.closest('[data-bk]')){pop();return}
 const sg=e.target.closest('[data-seg]');if(sg){const t=topScr();if(t&&t.el.contains(sg)){tap();t.seg=sg.dataset.seg;drawScr(t);const b=t.el.querySelector('.sbody');if(b)b.scrollTop=0}return}
 const c=e.target.closest('.cell');if(!c)return;const scr=c.closest('.scr');const en=UI.stack.find(x=>x.el===scr);if(!en||en!==topScr())return;runItem(en.c.items[+c.dataset.i])});
/* kenardan kaydırarak geri */
(()=>{let x0=null,y0=0,el=null;
 $('stack').addEventListener('touchstart',e=>{const t=e.touches[0];if(!e.target.closest('.atlas-view')&&t.clientX<28&&UI.stack.length){x0=t.clientX;y0=t.clientY;el=topScr().el;el.style.transition='none'}},{passive:true});
 $('stack').addEventListener('touchmove',e=>{if(x0==null)return;const dx=e.touches[0].clientX-x0;if(dx>0)el.style.transform=`translateX(${dx}px)`},{passive:true});
 $('stack').addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0;el.style.transition='';el.style.transform='';x0=null;if(dx>90)pop()},{passive:true})})();
const A=o=>{const u=o.k&&S.done[o.k];return{...o,dis:u||o.dis,e:u?'bu yıl yapıldı':o.e}};
function bar(l,v,neg,d,txt){const w=Math.max(0,Math.min(100,v)),up=typeof d==='string'?d[0]!=='−':d>0;return`<div class="st"><span>${motif(statIcons[l])}${l}</span><b style="color:${color(v)}">${d?`<sup class="${up?'up':'dn'}">${up?'▲':'▼'}${typeof d==='string'?d.slice(1):Math.abs(d)}</sup>`:''}${txt||(neg&&v<0?'Borç '+(-v):v)}</b><i><em style="width:${w}%;background:${color(v)}"></em></i></div>`}
function color(v){return v<25?'var(--red)':v<55?'var(--gold)':'var(--tur)'}
function mini(v,c){return`<span class="mini"><i style="width:${Math.max(0,Math.min(100,v))}%;background:${c||color(v)}"></i></span>`}
