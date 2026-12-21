/* render.js — üst çubuk, günlük, stat paneli, avatarlar, toast */
let tab='kisi',lastLen=0;
function snap(){const p=S.p,t=S.st;return{hp:p.hp,hap:p.hap,sm:p.sm,ch:p.ch,itb:p.itb,destek:p.destek,not:p.not,hz:t.hz,ha:t.ha,ord:t.ord,don:t.don,halk:t.halk,yen:t.yen,ulm:t.ulm,akce:p.akce}}
function block(){S.log.push({a:S.p.age,y:S.year,l:[],s:snap()});if(S.log.length>120)S.log.shift()}
function L(t,c,dl,resim){
 const entry=[t,c||'',dl&&dl.length?dl:0];
 if(resim)entry.push(resim);
 S.log[S.log.length-1].l.push(entry)
}
function gunlukSatiri([t,c,dl,resim]){
 const icon=simge(resim);
 return `<div class="kayit ${esc(c||'')}">${icon}<div>${esc(t)}${dl?chips(dl):''}</div></div>`
}
function face(o){
 const female=o.sex==='k',age=o.age??20,royal=o.ph==='padisah',baby=age<6;
 const skin=o.skin||'#edbb8e',hair=age>55?'#dad3c4':age>42?'#785c48':'#452b23';
 const silk=female?(o.veil||'#a42738'):royal?'#122e65':o.ph==='sancak'?'#9e3030':'#14656a';
 const wrap=o.ph==='kafes'?'#aaaebe':o.turban||'#fff0d0';
 const scarf=female?`<path fill="${silk}" d="M10 55Q14 44 13 31C12 2 51 2 51 31Q50 44 56 55Z"/>
  <path fill="${hair}" d="M16 41Q11 14 32 14T48 41Z"/>`:'';
 const head=female?`<path d="M14 31Q30 11 50 31" stroke="#f9d378" stroke-width="3" fill="none"/>`:
  `<g transform="translate(32 29) scale(${baby?.74:royal?1.07:.95}) translate(-32 -29)" fill="${wrap}" stroke="#b7945f" stroke-width="1.2">
   <path d="M14 31C6 18 19 12 32 10C45 12 58 18 50 31Q33 26 14 31Z"/>
   <path d="M15 31Q16 17 38 12M18 30Q30 18 49 19M48 30Q44 21 23 13M17 26Q31 21 49 29" fill="none"/></g>`;
 const jewel=royal?`<path fill="#ad2822" d="M32 23Q26 9 37 1L32 23Z"/>`:'';
 const beard=!female&&age>=18?`<path fill="${hair}" d="M17 37Q20 47 26 45Q32 49 38 45Q44 47 47 37Q48 53 32 ${age>40?60:55}Q16 53 17 37Z"/>
  <path fill="${hair}" d="M23 45Q32 37 41 45Q36 46 32 44Q28 46 23 45Z"/>`:'';
 return `<svg aria-hidden="true" viewBox="0 0 64 64" width="100%" height="100%">
  <rect width="64" height="64" fill="${o.bg||'#e9edf7'}"/>
  <circle cx="32" cy="33" r="28" stroke="#cc9c48" opacity=".5" fill="none"/>
  ${scarf}<path fill="${silk}" d="M3 66Q8 48 32 48T61 66Z"/>
  <path d="M19 50L32 63L45 50M32 55V64" stroke="#efbd65" stroke-width="3" fill="none"/>
  <rect x="17" y="19" width="30" height="33" rx="15" fill="${skin}"/>
  <path d="M18 32Q25 27 31 28L43 30Q48 44 33 52Q48 51 47 33V23H18Z" fill="#9b492c" opacity=".24"/>
  <g fill="#352722"><circle cx="26" cy="36" r="1.9"/><circle cx="38" cy="36" r="1.9"/></g>
  <path d="M23 33Q26 31 29 33M35 33Q38 31 41 33M29 44q3 2 6 0" fill="none" stroke="#794831" stroke-width="1.35" stroke-linecap="round"/>
  ${beard}${head}${jewel}
  ${royal||female||o.ph==='sancak'?'<path d="M32 18l4 5-4 5-4-5Z" fill="#b5222b" stroke="#ffd771" stroke-width="2"/>':''}
 </svg>`;
}
function avatar(){const p=S.p;return face({sex:'e',age:p.age,ph:p.phase,bg:p.phase==='padisah'?'#13958f':p.phase==='kafes'?'#59607a':p.phase==='surgun'?'#7a5a3a':'#e9edf7'})}
function pav(x){return face({sex:x.sex,age:x.age,bg:x.alive===false?'#bbb':x.rel>=60?'#d9f2ef':x.rel<30?'#f6dcdb':'#e9edf7',veil:['#c4302b','#1b3f9a','#13958f','#7b3fa0'][(x.id||'a').charCodeAt(0)%4],turban:x.role==='hoca'?'#fff':x.role==='bey'?'#d9a521':'#f3e7c7',ph:x.status==='sultan'?'padisah':''})}
function render(){if(!S)return;const p=S.p;
 const city=pay(),banner=$('openAtlas');
 if(banner.dataset.city!==city){
  banner.dataset.city=city;
  banner.innerHTML=`${simge(city)}<span><small>Payitaht</small>${esc(city)}</span><b>${motif('atlas')} Harita</b>`;
 }
 $('av').innerHTML=avatar();$('nm').textContent=title();
 $('sub').textContent=`${p.age} yaşında · ${role()} · ${S.year}`;
 const ak=$('ak'),akT=fA(p.akce,1);if(ak.textContent!==akT){ak.textContent=akT;ak.classList.remove('bump');void ak.offsetWidth;ak.classList.add('bump')}
 const taskIcon=$('bTask').firstElementChild;
 if(taskIcon.dataset.simge!==evreSimge[p.phase])taskIcon.outerHTML=simge(evreSimge[p.phase])||motif('palace');
 $('taskLbl').textContent={bebek:'Bebek',cocuk:edu(),sancak:'Sancak',padisah:'Saltanat',kafes:'Kafes',surgun:'Sürgün'}[p.phase];
 const pad=p.phase==='padisah';if(!pad&&tab==='devlet')tab='kisi';
 let h=`<div class="tabs" role="tablist"><button data-t="kisi" class="${tab==='kisi'?'on':''}">Şahsî</button><button data-t="huner" class="${tab==='huner'?'on':''}">Hüner</button>${pad?`<button data-t="devlet" class="${tab==='devlet'?'on':''}">Devlet</button>`:''}</div>`;
 const s0=(S.log[S.log.length-1]||{}).s,now=snap(),D=k=>s0&&s0[k]!=null?now[k]-s0[k]:0;
 if(tab==='kisi')h+=`<div class="bars">${bar('Sağlık',p.hp,0,D('hp'))}${bar('Mutluluk',p.hap,0,D('hap'))}${bar('Zekâ',p.sm,0,D('sm'))}${bar('Karizma',p.ch,0,D('ch'))}${bar('İtibar',p.itb,0,D('itb'))}${p.phase==='sancak'||p.phase==='kafes'||p.phase==='surgun'?bar('Taht desteği',p.destek,0,D('destek')):p.phase==='cocuk'?bar('Ders notu',p.not,0,D('not')):''}</div>`;
 else if(tab==='huner')h+=`<div class="bars">${Object.keys(HU).map(k=>bar(HU[k],p.hu[k])).join('')}</div>`;
 else{const s=S.st;h+=`<div class="bars">${bar('Hazine',s.hz,1,D('ha')?(D('ha')>0?'+':'−')+fA(Math.abs(D('ha')),1):0,fA(s.ha,1))}${bar('Ordu',s.ord,0,D('ord'))}${bar('Donanma',s.don,0,D('don'))}${bar('Halk',s.halk,0,D('halk'))}${bar('Yeniçeri',s.yen,0,D('yen'))}${bar('Ulema',s.ulm,0,D('ulm'))}</div>`}
 $('stats').innerHTML=h;
 const lg=$('log'),isNew=S.log.length!==lastLen;lastLen=S.log.length;
 const LG=S.log.slice(-40);lg.innerHTML=LG.map((b,i,a)=>`<div class="yr${isNew&&i===a.length-1?' new':''}"><h3>${b.a===0?'Doğum':b.a+' yaşında'}<small>${b.y}</small></h3>${i<a.length-1?yilOzet(b.s,a[i+1].s):''}${b.l.map(gunlukSatiri).join('')}</div>`).join('');
 lg.scrollTop=lg.scrollHeight;
 const ab=$('bAge'),pend=S.q.length>0&&!curEv;ab.disabled=S.dead;ab.classList.toggle('pend',pend);
 $('ageLbl').innerHTML=pend?'<b>!</b>Olay':'<b>+</b>Yaş';
 save()}
$('stats').addEventListener('click',e=>{const t=e.target.closest('[data-t]');if(t){tap();tab=t.dataset.t;render()}});
function toast(t,dl){const el=$('toast');el.innerHTML=esc(t)+chips(dl);el.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>el.classList.remove('on'),2900)}

/* biten her yılın başlığına o yılın özet değişimleri */
const YO=[['hp','Sağlık'],['hap','Mutluluk'],['itb','İtibar'],['akce','Kese'],['ha','Hazine'],['halk','Halk'],['yen','Yeniçeri']];
function yilOzet(a,b){if(!a||!b)return'';const para=l=>l==='Kese'||l==='Hazine';const dl=YO.map(([k,l])=>[l,(b[k]??0)-(a[k]??0)]).filter(x=>x[1]&&(x[0]!=='Hazine'&&x[0]!=='Halk'&&x[0]!=='Yeniçeri'||S.p.phase==='padisah')&&(para(x[0])?Math.abs(x[1])>=1000:Math.abs(x[1])>=2)).slice(0,5).map(([l,v])=>para(l)?[l,(v>0?'+':'−')+fA(Math.abs(v),1)]:[l,v]);
 return dl.length?`<div class="yo">${chips(dl)}</div>`:''}
