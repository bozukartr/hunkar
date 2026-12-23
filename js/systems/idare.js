/* Karar hakları takvim ayına bağlıdır. Aynı ayda ayar değiştirmek hak yenilemez. */
const isaret=v=>v>0?'+'+v:String(v);
const hukumAnahtar=k=>'hukum_'+gecenAy()+'_'+k;
function hukumEngel(f){
 const {hz,ak}=fxMasraf(f);
 if(hz&&S.st.ha<Math.round(hz*birim()))return 'Hazine yetmiyor';
 if(ak&&S.p.akce<kA(ak))return 'Kese yetmiyor';
 return ''
}
function hukumEtki(f,d={}){
 // Yuvarlanmış hazine yüzdesi üzerinden bakiye yazmak küçük tutarları yok eder.
 const kalan=(f||'').replace(/\bhz([+-]\d+)\b/g,(_,n)=>{
  const a=Math.round(Number(n)*birim());S.st.ha+=a;
  DL.push(['Hazine',(a>0?'+':'−')+fA(Math.abs(a),1)]);return ''
 });
 FX(kalan,d)
}
function hukumSatir(grup,[t,f,r],d={},sonra,aciklama=''){
 const k=hukumAnahtar(grup),engel=S.done[k]?'Bu tur karar verdin':hukumEngel(f);
 const s=[aciklama,fxOzet(f,d),engel].filter(Boolean).map(esc).join('<br>');
 return {t,s,k,dis:!!engel,nb:isSultan(),fn:()=>{
  if(S.done[k]||S.dead||hukumEngel(f))return;
  S.done[k]=1;hukumEtki(f,d);
  const ek=sonra?.();
  pop();
  return [typeof r==='function'?r():T(r,d),ek].filter(Boolean).join(' ')
 }}
}
// [başlık, simge, konu, seçenekler]. Aynı konuya tüm girişler aynı hakkı kullanır.
const MESELE={
 divan:['Olağanüstü divan','palace','Mahzenlerdeki son zahireyi ordu, esnaf ve imaretler istiyor.',[
  ['Önce imaretler','halk+4 itb+1 ord-2','Yoksul mahalleler doydu. Ordu kendi erzağını satın aldı.'],
  ['Orduya ayır','ord+3 yen+2 halk-3','Sefer ambarları doldu, çarşıda ekmek pahalandı.'],
  ['Esnafa narhla sat','hz+2 halk+1 ulm-2','Esnaf mal aldı. Vakıflar kendi payını bekliyor.']]],
 kara:['Hudut savunması','shield','Son yoklamada uç kaleleriyle merkez arasında asker açığı çıktı.',[
  ['Birlikleri kalelere dağıt','huz-3 ord-2','Hudut yollarında devriye başladı.'],
  ['Merkezde ihtiyat kur','ord+3 yen-2','İhtiyat birliği kuruldu, izinler kısaldı.'],
  ['Köprü ve menzil onar','hz-2 ord+2 halk+2','Kervanlar da ordunun yeni yolunu kullanıyor.']]],
 deniz:['Tersane meclisi','ship','Son kereste sevkiyatı yetişti. Reisler bu tur için öncelik bekliyor.',[
  ['Hızlı keşif tekneleri inşa et','hz-2 don+4','Gözcü tekneleri boğazlara dağıldı.'],
  ['Ticaret filosuna gemi kirala','don-3 hz+3','Donanmanın bir bölümü tüccara hizmete girdi.'],
  ['Kürekçilere izin ver','don-1 halk+2 itb+1','Kürekçilerin aileleri limana koştu.']]],
 ocak:['Ocakla müzakere','sword','Bölükler yeni talim nizamına karşılık güvence istiyor.',[
  ['Ulufeyi öne çek','hz-2 yen+4','Kazanlar önünde ödeme yapıldı.'],
  ['Kıdemle terfi sözü ver','yen+3 ord-1','Eski neferler sevindi, genç zabitler beklemede kaldı.'],
  ['Yalnız liyakati esas al','ord+3 yen-3 itb+1','Talim meydanında ehil olan yükseldi.']]],
 halk:['Halk günü','kin','Pazar kapısına gelen üç heyetten hangisini önce dinleyeceksin?',[
  ['Ekmekçi loncasının un talebi','hz-1 halk+3','Kapan ambarından fırınlara un dağıtıldı.'],
  ['Göçerlerin geçiş talebi','huz-3 halk+1 ord-1','Sürüler kışlaklara asker gözetiminde ulaştı.'],
  ['Tüccarın pazar imtiyazı','hz+2 halk-2','Ticaret resmi peşin ödendi, küçük esnaf daraldı.']]],
 ulema:['İlim meclisi','book','Ders halkaları ve mahkemeler aynı binayı istiyor.',[
  ['Müderrislere tahsis et','ulm+3 halk-1','Dersler yeniden başladı, davalar komşu kazaya taşındı.'],
  ['Kadılar için ayır','halk+3 ulm-2','Davalar kısaldı ama talebeler dağıldı.'],
  ['İkinci derslik aç','hz-2 ulm+2 sm+1','Dersleri bizzat dinledin, kadılar yerinde kaldı.']]],
 mahkeme:['Adalet meydanı','scales','Bir sipahinin köylüden iki kez öşür aldığı ileri sürülüyor. Sicilde bir kayıt eksik.',[
  ['Köylünün zararını karşıla','hz-1 halk+2 itb+2','Kayıt aranmadan köylünün zararı ödendi.'],
  ['Tanıkları kadıya gönder','ulm+2 sm+1','Kadı eski defterden ikinci tahsilatı buldu.'],
  ['Sipahinin beyanını kabul et','ord+2 halk-3 itb-1','Tımar sahipleri seni destekledi. Köylü dilekçesini geri aldı.']]],
 itibar:['Halkın arasına karış','eye','Tebdil gezerken bir meddahın seni taklit ettiğini duydun.',[
  ['Kimliğini açıklayıp alkışla','ch+2 halk+2','Meydan önce sustu, ardından kahkahalar yükseldi.'],
  ['Dinleyicilere dertlerini sor','sm+2 hap-1','Hiçbir arzuhalde yazmayan şikâyetler duydun.'],
  ['Gösteriyi saraya taşı','hap+3 itb-1','Saray eğlendi ama meydan meddahsız kaldı.']]],
 merasim:['Huzura kabul usulü','crown','Bayram kabulünde ilk sırayı kime ayıracaksın?',[
  ['Ocak gazileri','yen+3 ulm-1','Gaziler eski sefer sancaklarıyla geldi.'],
  ['Müderrisler ve talebeler','ulm+3 yen-1','Genç bir talebe ilk kasidesini sana sundu.'],
  ['Lonca çırakları','halk+3 vsad-2','Saray protokolü değişti. Esnaf gençlerini ilk sırada gördü.']]],
 mutfak:['Matbah-ı Âmire','palace','Saray mutfağının günlük payını yeniden dağıt.',[
  ['Artan yemeği imarete gönder','halk+2 hap-1','Sarayın ikinci sofrası bu kez mahallede kuruldu.'],
  ['Masrafları kıs','hz+2 hap-3','Sarayda sade sofraya geçildi.'],
  ['Elçiler için ziyafet ver','hz-2 ch+2 itb+1','Yabancı konuklar sofradaki inceliği konuştu.']]],
 sarayOkul:['Saray mektebi','pen','Saray ustaları yeni yetişecek iç oğlanlar için bir ders önerisi bekliyor.',[
  ['Sefer kâtipliği','ord+2 sm+1','Kâtipler menzil ve erzak defteri tuttu.'],
  ['Hat ve tezhip','hu.hat+2 hu.kuyum+1','Ustalar ilk sayfayı sana işlettiler.'],
  ['Musiki ve şiir','hu.musiki+2 hu.siir+1','Yeni faslın açılış beyti sana aitti.']]],
 kapilar:['Saray kapıları','lock','İzinsiz bir ulak iç avluya kadar girmiş. Kapı ağaları ne yapsın?',[
  ['Giriş defteri tuttur','sm+1 itb+1','Her ziyaretçi için kefil kaydı açıldı.'],
  ['Nöbeti iki katına çıkar','hz-1 yen+2 ord+1','Avlular gece de gözetim altında kaldı.'],
  ['Halkın dilekçe saatini genişlet','halk+3 vsad-2','Kapıdaki kuyruk içeri alındı. Divan işleri uzadı.']]],
 sehzade:['Şehzade meclisi','turban','Lalan bugün hangi devlet işini denemek istediğini soruyor.',[
  ['Bir kadı hükmünü tartış','not+2 sm+1','İki tarafın delillerini karşılaştırdın.'],
  ['Elçi kabulü canlandır','ch+2 not-1','Hitabetin beğenildi, yazılı ders yetişmedi.'],
  ['Kendi buyruğunu yaz','hu.hat+2 itb+1','Lalan ilk buyruk kâğıdını sakladı.']]],
 sancak:['Sancak divanı','castle','Kadı, subaşı ve esnaf farklı öncelikler istiyor. Sancağın bugünkü işi ne?',[
  ['Köy davasını bizzat dinle','itb+2 destek+1 hap-1','Köylüler davalarını sana anlatabildi.'],
  ['Beylere ortak talim yaptır','akce-2 destek+3 hu.kilic+1','Beyler aynı sancağın ardında sıraya girdi.'],
  ['Pazar yerini kiraya ver','akce+3 itb-2','Kesen doldu, küçük esnaf artan kirayı konuşuyor.']]],
 rakip:['Taht için taraftar ara','flag','Payitahta giden kafile haberini taşıyacak. Kime sesleniyorsun?',[
  ['Ocak gazilerine mektup','hu.hat+1 destek+1','Gaziler mektubunu kendi aralarında okudu.'],
  ['Lalanın kefaletini iste','itb+2 ch-1','Lalan adını ileri sürdü, onun gölgesinde kaldın.'],
  ['Kendi namına sofra aç','akce-3 ch+2 destek+2','Konuklar adını başkente taşıdı.']]],
 kafes:['Kapı ardındaki siyaset','lock','Bir saray görevlisi dışarı çıkmadan önce son bir sözünü bekliyor.',[
  ['Sadakatini bildir','itb+2 destek-1','Bağlılık haberin gözetimi gevşetti.'],
  ['Eski dostlarına selam yolla','destek+2 hap-1','Geri gelecek cevabı beklerken uyuyamadın.'],
  ['Yeni kitaplar iste','hu.hat+1 sm+1','Eski bir vekayiname geldi.']]],
 surgun:['Gurbette maiyet kur','compass','Gurbetteki hemşerilerin senden yön bekliyor.',[
  ['Haberci ağı kur','akce-1 destek+2','Sınırın iki yanından haber almaya başladın.'],
  ['Yerel dili öğren','sm+1 ch+1','Konuk edildiğin sarayda ilk konuşmanı yaptın.'],
  ['Dönüş için yardım topla','akce+2 itb-1','Yol paran hazır ama adın borçluya çıktı.']]]
};
function meseleSatir(k){
 const [t,ic,s,ops]=MESELE[k];
 return {t,ic,s,e:S.done[hukumAnahtar(k)]?'Karar verildi':'',go:()=>({
  t,note:s+'<br>Bu turda bir yol seçebilirsin.',
  items:ops.map(a=>hukumSatir(k,a,{},()=>{if(k==='divan')S.f.divan++}))
 })}
}
function sehzadeSatirlar(){
 const p=S.p;
 const konular=p.phase==='cocuk'?['sehzade']:p.phase==='sancak'?['sancak','rakip']:[p.phase];
 return [{sec:'Şehzadenin söz hakkı'},...konular.map(meseleSatir),
  {t:'Vezirlerle yazış',ic:'scroll',s:'Payitahttan ders, nasihat veya destek iste',go:mektupScr},
  ...(p.phase==='sancak'?[{t:'Sancağı haritada aç',ic:'atlas',s:p.sancak,go:atlasScreen(2)}]:[])]
}
function mektupScr(){
 return {t:'Vezirlerle yazış',note:'Tur başına bir mektup. Sadakat, zekâ ve itibar yanıtı etkiler. Olumlu yanıt alırsan sonraki turda aynı kişiden taht için destek isteyebilirsin.',items:OFF.map(([k,t])=>{
  const o=S.of[k],a=VEZIR_DERS[k],oran=Math.min(95,Math.round(22+sarayPay(o)+o.sad*.46+S.p.itb*.16+S.p.sm*.14));
  return {t:o.name,ic:'turban',s:t+' · '+a[0]+(S.yazisma?.[k]===o.id?' · Yazıştınız':''),e:'%'+oran,go:()=>({t,hero:makamKart(k),note:esc(a[0]),items:[
   ...[['Kendi elinle yaz',0,''],['Hediyeyle gönder',18,'akce-1'],['Kefil bul',10,'hap-1']].map(([ad,ek,f])=>{
    const sans=Math.min(98,oran+ek);
    return hukumSatir('mektup',[ad,f,o.name+' · '+a[0]],{},()=>{
     const ok=chance(sans/100);if(ok){(S.yazisma??={})[k]=o.id;FX(a[1]);sicile(o,'Şehzadeye cevap verdi')}else FX('hu.hat+1');
     return ok?a[2]:'Mektubuna cevap gelmedi. Yalnızca hattın gelişti.'
    },`%${sans} · ${fxOzet(a[1])}`)
   }),{sec:'Taht ahdi'},hamiSatir(k)
  ]})}
 })}
}

/* Şehzadenin şahsi taahhüdü, aynı kişi görevdeyse cülus sonrasında hatırlanır. */
const VAAT={
 sadr:['Taşra davaları için gezici divan kur','hz-4 huz-6'],
 def:['Cülus masrafını kıs','hap-5 hz+3'],
 kap:['Tersaneye yeni havuz aç','hz-5 don+6'],
 seyh:['Medreseye vakıf geliri bağla','hz-3 ulm+5'],
 aga:['Ocak gazilerine maaş bağla','hz-4 yen+6']
};
function hami(){
 const a=S.ahd;
 return a&&S.of[a.k]?.id===a.kim?S.of[a.k]:null
}
function hamiSatir(k){
 const o=S.of[k],a=S.yazisma?.[k],destek=hami();
 if(destek)return {t:'Taht ahdi',s:esc(destek.name)+' · '+VAAT[S.ahd.k][0]};
 if(a!==o.id)return {t:'Taht için desteğini iste',s:'Önce bu kişiden olumlu bir cevap al.'};
 const [soz,f]=VAAT[k];
 return hukumSatir('mektup',['Taht için desteğini iste','destek+4',o.name+' seni destekleyecek. Cülustan sonra verdiğin sözü bekliyor.'],{},()=>{
  S.ahd={k,kim:o.id};sicile(o,'Taht ahdi · '+soz)
 },'Tek bir hami seçebilirsin. Cülustan sonra beklediği karşılık · '+soz+' · '+fxOzet(f))
}
function hamiYolu(){
 const o=hami();if(!o)return [];
 const bonus=6+Math.round((o.sad+o.yet)/12);
 return [{l:o.name+' eliyle divanın desteğini iste',hint:'Taht yarışında +'+bonus,fn:()=>resolveThrone(()=>bonus)}]
}
SP.ahd={cat:'Taht ahdi',t:()=>{
 const o=hami();
 return o?o.name+' eski mektubunu önüne koydu. “Şehzadeyken bana söz vermiştiniz.” '+VAAT[S.ahd.k][0]+'.':'Sana destek veren kişi artık görevde değil.'
},o:()=>{
 const o=hami();
 if(!o)return [{l:'Mektubu arşive kaldır',fn:()=>{delete S.ahd;return 'Taahhüt sona erdi.'}}];
 const [soz,f]=VAAT[S.ahd.k];
 return [[soz,f,12,'Sözünü tuttun. Divan bu vefayı gördü.'],
  ['Kendi kesenden hediye ver','akce-5',2,'Hediyeyi kabul etti, defteri kapattı.'],
  ['Ahdinden dön','itb-3',-18,'Mektubu yırttı. Divan verdiğin sözden döndüğünü öğrendi.']
 ].map(([l,fx,sad,metin])=>({l,hint:fxOzet(fx)+' · Sadakat '+isaret(sad),need:()=>!hukumEngel(fx),nl:hukumEngel(fx),fn:()=>{
  hukumEtki(fx);makamEtki(o,sad,0);hatirla(o,l,sad);sicile(o,l);delete S.ahd;return metin
 }}))
}}
