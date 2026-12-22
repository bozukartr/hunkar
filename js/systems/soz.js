/* Ortak planlar. Kayıtta yalnızca kişi ve plan anahtarlarıyla verilen kararlar tutulur. */
// Sırasıyla başlık, simge, beceri, soru, güvenli ve riskli yolların etiket, etki ve sonuçları, son olarak başarısızlık.
const PLANLAR={
 ninni:['Bir ezgi tuttur','lyre','hu.musiki','Hangi sesle bitirelim?','Birlikte mırıldan','hap+2','İkiniz aynı seste buluştunuz.','Son notayı kendin çıkar','hu.musiki+2','Ezginizi bütün oda duydu.','Sesin yarıda kesildi.'],
 bez:['Bez bebek oyunu','cradle','ch','Bebek uyandı. Onu kim güldürecek?','Birlikte salla','hap+2','Bebeği usulca salladınız.','Komik bir yüz yap','ch+1 hap+1','Gülüşünüz odayı doldurdu.','Oyun pek ilgini çekmedi.'],
 kule:['Tahta kule kur','castle','sm','Kule eğilmeye başladı. Son parçayı nereye koyalım?','Tabanı sağlamlaştır','sm+1','Kule yerinde kaldı.','En tepeye uzan','hp+1 hap+2','Kule boyunu aştı.','Taşlar mindere dağıldı.'],
 beste:['Bir fasıl hazırla','lyre','hu.musiki','Baş köşedeki konuk yeni bir beste istedi.','Hazırladığınız eseri çal','hu.musiki+2','Son notayı birlikte uzattınız.','Doğaçlama bir taksim yap','hu.musiki+4 ch+1','Meclis seni ikinci kez dinlemek istedi.','Yeni makamı tutturamadın.'],
 yazi:['Resimli bir yazma hazırla','pen','hu.hat','İlk nüshanın kenarları boş kaldı.','Birlikte açıklama yaz','hu.hat+2','Yazma okunaklı bir rehbere dönüştü.','İnce bir tuğra işle','hu.hat+4 itb+1','Hat ustası çizgini örnek gösterdi.','Taşan mürekkep sayfayı bozdu.'],
 aile:['Hatıraları derle','tree','ch','Aile anlatılarında aynı günün iki farklı hikâyesi var.','İki anlatıyı da sakla','hap+2','Her iki ses de hatıra defterinde kaldı.','Tanıkları bir araya getir','ch+2 itb+1','Yılların yanlış anlaşılması çözüldü.','Eski kırgınlıklar yeniden açıldı.'],
 baris:['Aranızı düzeltin','heart','ch','Bir zamanlar söylenmiş ağır sözler hâlâ aklınızda.','Kendi payını kabul et','hap+1 xrel+4','İçten bir özür aranızdaki soğukluğu kırdı.','Açıkça konuşmayı öner','ch+1 xrel+9','Sakladıklarınızı paylaşıp barıştınız.','Sohbet yine tartışmaya döndü.'],
 mektep:['Bir ders meclisi kur','book','sm','Hoca, çalışmanızı diğer talebelere de göstermenizi istedi.','Notları birlikte dağıt','not+2','Ders notlarınız elden ele dolaştı.','Soruları tahtada çöz','not+4 sm+1','En zor soruyu bile çözdün.','Bir hesap hatası bütün çözümü değiştirdi.'],
 meydan:['Okçuluk gösterisi düzenle','bow','hu.ok','Meydan doldu. Son atışta hangi hedefi seçelim?','Yakın hedefleri paylaş','hu.ok+2','Oklarınız yan yana durdu.','Hareketli halkayı seç','hu.ok+4 itb+1','Okun halkadan geçti.','Hedef gözünün önünden kaydı.'],
 usta:['Ortak bir takı tasarla','gem','hu.kuyum','Kuyumcu elinizdeki broşu almak istiyor.','İki küçük hatıraya böl','hu.kuyum+2','İkinizde de aynı desenden bir parça kaldı.','Mezatta kendi eserinizi tanıt','akce+2 hu.kuyum+2','Broş iyi bir bedelle satıldı.','Mezatta alıcı çıkmadı.'],
 sancak:['Köylerden destek topla','flag','itb','İki köy de ilk ziyareti kendisine istiyor.','Ortak meydanda buluş','destek+2','Köyler birlikte el verdi.','İki tarafa ortak bir yol öner','destek+4 itb+1','Köylüler işi bölüştü ve sana bağlandı.','Güzergâh yüzünden tartışma çıktı.'],
 divan:['Halk meclisi topla','palace','ch','Arzuhallerin çoğu aynı vergi memurunu işaret ediyor.','Kadının görüşünü al','halk+2','Kadının denetimi haksızlığı durdurdu.','Açık bir yüzleşme düzenle','halk+4 itb+2','Haksız tahsilatlar meydanda iade edildi.','Tanıklar kalabalıktan çekindi.'],
 ordu:['Ortak talim düzenle','shield','hu.kilic','Süvarilerle piyadeler aynı işareti farklı yorumladı.','Bölükleri ayrı çalıştır','ord+1','Her bölük kendi görevini öğrendi.','Manevraya öncülük et','ord+3 yen+1','İki birlik de tam vaktinde döndü.','Düzensiz manevrayı yarıda kestin.'],
 kafes:['Bir haber yolu kur','lock','sm','Kapıdaki nöbetçi değişti. Haber bekleyenler var.','Bir selamla yetin','destek+1','Dışarıdakiler iyi olduğunu öğrendi.','Gizli mısrayı ilet','destek+3 hu.siir+2','Yandaşların cevabı bir türküyle iletti.','Görevli yazmayı geri çevirdi.'],
 surgun:['Gurbet sofrası kur','compass','ch','Hemşerilerin masrafı aralarında paylaşmak istiyor.','Herkese bir görev ver','hap+2','Herkesin katkısıyla sofra kuruldu.','Bir dayanışma sandığı öner','destek+3 itb+1','Yolcular yardım için yeniden toplandı.','Konuklar birbirlerine güvenemedi.']
};
function sozKisi(x){
 return !!(x&&x.alive&&!x.gone&&!x.hapis&&!x.kafes&&x.age>=6&&x.status!=='kafes')
}
function projeler(x){
 const p=S.p;
 if(p.age<6)return p.age<2?['ninni','bez']:['kule','ninni','bez'];
 const a=['beste','yazi'];
 if(isFam(x))a.push('aile');
 if(x.rel<50)a.unshift('baris');
 if(p.age>=8&&!['kafes','surgun'].includes(p.phase))a.push('meydan');
 if(p.age>=12&&x.age>=12)a.push('usta');
 if(p.phase==='cocuk')a.unshift('mektep');
 if(x.age>=14){
  if(p.phase==='padisah'&&p.age>=14)a.unshift('divan','ordu');
  if(['sancak','kafes','surgun'].includes(p.phase))a.unshift(p.phase)
 }
 return a
}
const ortakGuven=x=>x.guven||0;
function ortakTercihi(x){
 if(ortakGuven(x)<0||x.rel<35)return ['esit','Önce yan yana çalışalım. Sana yeniden güvenmek istiyorum.'];
 if(x.hy==='Hırslı'||x.hy==='Kibirli'||x.at?.hirs>=70)return ['lider','Bu defa sorumluluğu bana bırakır mısın?'];
 if(x.hy==='Cömert'||x.at?.comert>=70)return ['esit','Seninle omuz omuza çalışmak isterim.'];
 if(S.p.age>=8&&x.at?.huysuz>=55)return ['para','Masrafları sen karşılarsan daha rahat çalışırım.'];
 return ['esit','İkimizin de bu işte eşit payı olsun.']
}
function sozIhtimal(x,s){
 const yet=statVal(PLANLAR[s.k][2]);
 const puan=16+yet*.37+x.rel*.24+(x.at?.sad??50)*.12+ortakGuven(x)*4;
 return Math.min(95,Math.max(10,Math.round(puan)+(s.destek||0)+(s.hazir||0)+(s.uzadi?8:0)))
}
function sozSatir(x){
 const s=S.soz;
 if(s)return {t:PLANLAR[s.k][0],s:esc(s.ad)+' · Planı gözden geçir',ic:PLANLAR[s.k][1],go:aktifSozScr};
 return {t:x?'Birlikte plan yap':'Ortak planlar',s:x?'Bir iş öner · Güven '+ortakGuven(x):'Kimi çağıracağını ve ne yapacağınızı seç',ic:'people',go:x?()=>projelerScr(x):ortaklarScr}
}
function ortaklarScr(){
 const kisiler=PEOPLE().filter(sozKisi);
 return {t:'Kimi çağıracaksın?',note:'Aynı anda bir plan yürütebilirsin. Yakınlığınız, sadakat ve önceki sözlerin, birlikte alacağınız riski etkiler.',
  items:kisiler.length?kisiler.map(x=>({t:x.name,av:pav(x),s:esc(relRole(x))+' · Yakınlık '+x.rel,e:'Güven '+ortakGuven(x),go:()=>projelerScr(x)})):[{t:'Şu anda uygun kimse yok'}]}
}
function projelerScr(x){
 const hafiza=x.sonSoz?`<br>${esc(x.sonSoz)}`:'';
 return {t:x.name,hero:profileCard(x),note:`Ortak planlarda güven <b>${ortakGuven(x)}</b> · −5 ile +5 arasında${hafiza}`,
  items:projeler(x).map(k=>{
   const [t,ic,stat]=PLANLAR[k];
   return {t,ic,s:(K[stat]||HU[stat.slice(3)])+' · '+statVal(stat),e:'Riskli yol %'+sozIhtimal(x,{k}),go:()=>teklifScr(x,k)}
  })}
}
function teklifScr(x,k){
 const [t,ic,,,yol,etki,,risk,odul]=PLANLAR[k],bedel=kA(1);
 const [istek,yanit]=ortakTercihi(x);
 const sec=(yol,ad,aciklama,bonus,masraf=0)=>{
  const uygun=yol===istek,destek=bonus+(uygun?8:0);
  return {t:ad,ic,s:aciklama+(uygun?'<br><b>Ortağının tercihi · +8 puan</b>':''),dis:S.p.akce<masraf,e:S.p.akce<masraf?'Kese yetmiyor':'%'+sozIhtimal(x,{k,destek}),fn:()=>{
  if(S.soz||!sozKisi(x)||!projeler(x).includes(k)||S.p.akce<masraf)return;
  if(masraf)FX('akce-1');
  S.soz={x:x.id,ad:x.name,k,adim:ad,destek,yol};
  closeAll();
  return `${x.name} ile “${t}” planına başladın. ${ad}.`
  }}
 };
 return {t,note:`<b>${esc(x.name)}</b> “${yanit}”<br>Sonraki turda karar vereceksin. Yüzdeler riskli yolun başarı şansını gösterir.`,
  items:[{sec:'Önündeki yollar'},{t:yol,s:fxOzet(etki),e:'Güvenli'},{t:risk,s:fxOzet(odul),e:'Riskli'},
   {sec:'Nasıl başlayacaksınız?'},
   sec('esit','İşi eşit paylaşın','Riskli yolda başarırsanız güven +2.',0),
   sec('lider','Öncülüğü ona ver','Başarı şansı onun zekâsına göre artar.',Math.round((x.sm??50)/6)),
   ...(S.p.age>=8?[sec('para','Masrafı sen üstlen','Kese −'+tamAkce(bedel)+' · Ödeme şimdi yapılır.',20,bedel)]:[])]}
}
function aktifSozScr(){
 const s=S.soz,x=byId(s.x),[t,,,soru]=PLANLAR[s.k];
 if(!sozKisi(x))return {t,items:[{t:'Planı kapat',fn:()=>{delete S.soz;closeAll();return 'Ortağın artık katılamıyor.'}}]};
 const hazir=(ad,bonus,etki,aciklama)=>({t:ad,s:aciklama,e:'+'+bonus+' puan',fn:()=>{
  if(s.hazir||s!==S.soz)return;
  s.hazir=bonus;s.hazirlik=ad;FX(etki,{x:x.id});return x.name+' ile hazırlık yaptın. '+ad+'.'
 }});
 return {t,hero:profileCard(x),note:`${esc(s.adim)} · Riskli yol %${sozIhtimal(x,s)}<br>${esc(soru)}`,
  items:[{sec:'Sonraki turda karar vereceksin'},...(s.hazir?[{t:s.hazirlik,s:'Hazırlık tamamlandı'}]:[
   hazir('Ortağını dinle',6,'xrel+2','Yakınlığınız da artar.'),
   hazir('Yoğun çalış',15,'hap-2','Mutluluk −2')])]}
}
function sozVakti(){
 if(!S.soz)return;
 const s=S.soz,x=byId(s.x);
 if(!sozKisi(x)){
  L(`${s.ad} artık katılamıyor. “${PLANLAR[s.k][0]}” planı yarım kaldı.`);
  delete S.soz;return
 }
 S.q.unshift({id:'sozVakti',d:{x:s.x}})
}
function sozKararlari(d){
 const s=S.soz,x=byId(d.x),a=PLANLAR[s.k],oran=sozIhtimal(x,s);
 const bitir=(etki,guven,metin)=>{
  FX(etki,d);
  x.guven=Math.max(-5,Math.min(5,ortakGuven(x)+guven));
  x.sonSoz=`${a[0]} · ${metin}`;
  delete S.soz;
  return `${x.name} · ${metin} Güven ${x.guven}.`
 };
 const artis=s.yol==='esit'?2:1;
 return [
  {l:a[4],hint:'Güvenli · Güven +1 · '+fxOzet(a[5]),fn:()=>bitir(a[5]+' xrel+3',1,a[6])},
  {l:a[7],hint:`%${oran} başarı · Güven +${artis} · ${fxOzet(a[8])} · Başarısızlıkta mutluluk ve yakınlık azalır`,fn:()=>chance(oran/100)?
   bitir(a[8]+' xrel+5',artis,a[9]):bitir('hap-2 xrel-2',0,a[10])},
  ...(!s.uzadi?[{l:'Bir tur daha iste',hint:'Bir kez · Hazırlık için +8 puan, yakınlık −2',fn:()=>{
   s.uzadi=true;FX('xrel-2',d);return x.name+' bir kez daha beklemeyi kabul etti.'
  }}]:[]),
  {l:'Verdiğin sözden dön',hint:'Güven −2 · Yakınlık −6',fn:()=>bitir('xrel-6',-2,'Planı son anda bıraktın.')}
 ]
}
SP.sozVakti={cat:'Ortak plan',t:()=>`${S.soz.ad} ile planın hazır. ${PLANLAR[S.soz.k][3]}`,o:sozKararlari};
