/* main.js — yeni hayat kurulumu, yıl döngüsü (Yaş), sekmeler ve açılış */
function newLife(keep,o){o=o||{};
 if(o.rnd){const ek0=keep?keep.era:pick(['yukselme','yukselme','kurulus','duraklama','gerileme']);o={...o,sehir:pick(Object.keys(SEHIR).filter(k=>SEHIR[k].y0<=(keep?keep.year:ERA[ek0].y))),anne:pick(Object.keys(ANNE)),sira:pick(Object.keys(SIRA)),era:ek0,tr:'Rastgele',df:o.df||(keep&&keep.diff)||'normal',pts:{hp:0,hap:0,sm:0,ch:0}}}
 const ek=keep&&keep.era?keep.era:(o.era||'yukselme'),era=ERA[ek];
 const tr=o.tr&&o.tr!=='Rastgele'?o.tr:pick(STARTTR);
 const father=person('e',R(24,42),'baba');father.id='f';father.rel=R(40,70);if(keep&&keep.ruler)father.name=keep.ruler;
 const mother=person('k',R(17,28),'anne');mother.id='m';mother.rel=R(70,95);
 S={v:3,era:ek,diff:o.df||(keep&&keep.diff)||'normal',gen:keep?keep.gen:1,dyn:keep?keep.dyn:[],year:keep?keep.year:era.y,ay:keep?.ay||0,
  p:{name:'?',age:0,hp:R(60,90),hap:R(65,92),sm:R(20,80),ch:R(20,80),itb:R(40,60),akce:0,phase:'bebek',sancak:'',destek:R(8,16),not:50,reign:0,kafes:0,born:0,tr:[tr],unvan:'Han',sehir:o.sehir||'İstanbul',
   hu:{kilic:R(0,10),ok:R(0,10),hat:R(0,10),siir:R(0,10),musiki:R(0,10),kuyum:0}},
  father,mother,sibs:[],harem:[],kids:[],hoca:[],arkadas:[],beyler:[],nedim:keep&&keep.nedim?keep.nedim:[],own:[],build:keep&&keep.build?keep.build:[],laws:keep&&keep.laws?keep.laws:[],veliaht:null,
  of:keep&&keep.of?keep.of:newOffices(),ruler:father.name,st:keep?keep.st:{...era.st},vergi:2,
  prov:keep&&keep.prov?keep.prov:[...era.core,...era.ext].map(n=>({n,u:R(10,35),w:R(2,5)})),istanbul:keep?!!keep.istanbul:era.y>=1453,
  nat:keep&&keep.nat?keep.nat:newNats(era),
  f:{zafer:0,yenilgi:0,fetih:0,insa:0,av:0,siir:0,divan:0,kanun:0,borc:0,idam:0,sehit:0,entrika:0,firar:0},
  log:[],done:{},seen:{},q:[],dead:false,tomb:null,mahlu:false,abd:null};
 hazineBagla();const p=S.p;p.born=S.year;if(has('Hastalıklı'))p.hp=R(40,70);
 if(p.sehir&&SEHIR[p.sehir]&&SEHIR[p.sehir].y0>S.year)p.sehir='Bursa';
 S.hekim=newHekim('Hassa hekimi');
 const ag=o.sira?SIRA[o.sira].ag:R(0,3);
 for(let i=0;i<ag;i++){const s=person('e',R(1,10),'kardes');s.destek=R(5,12)+s.age;S.sibs.push(s)}
 for(let i=0,n=R(0,2);i<n;i++)S.sibs.push(person('k',R(0,9),'kardes'));
 p.name=o.nm&&o.nm.trim()?o.nm.trim().slice(0,16):person('e',0).name;
 block();DL=[];
 if(o.sehir&&SEHIR[o.sehir])FX(SEHIR[o.sehir].f);
 if(o.anne&&ANNE[o.anne]){FX(ANNE[o.anne].f);p.destek=cl(p.destek+ANNE[o.anne].destek)}
 if(o.pts){p.hp=cl(p.hp+o.pts.hp*3);p.hap=cl(p.hap+o.pts.hap*3);p.sm=cl(p.sm+o.pts.sm*3);p.ch=cl(p.ch+o.pts.ch*3)}
 L(`${S.year}. ${p.sehir} sarayında bir şehzade olarak dünyaya geldin. Adını ${p.name} koydular.`);
 L(`Baban Sultan ${father.name} Han (${father.age}), annen ${o.anne&&o.anne!=='Haseki'?o.anne.toLowerCase()+' ':''}${mother.name} Hatun (${mother.age}).`);
 L(`Dönem: ${era.t} (${era.d.toLowerCase()}). Huyun: ${tr}.`);
 const b=S.sibs.filter(x=>x.sex==='e').length;
 if(b)L(`${b} ağabeyin var. Taht yolu kalabalık.`,'b');else L('Babanın tek oğlusun. Taht yolu açık görünüyor.','g')}

function ageUp(){if(!S||S.dead||S.q.length||curEv)return;
 if(S.ertelenen){
  S.q.push(S.ertelenen);delete S.ertelenen;return nextEvent()
 }
 const p=S.p,ay=gecenAy()+adimAy();
 S.ay=ay%12;DL=[];
 if(ay<12){
  block();
  if(S.santiye&&insaatKalan(S.santiye)<=0)insaatYil();
  rehinKontrol();
  if(isSultan())fermanSonuclari();
  donemOlayi();
  return adimBitir()
 }
 // Bir adım en fazla 12 ay. Yıllık hesaplar yalnızca yıl değiştiğinde kapanır.
 p.age++;S.year++;S.done={};
 PEOPLE().forEach(x=>{if(x&&x.alive)x.age++});
 block();
 if(p.age>35)p.hp=cl(p.hp-R(0,p.age>60?5:2));if(has('Hastalıklı'))p.hp=cl(p.hp-1);
 p.hap=cl(p.hap+R(-4,3));
 itemsYear();
 if(p.phase==='bebek'&&p.age<=5)L(p.age===1?'İlk adımlarını attın.':pick(['Dadın sana ninni söyledi.',...(S.father.alive?['Babanın sakalını çektin. Herkes güldü.']:[]),'Bahçede kelebek kovaladın.','Havuza taş attın.',...(S.mother.alive?['Annenin dizinde masal dinledin.']:[])]));
 if(p.phase==='bebek'&&p.age>=6){p.phase='cocuk';enderunStart()}
 else if(p.phase==='cocuk'){enderunYear();if(p.age>=14&&S.father.alive){p.phase='sancak';sancakStart()}}
 keseYil();esyaYil();yasamYil();
 if(p.phase==='padisah'){p.reign++;economy()}
 if(p.phase==='kafes'||p.phase==='surgun'){p.kafes+=p.phase==='kafes'?1:0;p.hap=cl(p.hap-R(1,4));L(p.phase==='surgun'?pick(['Yabancı sarayda bir yıl daha geçti.','Vatan hasreti içini yakıyor.']):pick(['Kafes\'te bir yıl daha geçti.','Pencereden bayram alaylarını seyrettin.','Kafes\'in duvarları seni boğuyor.']))}
 S.sibs.forEach(b=>{if(!b.alive)return;if(b.sex==='e'&&b.age>=14&&!b.status)b.destek=Math.min(100,(b.destek||10)+R(0,4));
  if(chance(.004+(b.age>50?.03:0))){b.alive=false;L(`${b.sex==='e'?'Kardeşin':'Kız kardeşin'} ${b.name} vefat etti.`,'b');p.hap=cl(p.hap-5);
   if(b.status==='sultan'&&(p.phase==='kafes'||p.phase==='surgun')&&chance(.6))S.q.push({id:'kafesCikis'})}});
 if((p.phase==='kafes'||p.phase==='surgun')&&!S.q.length&&chance(.035+p.destek/1200))S.q.push({id:'kafesCikis'});
 if(S.father.alive&&p.phase==='padisah'&&chance(S.father.age>55?.08:.03)){S.father.alive=false;L(`Baban ${S.father.name} vefat etti.`,'b');p.hap=cl(p.hap-8)}
 if(S.father.alive&&['bebek','cocuk','sancak'].includes(p.phase)){const fa=S.father.age;
  if(chance(fa>44?(fa-40)*.012:.004)){S.father.alive=false;L(`Baban Sultan ${S.father.name} Han vefat etti.`,'b');p.hap=cl(p.hap-10);S.q.push({id:'tahtBos'})}
  else if(fa<56&&chance(.1)){const s=person(chance(.5)?'e':'k',0,'kardes');s.destek=R(3,8);S.sibs.push(s);L(`Babanın bir ${s.sex==='e'?'oğlu':'kızı'} daha oldu: ${s.name}.`)}}
 haremYear();hekimYear();
 [S.mother,...S.harem,...S.kids,...(S.hoca||[]),...(S.beyler||[]),...(S.nedim||[]),...(S.hekim?[S.hekim]:[])].forEach(x=>{if(x&&x.alive&&!x.gone&&chance(x.age>55?(x.age-50)*.01:x.age<3?.02:.003)){x.alive=false;L(`${x===S.mother?'Annen '+x.name:x.name} vefat etti.`,'b');p.hap=cl(p.hap-(x===S.mother?15:S.kids.includes(x)?12:4));if(S.veliaht===x.id)S.veliaht=null}});
 PEOPLE().forEach(x=>{if(x&&x.alive)x.rel=cl(x.rel-R(0,3))});
 if(p.phase==='bebek'){if(chance(.4))rollEvents(1)}
 else rollEvents(p.phase==='padisah'?1+(chance(.5)?1:0)+(chance(.15)?1:0):chance(.8)?1:0);
 if(p.age>=6)npcYear();rastgeleYear();
 if(p.phase==='padisah'){const reb=S.sibs.filter(b=>b.alive&&b.sex==='e'&&(b.status==='sancak'||b.status==='surgun'));if(reb.length&&chance(.12-(p.itb>70?.05:0)))S.q.push({id:'kardesIsyan',d:{k:pick(reb).id}})}
 const dp=p.hp<=0?1:((p.age>50?((p.age-50)**2)*.0006:0)+(p.hp<20?.08:0)+.002)*(1.15-(S.hekim?S.hekim.yet:50)/330);
 if(chance(dp)){die(p.hp<=0?'Ağır hastalık':p.age>60?pick(['Yaşlılık','Nikris hastalığı','Kalp sektesi']):pick(['Ani bir humma','Zatürre','Kalp sektesi']));return}
 if(!S.q.length)donemOlayi();
 adimBitir()}
function adimBitir(){
 sozVakti();emirRaporlari();sarayVakti();seferVakti();hedefCheck();if(S.dead)return;tap(true);if(!S.q.length)yearPop(S.p.age);nextEvent()}

function yearPop(a){const el=document.createElement('div');el.className='ypop';el.textContent=ayli()?yasMetni(a,gecenAy())+' · '+tarihMetni(S.year,gecenAy()):a+' yaşındasın';$('app').appendChild(el);setTimeout(()=>el.remove(),1300)}
const PHSCR={bebek:bebekScr,cocuk:enderunScr,sancak:sancakScr,padisah:saltanatScr,kafes:kafesScr,surgun:surgunScr};
function begin(){if(S){hazineBagla();if(!S.hedef)hedefInit()}$('start').classList.remove('on');$('tomb').classList.remove('on');$('stack').classList.remove('over');closeAll();curEv=null;lastLen=0;render();nextEvent()}
$('bAge').onclick=()=>{if(!S||S.dead)return;if(S.q.length||curEv){nextEvent();return}ageUp()};
document.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=motif(el.dataset.icon));
$('openAtlas').onclick=()=>S&&!S.dead&&push(atlasScreen());
$('bTask').onclick=()=>S&&!S.dead&&push(PHSCR[S.p.phase]);
$('bAsset').onclick=()=>S&&!S.dead&&push(mulkSekme(S.santiye?'konut':'carsi'));
$('keseBtn').onclick=()=>S&&!S.dead&&push(mulkSekme('kese'));
$('bRel').onclick=()=>S&&!S.dead&&push(relScr);
$('bAct').onclick=()=>S&&!S.dead&&push(aktiviteScr);
$('menuBtn').onclick=()=>S&&!S.dead&&push(menuScr);
$('av').onclick=$('whoBtn').onclick=()=>S&&!S.dead&&push(profileScr);
addEventListener('keydown',e=>{if(e.key==='Escape'&&UI.stack.length)pop()});
buildEVM();
function start(d){if(d&&d.v===3&&d.p)S=d;
 setTimeout(()=>$('splash').classList.add('gone'),STANDALONE?350:700);
 if(S&&!S.dead){begin()}else if(S&&S.dead&&S.tomb){render();showTomb()}else{S=null;showStart()}}
window.claude?.hot?.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??null);
window.__H={ageUp,get S(){return S},set S(v){S=v},die,get EVM(){return EVM},SP};
