/* Yalnızca açık ekranın görünümünü sakla. Kararlar mevcut oyun ekranlarından geçer. */
function atlasScreen(layer=0){
 const camera={layer,index:layer===2?atlasRows(2).length-1:0,lon:30,lat:40,scale:0};
 return ()=>({t:'Hünkâr Atlası',right:String(S.year),mount:el=>mountAtlas(el,camera)});
}
function atlasRows(layer){
 const capital=pay(),p=S.p;
 if(layer===1)return S.nat.map((x,i)=>({
  name:x.n,xy:statesGeo[x.n],icon:S.cephe?.n===i?'sword':'flag',tone:S.cephe?.n===i?'risk':x.ally?'ally':x.rel<=-15?'risk':'nation',
  kind:S.cephe?.n===i?'Savaş':x.ally?'Müttefik':x.trib?'Haraçgüzar':'Devlet',
  info:`${relWord(x.rel)} (${x.rel}) · Güç ${pwWord(x.pw)} · ${x.p.length} eyalet`,
  hedef:i,action:S.cephe?.n===i?'Karargâh':'Diplomasi',go:()=>S.cephe?.n===i?karargahScr():natScr(i)
 }));
 if(layer===2){
  const rows=[{name:capital,xy:places[capital],kind:'Payitaht',icon:'palace',tone:'capital',info:ERA[S.era].t+' · '+S.year}];
  if(SEHIR[p.sehir]&&places[p.sehir])rows.push({name:p.sehir,xy:places[p.sehir],kind:'Doğum yerin',icon:'tulip',tone:'birth',info:p.born+' · '+SEHIR[p.sehir].d});
  if(p.phase==='sancak'&&places[p.sancak])rows.push({name:p.sancak,xy:places[p.sancak],kind:'Sancağın',icon:'flag',info:'Taht desteği '+p.destek});
  return rows;
 }
 const rows=S.prov.map((v,i)=>({
  name:v.n,xy:places[v.n],icon:'castle',tone:v.u>70?'risk':'province',kind:v.u>70?'Huzursuz eyalet':'Eyalet',
  info:`Gelir ${fA(provGelir(v),1)} · Huzursuzluk ${v.u}/100`,hedef:i,action:'Eyaleti yönet',go:()=>provScr(i)
 }));
 const seat=rows.find(r=>r.name===capital||(capital==='Bursa'&&r.name==='Hüdavendigâr'));
 const palace={name:capital,xy:places[capital],icon:'palace',tone:'capital',kind:'Payitaht'};
 if(seat)Object.assign(seat, palace,{kind:seat.name===capital?'Payitaht':'Payitaht · '+seat.name});
 else rows.unshift({...palace,info:S.prov.length+' eyalet · Yıllık gelir '+fA(gelirTaban(),1)});
 return rows.sort((a,b)=>Number(b.tone==='capital')-Number(a.tone==='capital'));
}
function mountAtlas(el,cam){
 const panel=el.querySelector('.sbody');
 panel.classList.add('atlas');
 panel.innerHTML=`
  <div class="layers">${['Eyaletler','Devletler','Hanedan'].map((t,i)=>`<button data-layer="${i}">${motif(['castle','flag','turban'][i])}${t}</button>`).join('')}</div>
  <div class="atlas-view" aria-label="Harita" tabindex="0">
   <div class="atlas-inscription">${motif('compass')}<strong>Memâlik-i Şâhâne</strong></div>
   <div class="paper"></div>
   <div class="borders"></div>
   <div class="atlas-key"></div>
   <div class="pins"></div>
   <div class="north" aria-hidden="true">K<i></i></div>
   <div class="zoom">
    <button data-key="+" aria-label="Yakınlaştır">+</button>
    <button data-key="-" aria-label="Uzaklaştır">−</button>
    <button data-key="fit" aria-label="Tümüne odaklan">${motif('fit')}</button>
   </div>
   <small>Natural Earth · Temsili konumlar</small>
  </div>
  <div class="atlas-info">
   <div class="atlas-top"><span></span><select aria-label="Haritada yer seç"></select></div>
   <div class="atlas-bottom"><div aria-live="polite"><h3></h3><p></p></div><button></button></div><button class="atlas-heyet" hidden></button>
  </div>`;
 const find=q=>panel.querySelector(q),view=find('.atlas-view'),paper=find('.paper'),pins=find('.pins'),borders=find('.borders');
 const chooser=find('select'),action=find('.atlas-bottom button');
 const ship=`<svg width="138" height="126" viewBox="0 0 100 90" fill="#fbe9b8" stroke="#4f3322" stroke-width="1.6" aria-hidden="true">
  <path d="M4 64L33 70H69L96 57L83 76L21 77Z" fill="#a86733"/>
  <path d="M12 69Q51 83 91 64M47 70V5M21 67V28M73 69V23" fill="none"/>
  <path d="M47 6L64 9L47 13Z" fill="#b83419"/>
  <path d="M27 47Q34 33 28 20L62 16Q57 31 65 43Z"/>
  <path d="M29 50L62 46Q57 55 66 65H25Q32 60 29 50ZM21 33L4 60L25 64ZM72 27L92 54L68 63Z"/>
  <path d="M10 80q13 5 26 0t26 0t26 0M23 86h48" stroke="#f6e7b7" fill="none"/>
 </svg>`;
 const water=[['KARADENİZ',32.3,43.5],[ship,30,33.25],['AKDENİZ',24.8,33.5],['HAZAR',51,42],['ADRİYATİK',15.6,42.6]];
 let rows,markers,width,height,min,frame;
 const clamp=(n,lo,hi)=>Math.min(hi,Math.max(lo,n));
 function resize(){
  width=view.clientWidth;height=view.clientHeight;
  min=Math.min(width/46,height/35);
  if(!cam.scale)home();
  paint();
 }
 function home(){
  cam.lat=40;
  if(cam.layer===1){cam.lon=29;cam.scale=Math.min(width/40,height/32)}
  else if(cam.layer===2){cam.lon=31;cam.scale=width/20}
  else if(S.era==='kurulus'){cam.lon=29.8;cam.lat=40.35;cam.scale=width/6}
  else{cam.lon=29;cam.scale=Math.max(width/26,height/35)}
 }
 function paint(){
  const s=cam.scale=clamp(cam.scale,min,150);
  const dx=width/(2*s),dy=height/(2*s*1.25);
  cam.lon=dx>=23?32:clamp(cam.lon,9+dx,55-dx);
  cam.lat=dy>=14?39:clamp(cam.lat,25+dy,53-dy);
  const left=(9-cam.lon)*s+width/2,top=(cam.lat-53)*s*1.25+height/2;
  view.style.setProperty('--margin',Math.max(0,top)+'px');
  view.classList.toggle('overview',top>100);
  paper.style.transform=borders.style.transform=`translate(${left}px,${top}px) scale(${s/60})`;
  const project=([lon,lat])=>[left+(lon-9)*s,top+(53-lat)*s*1.25];
  const used=[];
  // Önce seçili nokta, sonra kalan merkezler. Çakışan isimleri yakınlaştıkça aç.
  const order=markers.map((_,i)=>i).sort((a,b)=>Number(b===cam.index)-Number(a===cam.index));
  for(const i of order){
   const m=markers[i],r=rows[i],selected=i===cam.index;
   const [x,y]=project(r.xy||[0,0]);
   const hidden=!r.xy||x<0||x>width||y<0||y>height||used.some(u=>Math.hypot(u.x-x,u.y-y)<30);
   m.hidden=hidden;
   if(hidden)continue;
   m.style.transform=`translate(${x-18}px,${y-18}px)`;
   m.setAttribute('aria-pressed',String(selected));
   used.push({x,y,m,w:m.labelWidth});
  }
  const labels=[];
  for(const {x,y,w,m} of used){
   const center=clamp(x,w/2+3,width-w/2-3);
   const offset=[28,-28].find(d=>
    y+d>9&&y+d<height-10&&
    !used.some(p=>p.m!==m&&Math.abs(p.x-center)<w/2+15&&Math.abs(p.y-y-d)<24)&&
    !labels.some(p=>Math.abs(p.x-center)<(p.w+w)/2+4&&Math.abs(p.y-y-d)<20));
   const label=m.lastElementChild;
   label.hidden=!offset;
   if(offset){
    label.style.transform=`translate(calc(-50% + ${center-x}px),calc(-50% + ${offset}px))`;
    labels.push({x:center,y:y+offset,w});
   }
  }
  for(const [i,label] of paper.querySelectorAll(':scope > em').entries()){
   const [x,y]=project(water[i].slice(1));
   label.hidden=s>41||s<13||[...labels,...used].some(p=>Math.abs(x-p.x)<(p.w+(water[i][0]===ship?2.5:5)*s)/2&&Math.abs(y-p.y)<16);
  }
  find('[data-key="-"]').disabled=s<=min;
  find('[data-key="+"]').disabled=s>=150;
 }
 function schedule(){if(!frame)frame=requestAnimationFrame(()=>{frame=0;paint()})}
 function select(i,focus){
  cam.index=i;
  const r=rows[i];
  if(focus&&r.xy){
   [cam.lon,cam.lat]=r.xy;
   cam.scale=Math.max(cam.scale,width/(S.era==='kurulus'&&cam.layer===0?3:14));
  }
  chooser.value=i;
  find('.atlas-top span').textContent=r.kind;
  find('.atlas-bottom h3').textContent=r.name;
  find('.atlas-bottom p').textContent=r.info+(r.xy?'':' · Konum bilinmiyor');
  const heyet=atlasHeyeti(cam.layer,r),btn=find('.atlas-heyet');
  btn.hidden=!heyet;btn.textContent=heyet?.t||'';
  btn.onclick=()=>{if(heyet&&!S.dead)push(heyet.go)};
  action.hidden=!(isSultan()&&r.go);
  action.innerHTML=action.hidden?'':esc(r.action)+motif('next');
  action.onclick=()=>{if(r.go&&isSultan()&&!S.dead)push(r.go)};
  resize();
 }
 function layer(reset){
  rows=atlasRows(cam.layer);
  find('.atlas-key').innerHTML=(cam.layer===1?'Devlet · <i>Soğuk / Düşman</i> · <b>Müttefik</b>':
   cam.layer===2?'Payitaht · Doğum yeri':'Eyalet · <i>Payitaht / Huzursuzluk</i>')+'<span class="sk"><u></u>Sınır'+(S.nat.some(n=>n.trib)||(S.year>=1478&&S.year<1783)?' <s></s>Haraçgüzar':'')+'</span>';
  panel.querySelectorAll('[data-layer]').forEach((b,i)=>b.setAttribute('aria-pressed',String(cam.layer===i)));
  chooser.innerHTML=rows.map((r,i)=>`<option value="${i}">${esc(r.name)} · ${esc(r.kind)}</option>`).join('');
  pins.innerHTML=rows.map((r,i)=>`<button class="pin ${r.tone||''}" data-pin="${i}" aria-label="${esc(r.name+' · '+r.kind)}"><i>${motif(r.icon)}</i><b>${esc(r.name)}</b></button>`).join('');
  markers=[...pins.children];
  markers.forEach(m=>m.labelWidth=m.lastElementChild.offsetWidth);
  if(reset){home();cam.index=0}
  select(Math.min(cam.index,rows.length-1),false);
 }
 function zoom(ratio,x=width/2,y=height/2){
  const s=cam.scale,z=clamp(s*ratio,min,150);
  cam.lon+=(x-width/2)*(1/s-1/z);
  cam.lat-=(y-height/2)*(1/s-1/z)/1.25;
  cam.scale=z;schedule();
 }
 function control(k){
  if(k==='fit'){cam.scale=min;cam.lon=32;cam.lat=39;schedule()}
  else zoom(k==='+'?1.5:1/1.5);
 }
 borders.innerHTML=sinirSVG();
 paper.innerHTML=water.map(([t,lon,lat])=>`<em style="left:${(lon-9)*60}px;top:${(53-lat)*75}px">${t}</em>`).join('');
 if(S.cephe){
  const c=S.cephe;
  const xy=([u,v])=>[(u-9)*60,(53-v)*75];
  const [x,y]=xy(c.merkez),[x2,y2]=xy(c.varis),t=1-c.kalan/c.km;
  paper.insertAdjacentHTML('beforeend',`<svg style="position:absolute;inset:0" width="2760" height="2100" aria-hidden="true"><path d="M${x} ${y}L${x2} ${y2}" stroke="#ffda7d" stroke-width="4" stroke-dasharray="9 5"/><circle cx="${x+(x2-x)*t}" cy="${y+(y2-y)*t}" r="8" fill="#cf2f30" stroke="#fff" stroke-width="3"/></svg>`)
 }
 chooser.onchange=()=>{tap();select(+chooser.value,true)};
 panel.onclick=e=>{
  const b=e.target.closest('button');
  if(!b||b===action||b.classList.contains('atlas-heyet'))return;
  if(b.dataset.pin!=null){if(dragged&&e.detail)return;select(+b.dataset.pin,false)}
  else if(b.dataset.layer!=null){cam.layer=+b.dataset.layer;layer(true)}
  else control(b.dataset.key);
  tap();
 };
 view.onwheel=e=>{
  e.preventDefault();const rect=view.getBoundingClientRect();
  zoom(Math.exp(-e.deltaY*.002),e.clientX-rect.left,e.clientY-rect.top);
 };
 view.onkeydown=e=>{
  const delta={ArrowUp:[0,1],ArrowDown:[0,-1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];
  if(delta){cam.lon+=delta[0]*55/cam.scale;cam.lat+=delta[1]*44/cam.scale;schedule()}
  else if(['+','-'].includes(e.key))control(e.key);
  else return;
  e.preventDefault();
 };
 const fingers=new Map();
 let dragged=false,origin;
 function gesture(){
  const [a,b=a]=fingers.values();
  return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
 }
 view.onpointerdown=e=>{
  if(e.target.closest('.zoom')||e.button!==0||fingers.size>=2)return;
  const target=e.target.closest('.pin')||view;
  target.setPointerCapture(e.pointerId);
  fingers.set(e.pointerId,e);
  origin=gesture();dragged=fingers.size>1;
 };
 view.onpointermove=e=>{
  if(!fingers.has(e.pointerId))return;
  const prev=dragged?gesture():origin;
  fingers.set(e.pointerId,e);
  const now=gesture(),dx=now.x-prev.x,dy=now.y-prev.y;
  if(!dragged&&Math.hypot(dx,dy)<5)return;
  dragged=true;
  cam.lon-=dx/cam.scale;cam.lat+=dy/(cam.scale*1.25);
  if(prev.d>1&&now.d>1){
   const rect=view.getBoundingClientRect();
   zoom(now.d/prev.d,now.x-rect.left,now.y-rect.top);
  }else schedule();
 };
 view.onpointerup=view.onpointercancel=view.onlostpointercapture=e=>fingers.delete(e.pointerId);
 layer(false);
 const observer=new ResizeObserver(resize);
 observer.observe(view);
 return ()=>{observer.disconnect();cancelAnimationFrame(frame)};
}
