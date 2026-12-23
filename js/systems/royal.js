/* royal.js — saltanat: devlet menüsü, hünkârlık (halka hizmet, hiçe sayma, unvan, kanun, idam, nedimler), vezirler, eyaletler */
function becomeSultan(){const p=S.p;S.naib=null;if(S.hekim&&S.hekim.alive){S.hekim.unv='Hekimbaşı'}p.phase='padisah';p.reign=0;p.exile=0;p.unvan=p.unvan||'Han';S.ruler=p.name;if(S.st.hz<20)S.st.hz=30;if(hami())chain({id:'ahd'});chain({id:'culus'});tab='devlet';naibBasla()}
function abdicate(id){S.abd=id;S.p.phase='padisah';die('Tahttan feragat etti')}
function addBuild(t){S.build.push(`${title().replace(/ Han$/,'')} ${t}`);S.f.insa++}

function saltanatScr(e){const p=S.p,st=S.st,vt=['','Düşük','Orta','Yüksek'][S.vergi],seg=(e&&e.seg)||'devlet',nb=naibli();
 const dash=`<div class="dash">${[['Hazine',st.hz,'coins',fA(st.ha,1)],['Ordu',st.ord,'shield'],['Donanma',st.don,'ship'],['Halk',st.halk,'kin'],['Yeniçeri',st.yen,'sword'],['Ulema',st.ulm,'scroll']].map(([l,v,i,x],j)=>`<button data-karar="${j}" style="--c:${color(v)}">${motif(i)}<b>${x||v}</b><small>${l}</small></button>`).join('')}</div>`;
 const T={
 devlet:[
  ...(S.cephe?seferSatirlari().slice(0,1):[]),
  {t:'Hünkâr Atlası',s:pay()+' · '+S.prov.length+' eyalet',ic:'atlas',go:atlasScreen()},
  {t:'Divan-ı Hümâyun\'u topla',s:S.done.divan?'Olağanüstü divan ve vezirlerin gündemi':'Gündem seç · Olağan ve olağanüstü divan',ic:'palace',go:divanScr},
  {t:'Vezirler',s:`Sadrazam ${esc(S.of.sadr.name)} · ${OFF.filter(([k])=>emirBul(k)||ozelEmir(k)).length} faal emir`,ic:'turban',go:officesScr},
  mahfilSatir(),
  {t:'Eyaletler',s:`${S.prov.length} eyalet · gelir ${fA(gelirTaban(),1)}`,ic:'castle',go:provsScr},
  {t:'Dış ilişkiler',s:`${S.nat.filter(n=>n.trib).length} haraçgüzar · ${S.nat.filter(n=>n.ally).length} müttefik`,ic:'flag',go:natsScr},
  {t:'Hazine-i Âmire',s:`Bakiye ${fA(st.ha,1)} · vergi ${vt.toLowerCase()}`,ic:'coins',go:hazineScr},
  {t:'Ferman yaz',s:`${FERMAN.length} ferman ve buyruk · bu yıl ${ferKalan()} hak`,ic:'scroll',e:ferKalan()>0?String(ferKalan()):'',go:fermanScr},
  {t:'Kanunlar',s:`${S.laws.length} kanun yürürlükte · ${LAWS.filter(lawOk).length} tasarı hazır`,ic:'scales',go:kanunlarScr}],
 ordu:[
  ...seferSatirlari(),
  siyasetSatir('ordu'),...['kara','deniz','ocak'].map(meseleSatir),{sec:'Sefer ve hazırlık'},
  A({k:'asker',t:'Asker topla',s:'Kaç bin nefer yazılacağını sen seç',ic:'shield',icc:'var(--red)',nb:1,amt:{min:2,max:30,v:8,birim:v=>v+' bin nefer',on:v=>`Maliyet <b>${fA(Math.round(v*.8)*birim())}</b> · Ordu +${Math.round(v*.7)} · Halk −${Math.max(1,Math.round(v*.2))}`,fn:v=>{const c=Math.round(v*.8);if(S.st.hz<c)return'Hazine bu kadar askere yetmiyor.';FX(`hz-${c} ord+${Math.round(v*.7)} halk-${Math.max(1,Math.round(v*.2))}`);return`${v} bin yeni nefer yazıldı.`}}}),
  A({k:'tersane',t:'Tersanede gemi yaptır',s:'Kaç kadırga yapılacağını sen seç',ic:'ship',icc:'var(--red)',nb:1,amt:{min:5,max:60,step:5,v:20,birim:v=>v+' kadırga',on:v=>`Maliyet <b>${fA(Math.round(v*.25)*birim())}</b> · Donanma +${Math.round(v*.2)}`,fn:v=>{const c=Math.round(v*.25);if(S.st.hz<c)return'Hazine bu kadar gemiye yetmiyor.';FX(`hz-${c} don+${Math.round(v*.2)}`);return`${isIst()?'Haliç':'Gelibolu'} tersanesinden ${v} kadırga indi.`}}}),
  A({k:'bahsis2',t:'Yeniçerilere bahşiş',s:'Miktarı sen seç',ic:'coins',icc:'var(--red)',nb:1,amt:{min:2,max:20,v:8,birim:v=>fA(v*birim()),on:v=>`Yeniçeri sadakati +${Math.round(v*1.1)}`,fn:v=>{if(S.st.hz<v)return'Hazine yetmiyor.';FX(`hz-${v} yen+${Math.round(v*1.1)}`);return'Ocağa bahşiş dağıtıldı; kazanlar sevinçle vuruldu.'}}}),
  A({k:'teftisO',t:'Orduyu teftiş et',s:'Ordu ve yeniçeri biraz düzelir',ic:'shield',icc:'var(--red)',fn:()=>{FX('ord+4 yen+3 ch+1');return`${cap1(atmL())} orduyu bizzat teftiş ettin.`}})],
 hunkar:[
  ...['mahkeme','itibar','merasim','halk','ulema'].map(meseleSatir),{sec:'Hükümdarın yetkileri'},
  A({k:'hizmet',t:'Halka hizmet et',s:'İtibar ve halk',ic:'kin',icc:'var(--tur)',go:hizmetScr}),
  A({k:'hice',t:'Halkı hiçe say',s:'Keyfine göre davran · itibar düşer',ic:'danger',icc:'var(--tur)',go:hiceScr}),
  A({k:'unvan',t:'Unvan seç',s:'Şu an: '+p.unvan,ic:'turban',icc:'var(--tur)',nb:1,go:unvanScr}),
  A({k:'idam',t:'Siyaset (idam) fermanı',s:nb?'Naiplik sürerken idam fermanı verilemez':'Hedef seç',ic:'sword',icc:'var(--tur)',dis:nb,go:idamScr}),
  {t:'Ünlülerle görüş',s:`${(S.nedim||[]).filter(x=>x.alive).length} nedim`,ic:'kin',icc:'var(--tur)',go:unluScr},
  A({k:'selamlik',t:'Cuma selamlığına çık',s:'Halk ve ulema',ic:'palace',icc:'var(--tur)',f:'halk+3 ulm+2 itb+2',r:'Selamlık alayında halk yolunu doldurdu.'})],
 saray:[
  hanedanDersi(),siyasetSatir('saray'),...['mutfak','sarayOkul','kapilar'].map(meseleSatir),{sec:'Saray hayatı'},
  A({k:'insa',t:'Eser inşa ettir',s:`${S.build.length} eser`,ic:'palace',icc:'var(--gold)',nb:1,go:insaScr}),
  A({k:'nedimM',t:'Nedimlerinle sohbet meclisi',s:'Mutluluk',ic:'chat',icc:'var(--gold)',f:'hap+5 sm+1',r:'Gece şiir, musiki ve sohbetle geçti.'}),
  {t:'Hekim',s:S.hekim?S.hekim.name+' · '+S.hekim.unv:'Sağlığın için',ic:'cross',icc:'var(--gold)',go:hekimScr},
  {t:'Tahttan feragat et',s:'Bir oğluna tahtı bırak',ic:'flag',icc:'var(--gold)',dis:!S.kids.some(k=>k.alive&&k.sex==='e'&&k.age>=12&&!k.kafes),go:feragatScr}]};
 return{t:'Saltanat',right:p.unvan,hero:dash,mount:saltanatBagla,
  note:nb?`<b>Naiplik sürüyor.</b> "Naib onayı" yazan kararlar ${esc(naibKim().kisa)}'nın onayına bağlı.`:`İtibarın <b>${p.itb}</b>. Yüksek itibar isyanları önler; düşük itibarla sert kararlar tehlikelidir.`,
  segs:[['devlet','Devlet'],['ordu','Ordu'],['hunkar','Hünkârlık'],['saray','Saray']],items:[...(seg==='devlet'?naibSection():[]),{sec:''},...T[seg]]}}
function divanScr(){const g=(t,s,fx,r,extra)=>({t,s,dis:!!S.done.divan||!!hukumEngel(fx),e:S.done.divan?'Bu yıl yapıldı':hukumEngel(fx),fn:()=>{
  if(S.done.divan||hukumEngel(fx))return;
  S.done.divan=1;S.f.divan++;if(extra)extra();hukumEtki(fx);pop();return r
 }});
 return{t:'Divan gündemi',items:[
 meseleSatir('divan'),{t:'Vezirlerin gündemi',ic:'turban',s:'Hususi kabul ve vazife raporları',go:officesScr},{sec:'Olağan divan · Yılda bir'},
 g('Adalet divanı','Halkın şikâyetlerini dinle','halk+5 sm+1 itb+2','Divanda halkın şikâyetlerini bizzat dinledin.'),
 g('Kanunname hazırlat','Kalıcı düzen · ulema itiraz edebilir',`halk+3 ulm-${R(0,4)} sm+1`,'Nişancıya yeni bir kanunname hazırlattın.',()=>S.f.kanun++),
 g('Tımar düzenlemesi','Ordu artar','ord+6 hz-4','Boşalan tımarlar yiğit sipahilere dağıtıldı.'),
 g('Narh belirle','Fiyatları sabitle, halk rahatlar','halk+4 hz-3','Ekmek ve et fiyatlarına narh kondu.'),
 g('Eyaletleri teftiş ettir','Bütün eyaletlerde huzursuzluk azalır','hz-5','Müfettişler bütün eyaletleri dolaştı.',()=>{S.prov.forEach(v=>v.u=Math.max(0,v.u-6));DL.push(['Huzursuzluk',-6])}),
 g('Şeyhülislâma danış','Ulema desteği','ulm+6','Şeyhülislâmla devlet işlerini istişare ettin.'),
 g('Hazine hesaplarını incele','Defterdarın kaçağını yakala','hz+6 sm+1','Defterlerdeki açığı bizzat buldun.')]}}
function officesScr(){return{t:'Vezirler',note:'Ehliyetli bir defterdar hazineyi, kaptan donanmayı, ağa ocağı, şeyhülislâm ulemayı besler. Sadrazam seferlerde serdar olur.',items:OFF.map(([k,t])=>{const o=S.of[k];return{t:o.name,s:`${t} · Sadakat ${o.sad} · Ehliyet ${o.yet}`+mini(o.yet,'var(--tur)'),e:emirBul(k)||ozelEmir(k)?'Görevde':'',ic:'turban',go:()=>officeScr(k)}})}}
function officeScr(k){const o=S.of[k],t=OFF.find(x=>x[0]===k)[1],suf=k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa';return{t:o.name,hero:makamKart(k),items:[...vezirSatirlari(k),
 A({k:'of'+k+'h',dis:!!hukumEngel('hz-3'),t:'Hil\'at ve hediye ver',s:'Sadakat artar',e:'−'+fA(3*birim(),1),en:1,fn:()=>{FX('hz-3');hatirla(o,'Hil’at giydirdi.',6);o.sad=cl(o.sad+R(8,14));DL.push([o.name,'+']);return`${o.name}'ya samur kürk giydirdin.`}}),
 A({k:'of'+k+'d',t:'Azarla',s:'Ehliyet artar, sadakat düşer',fn:()=>{hatirla(o,'Divanda herkesin önünde azarladı.',-8);o.yet=cl(o.yet+R(3,7));o.sad=cl(o.sad-R(4,9));return`${o.name}'yı divanda herkesin önünde azarladın.`}}),
 A({k:'of'+k+'t',t:'Görevini denetle',s:'Kaçak varsa yakalarsın',fn:()=>{if(acikTahsil(o)){hatirla(o,'Hesap açığını tahsil etti.',-5);FX('itb+2');o.sad=cl(o.sad+5);return`${o.name}'nın hesaplarında kaçak buldun ve geri aldın.`}FX('sm+1');return`${o.name}'nın işleri yolunda çıktı.`}}),
 {t:'Azlet, yerine dilediğini ata',s:'Adaylar, yakın çevren ya da becayiş',ic:'turban',icc:'var(--cob)',nb:1,go:()=>atamaScr(k)},
 A({k:'of'+k+'i',t:'Siyaseten idam ettir',s:naibli()?'Naiplik sürerken verilemez':'Malları hazineye geçer · diğer vezirler korkar',dis:naibli(),fn:()=>{S.f.idam++;FX('hz+'+R(6,16)+' itb-4');OFF.forEach(([x])=>{if(x!==k)S.of[x].sad=cl(S.of[x].sad-6)});if(k==='aga')FX('yen-10');if(k==='seyh')FX('ulm-15');if(has('Merhametli'))FX('hap-10');const nm=o.name;S.of[k]=newOff(suf);pop();return`${nm} idam edildi; malları müsadere edildi. Yerine ${S.of[k].name} geldi.`}})]}}
function provsScr(){return{t:'Eyaletler',note:`Yıllık vergi geliri <b>${fA(gelirTaban())}</b>. Huzursuzluk 80'i geçerse isyan çıkabilir.`,items:S.prov.map((v,i)=>({t:v.n,ic:'castle',s:`Gelir ${fA(provGelir(v),1)} · Huzursuzluk ${v.u}`+mini(v.u,v.u>70?'var(--red)':v.u>40?'var(--gold)':'var(--tur)'),e:v.u>70?'isyan riski':'',en:1,go:()=>provScr(i)}))}}
function provScr(i){const v=S.prov[i],k='pv'+v.n,d=x=>()=>{S.done[k]=1;const r=x();return r};const u=S.done[k];return{t:v.n,note:`Gelir <b>${fA(provGelir(v))}</b> · Huzursuzluk <b>${v.u}</b>${u?' · bu yıl bir karar verildi':''}`,items:[
 {t:'Beylerbeyi: '+beyOf(v).name,s:`Sadakat ${beyOf(v).sad} · Ehliyet ${beyOf(v).yet}`+mini(beyOf(v).yet,'var(--tur)'),ic:'turban',icc:'var(--cob)',go:()=>beyScr(i)},{t:'Eyalete heyet gönder',ic:'scroll',s:'Mahkeme, esnaf, erzak ve yerel idare',go:()=>eyaletHeyet(i)},{sec:'Eyalet kararları'},
 {t:'Beylerbeyini denetle',s:'Huzursuzluk −12',e:'−'+fA(2*birim(),1),en:1,dis:u,fn:d(()=>{v.u=Math.max(0,v.u-12);FX('hz-2');DL.push(['Huzursuzluk',-12]);return`${v.n} beylerbeyi teftiş edildi.`})},
 {t:'Asker yerleştir',s:'Huzursuzluk −20 · ordu −3',dis:u,fn:d(()=>{v.u=Math.max(0,v.u-20);FX('ord-3');DL.push(['Huzursuzluk',-20]);return`${v.n} kalelerine asker yerleştirildi.`})},
 {t:'Vergiden muaf tut',s:'Huzursuzluk −25 · gelir −1',dis:u||v.w<=1,fn:d(()=>{v.u=Math.max(0,v.u-25);v.w--;DL.push(['Huzursuzluk',-25],['Gelir',-1]);return`${v.n} bir süre vergiden muaf tutuldu.`})},
 {t:'İmar et',s:'Kervansaray, bedesten · gelir +1',e:'−'+fA(10*birim(),1),en:1,dis:u||S.st.hz<10,fn:d(()=>{v.w++;v.u=Math.max(0,v.u-5);FX('hz-10');DL.push(['Gelir',1]);return`${v.n}'de kervansaray ve bedesten yaptırıldı.`})},
 {t:'Ağır vergi koy',s:'Hazine +8 · huzursuzluk +20',dis:u,fn:d(()=>{v.u=Math.min(100,v.u+20);FX('hz+8');DL.push(['Huzursuzluk',20]);return`${v.n} halkından ağır vergi toplandı.`})}]}}
function insaScr(){const st=S.st;const b=(t,c,fx,s)=>({t,s:`${s} · Hazine −${fA(c*birim(),1)}`,e:'−'+fA(c*birim(),1),en:1,dis:st.hz<c,fn:()=>{S.done.insa=1;FX('hz-'+c+' '+fx);addBuild(t);pop();return`${t} inşa edildi.`}});return{t:'Eser inşa ettir',note:S.build.length?'Eserlerin: '+S.build.slice(-8).map(esc).join(', '):'',items:[
 b('Camii',22,'ulm+10 halk+5 itb+4','Ulema ve halk'),b('Külliyesi',28,'halk+10 ulm+5 sm+2 itb+5','Halk, ulema, zekâ'),b('Medresesi',15,'ulm+8 sm+2','Ulema'),
 b('Darüşşifası',15,'halk+7 hp+3','Halk, sağlık'),b('Köprüsü',12,'halk+6','Halk'),b('Tersanesi',20,'don+12','Donanma'),b('Kasrı',18,'hap+10 halk-3','Senin keyfin'),b('Rasathanesi',14,'sm+5 ulm-4','İlim · ulema itiraz eder')]}}
function feragatScr(){return{t:'Tahttan feragat',note:'Tahtı bırakırsan bu hayat sona erer ve oyun seçtiğin oğlunla devam eder.',items:S.kids.filter(k=>k.alive&&k.sex==='e'&&k.age>=12&&!k.kafes).map(k=>({t:'Şehzade '+k.name,s:`${k.age} yaşında · yakınlık ${k.rel}${S.veliaht===k.id?' · veliaht':''}`,av:pav(k),fn:()=>{closeAll();abdicate(k.id);return null}}))}}

const HIZMET=[['Aşevinde yemek dağıt','halk+4 itb+4 hz-3'],['Darüşşifadaki hastaları ziyaret et','halk+3 itb+5'],['Medrese imtihanına katıl','ulm+4 itb+3 sm+1'],['Lonca ustalarını ziyaret et','halk+4 itb+3'],['Yetim kızlara çeyiz dağıt','halk+5 itb+6 hz-5'],['Köprü açılışında kurban kestir','halk+3 itb+4'],['Yangın yerini bizzat gez','halk+5 itb+5']];
const HICE=[['Elçiyi kapıda bekletip geri çevir','itb-5 hap+3 nrel-10'],['Çarşıda atınla dörtnala geç','itb-6 hap+4 halk-3'],['Halkın arzuhallerini yaktır','itb-8 halk-6'],['Bütün gün ziyafet ver, divanı toplama','itb-4 hap+6 ulm-3'],['Şairleri saraydan kovdur','itb-3 hap-1 hu.siir-2'],['Bir vezire herkesin önünde tokat at','itb-6 vsad-15 ch+2']];
function hizmetScr(){return{t:'Halka hizmet',items:HIZMET.map(([t,f])=>({t,fn:()=>{S.done.hizmet=1;FX(f);pop();return`${t}: halk adını hayırla anıyor.`}}))}}
function hiceScr(){return{t:'Halkı hiçe say',note:'Keyfin yerine gelir ama itibarın düşer. İtibar çok düşerse isyan ve hal\' tehlikesi büyür.',items:HICE.map(([t,f])=>({t,fn:()=>{S.done.hice=1;FX(f,{n:R(0,S.nat.length-1)});pop();return`${t}. Saray bunu günlerce konuşacak.`}}))}}
function unvanScr(){return{t:'Unvan seç',note:'Halkın ve sarayın sana nasıl hitap edeceğini seç. Yılda bir kez değiştirebilirsin.',items:UNVAN.map(u=>{const ok=u.need(S);return{t:u.t,s:u.d,e:S.p.unvan===u.t?'şu an':ok?'':'şart yok',dis:!ok||S.p.unvan===u.t,fn:()=>{S.done.unvan=1;S.p.unvan=u.t;FX(u.f);pop();return`Artık sana "${u.t}" diye hitap ediliyor.`}}})}}
function idamScr(){const T=[];
 alive(S.sibs).filter(b=>b.sex==='e'&&b.status&&b.status!=='sultan').forEach(b=>T.push({t:b.name,s:'Kardeşin · '+relRole(b).split(' · ')[1],x:b}));
 [['Rüşvetçi bir kadı','halk+5 itb+2'],['Bir eşkıya reisi','halk+3 yen+2 itb+2'],['Halkı kışkırtan bir derviş','ulm+4 halk-3'],['Hazineyi soyan bir sarraf','hz+8 halk+2'],['Seni eleştiren bir şair','itb-6 hap+2 hu.siir-2'],['Masum bir bahçıvan, sırf öfkenden','itb-15 halk-8 hap-4']].forEach(([t,f])=>T.push({t,s:'Tebaadan',f}));
 return{t:'Siyaset fermanı',note:'Padişahın idam yetkisi vardır; ama her ferman itibarını ve vicdanını etkiler.',items:T.map(o=>({t:o.t,s:o.s,fn:()=>{S.done.idam=1;S.f.idam++;pop();if(o.x){o.x.alive=false;FX('ulm-3 yen+2 hap-5 itb-5');if(has('Merhametli'))FX('hap-10');return`${o.x.name} idam edildi. Saray sessizliğe gömüldü.`}FX(o.f);if(has('Merhametli'))FX('hap-5');return`${o.t} idam edildi.`}}))}}
const UNLU=[['Mimar','Mimarbaşı','İnşa eserlerin ucuzlar'],['Şair','Şair','Şiir hünerin gelişir'],['Hattat','Hattat','Hat hünerin gelişir'],['Müneccim','Müneccimbaşı','Kehanetler'],['Seyyah','Seyyah','Dünyayı anlatır'],['Musikişinas','Musikişinas','Musiki hünerin gelişir']];
function unluScr(){const ned=(S.nedim||[]).filter(x=>x.alive);return{t:'Ünlüler ve nedimler',note:'Devrin ünlü isimleriyle tanış; nedimin olurlarsa onlarla görüşmeye devam edebilirsin.',items:[
 ...(ned.length?[{sec:'Nedimlerin'},...ned.map(x=>({t:x.name,s:x.unv+' · '+x.hy+mini(x.rel),av:pav(x),go:personScr(x)}))]:[]),
 {sec:'Tanış'},...UNLU.filter(u=>!ned.some(x=>x.unv===u[1])).map(([k,u,s])=>A({k:'unlu',t:u+' ile tanış',s,fn:()=>{const x=person('e',R(30,65),'nedim');x.unv=u;x.name=(k==='Mimar'?'Mimar ':k==='Şair'?'':k==='Hekim'?'Hekim ':'')+x.name+(k==='Şair'?' Bâkî':k==='Hattat'?' Efendi':'');S.nedim=S.nedim||[];S.nedim.push(x);FX('hap+3');return`${u} ${x.name} saraya davet edildi ve nedimlerin arasına katıldı.`}}))]}}
/* Nedim etkileşimleri */
XACTS.push(x=>{if(x.role!=='nedim'||!x.alive)return[];const k=x.unv;const a=[];
 if(k==='Şair')a.push(iact(x,'ns',{t:'Birlikte şiir yaz',f:'hu.siir+5 hap+3 xrel+4',r:`${x.name} ile bir gazel yazdınız.`}));
 if(k==='Hattat')a.push(iact(x,'nh',{t:'Hat dersi al',f:'hu.hat+6 xrel+3',r:`${x.name} kalemini nasıl tutacağını gösterdi.`}));
 if(k==='Musikişinas')a.push(iact(x,'nm',{t:'Fasıl yap',f:'hu.musiki+6 hap+4 xrel+3',r:'Fasıl sabaha kadar sürdü.'}));
 if(k==='Müneccimbaşı')a.push(iact(x,'nn',{t:'Yıldızname baktır',fn:()=>{FX('xrel+3',{x:x.id});return chance(.5)?(FX('hap+5'),'"Önünde uzun ve şanlı yıllar var."'):(FX('hap-4'),'"Yıldızların karanlık; dikkatli ol."')}}));
 if(k==='Seyyah')a.push(iact(x,'ny',{t:'Seyahatlerini dinle',f:'sm+4 hap+2 xrel+3',r:`${x.name} sana Hint ve Habeş diyarını anlattı.`}));
 if(k==='Mimarbaşı')a.push(iact(x,'nr',{t:'Bir eser planı iste',fn:()=>{if(S.st.hz<15)return'Hazine bu iş için yetersiz.';FX('hz-15 halk+6 ulm+6 itb+4 xrel+4',{x:x.id});addBuild('Camii');return`${x.name} ucuz ama muhteşem bir camii yaptı.`}}));
 return a});

/* Kanun tasarıları (BitLife "law review") */
/* Kardeş ve çocuklar için padişaha özgü eylemler */
XACTS.push(x=>{if(!isSultan()||!x.alive)return[];const a=[];
 if(S.sibs.includes(x)&&x.sex==='e'){a.push({sec:'Hünkâr kararı'});
  if(x.status==='kafes')a.push(iact(x,'az',{t:'Kafes\'ten azat et',s:'Sancağa gönder · isyan edebilir',fn:()=>{x.status='sancak';FX('xrel+20 halk+3 itb+3',{x:x.id});return`${x.name} Kafes'ten çıkarılıp sancağa gönderildi.`}}));
  if(x.status!=='kafes')a.push(iact(x,'kf',{t:'Kafes\'e kapat',fn:()=>{x.status='kafes';FX('xrel-25 ulm+2',{x:x.id});return`${x.name} Kafes'e kapatıldı.`}}));
  a.push(iact(x,'id',{t:'İdam fermanı ver',s:'Kardeş katli',fn:()=>{x.alive=false;S.f.idam++;FX('ulm-3 yen+2 hap-5 itb-5');if(has('Merhametli'))FX('hap-10');return`${x.name} idam edildi. Saray sessizliğe gömüldü.`}}))}
 if(S.kids.includes(x)){a.push({sec:'Babalık'});
  a.push(iact(x,'eg',{t:'Eğitimiyle ilgilen',s:'Zekâsı artar',dis:x.age<5,fn:()=>{x.sm=cl((x.sm||40)+R(3,7));FX('xrel+3',{x:x.id});DL.push([x.name+' zekâ','+']);return`${x.name}'in hocalarıyla görüştün.`}}));
  a.push(iact(x,'cz',{t:'Cezalandır',s:'Terbiye eder · yakınlık düşer',dis:x.age<5,fn:()=>{x.sm=cl((x.sm||40)+2);FX('xrel-10',{x:x.id});return`${x.name}'i bir hafta odasına kapattın.`}}));
  if(x.sex==='e'&&x.age>=14&&!x.kafes){
   if(!x.sancak)a.push({t:'Sancağa gönder',s:'Tecrübe kazanır',go:()=>({t:'Sancak seç',items:sancaklar().map(s=>({t:s,s:sancakNear(s)>9?'İstanbul\'a yakın · veliahtlık işareti':'Uzak sancak',fn:()=>{x.sancak=s;FX('xrel+8',{x:x.id});pop();return`Şehzade ${x.name} ${s} sancağına gönderildi.`}}))})});
   if(S.veliaht!==x.id)a.push({t:'Veliaht ilan et',s:'Öldüğünde tahta o geçer',fn:()=>{S.veliaht=x.id;FX('xrel+15 yen+2',{x:x.id});return`Şehzade ${x.name} veliaht ilan edildi.`}});
   a.push(iact(x,'kf',{t:'Kafes\'e kapat',fn:()=>{x.kafes=1;if(S.veliaht===x.id)S.veliaht=null;FX('xrel-30',{x:x.id});return`Şehzade ${x.name} Kafes'e kapatıldı.`}}))}
  if(x.sex==='k'&&x.age>=14&&!x.wed)a.push({t:'Evlendir',s:'Damat seç',fn:()=>{S.q.push({id:'kizEvlilik',d:{dk:x.id}});return null}})}
 return a});
