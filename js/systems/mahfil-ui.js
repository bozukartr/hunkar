/* Saray siyasetinin saltanat ve sancak ekranları. */
function mahfilSatir(){
 const n=S.mahfil?.dosya.length||0;
 return {t:'Saray siyaseti',ic:'people',s:isSultan()?'Serbest emirler, güç çevreleri ve eski kararlar':'Saray çevreleri, özel ricalar ve eski kararlar',e:n?n+' dosya':'',go:mahfilScr}
}
function mahfilScr(e={}){
 const a=S.mahfil,bolum=e.seg||'cevre',s=isSultan();
 const sayfa={t:'Saray siyaseti',segs:[['cevre','Çevreler'],['emir',s?'Emirler':'Ricalar'],['gecmis','Geçmiş']]};
 if(bolum==='gecmis')return {...sayfa,note:'Mühürlenen işler, yıllık gelişmeler ve eski kararlarının yankıları.',items:[
  {sec:'Bekleyen meseleler'},...(a?.iz.length?[...a.iz].sort((x,y)=>x.ay-y.ay).map(x=>({
   t:x.ad,s:esc(x.sebep)+'<br>'+sarayTarih(x.ay),ic:x.birlik?'heart':'scales'
  })):[{t:'Henüz bekleyen mesele yok'}]),
  {sec:'Saray defteri'},...(a?.gunluk.length?a.gunluk.map(x=>({t:sarayTarih(x.ay),s:esc(x.m)})):[{t:'Henüz kayıt yok'}])
 ]};
 if(bolum==='emir')return {...sayfa,note:s?'Her görevli aynı anda tek iş üstlenir. Emir süresini ay olarak belirlersin.':'Yalnızca olumlu yanıt aldığın kişilerden ricada bulunabilirsin. Harcama kendi kesenden yapılır.',items:[
  ...(!s?[{t:'Vezirlerle yazış',ic:'scroll',go:mektupScr}]:[]),
  ...OFF.map(([k])=>talimatSatir(k,true))
 ]};
 return {...sayfa,hero:`<div class="ag-cetvel">${Object.entries(MAHFIL).map(([g,[ad,ic]])=>{
  const {guc,destek}=cevreDurum(g);
  return `<button type="button" data-mahfil="${g}"><span>${motif(ic)}</span>${ad}<b>${destek}</b>${mini(destek)}<small>Nüfuz ${guc}</small></button>`
 }).join('')}</div>`,
 mount:el=>{el.querySelectorAll('[data-mahfil]').forEach(b=>b.onclick=()=>push(()=>cevreScr(b.dataset.mahfil)))},
 note:'Büyük sayı sana verilen desteği gösterir. Bir çevre seçerek görüşme başlat. 60 destekte yardım isteyebilirsin.',
 items:[{t:s?'Serbest emir oluştur':'Özel ricada bulun',ic:'scroll',s:s?'Görevli, hedef, bütçe ve yetki seç':'Yazıştığın bir vezirden yardım iste',fn:()=>{e.seg='emir';refresh()}},
  {sec:'Divan üyeleri'},...OFF.map(([k,t])=>{
   const o=S.of[k],p=sarayKisi(o);
   return {t:o.name,ic:'turban',s:t+' · '+MAHFIL[p.grup][0],e:'Güven '+p.guven,dis:!sarayCanli(o),go:()=>hatiraScr(k)}
  })]}
}
function cevreScr(g){
 const [t,,ad]=MAHFIL[g],{uyeler,destek,guc}=cevreDurum(g);
 return {t,note:ad+' · Nüfuz '+guc+' · Destek '+destek+'<br>Her tur bir çevreyle görüşebilirsin. Destek, üyelerin üstlendiği görevleri etkiler.',
 items:[...cevreKararlari(g),{sec:'Divandaki bağlıları'},
  ...(uyeler.length?uyeler.map(k=>({t:S.of[k].name,s:OFFK(k),ic:'turban',go:()=>hatiraScr(k)})):[{t:'Divanda temsilcisi yok'}])]}
}
function hatiraScr(k){
 const o=S.of[k],p=sarayKisi(o),pay=sarayPay(o);
 return {t:o.name,hero:makamKart(k),note:`${MAHFIL[p.grup][0]} · Güven ${p.guven} · Emir başarısına ${isaret(pay)} puan<br>Hırs ${p.hirs} · Tamah ${p.tamah} · Sır tutma ${p.sir}<br>${p.biliniyor?p.gaye+' · Kayda geçen kazanç '+fA(p.servet):'Niyetini öğrenmek için gizli bağlarını araştır.'}`,
  items:[talimatSatir(k),{sec:'İlişkiler'},...OFF.filter(([j])=>j!==k&&sarayCanli(S.of[j])).map(([j,t])=>{
   const b=S.of[j],n=yakinlik(o,b);
   return {t:b.name,s:t+' · '+(n>=65?'Müttefik':n<35?'Rakip':'Temkinli')+mini(n),e:n,go:()=>bagScr(k,j)}
  }),{sec:'Hatırladıkları'},...(p.hatira.length?p.hatira.map(x=>({t:x.m,s:sarayTarih(x.ay),e:isaret(x.v),en:x.v<0})):[{t:'Henüz kişisel hatıra yok'}])]}
}
function bagScr(k,j){
 const a=S.of[k],b=S.of[j];
 const sec=(t,f,v,n,m)=>hukumSatir('araci',[t,f,m],{},()=>{
  bagDegis(a,b,v);hatirla(a,t,n);hatirla(b,t,n);
  sarayYaz(a.name+' · '+b.name+' · '+t)
 },'Aralarındaki bağ '+isaret(v)+' · İkisinin güveni '+isaret(n));
 return {t:'İki vezir',note:esc(a.name)+' · '+esc(b.name)+'<br>Aralarındaki bağ '+yakinlik(a,b)+' / 100. Turda tek görüşmeye aracılık edebilirsin.',
 items:[
  sec('Aynı sofrada buluştur','akce-2',16,4,'İki vezir ortak bir dilekçe hazırladı.'),
  sec('Rekabete teşvik et','itb+1',-14,-4,'İki taraf ayrı ayrı üstünlüğünü kanıtlamaya çalışıyor.'),
  sec('İkisinden de kefalet iste','hap-2',8,2,'Her biri diğerinin sözüne kefil oldu.')
 ]}
}
function talimatSatir(k,liste=false){
 const e=ozelEmir(k),o=S.of[k],t=isSultan()?'Serbest emir oluştur':'Özel ricada bulun';
 const engel=!sarayCanli(o)?'Görevli ayrıldı':emirBul(k)||S.cephe?.kim===o.id?'Başka bir görevde':
  !isSultan()&&S.yazisma?.[k]!==o.id&&hami()!==o?'Önce olumlu yanıt al':'';
 const durum=e?TALIMAT[e.is][0]+' · '+esc(e.yer||e.hedefAd)+' · '+sarayTarih(e.bit):engel||t;
 return {t:liste?o.name:e?'Dosyayı izle':t,ic:'scroll',dis:!e&&!!engel,s:liste?OFFK(k)+' · '+durum:e||engel?durum:'Hedefi ve şartları kendin belirle',
  go:e?()=>talimatIzle(e):talimatForm(k)}
}
function talimatIzle(e){
 const tamam=talimatTaraf(e);
 const kalan=Math.max(0,e.bit-sarayAy());
 return {t:'Dosyayı izle',right:aySure(kalan),note:`${esc(e.ad)} → ${e.yer?esc(e.yer)+' · ':''}${esc(e.hedefAd)}<br>${TALIMAT[e.is][0]} · ${fA(e.maliyet)}<br>${sarayTarih(e.bas)} – ${sarayTarih(e.bit)}<br>${e.usul==='acik'?'Açık':'Gizli'} · ${e.yetki==='tam'?'Tam yetki':'İnceleme'} · ${e.rapor==='divan'?'Divana':'Yalnız sana'}${mini(cl(100-kalan*100/(e.bit-e.bas)))}`,
 items:!tamam?[{t:'Görev değişti',s:'Dosya zaman ilerlediğinde kapanacak.'}]:[
  {t:'Rapor beklentisi',s:raporOrani(e)},
  ...(e.ek?[{t:'Ek talimat',s:e.ek}]:[
   ['denetle','Bağımsız denetçi gönder','Güveni 5 azalır. Usulsüzlük riski en çok 15 puan düşer.'],
   ['sure','Üç ay ek süre ver','Güven +3 · Temiz raporda başarı en çok +10 puan']
  ].map(([id,t,s])=>({t,s,ic:'scroll',fn:()=>talimatTakip(e,id)}))),
  {t:'Emri geri çek',s:'Masraf iade edilmez · Güven −3',ic:'danger',fn:()=>{
   const m=talimatTakip(e,'iptal');if(m)pop();return m
  }}
 ]}
}
function raporOrani(a){
 const temiz=Math.round((100-a.risk)*a.sans/100);
 return 'Tam rapor %'+temiz+' · Eksik %'+(100-a.risk-temiz)+' · Sızıntı veya rüşvet %'+a.risk
}
function talimatForm(k){
 return e=>{
  const d=e.talimat??=talimatTaslak(k),a=talimatDurum(d),s=isSultan();
  const sec=(id,t,liste)=>`<label>${t}<select data-talimat="${id}">${liste.map(([v,ad])=>`<option value="${esc(v)}" ${d[id]===v?'selected':''}>${esc(ad)}</option>`).join('')}</select></label>`;
  const hedef=talimatHedefler(k,d.is);
  return {t:s?'Serbest emir':'Özel rica',hero:`<div class="harp">
   <div class="harp-bas"><div><small>${OFFK(k)} · ${MAHFIL[sarayKisi(S.of[k]).grup][0]}</small>
   <h3>${esc(S.of[k].name)}</h3><p>${TALIMAT[d.is][1]}</p></div></div>
   <div class="harp-plan">
   ${sec('is','Konu',talimatListe().map(i=>[i,TALIMAT[i][0]]))}
   ${sec('hedef','Hedef',hedef)}
   ${sec('usul','Yöntem',[['gizli','Kapalı görüşmeler'],['acik','Açık görüşmeler']])}
   ${sec('sure','Süre',[3,6,12].map(n=>[n,n+' ay · '+sarayTarih(sarayAy()+n)]))}
   ${sec('para','Bütçe',[1,2,3,4,5].map(n=>[n,fA(s?Math.round(n*birim()):kA(n))]))}
   ${s?sec('yetki','Yetki',[['incele','Yalnız inceleme'],['tam','Tam yetki']])+sec('rapor','Rapor',[['ozel','Yalnız bana'],['divan','Divan önünde']]):''}
   </div>
   <div class="harp-hesap"><span>${s?'Hazine':'Kese'}<b>${fA(s?S.st.ha:S.p.akce,1)}</b></span><span>Masraf<b>${fA(a.maliyet,1)}</b></span></div>
   <div class="harp-plan"><b>${raporOrani(a)}</b><small>Uzmanlık +${a.uzman} · Güven ve çevre ${isaret(a.ag)} · Tarafların bağı ${a.yakin}</small></div>
  </div>`,
  note:(s?'Tam yetki başarıyı ve suistimal riskini artırır. Divana rapor vermek riski azaltır, dosyayı sessizce kapatamazsın.':'Harcama kesenden yapılır. Cevap yalnız sana gelir.')+' Rapor, vadenin dolduğu turda gelir.',
  items:[{t:s?'Emri mühürle':'Mektubu gönder',s:a.engel||'Harcama hemen yapılır. Görev değişirse dosya kapanır.',ic:'scroll',nb:s,dis:!!a.engel,k:hukumAnahtar('ozel'+k),fn:()=>{
   const m=talimatVer(d);if(m)pop();return m
  }}],mount:el=>{
   el.querySelector('.harp').onchange=ev=>{
    const id=ev.target.dataset.talimat;if(!id)return;
    d[id]=['sure','para'].includes(id)?Number(ev.target.value):ev.target.value;
    if(id==='is'&&!talimatHedefler(k,d.is).some(([v])=>v===d.hedef))d.hedef=talimatHedefler(k,d.is)[0]?.[0];
    refresh();el.querySelector('[data-talimat="'+id+'"]')?.focus({preventScroll:true})
   }
  }}
 }
}

function beyBaglari(v,b){
 const p=sarayKisi(b);
 return {t:v.n+' beylerbeyi',note:esc(b.name)+' · '+MAHFIL[p.grup][0]+' · Güven '+p.guven+'<br>'+
  (p.biliniyor?p.gaye+' · Kayda geçen kazanç '+fA(p.servet):'Gizli bağlarını araştırarak niyetini öğrenebilirsin.'),
  items:[{sec:'Hakkında emir ver'},...OFF.filter(([k])=>sarayCanli(S.of[k])&&sarayKim(b)!==sarayKim(S.of[k])).map(([k,t])=>({
   t:S.of[k].name,s:t+' · Aralarındaki bağ '+yakinlik(S.of[k],b),ic:'scroll',go:e=>{
    e.talimat??={...talimatTaslak(k),hedef:'e'+S.prov.indexOf(v)};
    return talimatForm(k)(e)
   }
  })),{sec:'Hatırladıkları'},...(p.hatira.length?p.hatira.map(x=>({t:x.m,s:sarayTarih(x.ay),e:isaret(x.v),en:x.v<0})):[{t:'Henüz kişisel hatıra yok'}])]}
}
