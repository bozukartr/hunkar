/* miktar.js — miktarı oyuncunun seçtiği eylemler için alt sayfa (kaydırıcı ve canlı önizleme)
 Liste öğesine amt:{min,max,step,v,birim:(v)=>'etiket',on:(v)=>'önizleme',fn:(v)=>'sonuç metni'} verilirse
 dokunulduğunda bu sayfa açılır; onaylanınca fn(v) normal bir eylem gibi çalışır (günlük, çipler, bu yıl yapıldı). */
function miktarAc(r){const a=r.amt,mn=a.min,mx=Math.max(a.min,a.max);let v=Math.max(mn,Math.min(mx,a.v!=null?a.v:Math.round((mn+mx)/2)));
 const el=document.createElement('div');el.className='msheet';
 el.innerHTML=`<div class="mbg"></div><div class="mbox" role="dialog" aria-label="${esc(r.t)}"><div class="mgrab"></div>
  <b class="mt">${esc(r.t)}</b>${a.s?`<small class="ms">${a.s}</small>`:''}
  <div class="mval"></div><input type="range" min="${mn}" max="${mx}" step="${a.step||1}" value="${v}" aria-label="Miktar">
  <div class="mlim"><span>${esc(a.birim(mn))}</span><span>${esc(a.birim(mx))}</span></div>
  <div class="mprev"></div>
  <div class="mbar"><button class="mno">Vazgeç</button><button class="mok">${esc(a.ok||'Onayla')}</button></div></div>`;
 document.body.appendChild(el);const inp=el.querySelector('input'),val=el.querySelector('.mval'),pv=el.querySelector('.mprev');
 const draw=()=>{v=+inp.value;val.textContent=a.birim(v);pv.innerHTML=a.on?a.on(v):'';inp.style.setProperty('--p',((v-mn)/Math.max(1,mx-mn)*100)+'%')};
 let last=v;inp.addEventListener('input',()=>{draw();if(+inp.value!==last){last=+inp.value;if(typeof iosTick==='function')iosTick()}});
 const close=()=>{el.classList.add('out');setTimeout(()=>el.remove(),220)};
 el.querySelector('.mbg').onclick=close;el.querySelector('.mno').onclick=close;
 el.querySelector('.mok').onclick=()=>{close();runItem({...r,amt:null,go:null,nb:0,fn:()=>a.fn(v)})};
 draw();requestAnimationFrame(()=>el.classList.add('in'))}
/* sık kullanılan biçimler */
const amtHz=(min,max,on,fn,o)=>({min,max,step:1,v:(o&&o.v)||Math.round((min+max)/2),birim:v=>fA(v*birim()),on,fn,...(o||{})});
