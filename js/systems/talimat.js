/* Serbest emirler ve şehzadenin özel ricaları. Bedel ve iki zar mühür
   anında sabitlenir. Sonuçlar yalnız olay kuyruğundaki kararla uygulanır. */
const TALIMAT={
 hesap:['Zimmet soruşturması','Şüpheli ödemeleri araştır. Kanıt bulunursa tahsilat isteyebilirsin.','def'],
 nabiz:['Gizli bağları araştır','Güç çevresini, şahsi kazancını ve niyetini öğren.','aga'],
 sulh:['Arabuluculuk yap','İki kişiyi ortak bir zeminde buluştur.','sadr'],
 vakif:['Aşevi kur','Yerel esnafla çalışıp eyalette huzursuzluğu azalt.','seyh'],
 ticaret:['Ticaret yolu aç','Kervancılarla anlaşarak eyaletin gelirini kalıcı olarak artır.','kap']
};
const talimatListe=()=>isSultan()?Object.keys(TALIMAT):['nabiz','sulh','vakif'];
const emirEyalet=is=>['vakif','ticaret'].includes(is);
const ozelEmir=k=>S.mahfil?.dosya.find(e=>e.k===k&&e.kim===S.of[k]?.id);
function talimatHedefler(k,is){
 const a=emirEyalet(is)?[]:OFF.flatMap(([j,t])=>{
  const o=S.of[j];
  return !sarayCanli(o)||sarayKim(o)===sarayKim(S.of[k])?[]:[['m'+j,t+' · '+o.name]]
 });
 if(isSultan()||is==='vakif')S.prov.forEach((v,i)=>{
  const o=v.bey;
  if(o&&(!sarayCanli(o)||sarayKim(o)===sarayKim(S.of[k])))return;
  a.push(['e'+i,v.n+' · '+(o?.name||'Beylerbeyi')])
 });
 return a
}
function talimatTaslak(k){
 const is=talimatListe()[0];
 return {k,is,hedef:talimatHedefler(k,is)[0]?.[0],usul:'gizli',sure:6,para:2,yetki:'incele',rapor:'ozel'}
}
function talimatHedef(d){
 return d.hedef?.startsWith('e')?S.prov[Number(d.hedef.slice(1))]?.bey:S.of[d.hedef?.slice(1)]
}
function talimatDurum(d){
 const o=S.of[d.k],t=talimatHedef(d),p=sarayKisi(o);
 const eyalet=d.hedef?.startsWith('e')?S.prov[Number(d.hedef.slice(1))]:null;
 const maliyet=isSultan()?Math.round(d.para*birim()):kA(d.para);
 const yakin=t?yakinlik(o,t):50,ag=sarayPay(o);
 const uzman=TALIMAT[d.is]?.[2]===d.k?10:0;
 const destek=d.para*3+(d.sure-6)*1.5+(d.usul==='acik'?5:0)+(d.yetki==='tam'?7:0);
 const sans=Math.min(95,Math.max(5,Math.round(12+o.yet*.4+o.sad*.2+uzman+ag+destek+
  (d.is==='sulh'?(yakin-50)*.25:0))));
 const risk=Math.max(2,Math.min(65,Math.round(10+(p.tamah+100-o.sad-p.sir)*.14+
  (d.usul==='gizli'?-6:3)+(d.rapor==='divan'?-8:0)+(d.yetki==='tam'?7:0)-ag*.5+
  (['hesap','nabiz'].includes(d.is)?(yakin-45)*.35:0))));
 let engel='';
 if(S.dead||!sarayRol()||!talimatListe().includes(d.is)||!sarayCanli(o)||
  ![3,6,12].includes(d.sure)||![1,2,3,4,5].includes(d.para)||!['acik','gizli'].includes(d.usul)||
  !['incele','tam'].includes(d.yetki)||!['ozel','divan'].includes(d.rapor)||
  !isSultan()&&(d.yetki==='tam'||d.rapor==='divan'))engel='Bu talimatı veremezsin';
 else if(!talimatHedefler(d.k,d.is).some(([id])=>id===d.hedef))engel='Geçerli bir hedef seç';
 else if(!isSultan()&&S.yazisma?.[d.k]!==o.id&&hami()!==o)engel='Önce bu kişiden olumlu mektup al';
 else if(emirBul(d.k)||ozelEmir(d.k)||S.cephe?.kim===o.id)engel='Görevli şu an meşgul';
 else if(S.done[hukumAnahtar('ozel'+d.k)])engel='Bu tur bu kişiye talimat verdin';
 else if(maliyet>(isSultan()?S.st.ha:S.p.akce))engel=isSultan()?'Hazine yetmiyor':'Kese yetmiyor';
 return {maliyet,sans,risk,engel,eyalet,ag,uzman,yakin}
}
function talimatVer(d){
 const {maliyet,sans,risk,engel,eyalet}=talimatDurum(d);
 if(engel)return;
 const a=sarayAg(),o=S.of[d.k],t=eyalet?beyOf(eyalet):talimatHedef(d);
 if(isSultan())S.st.ha-=maliyet;else S.p.akce-=maliyet;
 DL.push([isSultan()?'Hazine':'Kese','−'+fA(maliyet,1)]);
 const e={...d,id:++a.sira,kim:o.id,ad:o.name,hedefKim:t.id,hedefAd:t.name,yer:eyalet?.n,
  bas:sarayAy(),bit:sarayAy()+d.sure,sultan:isSultan(),maliyet,sans,risk,zar:R(1,100),itiraz:R(1,100)};
 a.dosya.push(e);S.done[hukumAnahtar('ozel'+d.k)]=1;
 sarayKaydet(o);sarayKaydet(t);
 if(d.usul==='acik')hatirla(t,TALIMAT[d.is][0]+' için açık talimat verdi.',['hesap','nabiz'].includes(d.is)?-5:3);
 const m=o.name+' · '+TALIMAT[e.is][0]+' · '+(e.yer||e.hedefAd)+' · '+sarayTarih(e.bit);
 sicile(o,m);sarayYaz(m);return m
}
function talimatTaraf(e){
 const o=S.of[e.k];
 const v=e.yer?S.prov.find(v=>v.n===e.yer&&v.bey?.id===e.hedefKim):null;
 const t=e.yer?v?.bey:talimatHedef(e);
 if(!sarayRol()||(e.sultan&&!isSultan())||o?.id!==e.kim||t?.id!==e.hedefKim||!sarayCanli(o)||!sarayCanli(t))return null;
 return {o,t,v}
}
function talimatKapat(e,m){
 const a=sarayAg();
 a.dosya=a.dosya.filter(x=>x.id!==e.id);
 sarayYaz(e.ad+' · '+TALIMAT[e.is][0]+' · '+m);return m
}
function talimatTakip(e,sec){
 const kisi=talimatTaraf(e);
 if(ozelEmir(e.k)!==e||!kisi||e.hazir)return;
 const {o}=kisi;
 if(sec==='iptal'){
  hatirla(o,'Talimatı geri çekti.',-3);return talimatKapat(e,'Emir geri alındı. Masraf iade edilmedi.')
 }
 if(e.ek)return;
 if(sec==='denetle'){
  e.risk=Math.max(0,e.risk-15);e.ek='Bağımsız denetçi';hatirla(o,'Peşimden denetçi yolladı.',-5)
 }else if(sec==='sure'){
  e.bit+=3;e.sans=Math.min(98,e.sans+10);e.ek='Üç ay ek süre';hatirla(o,'Ek süre verdi.',3)
 }else return;
 return o.name+' · '+e.ek+'. Yeni vade '+sarayTarih(e.bit)+'.'
}
function talimatSonuc(e){
 const {o,t}=talimatTaraf(e),p=sarayKisi(o);
 if(e.itiraz<=e.risk)return p.tamah>60?'rusvet':'sizdi';
 if(e.zar>e.sans)return 'eksik';
 if(e.is==='hesap')return sarayKisi(t).acik>0?'delil':'temiz';
 return e.is
}
function sarayVakti(){
 if(S.dead)return;
 sarayYili();
 if(!S.mahfil)return;
 const a=S.mahfil;
 for(const e of [...a.dosya]){
  if(!talimatTaraf(e)){
   L(talimatKapat(e,e.ad+' ile '+e.hedefAd+' hakkındaki dosya görev değişimi nedeniyle kapandı.'));continue
  }
  if(e.bit>sarayAy()||e.hazir)continue;
  e.hazir=talimatSonuc(e);
  S.q.push({id:'ozelRapor',d:{no:e.id}})
 }
 if(!sarayRol())return;
 for(const iz of a.iz){
  if(iz.ay>sarayAy()||iz.sirada)continue;
  iz.sirada=true;S.q.push({id:'eskiDefter',d:{no:iz.id}})
 }
}
const raporBul=d=>S.mahfil?.dosya.find(e=>e.id===d.no&&e.hazir);
const acikKapandi=(e,t)=>e.hazir==='delil'&&!sarayKisi(t).acik;
const RAPOR_SOZ={
 rusvet:'Kâtibin ikinci nüshasında görevlinin aldığı bir hediye var. Raporun tarafsızlığı şüpheli.',
 sizdi:'Yazışmalar başka ellere geçti. Sarayda iki taraf da birbirini suçluyor.',
 eksik:'Tanıklar dağıldı, dosya tamamlanamadı.',
 delil:'İki farklı defterde aynı tahsilat var. Mühürlü makbuzlar usulsüzlüğü doğruluyor.',
 temiz:'Şahitlerin sözleri hesaplarla örtüşüyor. Zimmete dair kanıt bulunmadı.',
 sulh:'İki taraf ortak bir metin üzerinde anlaştı. Şimdi imza bekliyorlar.',
 vakif:'İmaretin kazanları hazır. İlk dağıtımın kim adına yapılacağı soruluyor.',
 ticaret:'Kervancılar yeni güzergâhı kabul etti. Geçiş gelirini nasıl kullanacaksın?',
 nabiz:'Mahrem yazışmalar eline ulaştı.'
};
function raporMetni(d){
 const e=raporBul(d),k=e&&talimatTaraf(e);
 if(!k)return 'Taraflardan biri görevden ayrıldı.';
 if(acikKapandi(e,k.t))return 'Aynı kayıt başka bir dosyada ele alındı. İkinci kez tahsilat yapılmayacak.';
 const p=sarayKisi(k.t);
 return e.ad+' → '+(e.yer?e.yer+' · ':'')+e.hedefAd+'\n'+TALIMAT[e.is][0]+' · '+(e.rapor==='divan'?'Divan huzurunda':'Hususi rapor')+'\n'+RAPOR_SOZ[e.hazir]+
  (e.hazir==='nabiz'?' '+MAHFIL[p.grup][0]+' · '+p.gaye+' · Kayda geçen kazanç '+fA(p.servet)+'.':'')
}

// Kararın muhatabı görev değiştirse bile aynı kişiyi izle, halefine aktarma.
function sarayIz(o,sebep,birlik,e){
 const a=sarayAg();
 a.iz.push({id:++a.sira,ay:sarayAy()+(birlik?24:12),kisi:sarayKim(o),ad:o.name,sebep,birlik,
  konu:e.hazir,yer:e.yer,bey:e.hedefKim})
}
function acikTahsil(o){
 const q=sarayKaydet(o),tutar=q.acik;
 if(!tutar)return false;
 S.st.ha+=tutar;DL.push(['Hazine','+'+fA(tutar,1)]);
 q.servet=Math.max(0,q.servet-tutar);q.acik=0;
 return true
}
function raporSecenekleri(d){
 const e=raporBul(d),taraf=e&&talimatTaraf(e);
 if(!taraf)return [{l:'Dosyayı kapat',fn:()=>e?talimatKapat(e,'Görev değiştiği için rapor kapandı.'):'Dosya zaten kapandı.'}];
 const {o,t,v}=taraf,p=sarayKisi(o),q=sarayKisi(t),ops=[];
 if(acikKapandi(e,t))return [{l:'Dosyaları birleştir',fn:()=>raporBul(d)===e?talimatKapat(e,'Mükerrer kayıt kapandı.'):'Dosya kapalı.'}];
 const itibar=e.sultan?'itb+3':'destek+3';
 const tahsil=()=>acikTahsil(t);
 function yol(l,fx,kisi,iz,metin,sonra){
  const engel=hukumEngel(fx);
  ops.push({l,need:()=>!engel,nl:engel,hint:[fxOzet(fx),kisi.name+' · Güven '+isaret(iz),iz?'İleride hatırlanır':''].filter(Boolean).join(' · '),
   fn:()=>{
    if(raporBul(d)!==e||!talimatTaraf(e)||acikKapandi(e,t)||hukumEngel(fx))return 'Dosya kapalı veya kaynak yetersiz.';
    hukumEtki(fx);sonra?.();
    const sebep=TALIMAT[e.is][0]+' · '+l;
    hatirla(kisi,sebep,iz);makamEtki(kisi,Math.trunc(iz/2),0);
    cevreDegis(sarayKisi(kisi).grup,Math.trunc(iz/3));
    if(iz)sarayIz(kisi,sebep,iz>0,e);
    sicile(o,sebep);return talimatKapat(e,metin)
   }})
 }
 const acik=e.rapor==='divan',para=e.sultan?'hz-1':'akce-2';
 switch(e.hazir){
  case 'sizdi':
  case 'rusvet':
   yol('Sorumluyu teşhir et',itibar,o,-12,'Kâtibin kaydını meclise okuttun. İki tarafın arası açıldı.',()=>bagDegis(o,t,-20));
   yol('İki tarafı yüzleştir','sm+2',t,6,'Tanıkların önünde iki ifade düzeltildi.',()=>bagDegis(o,t,9));
   if(!acik)yol('Sessizlik karşılığında bağlılık iste','itb-3',o,10,'Dosya mühürlendi. Borcunu ödeyeceğine söz verdi.',()=>{
    if(e.hazir==='rusvet'){p.servet+=e.maliyet;p.acik+=e.maliyet}
   });
   break;
  case 'eksik':
   yol('Görevliyi savun','itb-1',o,8,'Kâtiplere eksik kayıtların sorumluluğunu üstlendiğini söyledin.');
   yol('Başarısızlığı siciline işle','sm+1',o,-6,'Eksik belgeler sicile girdi.',()=>makamEtki(o,0,2));
   break;
  case 'delil':
   yol('Fazla tahsilatı geri al · '+fA(q.acik),'',t,-10,'Haksız tahsilat hazineye döndü.',tahsil);
   yol('Zararı halka ödetmeden kapat','hz-2 halk+5',t,5,'Mağdurların zararını hazineden karşıladın.',()=>{q.acik=0});
   if(e.yetki==='tam'&&!naibli())yol('Görevden al ve tahsil et · '+fA(q.acik),'itb-2',t,-18,'Yeni görevli atandı. Eski görevlinin çevresi bu kararı unutmayacak.',()=>{
    tahsil();if(v)v.bey=newOff();else S.of[e.hedef.slice(1)]=newOff(offSuf(e.hedef.slice(1)))
   });
   break;
  case 'temiz':
   yol('Herkesin önünde akla',itibar,t,12,'Temiz çıkan hesapları ilan ettin. İtibarı iade edildi.',()=>bagDegis(o,t,10));
   if(acik)yol('Denetçiyi takdir et','sm+1',o,5,'Mühürlü nüsha divan arşivine girdi.');
   else yol('Soruşturmayı gizli tut','sm+1',o,5,'Mühürlü nüshayı yalnız sen gördün.');
   break;
  case 'nabiz':
   yol('Sırdaş olarak yanına çek',para,t,12,'Saray çevresi ve şahsi hesabı artık defterinde görünüyor.',()=>{q.biliniyor=true});
   yol('Bağlarını açığa çıkar',itibar,t,-10,'Yazışmalar duyuldu. İki taraf da birbirinden uzaklaştı.',()=>{q.biliniyor=true;bagDegis(o,t,-22)});
   break;
  case 'sulh':
   yol('Anlaşmayı güvenceye al',para,t,10,'İki taraf mühür bastı. Aralarındaki bağ güçlendi.',()=>{bagDegis(o,t,26);hatirla(o,'Arabuluculuğuma kefil oldu.',6)});
   yol('Ortaklığı kendi şartlarına bağla',itibar,o,-6,'Anlaşma senin gözetiminde yürürlüğe girdi.',()=>bagDegis(o,t,9));
   break;
  case 'vakif':
   yol('Yerel vakfa emanet et',e.sultan?'halk+3':'destek+2',t,10,e.yer+' halkı imareti benimsedi. Huzursuzluk azaldı.',()=>{v.u=cl(v.u-15)});
   yol('Kendi adına dağıt',e.sultan?'itb+5':'destek+5',t,-5,'Adın imarete işlendi. Yerel bey geri planda kaldı.',()=>{v.u=cl(v.u-6)});
   break;
  case 'ticaret':
   yol('Geçiş gelirini yola yatır','halk+2',t,9,e.yer+' ticareti büyüdü. Eyalet gelir ağırlığı bir puan arttı.',()=>{v.w++});
   yol('Peşin imtiyaz bedeli al','hz+5 halk-2',t,-8,'Gelir hazineye geçti. Tüccarlar geçiş ücretini protesto etti.',()=>{v.u=cl(v.u+7)});
   break
 }
 if(!acik)ops.push({l:'Dosyayı işlem yapmadan kapat',hint:'Yeni taahhüt vermezsin. Masraf iade edilmez.',fn:()=>raporBul(d)===e?talimatKapat(e,'Özel rapor arşive kaldırıldı.'):'Dosya kapalı.'});
 return ops
}
SP.ozelRapor={cat:'Saray raporu',t:raporMetni,o:raporSecenekleri};
const izBul=d=>S.mahfil?.iz.find(x=>x.id===d.no&&x.sirada);
function izSahibi(x){
 return [...Object.values(S.of),...S.prov.map(v=>v.bey)].find(o=>sarayCanli(o)&&sarayKim(o)===x.kisi)
}
// Yıllar sonra aynı mesele geri geldiğinde her dosyanın kendine özgü bir yolu var.
function izTeklifi(x){
 const s=isSultan(),f=s?'hz-1':'akce-2';
 const v=x.yer&&S.prov.find(v=>v.n===x.yer&&v.bey?.id===x.bey);
 switch(x.konu){
  case 'ticaret':return v&&s&&['Kervancılar geçiş ücretinin kaldırılmasını istiyor.',
   'Geçişi halka aç','hz-1 halk+3',6,'Hanların önündeki kuyruklar azaldı. Huzursuzluk 8 puan düştü.',()=>{v.u=cl(v.u-8)}];
  case 'vakif':return v&&['Aşevinin odun parası tükenmek üzere.',
   'Aşevine gelir bağla',f+(s?' halk+2':' destek+2'),7,'Kazanlar yeniden kaynadı. Huzursuzluk 10 puan düştü.',()=>{v.u=cl(v.u-10)}];
  case 'sulh':return ['Taraflar anlaşmalarına bir kefil arıyor.',
   'Kefilliği üstlen','itb-1 ch+3',9,'İmzan tarafları yeniden bir araya getirdi.'];
  case 'nabiz':return ['Bir muhbir, işini kaybetme korkusuyla geri çekiliyor.',
   'Muhbire yeni bir iş bul',f+' sm+3',6,'Haber kaynağın korunmak için başka bir kaleme geçti.'];
  case 'delil':case 'temiz':return ['Eski defterlerin bir nüshası daha bulundu.',
   'Sicilleri kadıya gönder','hap-2 ulm+4',6,'Kadı her iki nüshayı da mühürledi.'];
  case 'eksik':return ['Eksik kalan ifade nihayet ulaştı.',
   'Tanığı huzuruna al','hap-1 sm+2',4,'Tanığın anlattıkları kayda geçti.'];
  default:return ['Eski kâtip, yazışmaların aslını teslim etmeye hazır.',
   'Kâtibi korumana al',f+' itb+3',5,'Mektuplar güvenli bir arşive alındı.']
 }
}
SP.eskiDefter={cat:'Eski bir karar',t:d=>{
 const x=izBul(d);if(!x)return 'Bu mesele kapandı.';
 const p=S.mahfil.kisiler[x.kisi],ad=izSahibi(x)?x.ad:x.ad+' adına eski maiyeti';
 const ek=izTeklifi(x);
 return sarayTarih(x.ay-(x.birlik?24:12))+' · '+x.sebep+'. '+ad+(x.birlik?
  ' o günkü iyiliği hatırladı ve bir dilekçe için imza topladı.':' o günkü karara itiraz etti. '+MAHFIL[p.grup][0]+' senden cevap bekliyor.')+
  (ek?' '+(x.yer?x.yer+' · ':'')+ek[0]:'')
},o:d=>{
 const x=izBul(d);
 if(!x)return [['Kapat','','Mesele kapandı.']];
 const p=S.mahfil.kisiler[x.kisi],g=p.grup,o=izSahibi(x);
 const sec=(l,f,n,m,sonra)=>({l,hint:fxOzet(f)+' · '+MAHFIL[g][0]+' '+isaret(n),need:()=>!hukumEngel(f),nl:hukumEngel(f),fn:()=>{
  if(!izBul(d)||hukumEngel(f))return 'Bu karar uygulanamadı.';
  S.mahfil.iz=S.mahfil.iz.filter(i=>i.id!==x.id);
  hukumEtki(f);cevreDegis(g,n);sonra?.();
  if(o)hatirla(o,l,Math.trunc(n/2));
  sarayYaz(x.ad+' · '+l);return m
 }});
 const s=isSultan();
 const ops=x.birlik?[
  sec('İmzaları kullan',s?MAHFIL[g][3]:'destek+4',-4,'Destekçiler imzalarını senin için kullandı.'),
  sec('İsimleri koru','itb+2',8,'İsimler mühürlü kaldı. Güvenleri arttı.')
 ]:[
  sec('Gönüllerini al',s?'hz-1':'akce-1',9,'Şikâyet geri çekildi.'),
  sec('Kararını açıkça savun','itb+1',-8,'İtiraz divanda kayda geçti.'),
  sec('Tanıkları yeniden dinle','hap-3 sm+1',2,'Tanıklar dinlendi, dilekçe kapandı.')
 ];
 const ek=izTeklifi(x);
 if(ek)ops.push(sec(...ek.slice(1)));
 return ops
}};
