/* serbest.js — kontrol özgürlüğü: miktarı seçilen kararlar, kişilere geniş eylem yelpazesi,
 her makama ve eyalete dilediğini atama, sürgün ve hapis, olaylarda bağlama göre ek seçenekler. */

/* ---------- Vergi oranı: yüzde olarak ---------- */
const vergiKel=v=>v<80?'çok düşük':v<93?'düşük':v<=107?'mutad':v<=125?'yüksek':'çok ağır';
function vergiP(){const d=[85,100,115][S.vergi-1]||100;if(S.vergiP==null)S.vergiP=d;
 const z=S.vergiP<93?1:S.vergiP>107?3:2;if(z!==S.vergi)S.vergiP=d;return S.vergiP}
function vergiScr(){const v=vergiP();return{t:'Vergi oranı',note:`Şu an vergiler <b>%${v}</b> (${vergiKel(v)}). Yüksek vergi hazineyi doldurur ama eyaletleri huzursuz eder.`,items:[
 {t:'Vergi oranını ayarla',s:'Kaydırarak seç',e:'%'+v,ic:'coins',icc:'var(--gold)',amt:{min:60,max:140,step:5,v,birim:x=>'%'+x+' · '+vergiKel(x),
  on:x=>`Yıllık vergi geliri yaklaşık <b>${fA(gelirTaban()*x/100)}</b><br>Eyaletlerde huzursuzluk ${x>107?'<b class="neg">artar</b>':x<93?'<b class="pos">azalır</b>':'değişmez'} · halk ${x>115?'<b class="neg">söylenir</b>':x<85?'<b class="pos">memnun</b>':'olağan'}`,
  fn:x=>{const o=S.vergiP;S.vergiP=x;S.vergi=x<93?1:x>107?3:2;if(x>o+10)FX('halk-2');if(x<o-10)FX('halk+2');return`Vergiler %${x} olarak belirlendi (${vergiKel(x)}).`}}}]}}

/* ---------- Kese ihsanı: miktar basamakları ---------- */
const IHSAN=[1,2,5,10,20,50,100,200,500,1000,2000,5000,10000,20000];
function ihsanAmt(x,kim){const ok=IHSAN.filter(n=>kA(n)<=S.p.akce);if(!ok.length)return null;
 return{min:0,max:ok.length-1,step:1,v:Math.min(2,ok.length-1),birim:i=>fA(kA(ok[i])),
  on:i=>`Kesende kalacak: <b>${fA(S.p.akce-kA(ok[i]))}</b><br>${kim} çok ${i>6?'büyük bir lütuf sayar':i>3?'memnun olur':'küçük bir jest olarak görür'}.`,
  fn:i=>{const a=kA(ok[i]);if(S.p.akce<a)return'Kesende o kadar akçe kalmadı.';S.p.akce-=a;DL.push(['Kese','−'+fA(a,1)]);x.rel=cl(x.rel+Math.min(30,4+i*2));DL.push([x.name,'+'+Math.min(30,4+i*2)]);
   if(i>8)FX('itb+2');return`${x.name}'e ${fA(a)} ihsan ettin.`}}}

/* ---------- Sürgün ve hapis ---------- */
const SURGUN=['Rodos','Kıbrıs','Bursa','Konya','Sinop','Midilli','Limni','Mısır'];
const surOk=y=>(!['Kıbrıs','Mısır','Rodos'].includes(y)||S.prov.some(v=>v.n===y))&&(y!=='Bursa'||!S.istanbul||true);
function surgunYerScr(x){return{t:'Sürgün yeri',note:`${x.name} nereye sürülsün?`,items:SURGUN.filter(surOk).map(y=>({t:y,s:y==='Bursa'||y==='Konya'?'Yakın, gözetim altında':'Uzak, dönüşü zor',fn:()=>{x.gone=1;x.sur=y;x.rel=cl(x.rel-25);S.f.surgun=(S.f.surgun||0)+1;if(S.veliaht===x.id)S.veliaht=null;FX(has('Merhametli')?'hap-4':'itb+1');pop();return`${x.name} ${y}'a sürgün edildi.`}}))}}
function gonePersonScr(x){return{t:x.name,hero:profileCard(x),note:x.hapis?`<b>Yedikule zindanında.</b>`:`<b>${esc(x.sur||'uzak bir yere')} sürgününde.</b>`,items:[
 {t:x.hapis?'Zindandan çıkar':'Sürgünden geri çağır',s:'Affedersin; yakınlık biraz düzelir',ic:'gift',icc:'var(--tur)',fn:()=>{x.gone=0;x.hapis=0;x.sur=null;x.rel=cl(x.rel+12);FX('itb+1');pop();return`${x.name} affedildi ve geri döndü.`}},
 ...(isSultan()&&!naibli()?[{t:'Siyaseten katlettir',s:'Geri dönüşü yok',ic:'sword',icc:'var(--red)',fn:()=>{x.alive=false;x.gone=0;S.f.idam++;FX('itb-4 ulm-2');if(has('Merhametli'))FX('hap-8');pop();return`${x.name} ${x.hapis?'Yedikule\'de':x.sur+'\'da'} boğduruldu.`}}]:[])]}}

/* ---------- Atamalar ---------- */
const OFFK=k=>(OFF.find(o=>o[0]===k)||[,''])[1];
const offSuf=k=>k==='seyh'?'Efendi':k==='aga'?'Ağa':'Paşa';
const KOKEN=['Enderun\'dan yetişme','Kubbe vezirlerinden','Beylerbeyilerinden','Kalemiyeden','Serhad gazilerinden','Ulemadan'];
function adaylar(k,n){const o=[];for(let i=0;i<(n||4);i++){const c=newOff(offSuf(k));c.koken=k==='seyh'?'Ulemadan':pick(KOKEN.filter(z=>z!=='Ulemadan'));c.hy=pick(Object.keys(NHUY));if(c.koken==='Enderun\'dan yetişme')c.sad=cl(c.sad+10);if(c.koken==='Serhad gazilerinden'&&k!=='seyh')c.yet=cl(c.yet+5);o.push(c)}return o}
/* makama getirilebilecek tanıdıklar: nedim, hoca, arkadaş, damat, yetişkin erkekler */
function tanidikAday(k){return PEOPLE().filter(x=>x&&x.alive&&!x.gone&&x.sex==='e'&&x.age>=20&&x!==S.father&&!S.kids.includes(x)&&!S.sibs.includes(x)&&
 (k==='seyh'?x.role==='hoca':['nedim','arkadas','hoca','bey','damat'].includes(x.role)))}
const kisiOff=x=>({id:uid(),pid:x.id,name:x.name,sad:Math.min(95,x.rel),yet:cl(Math.round((x.sm||50)*.8+R(0,15))),koken:'Yakın çevrenden'});
function atamaScr(k){const cur=S.of[k],c=adaylar(k),tn=tanidikAday(k),satir=(o,f)=>({t:o.name,s:`${o.koken||''}${o.hy?' · '+o.hy:''}<br>Sadakat ${o.sad} · Ehliyet ${o.yet}`+mini(o.yet,'var(--tur)'),e:o.yet>=70?'ehil':o.sad>=70?'sadık':'',ic:'turban',icc:'var(--cob)',fn:f});
 const ata=o=>()=>{const old=S.of[k].name;S.of[k]=o;if(k==='aga')FX('yen-3');if(k==='seyh'&&o.koken!=='Ulemadan')FX('ulm-4');pop();pop();return`${old} azledildi; ${OFFK(k).toLowerCase()} makamına ${o.name} getirildi.`};
 return{t:OFFK(k)+' ata',note:`Şu an: <b>${esc(cur.name)}</b> · Sadakat ${cur.sad} · Ehliyet ${cur.yet}`,items:[
  {sec:'Adaylar'},...c.map(o=>satir(o,ata(o))),
  ...(tn.length?[{sec:'Yakın çevrenden'},...tn.map(x=>satir(kisiOff(x),()=>{const o=kisiOff(x);x.rel=cl(x.rel+10);return ata(o)()}))]:[]),
  {sec:'Becayiş (iki vezirin yerini değiştir)'},...OFF.filter(([j])=>j!==k&&j!=='seyh'&&k!=='seyh').map(([j,t])=>({t:`${S.of[j].name} ile becayiş`,s:`${t} · Ehliyet ${S.of[j].yet}`,ic:'scroll',icc:'var(--mute)',fn:()=>{const a=S.of[k];S.of[k]=S.of[j];S.of[j]=a;pop();pop();return`${S.of[k].name} ${OFFK(k).toLowerCase()}, ${S.of[j].name} ${t.toLowerCase()} oldu.`}}))]}}
/* bir kişiyi makama ya da eyalete getir */
function makamVerScr(x){const ofs=OFF.filter(([k])=>k!=='seyh'||x.role==='hoca');return{t:`${x.name} için makam`,items:[
 {sec:'Divan makamları'},...ofs.map(([k,t])=>({t,s:`Şu an ${S.of[k].name}`,ic:'turban',icc:'var(--cob)',nb:1,fn:()=>{const old=S.of[k].name;S.of[k]=kisiOff(x);x.rel=cl(x.rel+12);pop();return`${old} azledildi; ${x.name} ${t.toLowerCase()} oldu.`}})),
 {sec:'Beylerbeyilik'},...S.prov.map(v=>({t:v.n,s:`Şu an ${beyOf(v).name} · huzursuzluk ${v.u}`,ic:'castle',icc:'var(--tur)',nb:1,fn:()=>{const old=beyOf(v).name;v.bey=kisiOff(x);x.rel=cl(x.rel+10);pop();return`${old} azledildi; ${x.name} ${v.n} beylerbeyi oldu.`}}))]}}
const beyOf=v=>v.bey||(v.bey={...newOff('Paşa'),koken:pick(KOKEN.filter(z=>z!=='Ulemadan'))});
function beyScr(i){const v=S.prov[i],b=beyOf(v),tn=tanidikAday('bey');return{t:v.n+' beylerbeyi',note:`<b>${esc(b.name)}</b> · ${esc(b.koken||'')} · Sadakat ${b.sad} · Ehliyet ${b.yet}<br>Ehliyetli beylerbeyi huzursuzluğu düşürür ve vergiyi eksiksiz toplar; sadakatsiz olan isyana kalkışabilir.`,items:[
 {t:'Saraydaki bağları',ic:'people',s:MAHFIL[sarayKisi(b).grup][0]+' · Güven '+sarayKisi(b).guven,go:()=>beyBaglari(v,b)},
 A({k:'bh'+v.n,t:'Hil\'at ve berat gönder',s:'Sadakat artar',e:'−'+fA(birim(),1),en:1,fn:()=>{FX('hz-1');hatirla(b,'Berat gönderdi.',6);b.sad=cl(b.sad+R(8,14));DL.push([b.name,'+']);return`${b.name}'ya samur kürk ve berat gönderildi.`}}),
 A({k:'bc'+v.n,t:'İstanbul\'a çağırıp hesap sor',s:'Zimmet varsa geri alınır',fn:()=>{if(acikTahsil(b)){hatirla(b,'Hesap açığını tahsil etti.',-5);b.sad=cl(b.sad+6);v.u=Math.max(0,v.u-6);return`${b.name}'nın zimmeti ortaya çıktı; akçe hazineye iade edildi.`}b.sad=cl(b.sad-4);return`${b.name}'nın hesapları temiz çıktı ama çağrılmaktan gücendi.`}}),
 {sec:'Yerine birini ata'},...adaylar('bey',3).map(o=>({t:o.name,s:`${o.koken} · Sadakat ${o.sad} · Ehliyet ${o.yet}`+mini(o.yet,'var(--tur)'),ic:'turban',icc:'var(--cob)',nb:1,fn:()=>{const old=b.name;v.bey=o;v.u=Math.min(100,v.u+3);pop();return`${old} azledildi; ${v.n} beylerbeyiliğine ${o.name} getirildi.`}})),
 ...tn.map(x=>({t:x.name,s:'Yakın çevrenden · Sadakat '+Math.min(95,x.rel),ic:'kin',icc:'var(--tur)',nb:1,fn:()=>{const old=b.name;v.bey=kisiOff(x);x.rel=cl(x.rel+10);pop();return`${old} azledildi; ${x.name} ${v.n} beylerbeyi oldu.`}}))]}}
/* her yıl beylerbeyilerin eyalete etkisi */
function beyYil(){S.prov.forEach(v=>{const b=beyOf(v);v.u=Math.max(0,Math.min(100,v.u+Math.round((50-b.yet)/25)+(b.sad<30?2:0)));
 if(b.sad<20&&v.u>60&&chance(.15)){v.u=Math.min(100,v.u+15);b.sad=cl(b.sad-5);L(`${v.n} beylerbeyi ${b.name} itaatten çıktı; eyalet karıştı.`,'b')}})}
const beyGelir=()=>{if(!S.prov.length)return 1;let a=0,w=0;S.prov.forEach(v=>{const b=beyOf(v);a+=v.w*(1+(b.yet-50)/400-(b.sad<30?.05:0));w+=v.w});return a/Math.max(1,w)};

/* ---------- Kişilere geniş eylem yelpazesi ---------- */
XACTS.push(x=>{if(!x.alive||x.gone||x===S.p)return[];const p=S.p,a=[],sul=isSultan()&&!naibli(),yet=x.age>=16;
 if(p.age>=12&&S.p.akce>=kA(1)){const am=ihsanAmt(x,x.name);if(am)a.push({sec:'Lütuf'},{t:'Kese ihsan et',s:'Miktarı sen seç',ic:'coins',icc:'var(--gold)',amt:am})}
 if(p.age>=14&&x.rel>=60&&yet&&S.sirdas!==x.id)a.push({t:'Sırdaşın yap',s:'Entrikalarda yakalanma riski azalır',ic:'lock',icc:'var(--cob)',fn:()=>{S.sirdas=x.id;FX('xrel+8',{x:x.id});return`${x.name} artık sırdaşın; kulağı ve gözü sende.`}});
 if(!sul)return a;
 const kardes=S.sibs.includes(x),evlat=S.kids.includes(x),harem=S.harem.includes(x),ana=x===S.mother,cevre=['nedim','hoca','arkadas','bey','damat'].includes(x.role);
 if(x.sex==='e'&&yet&&cevre)a.push({sec:'Devlet'},{t:'Makam ver',s:'Vezirlik ya da beylerbeyilik',ic:'turban',icc:'var(--cob)',go:()=>makamVerScr(x)});
 if(evlat){a.push({sec:'Şehzade ve sultanlar'});
  if(x.age>=5&&x.age<=15)a.push(iact(x,'hc',{t:'Hoca tayin et',s:'Ünlü bir müderris seç',ic:'book',icc:'var(--cob)',go:()=>({t:'Hoca seç',items:[0,1,2].map(()=>{const n=pick(PRE)+' '+pick(MN)+' Efendi',yt=R(45,95);return{t:n,s:`Ehliyet ${yt}`+mini(yt,'var(--tur)'),fn:()=>{S.done[x.id+':hc']=1;x.sm=cl((x.sm||40)+Math.round(yt/12));x.hocaN=n;FX('xrel+3',{x:x.id});DL.push([x.name+' zekâ','+'+Math.round(yt/12)]);pop();return`${n}, ${x.name}'in hocası oldu.`}}})})}));
  if(x.sex==='e'&&x.age>=6&&x.age<=13&&!x.sunnet)a.push({t:'Sünnet düğünü yap',s:'Şehir günlerce şenlenir',ic:'star',icc:'var(--gold)',e:'−'+fA(6*birim(),1),en:1,dis:S.st.hz<6,fn:()=>{x.sunnet=1;FX('hz-6 halk+6 itb+4 hap+4 xrel+12',{x:x.id});return`Şehzade ${x.name} için sürname düzenlendi; ${pay()} kırk gün şenlendi.`}});
  if(x.sancak)a.push({t:'Sancaktan geri çağır',s:'Sarayda yaşar',ic:'palace',icc:'var(--mute)',fn:()=>{const s=x.sancak;x.sancak=null;FX('xrel-6',{x:x.id});return`Şehzade ${x.name} ${s} sancağından saraya çağrıldı.`}});
  if(S.veliaht===x.id)a.push({t:'Veliahtlıktan çıkar',s:'Taht yeniden açık olur',ic:'danger',icc:'var(--red)',fn:()=>{S.veliaht=null;FX('xrel-25 yen-2',{x:x.id});return`${x.name} veliahtlıktan çıkarıldı.`}});
  if(x.sex==='k'&&x.age>=14&&!x.wed)a.push({t:'Bir vezirle evlendir',s:'Damat seç; vezir sana bağlanır',ic:'heart',icc:'var(--red)',go:()=>({t:'Damat seç',items:OFF.filter(([k])=>k!=='seyh').map(([k,t])=>({t:S.of[k].name,s:`${t} · Ehliyet ${S.of[k].yet}`,fn:()=>{const o=S.of[k];x.wed=1;x.damat=o.name;o.sad=cl(o.sad+20);FX('xrel+8 itb+2',{x:x.id});pop();return`${x.name} Sultan, ${t.toLowerCase()} ${o.name} ile evlendirildi. ${o.name} artık damat-ı şehriyârî.`}}))})});
 }
 if(harem){a.push({sec:'Harem'});
  if(!x.hs&&x.nikah)a.push({t:'Haseki Sultan unvanı ver',s:'Haremin başı olur',ic:'crown',icc:'var(--gold)',fn:()=>{S.harem.forEach(h=>h.hs=0);x.hs=1;FX('xrel+20 hap+3',{x:x.id});if(S.mother.alive)FX('mrel-5');return`${x.name} artık Haseki Sultan.`}});
  a.push({t:'Azat edip bir paşayla evlendir',s:'Haremden ayrılır, paşa sana bağlanır',ic:'gift',icc:'var(--tur)',go:()=>({t:'Kimle evlensin?',items:OFF.filter(([k])=>k!=='seyh').map(([k,t])=>({t:S.of[k].name,s:t,fn:()=>{x.gone=1;x.sur='azat';x.alive=false;S.of[k].sad=cl(S.of[k].sad+12);FX('hap-2 itb+1');pop();return`${x.name} Hatun azat edilip ${S.of[k].name} ile evlendirildi.`}}))})});
 }
 if(ana){a.push({sec:'Valide Sultan'});
  a.push(iact(x,'vd',{t:'Devlet işlerinde danış',s:'Tecrübesi işe yarar',ic:'chat',icc:'var(--cob)',fn:()=>{FX('mrel+5 sm+2',{});if(chance(.5)){FX('halk+2');return'Valide Sultan bir vezirin oyununu önceden sezdi ve seni uyardı.'}return'Valide Sultan uzun uzun nasihat etti.'}}));
  if(!x.vakif)a.push({t:'Vakıflarını yönetmesine izin ver',s:'İmaret ve camiler',ic:'palace',icc:'var(--gold)',fn:()=>{x.vakif=1;FX('mrel+15 halk+3 ulm+2');return'Valide Sultan vakıflarının başına geçti; imaretlerde kazanlar kaynıyor.'}});
  a.push({t:'Eski Saray\'a gönder',s:'Saray siyasetinden uzaklaşır',ic:'danger',icc:'var(--red)',fn:()=>{x.gone=1;x.sur='Eski Saray';FX('mrel-40 itb-2 hap-3');if(S.naib&&!S.naib.bitti&&S.naib.v===1)S.naib.v=0;return'Valide Sultan Eski Saray\'a gönderildi.'}});
 }
 if((kardes||cevre||(evlat&&yet&&x.sex==='e'))&&!ana){a.push({sec:'Sert kararlar'});
  a.push({t:'Sürgüne gönder',s:'Yer seç',ic:'ship',icc:'var(--red)',go:()=>surgunYerScr(x)});
  if(x.sex==='e')a.push({t:'Yedikule\'ye hapset',s:'Gözünün önünden ayrılmaz',ic:'lock',icc:'var(--red)',fn:()=>{x.gone=1;x.hapis=1;x.rel=cl(x.rel-35);if(S.veliaht===x.id)S.veliaht=null;FX('itb+1 halk-1');return`${x.name} Yedikule zindanına atıldı.`}});
  a.push({t:'Gizlice zehirlet',s:'Ortaya çıkarsa rezalet',ic:'danger',icc:'var(--red)',fn:()=>{if(caught(.3)){FX('itb-12 ulm-5 halk-4');x.rel=cl(x.rel-40);return`Zehir kadehi ${x.name}'e ulaşmadan yakalandı; herkes emrin senden çıktığını konuşuyor.`}x.alive=false;S.f.idam++;if(S.veliaht===x.id)S.veliaht=null;if(has('Merhametli'))FX('hap-8');return`${x.name} bir sabah yatağında ölü bulundu. Hekimler "ani bir illet" dedi.`}});
 }
 return a.filter((r,i)=>!(r.sec!=null&&(i===a.length-1||a[i+1].sec!=null)))});

/* ---------- Olaylarda bağlama göre ek seçenekler ---------- */
const EXC=new WeakMap();
function ekSecenek(id,d,ops){if(SP[id]||EVM[id]?.x.donem)return[];const p=S.p,o=[];if(EXC.has(d))return EXC.get(d);
 const sul=p.phase==='padisah',cocuk=p.age<12;
 if(sul){
  o.push({l:'Meseleyi Divan\'a havale et',hint:`Sadrazamın ehliyeti ${S.of.sadr.yet}`,fn:()=>{if(chance(.3+S.of.sadr.yet/150)){FX('itb+1 halk+1');return'Divan meseleyi uzun uzun görüştü ve akıllıca bir çözüm buldu.'}FX('hap-1');return'Divan bir karara varamadı; mesele sürüncemede kaldı.'}});
  if(chance(.5))o.push({l:'Şeyhülislâmın fetvasına göre hareket et',fn:()=>{FX('ulm+2 sm+1');return`Şeyhülislâm ${S.of.seyh.name}'nin fetvasıyla mesele şer'e uygun biçimde çözüldü.`}});
  const hz=ops.find(c=>typeof c.f==='string'&&/hz-(\d+)/.test(c.f)&&c.r);
  if(hz){const n=+hz.f.match(/hz-(\d+)/)[1],a=Math.round(n*birim());if(S.p.akce>=a)o.push({l:T(hz.l,d)+' (bedeli kesenden)',hint:`Kese −${fA(a,1)} · hazine korunur`,need:s=>s.p.akce>=a,nl:'Kesen yetmiyor',
   fn:()=>{S.p.akce-=a;DL.push(['Kese','−'+fA(a,1)]);return runC({...hz,l:'',f:hz.f.replace(/hz-\d+/,'itb+1'),p:null},d)}})}
 }else if(cocuk){
  o.push(['Lalana danış','sm+1','Lalan sana ne yapman gerektiğini fısıldadı.']);
  if(S.mother.alive&&!S.mother.gone)o.push(['Annene koş','mrel+2 hap+2','Annen seni bağrına bastı; her şey yoluna girdi.']);
 }else{
  o.push({l:'Biraz düşünmek için zaman iste',fn:()=>chance(.5)?(FX('sm+1'),'Bir gece düşündün; mesele kendiliğinden yatıştı.'):(FX('hap-2'),'Beklemek işleri karıştırdı.')});
 }
 if(!cocuk){
  if(has('Cömert'))o.push({l:'Cömertçe davran',hint:'Kese −'+fA(kA(5),1),need:s=>s.p.akce>=kA(5),nl:'Kesen yetmiyor',fn:()=>{FX('akce-5 itb+2 halk+1');return'Cömertliğin dillere destan oldu.'}});
  if(has('Zalim'))o.push(['Sertçe cezalandır','itb+1 halk-2 hap+1','Kimse bir daha sesini çıkaramayacak.']);
  if(has('Kurnaz'))o.push({l:'Bir hile düşün',hint:'Zekâ belirler',fn:()=>chance(prob('sm'))?(FX('itb+2 sm+1'),'Kurduğun küçük oyun herkesi ikna etti.'):(FX('itb-2'),'Hilen ortaya çıktı; mahcup oldun.')});
  if(has('Sofu'))o.push(['Dua edip istihare yap','ulm+1 hap+2','Rüyanda gördüklerine göre karar verdin; içine bir ferahlık doldu.']);
  if(has('Cesur'))o.push({l:'Bizzat üzerine git',hint:'Karizma belirler',fn:()=>chance(prob('ch'))?(FX('ch+2 itb+2'),'Meseleyi bizzat ele aldın; herkes cesaretini konuşuyor.'):(FX('hp-4 itb-1'),'Atıldığın işte hırpalandın.')});
  if(has('Merhametli'))o.push(['Merhametle davran','halk+2 hap+1','Merhametin gönülleri kazandı.']);
 }
 const r=shuffle(o).slice(0,2).map(norm);EXC.set(d,r);return r}

/* ---------- Diplomasi: haraç miktarı, kız verme, tahkimat, sulh ---------- */
const HARAC=['hafif','mutad','ağır','çok ağır','ezici'];
function natEk(i){const x=S.nat[i],D={n:i},k='nx'+i,a=[];
 if(x.trib)a.push({t:'Haraç miktarını belirle',s:`Şu an ${HARAC[Math.round((x.harac||1)*2)-1]||'mutad'}`,ic:'coins',icc:'var(--gold)',nb:1,amt:{min:1,max:5,step:1,v:Math.round((x.harac||1)*2),birim:v=>HARAC[v-1]+' haraç',
  on:v=>`Yıllık haraç yaklaşık <b>${fA(gelirTaban()*.015*v/2)}</b><br>${v>=4?'<b class="neg">İsyan edip haracı kesebilir</b>':v<=1?'<b class="pos">İlişki zamanla düzelir</b>':'Olağan bir yük'}`,
  fn:v=>{const o=x.harac||1;x.harac=v/2;x.rel=Math.max(-100,Math.min(100,x.rel-Math.round((x.harac-o)*12)));return`${x.n}'in yıllık haracı ${HARAC[v-1]} olarak belirlendi.`}}});
 const kz=S.kids.filter(c=>c.alive&&!c.gone&&c.sex==='k'&&c.age>=14&&!c.wed);
 if(kz.length&&isSultan())a.push({t:'Bir kızını hükümdar ailesine ver',s:'İlişki çok iyileşir · ulema söylenir',ic:'heart',icc:'var(--red)',nb:1,go:()=>({t:'Hangi kızın?',items:kz.map(c=>({t:c.name+' Sultan',s:c.age+' yaşında',fn:()=>{c.wed=1;c.damat=x.n;FX('nrel+30 ulm-4 xrel-5',{...D,x:c.id});if(x.rel>40&&chance(.5))x.ally=1;pop();return`${c.name} Sultan ${x.n} hanedanına gelin gitti.${x.ally?' İki devlet arasında ittifak kuruldu.':''}`}}))})});
 a.push(A({k:k+'kl',t:'Sınır kalelerini tahkim et',s:'Baskın ihtimali azalır',e:'−'+fA(5*birim(),1),en:1,dis:S.st.hz<5||x.kale,nb:1,fn:()=>{x.kale=1;FX('hz-5 ord+1');return`${x.n} sınırındaki kaleler tahkim edildi.`}}));
 if(x.rel<-20)a.push(A({k:k+'su',t:'Sulh teklif et',s:'Bir miktar akçeyle ilişkiyi düzelt',e:'−'+fA(4*birim(),1),en:1,dis:S.st.hz<4,nb:1,fn:()=>{if(chance(.5+x.rel/300+S.p.itb/250)){FX('hz-4 nrel+25',D);return`${x.n} sulh teklifini kabul etti.`}FX('hz-2 nrel+5',D);return`${x.n} hediyeleri aldı ama sulha yanaşmadı.`}}));
 a.push(A({k:k+'ec',t:'Elçilerini hapset',s:'İtibar kazanırsın · ilişki çöker',nb:1,fn:()=>{FX('nrel-35 itb+2 yen+2',D);return`${x.n} elçisi Yedikule'ye atıldı.`}}));
 return a}
function haracYil(){S.nat.forEach(n=>{const h=n.harac||1;if(n.trib&&h>1.5&&chance((h-1.5)*.12)){n.trib=0;n.rel=Math.max(-100,n.rel-20);L(`${n.n} ağır haraca dayanamayıp isyan etti; haraç kesildi.`,'b')}
 if(n.trib&&h<1)n.rel=Math.min(100,n.rel+2)})}

/* ---------- Sefer: ordu büyüklüğü ve barış şartları ---------- */
SP.seferOrdu={cat:'Sefer',t:d=>`Sefere ne kadar kuvvet gitsin? ${nat(d.n).n} ordusunun gücü: ${pwWord(nat(d.n).pw).toLowerCase()}.`,o:d=>{
 const s=(l,h,c,m,fx)=>({l,hint:`${h} · Hazine −${fA(c*birim(),1)}`,need:z=>z.st.hz>=c,nl:'Hazine yetmiyor',fn:()=>{FX(`hz-${c}`+(fx?' '+fx:''));chain({id:'seferDuzen',d:{...d,m:d.m+m}});return null}});
 return[s('Küçük bir kuvvet','Ucuz ama zayıf',6,-6),s('Mutad sefer ordusu','Dengeli',10,0),s('Büyük ordu','Rumeli ve Anadolu askeri',16,6,'halk-2'),s('Bütün kuvvetler, sefer-i hümâyun','En güçlü · halk ve hazine zorlanır',24,12,'halk-4 yen+2'),['Seferden vazgeç','yen-5 itb-2','Sefer iptal edildi; ordu dağıldı.']]}};
SP.barisSart={cat:'Barış',t:d=>`${nat(d.n).n} elçileri barış istiyor. Şartları sen koyacaksın.`,o:d=>{const x=nat(d.n),bit=()=>{S.f.zafer++;x.rel=Math.max(-100,x.rel-10)};
 const o=[];
 if(x.p.length)o.push({l:'Bir eyalet ve haraç',hint:'En ağır şart · ilişki çöker',fn:()=>{bit();const pn=x.p.splice(R(0,x.p.length-1),1)[0];addProv(pn);S.f.fetih++;DL.push(['Eyalet',1]);x.trib=1;x.harac=1;x.rel=Math.max(-100,x.rel-20);FX('itb+6 yen+4');return`${x.n} ${pn}'i terk etti ve haraç ödemeyi kabul etti.`}});
 o.push({l:'Ağır haraç',hint:'Her yıl çok akçe · isyan edebilir',fn:()=>{bit();x.trib=1;x.harac=1.5;FX('itb+5 yen+3');return`${x.n} ağır bir haraca bağlandı.`}});
 o.push({l:'Hafif haraç',hint:'İlişki zamanla düzelir',fn:()=>{bit();x.trib=1;x.harac=.5;x.rel=Math.min(100,x.rel+10);FX('itb+3');return`${x.n} hafif bir haraca razı oldu.`}});
 o.push({l:'Bir defalık savaş tazminatı',hint:'Hazine hemen dolar',fn:()=>{bit();FX(`hz+${R(14,24)} itb+3`);return`${x.n} ağır bir savaş tazminatı ödedi.`}});
 o.push({l:'Esirleri ve ganimeti al, şartsız sulh',hint:'İlişki düzelir',fn:()=>{bit();x.rel=Math.min(100,x.rel+25);FX('hz+5 yen+2 itb+1');return`${x.n} ile şartsız sulh yapıldı; esirler kurtarıldı.`}});
 return o}};
SP.barisIste={cat:'Barış',t:d=>`Ordu yenik düştü. ${nat(d.n).n} barış için şart koşuyor. Ne verilecek?`,o:d=>{const x=nat(d.n);return[
 {l:'Tazminat öde',hint:'Hazine −'+fA(12*birim(),1),fn:()=>{FX('hz-12 itb-4 nrel+10',d);return`${x.n} ile tazminat karşılığı barış yapıldı.`}},
 {l:'Bir sınır eyaletini bırak',hint:'Hazine korunur · itibar düşer',need:()=>S.prov.length>4,nl:'Bırakılacak eyalet yok',fn:()=>{const l=loseProv();if(l){x.p.push(l);DL.push(['Eyalet',-1])}FX('itb-8 nrel+15',d);return l?`${l} ${x.n}'e bırakıldı.`:'Barış yapıldı.'}},
 {l:'Bir sultanı gelin ver',hint:'Kızın evlenir · itibar az düşer',need:()=>S.kids.some(c=>c.alive&&c.sex==='k'&&c.age>=14&&!c.wed),nl:'Evlendirilecek kızın yok',fn:()=>{const c=S.kids.find(c=>c.alive&&c.sex==='k'&&c.age>=14&&!c.wed);c.wed=1;c.damat=x.n;FX('itb-2 nrel+25 hap-3',d);return`${c.name} Sultan ${x.n} hanedanına gelin gitti; barış sağlandı.`}},
 {l:'Barışı reddet, savaşa devam',hint:'Ordu daha da yıpranır',fn:()=>{FX('ord-6 yen+2 halk-3');return'Barış reddedildi; sınırda çatışmalar sürüyor.'}}]}};
