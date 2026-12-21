/* Şematik cephe çizimi. Seçilen kat, pencere sıklığı, kıyı ve ek yapılar plana bağlı. */
function cephe(d){
 const su=ARSA[d.arsa][3],saray=d.tip==='saray',ek=k=>d.ek.includes(k);
 const n=Math.min(11,3+2*Math.floor(d.oda/d.kat/4)),w=Math.max(saray?194:d.tip==='yali'?152:110,18*n);
 const x=160-w/2,y=114-d.kat*19,renk=MIMARI.renk[1][d.renk][2],tas=d.malzeme==='mermer';
 const cati=tas?'#97acbb':'#bf6354',kemer=d.uslup!=='erken';
 const kule=(x,h)=>`<path d="M${x-9} 114v-${h}h18v${h}" fill="${renk}"/><path fill="${cati}" d="M${x-12} ${114-h}l12 -18 12 18z"/><path d="M${x} ${96-h}v-6" stroke="#efc471"/><path fill="#133351" d="M${x-3} ${119-h}h6v9h-6z"/>`;
 let bina='';
 for(let j=0;j<d.kat;j++){
  const top=114-19*(j+1);
  bina+=`<rect x="${x}" y="${top}" width="${w}" height="19" fill="${!j&&d.malzeme==='karma'?'#ded2b8':renk}"/>`;
  for(let a=0;a<n;a++){
   const sol=x+(a+.5)*w/n-4,kapi=!j&&a===(n-1)/2;
   bina+=`<g transform="translate(${sol} ${top+5})"><path d="M0 0${kemer||kapi?'Q4 -6 8 0':'h8'}v${kapi?14:10}H0z" fill="${kapi?'#773f32':'#254562'}"/><path stroke="#ffe9b7" stroke-width=".7" d="M4 0v10M0 4h8"/></g>`;
  }
 }
 const agac=(a,h)=>`<path d="M${a} 115q-12 -6 0 -${h}q12 ${h-6} 0 ${h}" fill="#317b78"/>`;
 return `<svg class="cephe" role="img" aria-label="${d.kat} katlı ${YAPI_TIP[d.tip].t} cephe taslağı" viewBox="0 0 320 138">
 <g stroke="#a2cbe3" opacity=".17" stroke-width=".5">${Array.from({length:20},(_,j)=>`<path d="M${j*16} 0v138M0 ${j*16}h320"/>`).join('')}</g>
 <circle cx="273" cy="34" r="15" fill="#ffdc8b"/><circle cx="278" cy="30" r="14" fill="#133560"/>
 <g stroke="#132d4b" stroke-linejoin="round">${[20,298,x-15,335-x].map((a,j)=>agac(a,38+j*5)).join('')}
 ${d.bahce==='koru'?agac(38,67)+agac(280,64):''}${bina}
 <path fill="${cati}" d="M${x-6} ${y}l18 -13h${w-24}l18 13z"/>
 <path d="M${x-5} ${y}H${326-x}" stroke="#f7ca78" stroke-width="2"/>
 ${saray?kule(x,114-y+6)+kule(320-x,114-y+6):''}
 ${ek('kule')?kule(160,126-y):''}
 ${d.uslup==='barok'?`<path fill="#fbe0ac" d="M136 ${y}q24 -33 48 0z"/>`:''}
 ${d.bahce==='gul'?[30,44,58,262,276,290].map(a=>`<circle cx="${a}" cy="111" r="5" fill="#c8616b"/>`).join(''):''}</g>
 <path d="M0 115H320" stroke="#f3ce88" stroke-width="2"/>
 ${su?'<path d="M0 117h320v21H0" fill="#216082"/><path d="M10 124h60m8 7h63m5-8h75m-20 8h45m8-8h56" stroke="#6aaac4"/>':''}
 ${ek('iskele')?'<path d="M120 115l-8 15h96l-8-15" fill="#af7755" stroke="#f5d590"/>':''}
 ${ek('havuz')?'<ellipse cx="160" cy="116" rx="22" ry="4" fill="#75def3" stroke="#efd498"/>':''}</svg>`;
}
const mimarAdim=['Arsa','Yapı','Bölümler','Keşif'];
const projeNotu=d=>[YAPI_TIP[d.tip].t,ARSA[d.arsa][0],d.kat+' kat',d.oda+' oda'].join(' · ');
function mimarOzet(d){
 return `<div class="proje">${cephe(d)}<div>${esc(projeNotu(d))}</div></div>`;
}
function planDoku(d){
 return `<div class="kesif">${Object.entries(MIMARI).map(([k,[l,o]])=>`<div>${l}<b>${o[d[k]][0]}</b></div>`).join('')}<p>${d.ek.map(k=>BOLUMLER[k][0]).join(' · ')||'Özel bölüm yok'}</p></div>`;
}
function kesifDoku(d,h){
 // Yuvarlama farkını önlemek için her kalemi birikimli bedelden hesapla.
 let taban=0;
 const kalem=h.kalem.map(([l,v])=>{
  const once=kA(taban);
  taban+=v;
  return [l,kA(taban)-once];
 });
 return `<div class="kesif">${kalem.map(([l,v])=>`<div>${l}<b>${tamAkce(v)}</b></div>`).join('')}
 <div class="yekun">Toplam<b>${tamAkce(h.toplam)}</b></div>
 <div>Şahsi kese<b>${tamAkce(S.p.akce)}</b></div>
 <div>Ödeme sonrası<b>${tamAkce(S.p.akce-h.toplam)}</b></div></div>
 <div class="kesif"><div>Teslim<b>${tarihMetni(S.year+h.yil,gecenAy())} · İtibar +${h.itb}</b></div>
 <div>Yıllık bakım<b>${tamAkce(kA(h.p*h.bakim/100))}</b></div>
 <div>Yıllık brüt kira<b>${tamAkce(kiraBedeli(h))}</b></div>
 <p>İkamette her yıl ${fxOzet(h.ikamet)}. Kiraya verirsen ikamet etkisi sona erer. Bakım ödenemezse yapı 10 puan fazladan yıpranır.</p></div>`;
}
function mimarScr(e){
 if(S.santiye)return santiyeScr();
 const d=S.taslak??=yeniPlan(),h=yapiHesap(d),adim=e.adim||0,t=YAPI_TIP[d.tip];
 const sec=(k,v,l,alt,dis=false)=>`<button data-sec="${k}" data-v="${v}" aria-pressed="${k==='ek'?d.ek.includes(v):d[k]===v}" ${dis?'disabled':''}><b>${l}</b><small>${alt}</small></button>`;
 const grup=(l,html,cls='')=>`<h3 class="gh">${l}</h3><div class="plan-grid ${cls}">${html}</div>`;
 const say=(l,k,min,max)=>`<div class="say"><span>${l}</span><button data-sec="${k}" data-v="${d[k]-1}" aria-label="${l} azalt" ${d[k]<=min?'disabled':''}>−</button><b>${d[k]}</b><button data-sec="${k}" data-v="${d[k]+1}" aria-label="${l} artır" ${d[k]>=max?'disabled':''}>+</button></div>`;
 const engel=insaatEngel(d);
 let alan='';
 if(adim===0){
  alan=grup('Yapı türü',Object.entries(YAPI_TIP).map(([k,i])=>sec('tip',k,i.t,i.min+'–'+i.max+' oda')).join(''),'uc')+
   `<label class="gh ad">Yapıya ad ver<input maxlength="32" placeholder="${esc(yapiAdi({...d,ad:''}))}" value="${esc(d.ad)}"></label>`+
   grup(d.tip==='yali'?'Kıyı arsaları · Yalnızca su kenarı':'Arsa seç',Object.entries(ARSA).filter(([k])=>uygunArsa(k,d.tip)).map(([k,[l,p,,su]])=>sec('arsa',k,l,(su?'Kıyı':'Kara')+' · '+fK(p))).join(''));
 }else if(adim===1){
  alan='<div class="kesif">'+say('Kat','kat',t.kat,4)+say('Oda','oda',t.min,t.max)+'</div>';
  for(const [k,[l,o]] of Object.entries(MIMARI))alan+=grup(l,Object.entries(o).map(([v,[a,b,c,y]])=>{
   const dis=!inYears(y);
   return sec(k,v,(k==='renk'?`<i style="background:${c}"></i>`:'')+a,dis?y+' yılında açılır':(k==='renk'?'':c+'<br>')+(k==='usta'?'':b?'+'+fK(b):'Dâhil'),dis)
  }).join(''));
 }else if(adim===2){
  alan=`<p class="snote">İki oda aileye ayrılır. Seçtiğin her bölüm, taşındığında özel bir eylem açar.</p>
  <div class="oda-bar ${h.dolu>d.oda?'uyari':''}">${h.dolu} / ${d.oda} oda ayrıldı · ${d.ek.length} bölüm</div>`+
  grup('Bölüm eklemek veya çıkarmak için dokun',Object.entries(BOLUMLER).map(([k,[l,p,n,a,fx]])=>{
   const dis=k==='iskele'&&!ARSA[d.arsa][3];
   return sec('ek',k,l,dis?'Kıyı arsası gerekir':(n?n+' oda':'Bahçe')+' · '+fK(p)+'<br>'+a+'<br>'+fxOzet(fx),dis)
  }).join(''));
 }else{
  alan=`<h3 class="gh">${esc(yapiAdi(d))} · Keşif defteri</h3>${planDoku(d)}${kesifDoku(d,h)}
   <p class="snote">Bedelin tamamı şimdi şahsi kesenden ödenir. İnşaat, yaş aldıkça ilerler. Aynı anda bir yapı yaptırabilirsin.</p>
   <button class="m-onay" data-baslat ${engel?'disabled':''}>İnşaatı başlat · ${fA(h.toplam,1)}</button>`;
 }
 const hata=adim===3?engel:planEngel(d);
 return {t:'Mimar defteri',hero:`<div class="mimar">
  <div class="hesap"><div aria-live="polite"><b>${tamAkce(h.toplam)}</b><span>${h.yil} yıl · ${tarihMetni(S.year+h.yil,gecenAy())}</span></div>
  <nav>${mimarAdim.map((l,j)=>`<button data-adim="${j}" aria-pressed="${j===adim}">${l}</button>`).join('')}</nav></div>
  ${mimarOzet(d)}${alan}
  ${hata?`<p class="uyari" role="status">${hata}</p>`:''}
  <div class="m-alt">${adim?`<button data-adim="${adim-1}">Önceki</button>`:''}${adim<3?`<button data-adim="${adim+1}">${mimarAdim[adim+1]} →</button>`:''}</div>
  <p class="snote">Taslağın bu hayatta otomatik kaydedilir.</p></div>`,mount:el=>{
   const root=el.querySelector('.mimar');
   root.oninput=ev=>{d.ad=ev.target.value.replace(/[^\p{L}\p{M}\d '\u2019-]/gu,'').slice(0,32);ev.target.value=d.ad;save()};
   root.onclick=ev=>{
    const btn=ev.target.closest('button');
    if(!btn||btn.disabled||topScr()!==e)return;
    if(btn.hasAttribute('data-baslat')){
     if(!insaatEngel(d))runItem({fn:()=>{const mesaj=insaatBaslat(d);if(mesaj)pop();return mesaj}});
     return;
    }
    const {adim:next,sec:k,v}=btn.dataset;
    if(next!=null)e.adim=+next;
    else if(k==='tip'&&d.tip!==v){
     d.tip=v;d.kat=YAPI_TIP[v].kat;d.oda=YAPI_TIP[v].min;
     if(!uygunArsa(d.arsa,v))d.arsa=yeniPlan(v).arsa;
    }else if(k==='ek')d.ek=d.ek.includes(v)?d.ek.filter(x=>x!==v):[...d.ek,v];
    else if(k==='oda'||k==='kat')d[k]=+v;
    else if(k)d[k]=v;
    if(!ARSA[d.arsa][3])d.ek=d.ek.filter(x=>x!=='iskele');
    tap();save();refresh();
    if(next!=null)el.querySelector('.sbody').scrollTop=0;
    else{
     const focus=k==='oda'||k==='kat'?el.querySelectorAll('[data-sec="'+k+'"]')[btn.textContent==='+'?1:0]:el.querySelector('[data-sec="'+k+'"][data-v="'+v+'"]');
     focus?.focus({preventScroll:true});
    }
   }
 }};
}
function santiyeScr(){
 const i=S.santiye,kalan=insaatKalan(i),a=Math.round(i.odenen*.15);
 return {t:'Şantiye',hero:mimarOzet(i.plan)+`<progress class="insaat-bar" aria-label="İnşaat ilerlemesi" max="${12*(i.teslim-i.bas)}" value="${12*(i.teslim-i.bas)-kalan}"></progress>`+planDoku(i.plan),
  note:`<b>${esc(i.t)}</b> · ${insaatAsama(i)}<br>${tarihMetni(i.bas,i.ay)} – ${tarihMetni(i.teslim,i.ay)} · ${aySure(kalan)} kaldı<br>Ödenen ${tamAkce(i.odenen+(i.ekUcret||0))}`,
  items:[A({k:'ekEkip',t:'Ek usta tut',s:kalan<=12?'Son yıl hızlandırılamaz':'Teslimi bir yıl öne al · '+tamAkce(a),ic:'tune',dis:kalan<=12||S.p.akce<a,fn:()=>{
   S.p.akce-=a;i.ekUcret=(i.ekUcret||0)+a;i.teslim--;DL.push(['Kese','−'+fA(a,1)]);return 'Ek ustalar işe başladı. Yeni teslim tarihi '+tarihMetni(i.teslim,i.ay)+'.'
  }})]};
}
