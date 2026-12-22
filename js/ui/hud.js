/* Ana oyun ekranı. Alt menü ve göstergelerde görünen tek metin oyun verisidir. */
function hudMoney(a){
 return fA(a,1).replace(' bin','B').replace(' mn','Mn').replace(' mr','Mr')
}
function hudTask(phase){
 return {
  bebek:['cradle','Bebeklik'],cocuk:['book',edu()],sancak:['flag','Sancak'],
  padisah:['crown','Saltanat'],kafes:['lock','Kafes'],surgun:['ship','Sürgün']
 }[phase]||['palace','Görevler']
}
function renderHud(){
 const p=S.p,city=pay(),banner=$('openAtlas'),asset=$('bAsset'),task=$('bTask');
 if(banner.dataset.city!==city){
  banner.dataset.city=city;
  banner.innerHTML=`<span>${motif('marker')}${esc(city)}</span><b>${motif('atlas')}</b>`;
  banner.setAttribute('aria-label','Hünkâr Atlası · Payitaht '+city);
 }
 if(S.santiye){
  const n=insaatKalan(S.santiye);
  asset.dataset.kalan=n%12?n+'a':n/12;
  asset.setAttribute('aria-label','Mülk · İnşaatın bitmesine '+aySure(n)+' kaldı')
 }else{delete asset.dataset.kalan;asset.setAttribute('aria-label','Mülk')}
 $('av').innerHTML=avatar();
 $('nm').textContent=title();
 $('sub').innerHTML=`<span>${motif('hourglass')}${!p.age&&gecenAy()?gecenAy()+'a':p.age}</span><span>${motif('calendar')}${ayli()?String(gecenAy()+1).padStart(2,'0')+'/':''}${S.year}</span>${isSultan()?`<span>${motif('crown')}${p.reign}</span>`:''}`;
 $('whoBtn').setAttribute('aria-label',`Profil · ${title()} · ${yasMetni(p.age,gecenAy())} · ${role()} · ${tarihMetni(S.year,gecenAy())}`);
 const ak=$('ak'),akT=hudMoney(p.akce);
 if(ak.textContent!==akT){ak.textContent=akT;ak.classList.remove('bump');void ak.offsetWidth;ak.classList.add('bump')}
 $('keseBtn').setAttribute('aria-label','Kese · '+tamAkce(p.akce));
 const [icon,name]=hudTask(p.phase);
 task.innerHTML=motif(icon);task.setAttribute('aria-label',p.phase==='sancak'?name+' · '+p.sancak:name);
 const age=$('bAge'),pend=!!(S.q.length||S.ertelenen)&&!curEv;
 age.disabled=S.dead;
 age.classList.toggle('pend',pend);
 age.firstElementChild.innerHTML=motif(pend?'alert':'yearPlus');
 age.dataset.ay=pend||adimAy()===12?'':adimAy();
 age.setAttribute('aria-label',pend?(S.ertelenen&&!S.q.length?'Beklettiğin karara dön':'Bekleyen olayı aç'):adimAy()===12?'Bir yıl yaşlan':adimAdi()+' ilerle');
 renderMeters()
}

function hudValues(key){
 const p=S.p,s=S.st;
 if(key==='huner')return Object.entries(HU).map(([k,l])=>[l,p.hu[k]]);
 if(key==='devlet')return [['Hazine',s.hz,'ha',s.ha],['Ordu',s.ord,'ord'],['Donanma',s.don,'don'],['Halk',s.halk,'halk'],['Yeniçeri',s.yen,'yen'],['Ulema',s.ulm,'ulm']];
 const list=[['Sağlık',p.hp,'hp'],['Mutluluk',p.hap,'hap'],['Zekâ',p.sm,'sm'],['Karizma',p.ch,'ch'],['İtibar',p.itb,'itb']];
 if(['sancak','kafes','surgun'].includes(p.phase))list.push(['Taht desteği',p.destek,'destek']);
 if(p.phase==='cocuk')list.push(['Ders notu',p.not,'not']);
 return list
}
function hudMeter([name,value,key,money]){
 const prev=S.log[S.log.length-1]?.s?.[key],amount=money??value,delta=prev==null?0:amount-prev;
 const fmt=n=>money==null?String(n):tamAkce(n);
 const change=delta?` · Bu ${ayli()?'dönem':'yıl'} ${delta>0?'+':''}${fmt(delta)}`:'';
 const label=name+' · '+fmt(amount)+change;
 const icon=name==='Mutluluk'?'smile':statIcons[name];
 return `<button class="meter${money==null?'':' treasury'}" aria-label="${esc(label)}" data-tone="${value<25?'low':value<55?'mid':'high'}">
  <span><svg viewBox="0 0 40 40" aria-hidden="true" class="ring"><circle cx="20" cy="20" r="18"/><circle cx="20" cy="20" r="18" pathLength="100" stroke-dasharray="${cl(value)} 100"/></svg>${motif(icon)}</span>
  <b>${money==null?amount:hudMoney(amount)}${delta?`<i aria-hidden="true" class="${delta>0?'up':'dn'}"></i>`:''}</b></button>`
}
function renderMeters(){
 const groups=[['kisi','person','Şahsî'],['huner','skill','Hünerler']];
 if(isSultan())groups.push(['devlet','palace','Devlet']);
 else if(tab==='devlet')tab='kisi';
 const active=groups.find(g=>g[0]===tab);
 $('stats').innerHTML=`<div class="tabs" role="group" aria-label="Gösterge seçimi">${groups.map(([k,icon,label])=>
  `<button data-t="${k}" aria-pressed="${tab===k}" aria-label="${label}">${motif(icon)}</button>`).join('')}</div>
  <div class="meters" role="group" aria-label="${active[2]}">${hudValues(tab).map(hudMeter).join('')}</div>`
}
$('stats').addEventListener('click',e=>{
 const b=e.target.closest('[data-t]');if(!b)return;
 tap();tab=b.dataset.t;renderMeters();
 if(!e.detail)$('stats').querySelector('[aria-pressed=true]').focus({preventScroll:true})
});

/* Dokunmada basılı tutma, fareyle üzerine gelme ve klavye odağı aynı etiketi kullanır. */
(()=>{
 const app=$('app'),hint=$('hudHint');
 const control=e=>e.target.closest('.top button,#openAtlas,#stats button,.nav button');
 let hold,delay,expire,blocked;
 function hide(){
  clearTimeout(delay);clearTimeout(expire);hint.hidden=true
 }
 function show(b,ms){
  hide();if(!b.isConnected)return;
  hint.style.left='0';hint.textContent=b.getAttribute('aria-label');hint.hidden=false;
  const a=app.getBoundingClientRect(),r=b.getBoundingClientRect();
  const x=r.left-a.left+(r.width-hint.offsetWidth)/2;
  const y=r.top-a.top-hint.offsetHeight-8;
  hint.style.left=Math.max(8,Math.min(a.width-hint.offsetWidth-8,x))+'px';
  hint.style.top=(y<6?r.bottom-a.top+8:y)+'px';
  if(ms)expire=setTimeout(hide,ms)
 }
 function cancel(){hold=null;hide()}
 app.addEventListener('pointerdown',e=>{
  cancel();blocked=null;
  const b=control(e);if(!b||!e.isPrimary||e.button!==0)return;
  hold={x:e.clientX,y:e.clientY,id:e.pointerId,b};
  delay=setTimeout(()=>{blocked=b;show(b)},480)
 });
 app.addEventListener('pointermove',e=>{
  if(hold&&hold.id===e.pointerId&&Math.hypot(e.clientX-hold.x,e.clientY-hold.y)>12)cancel()
 });
 window.addEventListener('pointerup',e=>{
  if(!hold||e.pointerId!==hold.id)return;
  clearTimeout(delay);hold=null;
  if(blocked)expire=setTimeout(hide,1350)
 });
 app.addEventListener('pointercancel',cancel);
 app.addEventListener('contextmenu',e=>{if(control(e))e.preventDefault()});
 app.addEventListener('click',e=>{
  const b=control(e);
  if(b&&b===blocked&&e.detail!==0){e.stopImmediatePropagation();e.preventDefault();blocked=null;return}
  hide();
  if(b?.classList.contains('meter'))show(b,2200)
 },true);
 app.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse'||hold)return;
  const b=control(e);
  if(b&&!b.contains(e.relatedTarget)){hide();delay=setTimeout(()=>show(b),350)}
 });
 app.addEventListener('pointerout',e=>{
  const b=control(e);if(e.pointerType==='mouse'&&!hold&&b&&!b.contains(e.relatedTarget))hide()
 });
 app.addEventListener('focusin',e=>{
  const b=control(e);if(b&&b.matches(':focus-visible'))show(b)
 });
 app.addEventListener('focusout',()=>{if(!hold)hide()});
 window.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 window.addEventListener('blur',cancel);
 window.addEventListener('resize',cancel)
})();
