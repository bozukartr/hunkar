/* npc.js — kişi üretimi, profil, BitLife tarzı etkileşim menüsü ve kişilerin kendiliğinden başlattığı olaylar */
function person(sex,age,role){const av=names();let n,i=0;do{n=pick(sex==='e'?MN:FN)}while(av.includes(n)&&i++<30);
 return{id:uid(),name:n,sex,age,rel:R(40,70),alive:true,role:role||'',hy:pick(Object.keys(NHUY)),
  at:{sad:R(20,90),hirs:R(10,90),din:R(10,90),comert:R(10,90),huysuz:R(5,90)},sm:R(20,90),hp:R(55,95)}}
function newOff(suf){suf=suf||'Paşa';return{id:uid(),name:pick(PRE)+' '+pick(MN)+' '+suf,sad:R(35,80),yet:R(30,85)}}
function newOffices(){const o={};OFF.forEach(([k])=>o[k]=newOff(k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa'));return o}
function relRole(x){const pad=isSultan();
 if(x===S.father)return x.alive?(pad?'Baban · tahtı sana bıraktı':'Baban · Padişah'):'Merhum baban';
 if(x===S.mother)return x.alive?(pad?'Valide Sultan':'Annen'):'Merhum annen';
 if(S.sibs.includes(x))return(x.sex==='e'?'Kardeşin':'Kız kardeşin')+({sultan:' · Padişah',kafes:' · Kafes\'te',surgun:' · Sürgünde',sancak:' · Sancakta'}[x.status]||'');
 if(S.harem.includes(x))return x.gone?'Eski Saray\'da':(x.gozde?'Gözde · ':'')+(x.nikah?'Nikâhlı haseki':'Haseki');
 if(S.kids.includes(x))return(x.sex==='e'?'Şehzade oğlun':'Kızın')+(S.veliaht===x.id?' · veliaht':'')+(x.kafes?' · Kafes\'te':x.sancak?' · '+x.sancak:'')+(x.wed?' · evli':'');
 return{hekim:x.unv||'Hekimin',hoca:'Hocan',arkadas:edu()+' arkadaşın',bey:x.unv||'Sancak beyi',nedim:x.unv||'Nedimin'}[x.role]||''}
const isFam=x=>x===S.father||x===S.mother||S.sibs.includes(x)||S.kids.includes(x);
function profileCard(x){const h=NHUY[x.hy]||{};const a=x.at||{};
 return`<div class="pc"><span class="pcav">${pav(x)}</span><div><h3>${esc(x.name)}</h3><p>${esc(relRole(x))} · ${x.age} yaşında${x.hy?' · '+esc(x.hy):''}</p>${mini(x.rel)}<small>Yakınlık ${x.rel} · ${relWord(x.rel*2-100)}</small></div></div>
 <div class="pstats">${[['Sadakat',a.sad],['Hırs',a.hirs],['Dindarlık',a.din],['Cömertlik',a.comert],['Huysuzluk',a.huysuz],['Zekâ',x.sm]].filter(z=>z[1]!=null).map(([l,v])=>`<div><small>${l}</small>${mini(v,'var(--cob)')}</div>`).join('')}</div>`}
function iact(x,k,o){return A({...o,k:x.id+':'+k,d:{x:x.id}})}
function personScr(x){return()=>{const p=S.p,age=p.age,h=NHUY[x.hy]||{il:1,hk:1,sir:.7,k:[]};const it=[];
 if(!x.alive)return{t:x.name,hero:profileCard(x),items:[{t:x.sur==='azat'?'Haremden ayrıldı':'Vefat etti',s:x.sur==='azat'?'Azat edilip evlendirildi.':'Ruhu şad olsun.'}]};
 if(x.gone)return gonePersonScr(x);
 it.push({sec:'Etkileşim'});
 it.push(iact(x,'soh',{t:'Sohbet et',s:'Konu seç',ic:'chat',icc:'var(--tur)',fn:()=>{push(()=>({t:'Sohbet konusu',items:KONU.map(kn=>({t:kn[0].toUpperCase()+kn.slice(1),fn:()=>{S.done[x.id+':soh']=1;pop();FX(h.k.includes(kn)?`xrel+${R(8,14)} hap+3`:chance(.75)?`xrel+${R(2,5)} sm+1`:'xrel-2',{x:x.id});return h.k.includes(kn)?`${x.name} ${kn} konusunu çok seviyormuş; saatlerce konuştunuz.`:chance(.5)?`${x.name} ile ${kn} üzerine sohbet ettin.`:`${kn} konusu ${x.name}'i pek sarmadı.`}}))}));return undefined}}));
 it.push(iact(x,'ilt',{t:'İltifat et',ic:'tulip',icc:'var(--tur)',fn:()=>{const ok=chance(Math.min(.95,(.45+p.ch/250+x.rel/400)*h.il));if(ok){FX(`xrel+${Math.round(R(5,10)*h.il)}`,{x:x.id});return`${x.name}'e ${pick(['zekâsını','cesaretini','zarafetini','sadakatini','güzel sözlerini'])} övdün; yüzü aydınlandı.`}FX('xrel-3',{x:x.id});return`${x.name} iltifatını dalkavukluk saydı.`}}));
 it.push(iact(x,'vak',{t:'Vakit geçir',ic:'sun',icc:'var(--tur)',fn:()=>{FX(`xrel+${R(4,9)} hap+2`,{x:x.id});return`${x.name} ile ${pick(['bahçede yürüdünüz','çay içip sohbet ettiniz',(isIst()?'Boğaz\'ı seyrettiniz':'gün batımını seyrettiniz'),'birlikte yemek yediniz'])}.`}}));
 if(age>=6)it.push({t:'Birlikte bir şey yap',s:'Av, satranç, okçuluk...',ic:'dice',icc:'var(--tur)',go:()=>togetherScr(x)});
 it.push({t:'Hediye ver',resim:'kutu',s:'Hediye seç',ic:'gift',icc:'var(--gold)',dis:S.done[x.id+':hed'],e:S.done[x.id+':hed']?'bu yıl yapıldı':'',go:()=>giftScr(x)});
 if(isFam(x)&&age<16||x===S.mother||S.harem.includes(x)||S.kids.includes(x))it.push(iact(x,'sar',{t:'Sarıl',ic:'heart',icc:'var(--red)',fn:()=>{FX(`xrel+${R(5,9)} hap+3`,{x:x.id});return`${x.name}'e sıkıca sarıldın.`}}));
 if(age>=8)it.push(iact(x,'sir',{t:'Sır paylaş',s:'Güvenebilir misin?',ic:'lock',icc:'var(--cob)',fn:()=>{if(chance(h.sir*((x.at||{}).sad||50)/100+.2)){FX('xrel+10',{x:x.id});return`${x.name} sırrını sakladı; aranızda derin bir bağ oluştu.`}FX('xrel+2 itb-6');return`${x.name} sırrını saraydaki herkese anlattı!`}}));
 if(age>=6&&(x.age>age||x.role==='hoca'||x.role==='bey'))it.push(iact(x,'nas',{t:'Nasihat iste',ic:'book',icc:'var(--cob)',fn:()=>{FX('sm+2 xrel+3',{x:x.id});return`${x.name}: "${pick(['Sabır acıdır, meyvesi tatlıdır.','Dostunu az, düşmanını çok say.','Kılıç kınında keskin kalır.','Hazineyi halkın gönlü doldurur.','Ulemayı küstürme, ocağı aç bırakma.','Kardeşinin gözüne değil, eline bak.'])}"`}}));
 if(age>=6&&(x===S.father||x===S.mother||(S.sibs.includes(x)&&x.age>age)||x.role==='bey'))it.push(iact(x,'par',{t:'Akçe iste',ic:'coins',icc:'var(--gold)',fn:()=>{const c=((x.at||{}).comert||50)/100;if(chance(.2+c*.5+x.rel/300)){const a=R(2,8)*(x===S.father&&S.father.alive?4:1);FX(`akce+${a}`);return`${x.name} sana ${fK(a)} verdi.`}FX('xrel-4',{x:x.id});return`${x.name}: "Akçe ağaçta mı yetişiyor?"`}}));
 if(age>=5)it.push(iact(x,'sak',{t:'Şaka yap',ic:'dice',icc:'var(--gold)',fn:()=>{const ok=chance(x.hy==='Neşeli'?.8:x.hy==='Kibirli'||x.hy==='Hırçın'?.3:.55);if(ok){FX('xrel+6 hap+3',{x:x.id});return`${x.name}'in ${pick(['sarığına tüy iliştirdin','şerbetine tuz kattın','yolunu bir tavus kuşuyla kestin'])}; kahkahalarla güldü.`}FX('xrel-8',{x:x.id});return`${x.name} şakanı hiç komik bulmadı.`}}));
 it.push({sec:'Sert yollar'});
 if(age>=8)it.push(iact(x,'tar',{t:'Tartış',s:'Karizma belirler',ic:'fire',icc:'var(--red)',fn:()=>{if(chance(prob('ch'))){FX('ch+2 xrel-2',{x:x.id});return`${x.name} ile tartıştın; sonunda sana hak verdi.`}FX('xrel-8 hap-3',{x:x.id});return`${x.name} ile tartışma kavgaya döndü.`}}));
 if(age>=6)it.push(iact(x,'hak',{t:'Hakaret et',ic:'danger',icc:'var(--red)',fn:()=>{FX(`xrel-${Math.round(R(10,20)*h.hk)}`,{x:x.id});if(chance(.5)){FX('hap-4');return`${x.name}'e "${pick(['beyinsiz','korkak','dalkavuk','hilekâr'])}" dedin. O da sana ağır sözlerle karşılık verdi.`}FX('itb-2');return`${x.name}'i herkesin önünde aşağıladın.`}}));
 if(age>=6&&age<=30&&(S.sibs.includes(x)||x.role==='arkadas')&&x.age>=6&&x.age<=35&&x.sex==='e')it.push(iact(x,'kap',{t:'Kapış, güreş tut',s:'Sağlık belirler',ic:'shield',icc:'var(--red)',fn:()=>{if(chance(prob('hp'))){FX('ch+3 xrel-5 hu.kilic+1',{x:x.id});return`${x.name}'i sırtüstü getirdin.`}FX('hp-6 hap-4 xrel-3',{x:x.id});return`${x.name} seni yere serdi.`}}));
 if(age>=12&&(S.sibs.includes(x)||x.role==='bey'||x.role==='nedim'))it.push(iact(x,'ded',{t:'Hakkında dedikodu yay',s:'Desteğini düşürür · ortaya çıkabilir',ic:'eye',icc:'var(--red)',fn:()=>{if(chance(has('Kurnaz')?.8:.6)){if(x.destek)x.destek=Math.max(0,x.destek-R(4,9));S.f.entrika++;FX('destek+2',{x:x.id});DL.push([x.name,'−']);return`${x.name} hakkındaki dedikodun bütün saraya yayıldı.`}FX('xrel-20 itb-6',{x:x.id});return`Dedikodunun kaynağı sen çıktın! ${x.name} seni affetmeyecek.`}}));
 XACTS.forEach(fn=>{const extra=fn(x);if(extra&&extra.length)it.push(...extra)});
 return{t:x.name,hero:profileCard(x),items:it}}}
function togetherScr(x){return{t:`${x.name} ile`,items:[
 {t:'Ava çık',s:'Hap, sağlık',dis:S.p.age<12,fn:()=>{S.done[x.id+':bir']=1;FX(`xrel+${R(6,11)} hap+4 hp+2`,{x:x.id});S.f.av++;pop();return`${x.name} ile ava çıktınız; ${pick(['bir geyik','iki keklik','bir tavşan'])} vurdunuz.`}},
 {t:'Satranç oyna',s:'Zekâ belirler',fn:()=>{S.done[x.id+':bir']=1;pop();if(chance(prob('sm'))){FX('sm+2 xrel+4',{x:x.id});return`${x.name}'i satrançta yendin; rövanş istedi.`}FX('xrel+6',{x:x.id});return`${x.name} seni satrançta mat etti; keyfine diyecek yok.`}},
 {t:'Musiki meclisi kur',s:'Musiki',fn:()=>{S.done[x.id+':bir']=1;pop();FX(`xrel+${R(5,9)} hap+5 hu.musiki+2`,{x:x.id});return`${x.name} ile sabaha kadar fasıl dinlediniz.`}},
 {t:'Ok yarışı yap',s:'Mini oyun',dis:S.p.age<8,fn:()=>{S.done[x.id+':bir']=1;pop();miniOk({title:`${x.name} ile ok yarışı`,shots:3,speed:1},sc=>{DL=[];const win=sc>.5;FX(win?`hu.ok+4 ch+2 xrel-1`:`hu.ok+2 xrel+5`,{x:x.id});const t=win?`Ok yarışını kazandın (${Math.round(sc*100)} puan).`:`${x.name} ok yarışını kazandı (${Math.round(sc*100)} puan).`;L(t,'',DL.slice());toast(t,DL.slice());afterAct()});return undefined}},
 {t:'Bahçede gezin',fn:()=>{S.done[x.id+':bir']=1;pop();FX(`xrel+${R(3,7)} hap+3`,{x:x.id});return`${x.name} ile lâle tarhları arasında gezindiniz.`}}].map(r=>({...r,dis:r.dis||S.done[x.id+':bir'],e:S.done[x.id+':bir']?'bu yıl yapıldı':''}))}}
function giftScr(x){const p=S.p;const own=S.own.map(k=>ITEMS.find(i=>i.k===k)).filter(Boolean);
 return{t:'Hediye seç',note:`Kesende <b>${fA(p.akce)}</b> var.`,items:[{sec:'Satın alıp ver'},...HEDIYE.map(g=>({t:g.t,resim:g.resim,e:fA(kA(g.p),1),dis:p.akce<kA(g.p),fn:()=>{S.done[x.id+':hed']=1;pop();FX(`akce-${g.p} xrel+${g.r}`,{x:x.id});return`${x.name}'e ${g.t.toLowerCase()} hediye ettin.`}})),
  ...(own.length?[{sec:'Eşyalarından ver'},...own.map(i=>({t:i.t,resim:i.k,s:'Eşya senden çıkar',fn:()=>{S.done[x.id+':hed']=1;esCikar(i.k);pop();FX(`xrel+${Math.min(30,8+Math.round(i.p/8))}`,{x:x.id});return`${i.t} artık ${x.name}'in.`}}))]:[])]}}

/* Kişilerin kendiliğinden başlattığı olaylar */
function npcYear(){const pool=shuffle(PEOPLE().filter(x=>x&&x.alive&&!x.gone&&x.age>=6&&x.status!=='sultan'&&x!==S.father||(x===S.father&&x.alive&&S.p.age>=6)));let n=0;
 for(const x of pool){if(n>=2)break;if(!x.alive)continue;if(chance(.06)){const good=x.rel>=45;
  const ty=good?pick(['hediye','davet','sir','nasihat','yardim','dert','para']):pick(['hakaret','iftira','para','dert','kavga']);S.q.push({id:'npc',d:{x:x.id,ty}});n++}}}
SP.npc={cat:'Kişiler',t:d=>{const x=byId(d.x)||{name:'?'};return{
 hediye:`${x.name} sana bir hediye getirdi: ${pick(['işlemeli bir mendil','gümüş bir hokka','bir divan-ı şiir','yeşim bir yüzük'])}.`,
 davet:`${x.name} seni ${pick(['ava','satranç oynamaya','bir musiki meclisine',kirG()])} davet ediyor.`,
 sir:`${x.name} kulağına eğildi: "Sana bir sır vereceğim, kimseye söyleme..."`,
 nasihat:`${x.name} seninle baş başa konuşmak, sana bir nasihatte bulunmak istiyor.`,
 yardim:`${x.name} bir derde düşmüş; senden yardım istiyor.`,
 dert:`${x.name} yanına gelip içini dökmeye başladı.`,
 para:`${x.name} senden ${fK(d.a||(d.a=R(3,15)))} borç istiyor.`,
 hakaret:`${x.name} herkesin önünde seninle alay etti!`,
 iftira:`${x.name}'in senin hakkında yalanlar yaydığını öğrendin.`,
 kavga:`${x.name} seninle kavgaya tutuştu!`}[d.ty]},
 o:d=>{const x={id:d.x};const D={x:d.x};return{
 hediye:[['Teşekkür et','xrel+4 hap+3','Hediyeyi sevinçle kabul ettin.'],['Sen de bir hediye ver','akce-10 xrel+10 hap+3','Hediyeye hediyeyle karşılık verdin.'],['Geri çevir','xrel-10 itb+1','Hediyeyi kibarca geri çevirdin; kırıldı.']],
 davet:[['Kabul et','xrel+8 hap+4 hp+1','Harika bir gün geçirdiniz.'],['Bahane uydur','xrel-3','Davete gitmedin.'],['Başkalarını da çağır','xrel+3 ch+2 itb+1','Kalabalık ve neşeli bir gün oldu.']],
 sir:[{l:'Dinle',fn:()=>{const r=pick(S.sibs.filter(b=>b.alive&&b.sex==='e'))||null;FX('xrel+5 sm+1',D);if(r&&chance(.6)){r.destek=Math.max(0,(r.destek||10)-R(3,6));FX('destek+3');return`${r.name}'in gizli planlarını öğrendin. Bu bilgi işine yarayacak.`}return'Saraydaki küçük bir aşk hikâyesini anlattı. Güldün.'}},['Dinleme, sırları sevmem','xrel-2 itb+2','Sırra kulak vermedin; adın dürüste çıktı.']],
 nasihat:[['Dikkatle dinle','sm+3 xrel+5','Sözleri aklına kazındı.'],['Sabırsızlan','xrel-6','Nasihati yarıda kestin.']],
 yardim:[['Yardım et','akce-15 xrel+12 itb+2 hap+2','Derdine derman oldun.'],['Elinden geleni yap','xrel+5','Bir mektup yazıp işini kolaylaştırdın.'],['Reddet','xrel-10','Kapıyı yüzüne kapattın.']],
 dert:[['Teselli et','xrel+8 hap-1','Uzun uzun dinledin; rahatladı.'],['Konuyu değiştir','xrel-3','Sözünü kestin.']],
 para:[{l:'Ver',fn:()=>{if(S.p.akce<kA(d.a))return'O kadar akçen yok; mahcup oldun.';FX(`akce-${d.a} xrel+10`,D);if(chance(.5)){FX(`akce+${d.a}`);return'Borcunu bir yıl içinde geri ödedi.'}return'Borcu hiç ödemeyecek gibi görünüyor.'},hint:'Akçe ister'},['Reddet','xrel-6','"Kesem boş" dedin.']],
 hakaret:[['Gülüp geç','itb+3 hap-2','Kalabalık senin soğukkanlılığını takdir etti.'],['Ağır bir cevap ver','xrel-10 ch+3','Cevabın dillere düştü.','ch','xrel-10 itb-3','Cevabın pek yerini bulmadı.'],['Babana şikâyet et','xrel-15 frel-2','Şikâyet ettin; biraz çocukça göründü.']],
 iftira:[['Yüzleş','xrel+4 itb+3','Yüz yüze konuştunuz; özür diledi.','ch','xrel-12','Yüzleşme kavgaya döndü.'],['Sen de onun hakkında konuş','xrel-15 itb-2','Dedikodu savaşı başladı.'],['Sessiz kal','itb-4','Yalanlar yayıldı.']],
 kavga:[['Karşılık ver','ch+3 xrel-6','Kavgadan galip çıktın.','hp','hp-8 hap-4','Kavgada hırpalandın.'],['Uzaklaş','itb+2 xrel-2','Kavgaya girmedin.']]}[d.ty].map(c=>Array.isArray(c)?{l:c[0],f:c[1],r:c[2],p:c[3],ff:c[4],fr:c[5],d:D}:c)}};
