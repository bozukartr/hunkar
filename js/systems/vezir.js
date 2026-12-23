/* Makama özgü görevler. Kayıtta görev anahtarı ve emri alan kişinin kimliği kalır. */
const VAZIFE={
 sadr:{
  yol:['Menzil yollarını aç','Ulaklar iki menzil arasında günlerce bekliyor.','huz-4 ord+2','Menzil atları yenilendi, emirler taşraya vaktinde ulaştı.','Yol parası konak sahipleri arasında paylaşılamadı.'],
  arz:['Arzuhalleri yerinde dinle','Divana gelemeyen köylüler için seyyar bir heyet kur.','halk+4 itb+2','Köylerin şikâyetleri kadı önünde çözüldü.','Yerel beyler şikâyetçileri heyetten uzak tuttu.'],
  sulh:['Beyleri uzlaştır','İki bey, sınırdaki otlak yüzünden maiyetlerini topluyor.','huz-6 itb+1','Beyler ortak sınır taşına mühür bastı.','İki taraf da görüşme sofrasından kalktı.']},
 def:{
  gumruk:['Gümrük defterlerini karşılaştır','Kayıp vergilerin izini iskelelerden depolara sür.','hz+6','İki defter arasındaki fark tahsil edildi.','Tüccarlar eski makbuzları ibraz edemedi.'],
  ulufe:['Ulufe kayıtlarını ayıkla','Aynı adla maaş alanları yoklamaya çağır.','hz+4 yen+2','Fazla ödemeler geri alındı, gerçek neferlere ulufe yetişti.','Eksik yoklama yüzünden ocak itiraz etti.'],
  ambar:['Zahire depolarını say','Kıtlık çıkmadan önce çürüyen hububatı ayır.','halk+4 hz+2','Sağlam zahire mahalle fırınlarına dağıtıldı.','Sayım bitmeden depolara su girdi.']},
 kap:{
  refakat:['Ticaret gemilerine refakat et','Kıyı boyunca yük taşıyan gemilere koruma sağla.','don+2 hz+4','Tüccarlar güvenle limana döndü ve gümrük ödedi.','Fırtınada konvoy dağıldı.'],
  havuz:['Gemileri havuza al','Tersane ustalarını gövde ve yelken onarımına ayır.','don+6','Onarılan gemiler ilk rüzgârla denize açıldı.','Usta ve kereste aynı limanda buluşamadı.'],
  kilavuz:['Kıyı kılavuzları yetiştir','Sığlıkları ve akıntıları bilen reisleri bir araya getir.','don+3 sm+2','Reisler yeni bir seyir defteri sundu.','Reisler güvenli rota konusunda anlaşamadı.']},
 seyh:{
  sicil:['Kadı sicillerini incele','Aynı dava hakkında çelişen hükümleri ayır.','ulm+4 itb+2','Kadıların başvuracağı örnek hükümler yazıldı.','Eksik siciller çelişkileri büyüttü.'],
  vakif:['Vakıfların şartlarını denetle','Geliri amacı dışında harcanan vakıfları tespit et.','halk+4 ulm+2','Aşevleri yeniden düzenli yemek verdi.','Mütevelliler hesaplarını açmadı.'],
  icazet:['Müderrisleri imtihan et','Boş dersliklere ehil hocalar seç.','ulm+5 sm+1','Yeni hocalar ilk derslerini verdi.','Adaylar imtihan usulüne itiraz etti.']},
 aga:{
  nobet:['Kapı nöbetlerini düzenle','Nöbet değişimlerinde boş kalan kapıları tespit et.','ord+3 yen+2','Kapılar iki nöbetçinin mührüyle devrediliyor.','Bölükler görev sırasını reddetti.'],
  talim:['Birliklere ortak talim yaptır','Yaya ve süvari bölüklerini birlikte çalıştır.','ord+6','İki kol aynı işaretle mevzi değiştirdi.','İşaretler karıştı, talim yarım kaldı.'],
  kazan:['Ocak ileri gelenlerini dinle','Kazan çevresindeki hoşnutsuzluğun sebebini öğren.','yen+6 itb+1','Bölükler şikâyetlerini geri çekti.','Ağanın sözünü kesip meydanı terk ettiler.']}
};
const MAKAM_TALEP={
 sadr:['Taşradan gelen dilekçeleri kim ayırsın?','Kararı sadrazama bırak','halk+2','Şikâyetleri huzurunda dinle','itb+2 sm+1','Kadılardan ikinci görüş iste','ulm+2'],
 def:['İltizam açık artırmasında tek talip kaldı.','Teklifi kabul et','hz+2 halk-2','İhaleyi yeniden aç','halk+2','Esnafa ortak teklif hakkı ver','itb+1 halk+1'],
 kap:['Limanın son kerestesi hangi gemilere ayrılsın?','Askerî filoyu güçlendir','don+3 halk-1','Ticaret gemilerine öncelik ver','hz+2 don-1','Balıkçı kayıklarını onar','halk+2'],
 seyh:['Bir medresede boşalan kürsüye iki aday var.','Kıdemli müderrisi seç','ulm+2','Huzurunda münazara yaptır','sm+2','Talebelerin görüşünü sor','itb+2'],
 aga:['Bölükler talimden sonra izin istiyor.','Toplu izin ver','yen+3 ord-1','Talim süresini uzat','ord+3 yen-2','Dönüşümlü izin uygula','ord+1 yen+1']
};
// Kriz geçince olağan görüşme gündemine dönülür.
function makamDosya(k){
 const st=S.st;
 if(k==='sadr'&&S.prov.some(v=>v.u>55))
  return ['Taşrada vergi memurları köylere giremiyor.','Tahsilatı bir süre ertele','hz-2 huz-7','Askerî refakat ver','ord-3 hz+2 huz+2','Köy kethüdalarını dinle','huz-3 halk+1'];
 if(k==='def'&&st.hz<25)
  return ['Ulufe yaklaşıyor, hazine daraldı.','Saray gümüşlerini erit','hz+5 itb-2','Vergiyi peşin topla','hz+7 halk-4','Kendi kesenden açık kapat','akce-12 hz+3'];
 if(k==='kap'&&st.don<40)
  return ['Eksik mürettebatla bütün filo açılamaz.','Tüccardan gemi kirala','hz-2 don+5','Kalelerden nefer aktar','ord-3 don+4','Kıyı savunmasına çekil','don+2 itb-1'];
 if(k==='seyh'&&st.ulm<45)
  return ['Müderrisler tayinlere itiraz ediyor.','Atamaları yeniden aç','ulm+4 itb-1','Kararını savun','itb+2 ulm-3','Adaylara açık imtihan yap','sm+1 ulm+2'];
 if(k==='aga'&&st.yen<45)
  return ['Bölükler kazanları meydana taşımaktan söz ediyor.','Ulufe farkını öde','hz-3 yen+6','Elebaşlarını dağıt','yen-4 ord+3','Bölük sözcülerini dinle','yen+3 itb-1'];
 return MAKAM_TALEP[k]
}
const VEZIR_DERS={
 sadr:['Sarayda kimin sözü geçiyor?','destek+2','Seni divanda usul bilen bir şehzade diye tanıttı.'],
 def:['Has gelirlerinin hesabını öğren','sm+2','Bir gelir defterini baştan sona okuyabildin.'],
 kap:['Reislerden bir seyir defteri iste','sm+1 hu.hat+2','Kıyıların çizimini kendi elinle kopyaladın.'],
 seyh:['Bir risalene görüş iste','itb+1 hu.hat+2','Yanıtında iki satırını örnek gösterdi.'],
 aga:['Ocaktan bir talim hocası iste','hu.kilic+2 hu.ok+2','Usta sana kalkan arkasından atışı gösterdi.']
};
const makamHuyu=o=>o.hy||byId(o.pid)?.hy||['Sadık','Kurnaz','Sofu','Hırslı','Cömert'][[...String(o.id)].reduce((n,c)=>n+c.charCodeAt(0),0)%5];
const emirBul=k=>S.emirler?.[k]?.kim===S.of[k].id?S.emirler[k]:null;
function sicile(o,mesaj){
 const iz=o.sicil??=[];
 iz.unshift(tarihMetni(S.year,gecenAy())+' · '+mesaj);
 if(iz.length>5)iz.pop()
}
function makamEtki(o,sad,yet){
 for(const [k,l,v] of [['sad','Sadakat',sad],['yet','Ehliyet',yet]]){
  if(!v)continue;
  const once=o[k];o[k]=cl(once+v);
  if(o[k]!==once)DL.push([l,o[k]-once])
 }
}
function makamKart(k){
 const o=S.of[k];
 return `<div class="makam"><span>${motif('turban')}</span><div><small>${OFFK(k)} · ${esc(makamHuyu(o))}</small><b>${esc(o.name)}</b></div>
 <div>Sadakat <b>${o.sad}</b>${mini(o.sad)}</div><div>Ehliyet <b>${o.yet}</b>${mini(o.yet)}</div></div>`
}
function makamGundemi(k){
 const o=S.of[k],a=makamDosya(k);
 return {t:'Hususi kabul',hero:makamKart(k),note:esc(a[0]),items:[
  ...[[1,4,0],[3,-2,2],[5,1,1]].map(([i,sad,yet])=>hukumSatir('kabul'+k,[a[i],a[i+1],`${o.name} ile görüştün. ${a[i]}.`],{},()=>{
   makamEtki(o,sad,yet);sicile(o,a[i])
  },`Sadakat ${isaret(sad)}${yet?' · Ehliyet +'+yet:''}`)),
  {sec:'İkinci bir görüş'},
  {t:'Mecliste yüzleştir',s:'Başka bir makam sahibini seç. Aralarındaki rekabeti göze al.',ic:'people',go:()=>yuzlesmeScr(k)}
 ]}
}
function yuzlesmeScr(k){
 const a=S.of[k];
 return {t:'Mecliste yüzleştir',note:esc(a.name)+' için kimin tanıklığını istiyorsun?',items:OFF.filter(([j])=>j!==k).map(([j,t])=>{
  const b=S.of[j],oran=Math.min(95,Math.round(15+(a.yet+b.yet+b.sad)/4));
  return hukumSatir('kabul'+k,[b.name,'',()=>`${a.name} ile ${b.name} divanda karşı karşıya geldi.`],{},()=>{
   const ok=chance(oran/100);
   makamEtki(a,ok?2:-5,ok?3:0);makamEtki(b,ok?1:-4,0);FX(ok?'itb+2 sm+1':'itb-2');
   const mesaj=ok?'İki makam ortak bir karara vardı.':'Görüşme karşılıklı suçlamalara döndü.';
   bagDegis(a,b,ok?13:-17);sicile(a,b.name+' · '+mesaj);sicile(b,a.name+' · '+mesaj);
   return mesaj
  },`${t} · %${oran} uzlaşma · Aksi halde ikisinin de sadakati düşer.`)
 })}
}
function vezirIliskiScr(k){
 const o=S.of[k],h=makamHuyu(o);
 const yol=(t,f,sad,yet,m)=>hukumSatir('sohbet'+k,[t,f,`${o.name} · ${m}`],{},()=>{
  makamEtki(o,sad,yet);hatirla(o,t,sad);sicile(o,m)
 },`Sadakat ${isaret(sad)}${yet?' · Ehliyet '+isaret(yet):''}`);
 return {t:'Vezirle görüş',hero:makamKart(k),note:'Huyu, vereceği karşılığı etkiler. Bu görüşmeden sonra yine görev verebilirsin.',items:[
  yol('Ailesinin hatırını sor','hap+1',['Sadık','Neşeli','Utangaç'].includes(h)?6:3,0,'Özel ilgini unutmayacağını söyledi.'),
  yol('Tecrübelerini kaleme aldır','sm+1',-1,3,'Tecrübelerini genç kâtiplerle paylaştı.'),
  yol('Divan önünde söz hakkı ver','itb-1',['Hırslı','Kibirli'].includes(h)?8:4,1,'Vezirlerin önünde uzun bir konuşma yaptı.'),
  yol('Kendi kesenden kitaplık kur','akce-3',['Cömert','Sofu','Cimri'].includes(h)?6:3,2,'Yeni kitaplığı maiyetine de açtı.'),
  yol('Yetkisini sınırla','itb+2',h==='Hırslı'?-9:-4,0,'Bundan böyle her belgeyi mühürden önce sana sunacak.'),
  yol('Bir yanlışını özel olarak düzelt','',['Kurnaz','Hırçın'].includes(h)?3:1,2,'Divanda küçük düşmeden hatasını giderdi.')
 ]}
}
const EMIR_USUL={
 serbest:['Usulü kendisi seçsin',0,0,2,'Sadakat +2'],
 heyet:['Uzman heyet tahsis et',2,16,0,'Başarı şansı +16 puan'],
 acele:['Kesin sonuç iste',0,8,-5,'Sadakat −5 · Başarı şansı +8 puan']
};
function emirOran(k,e,sad=S.of[k].sad){
 const o=S.of[k],bonus=EMIR_USUL[e.usul][2];
 const uyum=({Sadık:'serbest',Hırslı:'acele',Kurnaz:'heyet',Cömert:'heyet',Sofu:'serbest',Neşeli:'serbest',Utangaç:'serbest',Hırçın:'acele',Kibirli:'acele',Cimri:'heyet'})[makamHuyu(o)]===e.usul;
 return Math.max(1,Math.min(95,Math.round(10+sarayPay(o)+o.yet*.52+sad*.3+bonus+(uyum?6:0)+(e.hazir||0))))
}
function emirVerScr(k,is){
 const o=S.of[k],a=VAZIFE[k][is];
 return {t:a[0],hero:makamKart(k),note:esc(a[1])+'<br>Başarı halinde '+esc(fxOzet(a[2]))+'<br>Sonraki turda rapor gelir. Görev değişirse emir düşer.',items:[
  ...Object.entries(EMIR_USUL).map(([usul,[t,c,,sad,aciklama]])=>{
   const e={kim:o.id,is,usul},oran=emirOran(k,e,cl(o.sad+sad));
   const satir=hukumSatir('emir'+k,[t,c?'hz-'+c:'',`${o.name} şu emri aldı. “${a[0]}.”`],{},()=>{
    (S.emirler??={})[k]=e;makamEtki(o,sad,0);sicile(o,a[0]+' · '+t)
   },aciklama);
   satir.e='%'+oran;satir.dis=!!emirBul(k)||!!ozelEmir(k)||S.cephe?.kim===o.id||satir.dis;return satir
  })
 ]}
}
function emirScr(k){
 const o=S.of[k],e=emirBul(k);
 if(!e)return {t:'Vazife ver',hero:makamKart(k),note:'Aynı anda beş makama da görev verebilirsin. Her biri bir vazife üstlenir.',items:Object.entries(VAZIFE[k]).map(([is,a])=>({
  t:a[0],ic:'scroll',s:a[1]+'<br>'+esc(fxOzet(a[2])),go:()=>emirVerScr(k,is)
 }))};
 const a=VAZIFE[k][e.is];
 return {t:'Emri izle',hero:makamKart(k),note:`<b>${a[0]}</b><br>${EMIR_USUL[e.usul][0]} · Başarı %${emirOran(k,e)}<br>Sonraki turda rapor bekleniyor.`,items:[
  ...(e.hazir?[{t:'Ek talimat verildi',s:e.talimat}]:[['Yardımcı kâtip gönder','hz-1',12,1],['Gizli denetçi gönder','',7,-3]].map(([t,f,puan,sad])=>
   hukumSatir('takip'+k,[t,f,t+'.'],{},()=>{e.hazir=puan;e.talimat=t;makamEtki(o,sad,0);sicile(o,t)},`+${puan} puan · Sadakat ${isaret(sad)}`))),
  hukumSatir('iptal'+k,['Emri geri al','','Emir geri alındı.'],{},()=>{delete S.emirler[k];makamEtki(o,-2,0);sicile(o,'Emir geri alındı')},'Sadakat −2 · Masraf iade edilmez.')
 ]}
}
function vezirSatirlari(k){
 const o=S.of[k],e=emirBul(k);
 return [
  {t:'Hususi kabul',s:makamDosya(k)[0],ic:'chat',go:()=>makamGundemi(k)},
  {t:e?'Emri izle':'Vazife ver',ic:'scroll',dis:!!ozelEmir(k)||S.cephe?.kim===o.id,s:ozelEmir(k)?'Özel bir dosya üzerinde çalışıyor':S.cephe?.kim===o.id?'Ordunun başında':e?VAZIFE[k][e.is][0]+' · %'+emirOran(k,e):'Üç vazife · Yetki ve kaynak seç',go:()=>emirScr(k)},
  talimatSatir(k),
  {t:'Saraydaki bağları',ic:'people',s:'Güven '+sarayKisi(o).guven+' · '+MAHFIL[sarayKisi(o).grup][0],go:()=>hatiraScr(k)},
  {t:'Vezirle görüş',ic:'people',s:'Yakınlık kur, yetiştir veya yetkisini sınırla',go:()=>vezirIliskiScr(k)},
  {t:'Sicil defteri',ic:'book',s:esc(o.sicil?.[0]||'Henüz kayıt yok'),go:()=>({t:'Sicil defteri',hero:makamKart(k),items:(o.sicil||['Henüz kayıt yok']).map(t=>({t}))})},
  {sec:'Makam ve disiplin'}
 ]
}
function emirRaporlari(){
 if(!S.emirler)return;
 for(const [k,e] of Object.entries(S.emirler)){
  delete S.emirler[k];
  if(!isSultan()||S.of[k]?.id!==e.kim){
   L(OFFK(k)+' değiştiği için eski emir kapatıldı.');continue
  }
  const oran=emirOran(k,e);
  S.q.push({id:'vezirRapor',d:{k,...e,oran,ok:chance(oran/100)}})
 }
}
function raporSec(d){
 const {k,kim,is,ok}=d,o=S.of[k],a=VAZIFE[k][is];
 if(!isSultan()||o.id!==kim)return [['Dosyayı kapat','','Görev değiştiği için rapor kapatıldı.']];
 const karar=(l,f,sad,yet,metin,odul=false)=>({
  l,hint:[odul?fxOzet(a[2]):'',fxOzet(f),'Sadakat '+isaret(sad),yet?'Ehliyet '+isaret(yet):''].filter(Boolean).join(' · '),
  need:()=>!hukumEngel(f),nl:'Hazine yetmiyor',fn:()=>{
   if(o.id!==kim||hukumEngel(f))return 'Talimat uygulanamadı.';
   if(odul)hukumEtki(a[2]);hukumEtki(f);makamEtki(o,sad,yet);
   hatirla(o,l,sad);sicile(o,a[0]+' · '+l);
   return o.name+' · '+metin
  }
 });
 if(ok)return [
  karar('Hakkını teslim et','',4,1,'Başarısını divan önünde tanıdın.',true),
  karar('Üstün hizmet ödülü ver','hz-2',9,3,'Ödülünü aldı, maiyetine iki yeni usta seçti.',true),
  karar('Başarıyı kendine mal et','itb+3',-8,0,'Meydanda yalnız senin adın okundu.',true)
 ];
 const tekrar={l:'Bir tur daha süre ver',hint:'Son deneme · Başarı şansı +12 puan',fn:()=>{
  (S.emirler??={})[k]={kim,is,usul:d.usul,hazir:(d.hazir||0)+12,tekrar:true,talimat:'Ek süre'};
  sicile(o,'Ek süre verildi');return o.name+' yeni bir rapor hazırlayacak.'
 }};
 return [...(d.tekrar?[]:[tekrar]),
  karar('Sorumluluğu üstlen','itb-1',5,1,'Huzurunda hatalarını tek tek anlattı.'),
  karar('Divanda hesap sor','itb+1',-7,2,'Hatasını kabul etti ama sana kırıldı.'),
  karar('Zararı telafi ettir','hz-1 halk+1',1,0,'Mağdurların masrafı karşılandı.')]
}
SP.vezirRapor={cat:'Vazife raporu',t:d=>{
 const o=S.of[d.k],a=VAZIFE[d.k][d.is];
 return o.id!==d.kim?'Raporu hazırlayan kişi artık bu makamda değil.':`${o.name} · ${a[0]}.\n${a[d.ok?3:4]}`
},o:raporSec};
