/* modal.js — olay kartı (BitLife tarzı açılır pencere) ve basit sorular */
let curEv=null;
function modal(o){/* o: {title,cat,text,html,btns:[{l,h,dis,p}],pick(i)} */
 $('mT').textContent=o.title||title();$('mCat').textContent=o.cat||'Olay';
 $('mB').innerHTML=o.html||esc(o.text||'');
 $('mC').innerHTML=o.btns.map((b,i)=>`<button data-o="${i}" class="${b.p?'p':''}" ${b.dis?'disabled':''}>${esc(b.l)}${b.h?`<small>${esc(b.h)}</small>`:''}</button>`).join('');
 $('mC').onclick=e=>{const b=e.target.closest('[data-o]');if(!b||b.disabled)return;tap(true);o.pick(+b.dataset.o)};
 const m=$('modal');m.classList.add('on');m.querySelector('.card').scrollTop=0}
function modalClose(){$('modal').classList.remove('on')}
function ask(t,text,btns,cb){modal({title:t,cat:'Soru',text,btns:btns.map(l=>({l})),pick:i=>{modalClose();cb(i)}})}
