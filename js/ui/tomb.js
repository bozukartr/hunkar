/* tomb.js — ölüm, mezar taşı, lakap, veraset (hanedanı sürdürme) */
function ctxL(){const p=S.p;return{p,f:S.f,st:S.st,sultan:p.phase==='padisah'&&S.ruler===p.name,reign:p.reign,eyalet:S.prov.length,kids:S.kids.length,mahlu:S.mahlu}}
const curLakap=()=>LAKAP.find(l=>l.f(ctxL())).k;
function die(cause){if(S.dead)return;const p=S.p;const ctx=ctxL();S.dead=true;S.q=[];delete S.ertelenen;delete S.soz;curEv=null;modalClose();closeAll();mgClose();
 const lk=LAKAP.find(l=>l.f(ctx)).k;ribs[lk]=(ribs[lk]||0)+1;saveRibs();
 S.dyn.push({n:(ctx.sultan?title():'Şehzade '+p.name),l:lk,y:`${p.born}–${S.year}`,a:p.age,ay:gecenAy(),r:ctx.sultan?`${p.reign} yıl saltanat`:cause});
 L(`${yasMetni(p.age,gecenAy())} · ${cause==='Tahttan feragat etti'?'tahttan feragat ettin':'vefat ettin. Sebep: '+cause}.`,'b');
 S.tomb={lk,cause,sultan:ctx.sultan,t:ctx.sultan?title():'Şehzade '+p.name};tap(true);render();showTomb()}
function showTomb(){const p=S.p,t=S.tomb;
 let heirs=t.sultan?S.kids.filter(k=>k.alive&&k.sex==='e'&&!k.kafes):[];if(S.abd)heirs=heirs.filter(k=>k.id===S.abd);
 heirs.sort((a,b)=>(b.id===S.veliaht)-(a.id===S.veliaht)||b.age-a.age);
 const ep=t.sultan?`${p.reign} yıl hüküm sürdü${S.f.zafer?`, ${S.f.zafer} zafer kazandı`:''}${S.build.length?`, ${S.build.length} eser bıraktı`:''}.`:'Tahtı göremeden göçtü.';
 const sm=[['Yaş',gecenAy()?yasMetni(p.age,gecenAy()):p.age],['Saltanat',p.reign],['Eyalet',S.prov.length],['Zafer',S.f.zafer],['Eser',S.build.length],['Çocuk',S.kids.length]];
 $('tomb').innerHTML=`<div class="stone"><h2>${esc(t.t)}</h2><div class="rib">${esc(t.lk)}</div><p>${p.born} – ${S.year}</p><p>${esc(t.cause)}</p><p class="ep">${esc(ep)}</p><div class="sum">${sm.map(([a,b])=>`<div><b>${b}</b>${a}</div>`).join('')}</div></div>
 <div class="kids">${heirs.length?'<p class="tq">Hanedanı hangi oğlunla sürdüreceksin?</p>'+heirs.map(k=>`<button class="btn r" data-h="${k.id}">Şehzade ${esc(k.name)} (${k.age})${k.id===S.veliaht?' · veliaht':''}</button>`).join(''):''}
 <button class="btn" id="tbNew">Hanedanda yeni bir şehzade olarak doğ</button>
 <button class="btn o" id="tbReset">Yeni hayat ekranına dön</button></div>`;
 $('tomb').classList.add('on');$('tomb').scrollTop=0}
$('tomb').addEventListener('click',e=>{const h=e.target.closest('[data-h]');if(h){tap();return heir(h.dataset.h)}
 const t=S&&S.tomb;if(e.target.id==='tbNew'){tap();newLife({gen:S.gen+1,era:S.era,istanbul:S.istanbul,dyn:S.dyn,year:S.year,st:S.st,prov:S.prov,nat:S.nat,of:S.of,build:S.build,laws:S.laws,diff:S.diff,ruler:t&&t.sultan?null:S.ruler},{rnd:1});begin()}
 if(e.target.id==='tbReset'){tap();$('tomb').classList.remove('on');S=null;try{localStorage.removeItem(SAVE)}catch(x){}showStart()}});
function heir(id){const k=S.kids.find(x=>x.id===id),old=S;const mom=old.harem.find(h=>h.name===k.mother);
 newLife({gen:old.gen+1,era:old.era,istanbul:old.istanbul,dyn:old.dyn,year:old.year,ay:old.ay,st:old.st,prov:old.prov,nat:old.nat,of:old.of,build:old.build,laws:old.laws,diff:old.diff,ruler:old.p.name},{rnd:1});
 S.hekim=old.hekim&&old.hekim.alive?old.hekim:newHekim('Hekimbaşı');
 const p=S.p;p.name=k.name;p.age=k.age;p.born=old.year-k.age;p.sm=cl(k.sm||R(30,80));p.hp=R(65,95);p.akce=kA(R(5,20));p.itb=cl(old.p.itb*.6+20);
 if(k.sancak)p.sancak=k.sancak;S.own=old.own.slice();S.esya=old.esya||{};S.rehin=old.rehin;
 S.konutlar=old.konutlar;S.santiye=old.santiye;S.yapiNo=old.yapiNo;S.kira=old.kira;S.ikamet=old.ikamet;
 S.father={...old.father,id:'f',name:old.p.name,age:old.p.age,alive:old.abd===id,rel:k.rel,sex:'e',at:{}};
 S.mother=mom&&mom.alive?{...mom,id:'m',rel:R(70,95)}:{id:'m',name:k.mother||pick(FN),age:k.age+R(17,25),alive:true,rel:R(70,90),sex:'k',at:{},hy:pick(Object.keys(NHUY))};
 S.sibs=old.kids.filter(x=>x.id!==id).map(x=>({...x,status:x.kafes?'kafes':x.sex==='e'&&x.alive&&x.age>=14?'':x.status,destek:R(10,30)}));
 S.nedim=(old.nedim||[]).filter(x=>x.alive);
 S.log=[];lastLen=0;block();
 L(old.abd===id?`Baban ${old.tomb.t} tahtı sana bıraktı. ${p.age} yaşında padişahsın.`:`Baban ${old.tomb.t}'ın vefatıyla ${p.age} yaşında hanedanın başına geçtin.`,'g');
 L(`Huyun: ${p.tr[0]}. ${TR[p.tr[0]]}.${S.own.length?' Babanın eşyaları sana kaldı.':''}`);
 becomeSultan();if(S.sibs.some(b=>b.alive&&b.sex==='e'&&!b.status&&b.age>=14))S.q.push({id:'kardesler'});
 begin()}
