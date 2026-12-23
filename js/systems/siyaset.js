/* Yürürlükte kalan tercihler. Bütçe vergilerin tabanı üzerinden yılda bir kez hesaplanır. */
const SIYASET={
 maliye:['Bütçe önceliği','coins',{
  tasarruf:['Sarayda tasarruf',-3,'hap-2 vsad-1'],
  ambar:['İaşe ve zahire',2,'halk+3 huz-1'],
  egitim:['Medrese bursları',2,'ulm+3 itb+1'],
  iskan:['İskân ve yollar',3,'huz-4 halk+1']
 }],
 ordu:['Sefer düzeni','sword',{
  kara:['Kara ikmali',3,'ord+2',7,0],
  deniz:['Sürekli filo',3,'don+2',0,8],
  ocak:['Ocak maaşlarını artır',2,'yen+3',2,2],
  hafif:['Hafif birlikler',-2,'ord-2 yen-1',-4,-4]
 }],
 saray:['Saray himayesi','tulip',{
  nakis:['Nakkaşhane',1,'hu.hat+2 hu.kuyum+1'],
  musiki:['Fasıl heyeti',1,'hu.musiki+2 hap+1'],
  hekim:['Hekim yetiştir',2,'hp+1 halk+1'],
  sair:['Şairler meclisi',1,'hu.siir+2 ch+1']
 }]
};
const yuruyen=k=>SIYASET[k][2][S.siyaset?.[k]];
function siyasetButce(gelir,gider,G){
 for(const k of Object.keys(SIYASET)){
  const a=yuruyen(k);
  if(a)(a[1]<0?gelir:gider).push([a[0]+(a[1]<0?' · tasarruf':''),G*Math.abs(a[1])/100])
 }
}
function siyasetYil(){
 for(const k of Object.keys(SIYASET)){
  const a=yuruyen(k);
  if(a){DL=[];FX(a[2]);L(a[0]+' için yıllık düzen uygulandı.','',DL.slice())}
 }
}
function seferBonusu(x){const a=yuruyen('ordu');return a?a[x.sea?4:3]:0}
function siyasetSatir(k){
 const [t,ic,secenek]=SIYASET[k];
 return {t,ic,s:'Yürürlükte · '+(yuruyen(k)?.[0]||'Olağan düzen'),go:()=>{
  const mevcut=yuruyen(k),net=butce().net,anahtar=hukumAnahtar('duzen'+k);
  return {t,note:'Kararın sen değiştirene kadar geçerli. Yıllık hesap ocakta kapanır.'+(k==='ordu'?' Sefer gücü hemen değişir.':'')+
   (S.done[anahtar]?'<br>Bu tur karar verdin.':''),
   items:Object.entries({...secenek,normal:['Olağan düzene dön',0,'',0,0]}).map(([id,a])=>{
    const [baslik,maliyet,f,kara,deniz]=a;
    const yeni=net+Math.round((mevcut?.[1]||0)*birim())-Math.round(maliyet*birim());
    const o=hukumSatir('duzen'+k,[baslik,'',t+' · '+baslik+'.'],{},()=>{
     (S.siyaset??={})[k]=id
    });
    const aktif=(mevcut?S.siyaset[k]:'normal')===id;
    o.dis=aktif||o.dis;o.e=aktif?'Seçili':'';
    o.s=[maliyet?'Yıllık '+(maliyet<0?'tasarruf ':'gider ')+fA(Math.abs(maliyet)*birim()):'Ek gider yok',
     fxOzet(f),k==='ordu'?`Kara ${isaret(kara)} · Deniz ${isaret(deniz)}`:'','Tahmini bütçe dengesi '+tamAkce(yeni)].filter(Boolean).join('<br>');
    return o
   })}
 }}
}
function eyaletHeyet(i){
 const v=S.prov[i];
 return {t:v.n,note:`Beylerbeyi ${esc(beyOf(v).name)} · Huzursuzluk ${v.u}<br>Her tur bir eyalete heyet gönderebilirsin.`,
  items:[
   ['Seyyar mahkeme kur','pvu-8 ulm+1 hz-1','{pv} kadıları bekleyen davaları karara bağladı.'],
   ['Esnafa sermaye ayır','hz-6 pvw+1 pvu-3','{pv} çarşısında yeni tezgâhlar açıldı.'],
   ['Kaleye erzak iste','pvu+6 ord+2','{pv} ambarları askerler için boşaltıldı.'],
   ['Beylerbeyini huzura çağır','pvu-2 sm+1','{pv} için yeni bir idare raporu aldın.']
  ].map(a=>hukumSatir('eyaletHeyet',a,{pv:v.n,pvIndex:i}))}
}
function devletHeyet(i){
 if(S.cephe?.n===i)return karargahScr();
 const x=S.nat[i];
 return {t:x.n,note:'İlişki '+x.rel+' · Her tur bir devlete özel heyet gönderebilirsin.',
  items:[
   ['El yazmaları takas et','nrel+3 sm+1','{n} kütüphanesinden bir risale geldi.'],
   ['Tutsakları karşılıklı bırak','nrel+7 itb+1 hz-2','{n} elçisiyle tutsakları ailelerine gönderdin.'],
   ['Gümrükte ek resim al','nrel-8 hz+2','{n} tüccarları yeni vergiyi protesto etti.'],
   x.ally?['Müttefikle ortak talim yap','nrel+3 ord+3 hz-1','{n} askerleriyle birlikte talim yapıldı.']:
    ['Sınır muhafızlarını artır','nrel-3 ord+1','{n} sınırında nöbetler sıklaştırıldı.']
  ].map(a=>hukumSatir('devletHeyet',a,{n:i}))}
}
function atlasHeyeti(layer,r){
 if(S.p.phase==='sancak'&&layer===2&&r.kind==='Sancağın')return meseleSatir('sancak');
 if(!isSultan())return;
 if(layer===1&&S.cephe?.n===r.hedef)return;
 if(layer===2)return meseleSatir(r.kind==='Payitaht'?'merasim':'halk');
 if(r.hedef==null)return;
 return {t:'Heyet gönder',go:()=>layer===0?eyaletHeyet(r.hedef):devletHeyet(r.hedef)}
}
function fermanHedefleri(e){
 const d=e.hedef||ferD();
 const satir=(t,key,adlar,ic)=>({t,ic,s:key==='pv'?d.pv:S.nat[d.n].n,go:()=>({t,items:adlar.map((ad,i)=>({
  t:ad,e:(key==='pv'?(d.pvIndex==null?ad===d.pv:i===d.pvIndex):i===d.n)?'Seçili':'',fn:()=>{
   e.hedef=key==='pv'?{...d,pv:ad,pvIndex:i}:{...d,n:i};pop()
  }
 }))})});
 return [satir('Eyalet seç','pv',S.prov.map(x=>x.n),'castle'),satir('Muhatap devlet seç','n',S.nat.map(x=>x.n),'flag')]
}
function tasariHazirlik(){
 return {t:'Kanun için ön görüşme',ic:'chat',s:S.muzakere?'Hazır · '+S.muzakere.t:'Sıradaki kanun için destek topla',go:()=>({
  t:'Ön görüşme',note:'Hazırlık ilk çıkaracağın kanuna bağlıdır. Kanunu çıkarınca ek etki başlar ve hazırlık kapanır.',
  items:[
   ['Ulemayla metni gözden geçir','hz-1','ulm+2',15],
   ['Loncaların itirazını dinle','hap-1','halk+3',0],
   ['Ocak temsilcilerini çağır','hz-1','yen+3',0],
   ['Kadılardan taşra raporu al','hz-2','huz-5',0]
  ].map(([t,f,etki,fetva])=>{
   const o=hukumSatir('muzakere',[t,f,t+'. Tasarı için destek hazır.'],{},()=>{S.muzakere={t,etki,fetva}},
    (fetva?'Fetva +15 puan · ':'')+'Kanun çıkınca '+fxOzet(etki));
   if(S.muzakere){o.dis=true;o.e='Hazırlık var'}return o
  })
 })}
}
function hanedanDersi(){
 const aile=[...S.kids,...S.sibs].filter(x=>x.alive&&!x.gone&&!x.kafes&&x.status!=='kafes'&&x.age>=6);
 return {t:'Hanedan eğitimi',s:'Çocuk veya kardeş seç · Hoca ve ders belirle',ic:'tree',go:()=>({
  t:'Hanedan eğitimi',note:'Her tur bir hanedan üyesine ders verebilirsin. Zekâ, yakınlık ve kardeşlerin taht desteği değişir.',
  items:aile.length?aile.map(x=>({t:x.name,s:`${esc(relRole(x))} · ${x.age} yaş · Zekâ ${x.sm} · Yakınlık ${x.rel}`,av:pav(x),go:()=>{
   const rakip=S.sibs.includes(x)&&x.sex==='e';
   return {t:x.name,hero:profileCard(x),items:[
    ['Kendin ders ver','hap-1',2,6,1],
    ['Sadrazamla divana katılsın','',3,1,4],
    ['Özel hoca tut','akce-2',5,2,0]
   ].map(([t,f,z,r,b])=>hukumSatir('hanedanDers',[t,f,x.name+' dersini tamamladı.'],{},()=>{
    x.sm=cl(x.sm+z);x.rel=cl(x.rel+r);
    if(rakip)x.destek=cl((x.destek||0)+b);
    DL.push([x.name+' · Zekâ',z],['Yakınlık',r]);if(rakip&&b)DL.push(['Rakibin desteği',b])
   },`Zekâ +${z} · Yakınlık +${r}${rakip?' · Rakibin desteği +'+b:''}`))}
  }})):[{t:'Henüz uygun bir hanedan üyesi yok',s:'6 yaşından itibaren ders verebilirsin.'}]
 })}
}
function saltanatBagla(el){
 const ac=[hazineScr,S.cephe?karargahScr:meseleSatir('kara').go,meseleSatir('deniz').go,meseleSatir('halk').go,meseleSatir('ocak').go,meseleSatir('ulema').go];
 const panel=el.querySelector('.dash');
 panel.onclick=e=>{
  const b=e.target.closest('[data-karar]');
  if(b&&isSultan()&&!S.dead)push(ac[+b.dataset.karar])
 }
}
