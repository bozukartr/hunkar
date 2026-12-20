/* render.js — üst çubuk, günlük, stat paneli, avatarlar, toast */
let tab='kisi',lastLen=0;
function block(){S.log.push({a:S.p.age,y:S.year,l:[]});if(S.log.length>120)S.log.shift()}
function L(t,c,dl){S.log[S.log.length-1].l.push([t,c||'',dl&&dl.length?dl:0])}
function face(o){/* o: {sex,age,ph,bg} */
 const f=o.sex==='k',age=o.age||20,ph=o.ph||'';
 const skin=o.skin||'#e8b98f',bg=o.bg||'#e9edf7';
 const hat=f?`<path d="M14 36c0-14 8-22 18-22s18 8 18 22v18H14z" fill="${o.veil||'#c4302b'}" opacity=".9"/>`:
  `<ellipse cx="32" cy="${age<14?30:28}" rx="${age<6?12:age<14?15:17}" ry="${age<6?8:age<14?10:12}" fill="${ph==='padisah'?'#fff':ph==='kafes'?'#9aa3c4':o.turban||'#f3e7c7'}" stroke="#c9b48a" stroke-width="1.4"/>`;
 const beard=!f&&age>=18?`<path d="M21 47c3 ${age>40?12:8} 19 ${age>40?12:8} 22 0-4 3-18 3-22 0z" fill="${age>55?'#d8d8d8':'#3b2a20'}"/>`:'';
 const crest=ph==='padisah'?'<path d="M32 9c3 4 2 8 0 12-2-4-3-8 0-12z" fill="#c4302b"/><circle cx="32" cy="22" r="2.6" fill="#d9a521"/>':ph==='sancak'?'<circle cx="32" cy="22" r="2" fill="#13958f"/>':'';
 return`<svg viewBox="0 0 64 64" width="100%" height="100%"><rect width="64" height="64" fill="${bg}"/>${f?hat:''}<circle cx="32" cy="42" r="13" fill="${skin}"/>${beard}<circle cx="27" cy="41" r="1.6" fill="#222"/><circle cx="37" cy="41" r="1.6" fill="#222"/>${f?'':hat}${crest}</svg>`}
function avatar(){const p=S.p;return face({sex:'e',age:p.age,ph:p.phase,bg:p.phase==='padisah'?'#13958f':p.phase==='kafes'?'#59607a':p.phase==='surgun'?'#7a5a3a':'#e9edf7'})}
function pav(x){return face({sex:x.sex,age:x.age,bg:x.alive===false?'#bbb':x.rel>=60?'#d9f2ef':x.rel<30?'#f6dcdb':'#e9edf7',veil:['#c4302b','#1b3f9a','#13958f','#7b3fa0'][(x.id||'a').charCodeAt(0)%4],turban:x.role==='hoca'?'#fff':x.role==='bey'?'#d9a521':'#f3e7c7',ph:x.status==='sultan'?'padisah':''})}
function render(){if(!S)return;const p=S.p;
 $('av').innerHTML=avatar();$('nm').textContent=title();
 $('sub').textContent=`${p.age} yaşında · ${role()} · ${S.year}`;
 const ak=$('ak');if(ak.textContent!==String(p.akce)){ak.textContent=p.akce;ak.classList.remove('bump');void ak.offsetWidth;ak.classList.add('bump')}
 $('taskLbl').textContent={bebek:'Bebek',cocuk:'Enderun',sancak:'Sancak',padisah:'Saltanat',kafes:'Kafes',surgun:'Sürgün'}[p.phase];
 const pad=p.phase==='padisah';if(!pad&&tab==='devlet')tab='kisi';
 let h=`<div class="tabs" role="tablist"><button data-t="kisi" class="${tab==='kisi'?'on':''}">Şahsî</button><button data-t="huner" class="${tab==='huner'?'on':''}">Hüner</button>${pad?`<button data-t="devlet" class="${tab==='devlet'?'on':''}">Devlet</button>`:''}</div>`;
 if(tab==='kisi')h+=`<div class="bars">${bar('Sağlık',p.hp)}${bar('Mutluluk',p.hap)}${bar('Zekâ',p.sm)}${bar('Karizma',p.ch)}${bar('İtibar',p.itb)}${p.phase==='sancak'||p.phase==='kafes'||p.phase==='surgun'?bar('Taht desteği',p.destek):p.phase==='cocuk'?bar('Enderun notu',p.not):''}</div>`;
 else if(tab==='huner')h+=`<div class="bars">${Object.keys(HU).map(k=>bar(HU[k],p.hu[k])).join('')}</div>`;
 else{const s=S.st;h+=`<div class="bars">${bar('Hazine',s.hz,1)}${bar('Ordu',s.ord)}${bar('Donanma',s.don)}${bar('Halk',s.halk)}${bar('Yeniçeri',s.yen)}${bar('Ulema',s.ulm)}</div>`}
 $('stats').innerHTML=h;
 const lg=$('log'),isNew=S.log.length!==lastLen;lastLen=S.log.length;
 lg.innerHTML=S.log.slice(-40).map((b,i,a)=>`<div class="yr${isNew&&i===a.length-1?' new':''}"><h3>${b.a===0?'Doğum':b.a+' yaşında'}<small>${b.y}</small></h3>${b.l.map(x=>`<p class="${x[1]}">${esc(x[0])}${x[2]?chips(x[2]):''}</p>`).join('')}</div>`).join('');
 lg.scrollTop=lg.scrollHeight;
 const ab=$('bAge'),pend=S.q.length>0&&!curEv;ab.disabled=S.dead;ab.classList.toggle('pend',pend);
 $('ageLbl').innerHTML=pend?'<b>!</b>Olay':'<b>+</b>Yaş';
 save()}
$('stats').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){tap();tab=t.dataset.t;render()}});
function toast(t,dl){const el=$('toast');el.innerHTML=esc(t)+chips(dl);el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),2900)}
