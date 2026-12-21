/* create.js — Yeni Hayat: kısa bir giriş ekranı ve adım adım ilerleyen "Kader Defteri"
 Adımlar: Ad → Doğum yeri → Annen → Doğum sırası → Dönem → Huy → Kader (puanlar ve zorluk) → Ferman (özet)
 Her adım tek ekrana sığar; ilerleme çubuğuna dokunarak ya da yana kaydırarak adımlar arasında geçilir. */
const CR={nm:'',sehir:'İstanbul',anne:'Haseki',sira:'Ortanca',era:'yukselme',tr:'Rastgele',df:'normal',pts:{hp:0,hap:0,sm:0,ch:0},step:-1,dir:1,sug:null};
const POOL=12;
const EMB={
 dome:'<path d="M4 20h16M6 20v-6a6 6 0 0112 0v6M12 4v4M12 2.5v1"/><path d="M10 20v-3a2 2 0 014 0v3"/>',
 tent:'<path d="M3 20L12 4l9 16zM12 4v16M9 20l3-5 3 5"/>',
 coin:'<circle cx="12" cy="12" r="8"/><path d="M12 7v10M9 10h5a2 2 0 010 4h-4"/>',
 eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 feather:'<path d="M20 4C10 4 5 10 5 19l3-3M20 4c0 9-6 13-12 12M14 10l-6 6"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1.2" fill="currentColor"/><circle cx="15" cy="15" r="1.2" fill="currentColor"/><circle cx="15" cy="9" r="1.2" fill="currentColor"/><circle cx="9" cy="15" r="1.2" fill="currentColor"/>',
 moon:'<path d="M20 14A8 8 0 1110 4a6.5 6.5 0 0010 10z"/>',
 x:'<path d="M6 6l12 12M18 6L6 18"/>'};
const svgI=k=>`<svg viewBox="0 0 24 24">${EMB[k]||ICO[k]||''}</svg>`;
const OPT={
 sehir:{icon:k=>simge(sehirSimge(k))||svgI('dome')},
 anne:{icon:k=>svgI({Haseki:'crown',Cariye:'heart','Prenses':'scroll','Türkmen beyi kızı':'tent'}[k])},
 sira:{icon:k=>`<i>${{'İlk oğul':'1','Ortanca':'2','En küçük':'3+'}[k]}</i>`},
 era:{icon:k=>`<i class="y">${ERA[k].y}</i>`},
 tr:{icon:k=>svgI({Rastgele:'dice',Cesur:'sword','Âlim':'book','Şair':'feather','Hırslı':'crown','Cömert':'coin',Sofu:'moon',Kurnaz:'eye'}[k])}};
const STEPS=[
 {k:'nm',t:'Adın',q:'Sana ne ad koysunlar?'},
 {k:'era',t:'Dönem',q:'Hangi çağda doğacaksın?'},
 {k:'sehir',t:'Doğum yeri',q:'Hangi sarayda dünyaya geleceksin?'},
 {k:'anne',t:'Annen',q:'Annen kim olacak?'},
 {k:'sira',t:'Doğum sırası',q:'Kaçıncı şehzade olacaksın?'},
 {k:'tr',t:'Huy',q:'Nasıl bir insan olacaksın?'},
 {k:'pts',t:'Kader',q:'Kaderine 12 puan dağıt ve zorluğu seç.'},
 {k:'ferman',t:'Ferman',q:'Kader defterin mühürlenmeye hazır.'}];
const left=()=>POOL-Object.values(CR.pts).reduce((a,b)=>a+b,0);
const nmShown=()=>CR.nm.trim()||'Adsız şehzade';
const sumLine=()=>`${nmShown()} · ${ERA[CR.era].y} · ${CR.sehir} · ${CR.tr}`;
function optCards(key,obj,desc,off){return`<div class="wzg">${Object.keys(obj).map(k=>{const no=off&&off(obj[k],k);return`<button class="wzo${CR[key]===k?' on':''}${no?' off':''}" data-k="${key}" data-v="${esc(k)}" ${no?'disabled':''}><span class="emb">${OPT[key].icon(k)}</span><span class="wt"><b>${esc((obj[k]&&obj[k].t)||k)}</b><small>${esc(no||desc(obj[k],k))}</small></span></button>`}).join('')}</div>`}
const eraY=()=>ERA[CR.era].y;
function fixCity(){if(SEHIR[CR.sehir].y0>eraY())CR.sehir='Bursa'}
function stepBody(i){const s=STEPS[i];
 if(s.k==='nm'){if(!CR.sug)CR.sug=shuffle(MN).slice(0,8);return`<div class="wzname"><div class="wzav">${face({sex:'e',age:20,bg:'#2e6b3a'})}</div><div class="nmrow"><input id="nmIn" maxlength="16" placeholder="Boş bırakırsan rastgele" value="${esc(CR.nm)}" autocomplete="off" enterkeyhint="next"><button class="dice" id="dice" aria-label="Rastgele ad">${svgI('dice')}</button></div><div class="sugs">${CR.sug.map(n=>`<button class="sug${CR.nm===n?' on':''}" data-nm="${esc(n)}">${esc(n)}</button>`).join('')}</div></div>`}
 if(s.k==='sehir'){fixCity();return optCards('sehir',SEHIR,o=>o.d,o=>o.y0>eraY()?`Osmanlı'ya ${o.y0} yılında geçer`:'')}
 if(s.k==='anne')return optCards('anne',ANNE,o=>o.d);
 if(s.k==='sira')return optCards('sira',SIRA,o=>o.d);
 if(s.k==='era')return optCards('era',ERA,o=>o.t+' · '+o.d);
 if(s.k==='tr'){const o={Rastgele:{}};STARTTR.forEach(t=>o[t]={});return optCards('tr',o,(x,k)=>k==='Rastgele'?'Kader seçsin':TR[k])}
 if(s.k==='pts'){const L=left();return`<div class="wzpts"><div class="pool"><b>${L}</b><span>puan kaldı</span></div>${[['hp','Sağlık'],['hap','Mutluluk'],['sm','Zekâ'],['ch','Karizma']].map(([k,l])=>`<div class="pt"><span>${l}</span><button data-pt="${k}" data-d="-1" aria-label="${l} azalt" ${CR.pts[k]<=0?'disabled':''}>−</button><i><em style="width:${CR.pts[k]/6*100}%"></em></i><button data-pt="${k}" data-d="1" aria-label="${l} artır" ${L<=0||CR.pts[k]>=6?'disabled':''}>+</button><b>+${CR.pts[k]*3}</b></div>`).join('')}
  <h3 class="wzh">Zorluk</h3><div class="seg">${Object.keys(DIFF).map(k=>`<button class="${CR.df===k?'on':''}" data-k="df" data-v="${k}">${DIFF[k][0]}<small>${DIFF[k][2]}</small></button>`).join('')}</div></div>`}
 const rows=[['Ad',nmShown(),0],['Dönem',ERA[CR.era].t+' · '+ERA[CR.era].y,1],['Doğum yeri',CR.sehir+' Sarayı',2],['Annen',CR.anne,3],['Doğum sırası',CR.sira,4],['Huy',CR.tr,5],['Kader',Object.entries(CR.pts).filter(x=>x[1]).map(([k,v])=>({hp:'Sağlık',hap:'Mutluluk',sm:'Zekâ',ch:'Karizma'}[k])+' +'+v*3).join(', ')||'Dağıtılmadı',6],['Zorluk',DIFF[CR.df][0],6]];
 return`<div class="ferman"><div class="fhead"><span class="tugra">${svgI('crown')}</span><b>Kader Defteri</b><small>${ERA[CR.era].y} · Saray-ı Hümâyun</small></div><p class="fintro">İşbu defterde kaydı olan şehzadenin kaderi şöyle yazılmıştır:</p>${rows.map(([a,b,j])=>`<button class="frow" data-go="${j}"><span>${a}</span><b>${esc(b)}</b><i class="chev"></i></button>`).join('')}<div class="seal">${svgI('star')}</div></div>`}
function showStart(){const st=$('start');const i=CR.step;
 if(i<0){const has=!!loadSave();
  st.innerHTML=`<div class="home"><div class="title-art"><img src="art/kavuk.webp" alt=""></div><h1>Hünkâr</h1><div class="flourish">${motif("tulip")}</div><p class="lead">Şehzade olarak doğ, taht kavgasından sağ çık, imparatorluğu yönet.</p>
  <div class="hbtns">${has?`<button class="btn" id="contBtn">${motif('book')}Kaldığın yerden devam et</button>`:''}
  <button class="btn r" id="rndBtn">${svgI("dice")}Rastgele hayat</button>
  <button class="btn gold" id="customBtn">${svgI('scroll')}Kader defterini yaz</button>
  <button class="btn o" id="ribBtn">${motif("star")}Lakap koleksiyonu (${Object.keys(ribs).length}/${LAKAP.length})</button></div>
  ${installHint()}<p class="fine">Prototip · kurgusal Âl-i Tuğrul hanedanı</p></div>`;st.classList.add('on');return}
 const s=STEPS[i],last=i===STEPS.length-1;
 st.innerHTML=`<div class="wz">
  <header class="wzt"><button class="wzx" id="wzHome" aria-label="Giriş ekranına dön">${svgI('x')}</button>
   <div class="wzti"><small>${i+1} / ${STEPS.length}</small><b>${s.t}</b></div><span class="wzmini">${face({sex:'e',age:20,bg:'#2e6b3a'})}</span></header>
  <nav class="prog" aria-label="Adımlar">${STEPS.map((x,j)=>`<button data-go="${j}" class="${j<i?'done':j===i?'cur':''}" aria-label="${x.t}"></button>`).join('')}</nav>
  <p class="wzq">${s.q}</p>
  <p class="wzsum">${esc(sumLine())}</p>
  <main class="wzb ${CR.dir>0?'fwd':CR.dir<0?'bwd':''}" id="wzBody">${stepBody(i)}</main>
  <footer class="wzf"><button class="btn o" id="wzPrev">${i===0?'Vazgeç':'Geri'}</button>${last?'<button class="btn r" id="newBtn">Hayata başla</button>':'<button class="btn" id="wzNext">İleri</button>'}</footer></div>`;
 st.classList.add('on');
 const inp=$('nmIn');if(inp){inp.addEventListener('input',()=>{CR.nm=inp.value;st.querySelectorAll('.sug').forEach(b=>b.classList.toggle('on',b.dataset.nm===CR.nm));st.querySelector('.wzsum').textContent=sumLine()});inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();go(1)}})}}
function go(d){CR.dir=d;CR.step=Math.max(-1,Math.min(STEPS.length-1,CR.step+d));tap();showStart()}
function goTo(j){CR.dir=j>=CR.step?1:-1;CR.step=j;tap();showStart()}
$('start').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
 if(b.dataset.k){tap();CR[b.dataset.k]=b.dataset.v;if(b.dataset.k==='era')fixCity();$('start').querySelectorAll(`[data-k="${b.dataset.k}"]`).forEach(x=>x.classList.toggle('on',x===b));const s=$('start').querySelector('.wzsum');if(s)s.textContent=sumLine();
  if(b.classList.contains('wzo')){const at=CR.step;setTimeout(()=>{if(CR.step===at&&CR.step<STEPS.length-1)go(1)},280)}return}
 if(b.dataset.pt){const k=b.dataset.pt,d=+b.dataset.d;if(d>0&&left()<=0)return;CR.pts[k]=Math.max(0,Math.min(6,CR.pts[k]+d));tap();CR.dir=0;showStart();return}
 if(b.dataset.nm){tap();CR.nm=b.dataset.nm;$('nmIn').value=CR.nm;$('start').querySelectorAll('.sug').forEach(x=>x.classList.toggle('on',x===b));$('start').querySelector('.wzsum').textContent=sumLine();return}
 if(b.dataset.go!=null){goTo(+b.dataset.go);return}
 switch(b.id){
  case'dice':tap();CR.nm=pick(MN);$('nmIn').value=CR.nm;$('start').querySelector('.wzsum').textContent=sumLine();return;
  case'wzNext':return go(1);
  case'wzPrev':return go(-1);
  case'wzHome':CR.step=-1;tap();return showStart();
  case'customBtn':CR.step=0;CR.dir=1;tap();return showStart();
  case'contBtn':tap();S=loadSave();if(S)begin();return;
  case'rndBtn':tap(true);newLife(null,{rnd:1});begin();return;
  case'newBtn':tap(true);newLife(null,{...CR,pts:{...CR.pts}});CR.step=-1;begin();return;
  case'ribBtn':tap();$('stack').classList.add('over');push(()=>ribsScr(true));return}});
/* yana kaydırarak adım değiştir */
(()=>{let x0=null,y0=0;$('start').addEventListener('touchstart',e=>{if(CR.step<0||e.target.closest('input'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
 $('start').addEventListener('touchend',e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>70&&Math.abs(dx)>Math.abs(dy)*1.5){if(dx<0&&CR.step<STEPS.length-1)go(1);else if(dx>0)go(-1)}},{passive:true})})();
