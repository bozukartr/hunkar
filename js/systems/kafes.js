/* kafes.js — Kafes hayatı, kaçış mini oyunu ve sürgün */
function kafesScr(){const p=S.p;return{t:'Kafes',right:'Destek '+p.destek,note:`Kardeşin Sultan ${esc(S.ruler)} hüküm sürüyor. Taraftar desteğin <b>${p.destek}</b>.`,items:[
 ...sehzadeSatirlar(),{sec:'Günler'},
 A({k:'kfkitap',t:'Kitaplara gömül',s:'Zekâ',f:'sm+3',r:'Kafes\'in loş odasında eski bir tarih kitabını bitirdin.'}),
 A({k:'kfmusiki',t:'Ney üfle',s:'Musiki, mutluluk',f:'hu.musiki+4 hap+2',r:'Ney sesin Kafes\'in duvarlarında yankılandı.'}),
 A({k:'kfhat',t:'Hat meşk et',s:'Hat',f:'hu.hat+4',r:'Bir levha yazıp duvara astın.'}),
 A({k:'kftesbih',t:'Sabret, tefekkür et',s:'Mutluluk',fn:()=>{FX('hap+4');return isIst()?'Pencereden Boğaz\'ı seyrederek sabrettin.':'Pencereden bahçeyi seyrederek sabrettin.'}}),
 {sec:'Kurtuluş'},
 A({k:'kftaraf',t:'Gizlice taraftar topla',s:'Destek artar · yakalanma riski',fn:()=>{if(chance(has('Kurnaz')?.05:.1)){die('Kafes\'te idam edildi');return null}FX('destek+5');return'Bir hadım ağa aracılığıyla dışarıya mektuplar gönderdin.'}}),
 A({k:'kfkac',t:'Kaçmayı dene',s:'Mini oyun · yakalanırsan ağır olur',fn:()=>{miniKacis({title:'Kafes\'ten kaçış',n:6},ok=>{DL=[];let t;
  if(ok){p.phase='surgun';S.f.firar=1;setHekim('Misafir olduğun sarayın hekimi');FX('hap+8 destek-5');t=`Bir gece Kafes'ten kaçıp ${isIst()?"Galata'dan":'bir limandan'} bir gemiye bindin. Artık sürgündesin.`}
  else if(chance(.2)){die('Kaçarken yakalanıp idam edildi');return}
  else{FX('destek-10 hap-10 hp-5');t='Bostancılar seni yakaladı. Kafes\'in kapısına iki nöbetçi daha kondu.'}
  L(t,ok?'g':'b',DL.slice());toast(t,DL.slice());afterAct()});return undefined}}),
 A({k:'kfdarbe',t:'Darbe girişiminde bulun',s:'Destek 60+ olmalı',dis:p.destek<60,fn:()=>{S.q.push({id:'darbe'});return null}})]}}
function surgunScr(){const p=S.p;const al=S.nat.map((x,i)=>[x,i]).filter(([x])=>x.rel>-20);return{t:'Sürgün',right:'Destek '+p.destek,note:`Yabancı bir sarayda misafirsin. Kardeşin Sultan ${esc(S.ruler)} hüküm sürüyor.`,items:[...sehzadeSatirlar(),
 A({k:'sgmek',t:'Vatana gizli mektuplar yaz',s:'Taraftar desteği',f:'destek+5',r:'Mektupların Anadolu beylerine ulaştı.',p:.85,ff:'destek-3',fr:'Bir mektubun ele geçti.'}),
 A({k:'sgdil',t:'Yeni bir dil öğren',f:'sm+4',r:'Sarayın dilini öğrendin.'}),
 A({k:'sgyas',t:'Sürgünde huzurla yaşa',f:'hap+6',r:'Bir süreliğine tahtı düşünmedin.'}),
 A({k:'sgaf',t:'Affını dileyip geri dön',s:'Kafes\'e dönersin',fn:()=>{p.phase='kafes';FX('hap-4');return'Kardeşine af dilekçesi yazdın; Kafes\'e geri döndün.'}}),
 {sec:'Taht için ordu iste'},...al.map(([x,i])=>A({k:'sgord',t:x.n+' hükümdarından ordu iste',s:`${relWord(x.rel)} · ${pwWord(x.pw)}`,fn:()=>{S.q.push({id:'surgunSefer',d:{n:i}});return null}}))]}}
SP.surgunSefer={cat:'Taht',t:d=>`${nat(d.n).n} hükümdarı sana bir ordu vermeyi kabul etti. Sınırda bekliyorlar. Kardeşinin tahtına yürüyecek misin?`,o:d=>[
 {l:'Yürü!',p:'destek',fn:()=>{const s=S.p.destek+nat(d.n).pw*.4+R(0,40);if(s>S.st.ord*.8+R(20,60)){S.sibs.forEach(b=>{if(b.status==='sultan')b.alive=false});becomeSultan();FX('itb-6');return`Kardeşinin ordusu dağıldı! ${pay()} kapılarını sana açtı.`}if(chance(.5)){die('Taht için yürürken savaşta öldü');return null}FX('destek-15 hap-8');return'Ordun yenildi; sürgüne geri döndün.'}},
 ['Henüz değil','destek-2','Vakit kazandın.']]};
