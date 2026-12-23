/* modal.js — animasyonlu olay kartı: kategori rengi ve ikonu, yaylı giriş, sırayla gelen seçenekler,
 seçimin vurgulanması, sonuçta içerik geçişi, iyi/kötü sonuç efekti ve alta kayarak kapanış */
let curEv=null,_mcT=0,_mLock=false;
const ICO={
 crown:'<path d="M3 18h18l-2-10-5 4-2-7-2 7-5-4z"/><path d="M4 21h16"/>',
 sword:'<path d="M14 4h6v6L9 21l-6-6z"/><path d="M5 13l6 6M3 21l3-3"/>',
 fire:'<path d="M12 22c4 0 7-3 7-7 0-5-5-7-5-12-3 2-4 5-4 7-1-1-2-2-2-4-2 2-3 5-3 8 0 5 3 8 7 8z"/>',
 heart:'<path d="M12 21s-8-5-8-11a4.5 4.5 0 018-3 4.5 4.5 0 018 3c0 6-8 11-8 11z"/>',
 scroll:'<path d="M7 3h11a2 2 0 012 2v2h-4M7 3a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V7"/><path d="M9 9h6M9 13h6M9 17h4"/>',
 book:'<path d="M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3"/><path d="M20 4v14h-7"/>',
 people:'<circle cx="9" cy="8" r="3.5"/><circle cx="17" cy="9.5" r="2.5"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M15 15c3 0 6 1.6 6 5"/>',
 lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/>',
 cross:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
 star:'<path d="M12 3l2.6 5.6L20 9.5l-4 4 1 5.8-5-2.8-5 2.8 1-5.8-4-4 5.4-.9z"/>',
 q:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.5-2.5 2-2.5 3.5M12 17h.01"/>'};
function catStyle(c){c=c||'';
 if(/Muharebe|Sefer|Savaş|Ordu|Meydan/.test(c))return['#8e2420','sword'];
 if(/İsyan/.test(c))return['#c4302b','fire'];
 if(/Taht|Kanun/.test(c))return['#9a6b0c','crown'];
 if(/Harem|Aile|Kişiler/.test(c))return['#7b3fa0','heart'];
 if(/Diplomasi|Misafir|Çarşı/.test(c))return['#0f7f7a','scroll'];
 if(/Sağlık/.test(c))return['#b0413e','cross'];
 if(/Kafes|Sürgün/.test(c))return['#4a5170','lock'];
 if(/Ulema|Enderun|Eğitim|Hüner/.test(c))return['#1b3f9a','book'];
 if(/Halk|Arzuhal|Sancak/.test(c))return['#2e7d4f','people'];
 if(/Soru/.test(c))return['#1b3f9a','q'];
 return['#1b3f9a','star']}
function tone(dl){let g=0,b=0;(dl||[]).forEach(([,v])=>{if(typeof v==='number')v>0?g++:b++;else if(typeof v==='string'&&v[0]==='−')b++;else if(typeof v==='string'&&v[0]==='+')g++});return g>b?'good':b>g?'bad':''}
function modal(o){/* o: {title,cat,text,html,btns:[{l,h,dis,p}],pick(i),tone} */
 clearTimeout(_mcT);_mLock=false;const m=$('modal'),card=m.querySelector('.card');
 const wasOpen=m.classList.contains('on')&&!m.classList.contains('closing');
 m.classList.remove('closing');
 const[col,ic]=catStyle(o.cat);card.style.setProperty('--cc',col);
 $('mIco').innerHTML=`<svg viewBox="0 0 24 24">${ICO[ic]}</svg>`;
 $('mT').textContent=o.title||title();$('mCat').textContent=o.cat==='Enderun'?edu():(o.cat||'Olay');
 const tarih=curEv&&curEv.id!=='cepheEmri'&&ayli()?`<small class="olay-tarih">${tarihMetni(S.year,gecenAy())} · ${yasMetni(S.p.age,gecenAy())}</small>`:'';
 $('mB').innerHTML=tarih+(o.html||esc(o.text||''));
 $('mC').className='cc';
 $('mC').innerHTML=o.btns.map((b,i)=>`<button data-o="${i}" style="--i:${i}" class="${b.p?'p':''}" ${b.dis?'disabled':''}>${esc(b.l)}${b.h?`<small>${esc(b.h)}</small>`:''}</button>`).join('');
 const alt=$('mAlt');alt.hidden=!o.karar;alt.innerHTML='';alt.onclick=null;
 if(o.karar){
  alt.innerHTML=`<details><summary>Olası sonuçları gör</summary>${o.karar.ozet}<small>Huylar ve zorluk etkileri değiştirebilir.</small></details>`+
   (o.karar.beklet?'<button type="button">Kararı beklet<small>Bu tur içinde altın ünlemle geri dön.</small></button>':'');
  const detay=alt.querySelector('details');
  detay.addEventListener('toggle',()=>{
   if(detay.open&&detay.isConnected)detay.scrollIntoView({block:'nearest'})
  });
  alt.onclick=e=>{
   if(!e.target.closest('button')||_mLock||m.classList.contains('closing'))return;
   _mLock=true;o.karar.beklet()
  }
 }
 $('mC').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled||_mLock||m.classList.contains('closing'))return;_mLock=true;tap(true);
  const i=+b.dataset.o;b.classList.add('picked');$('mC').classList.add('chosen');setTimeout(()=>o.pick(i),o.btns.length>1?190:60)};
 card.classList.remove('good','bad','swap','enter');void card.offsetWidth;
 card.classList.add(wasOpen?'swap':'enter');if(o.tone)card.classList.add(o.tone);
 if(o.tone==='bad'){tap(true);setTimeout(()=>tap(true),120)}
 m.classList.add('on');card.scrollTop=0}
function modalClose(){const m=$('modal');if(!m.classList.contains('on'))return;m.classList.add('closing');clearTimeout(_mcT);_mcT=setTimeout(()=>m.classList.remove('on','closing'),240)}
function ask(t,text,btns,cb){modal({title:t,cat:'Soru',text,btns:btns.map(l=>({l})),pick:i=>{modalClose();cb(i)}})}
