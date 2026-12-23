/* Sefer defteri, hazırlık, taktik kararları ve sonuç ekranları */
const nefer=n=>n.toLocaleString('tr-TR');
function seferRota(a,b,p=0){
 // Atlasla aynı izdüşüm. Kesik çizgi temsili yol, işaret ordu konumudur.
 const x=([u])=>(u-9)*60,y=([,v])=>(53-v)*75;
 const w=Math.max(520,Math.abs(x(a)-x(b))+240,(Math.abs(y(a)-y(b))+110)*3.45),h=w/3.45;
 const sol=(x(a)+x(b)-w)/2,ust=(y(a)+y(b)-h)/2;
 const isaret=(u,v,r,renk)=>`<circle cx="${u}" cy="${v}" r="${r*w/345}" fill="${renk}" stroke="#19243e" stroke-width="${w/165}"/>`;
 const yol=`M${x(a)} ${y(a)}L${x(b)} ${y(b)}`;
 return `<svg class="sefer-harita" viewBox="${sol} ${ust} ${w} ${h}" aria-hidden="true">
 <image href="art/atlas.webp" width="2760" height="2100" preserveAspectRatio="none"/>
 <path d="${yol}" stroke="#182541" stroke-width="${w/74}"/>
 <path d="${yol}" stroke="#ffd273" stroke-width="${w/163}" stroke-dasharray="${w/50} ${w/90}"/>
 ${isaret(x(a),y(a),5,'#fcf8ef')}${isaret(x(b),y(b),7,'#e24d47')}
 ${isaret(x(a)+(x(b)-x(a))*p,y(a)+(y(b)-y(a))*p,6,'#4de4cc')}</svg>`
}
function orduSerit(arr){
 const n=mevcutOrdu(arr);
 return `<div class="harp-serit" aria-hidden="true">${arr.map(v=>`<i style="width:${100*v/Math.max(1,n)}%"></i>`).join('')}</div>
 <div class="harp-adet">${arr.map((v,i)=>`<span>${CEPHE_BIRLIK[i]}<b>${nefer(v)}</b></span>`).join('')}</div>`
}
function hazirlikForm(d,a){
 const x=nat(d.n);
 const sec=(k,t,opts)=>`<label>${t}<select data-plan="${k}">${opts.map(([v,l])=>`<option value="${esc(v)}" ${v===d[k]?'selected':''}>${esc(l)}</option>`).join('')}</select></label>`;
 const oran=(k,t,lo,hi)=>sec(k,t,Array.from({length:1+(hi-lo)/5},(_,i)=>[lo+i*5,'%'+(lo+i*5)]));
 const dost=S.nat.flatMap((v,i)=>v.ally&&i!==d.n?[[i,v.n+' · Güç +'+Math.round(4+v.pw*.095)]]:[]);
 const bolge=seferBolge(d.n),mal=seferEsya(d.n);
 return `<div class="harp">
 <div class="harp-bas">${seferRota(a.merkez,a.varis)}
 <div><small>${pay()} → ${esc(a.hedef)} · Yaklaşık ${a.km} km</small>
 <h3>${esc(x.n)}</h3><p>${a.deniz?'Deniz':'Kara'} · ${a.arazi}${d.hedef==='fetih'?' · Sur '+a.duvar:''} · Düşman gücü ${x.pw}</p></div></div>
 <div class="harp-plan">
 ${sec('hedef','Hedef', [...(bolge.length?[['fetih','Fetih · Kaleyi al']]:[]),['harac','Haraç · Yıllık gelir'],['akin','Akın · Tazminat']])}
 ${d.hedef==='fetih'?sec('bolge','Eyalet',bolge.map(p=>[p,p])):''}
 ${sec('komutan','Serdar',serdarlar(d.n).map(o=>[o.id,o.ad+' · '+(o.mesgul?'Görevde':o.beceri)]))}
 ${sec('boy','Kuvvet',ORDU_BOY.map(([l],i)=>[i,l]))}
 ${sec('yol','Güzergâh',SEFER_YOL.map(([l,,para,bilgi],i)=>[i,l+' · Keşif '+bilgi]))}
 ${sec('yuk','İkmal',ERZAK_YUK.map(([l,g,m],i)=>[i,l+' · '+g+' / '+m]))}
 ${mal.length?sec('esya','Teçhizat',[['','Ayırma'],...mal.map(k=>[k,itm(k).t])]):''}
 ${d.esya?'<small>'+SEFER_ESYA[d.esya][0]+' · Eşyanın yıllık hakkı kullanılır.</small>':''}
 ${dost.length?sec('yardim','Müttefik',[[-1,'Destek isteme'],...dost]):''}
 </div>
 <div class="harp-plan"><small>Erzak ${a.yuk[1]} · Mühimmat ${a.yuk[2]} · Komuta ${a.serdar?.beceri||0}</small><b>${nefer(a.ilk)} asker${a.deniz?' · '+a.gemi+' gemi':''}</b>
 ${a.piyade>=20?orduSerit(a.biz):'<p>Piyadeye en az %20 ayır.</p>'}
 <div class="harp-pay">${oran('sip','Sipahi',10,50)}${oran('top','Topçu',5,30)}${oran('yedek','İhtiyat',5,30)}</div>
 <small>Piyade kalan payı alır. Sipahi ovada, topçu kuşatmada, ihtiyat yıpranan saflarda etkilidir.</small></div>
 <div class="harp-hesap"><span>Sefer bedeli<b>${fA(a.masraf)}</b></span><span>${a.masraf>S.st.ha?'Eksik':'Kalan hazine'}<b>${fA(Math.abs(S.st.ha-a.masraf))}</b></span></div>
 </div>`
}
function seferPlan(n){
 return e=>{
  const d=e.plan??=seferTaslak(n),a=seferHesap(d),x=nat(n);
  return {t:'Sefer hazırlığı',hero:hazirlikForm(d,a),
   note:[x.ally?'İttifak bozulur ve itibarın 5 puan düşer.':'',x.trib?'Haraç ödemesi kesilir.':'',
    d.boy===2?'Halk −2':d.boy===3?'Halk −4 · Yeniçeri +2':'',
    'Yola çıkınca zaman düğmesiyle ilerle. Cephedeki her ay ayrı hesaplanır.'].filter(Boolean).join('<br>'),
   items:[{t:'Seferi başlat',ic:'sword',icc:'var(--red)',nb:true,dis:!!a.engel,s:a.engel||a.serdar.ad+' · Komuta '+a.serdar.beceri,fn:()=>{
    if(seferHesap(d).engel)return;
    const metin=seferBaslat(d);closeAll();push(karargahScr);return metin
   }}],
   mount:el=>{el.querySelector('.harp').onchange=ev=>{
    const k=ev.target.dataset.plan;
    if(!k)return;
    d[k]=['komutan','bolge','hedef','esya'].includes(k)?ev.target.value:Number(ev.target.value);
    refresh();el.querySelector('[data-plan="'+k+'"]')?.focus({preventScroll:true})
   }}
  }
 }
}
function seferHedefSatir(n){
 const x=nat(n),neden=seferKilit(n);
 return {t:x.n,ic:x.sea?'ship':'castle',s:[S.seferTeklif===n?'Divan teklifi':'',x.sea?'Deniz':'Kara',seferBolge(n).length+' eyalet',x.ally?'Müttefik':'',neden].filter(Boolean).join(' · '),
  e:'Güç '+x.pw,en:x.pw>=65,dis:!!neden,go:seferPlan(n)}
}
function seferSatirlari(){
 const c=S.cephe;
 return [
  c?{t:'Sefer karargâhı',ic:'sword',icc:'var(--red)',s:c.ad+' · '+CEPHE_EVRE[c.evre]+' · '+c.ay+' ay',go:karargahScr}:
  {t:'Sefere çık',ic:'sword',icc:'var(--red)',s:S.done.sefer?'Bu yıl sefere çıktın':S.seferTeklif!=null?'Divan teklifi · '+esc(nat(S.seferTeklif).n):'Hedef, kumandan, ordu ve ikmal seç',dis:!!S.done.sefer,go:seferScr},
  ...(S.seferler?.length?[{t:'Sefer defteri',ic:'book',s:'Son sefer · '+S.seferler[0].ad+' · '+SON_AD[S.seferler[0].sonuc],go:seferDefteri}]:[])
 ]
}
function cephePanel(c,emir=false){
 const durum=[['Moral',c.moral],['Yorgunluk',c.yorgun],['Erzak',c.erzak],['Mühimmat',c.topMermi]];
 const grup=durum.map(([t,v])=>`<span>${t}<b class="${(t==='Yorgunluk'?v>=70:v<25)?'harp-az':''}">${v}</b></span>`).join('');
 const son=c.kayit.at(-1);
 return `<div class="cephe-panel">${emir?'<button class="emre-git" type="button">Emirler ↓</button>':''}<small>${esc(c.yer)} · ${c.sonuc?SON_AD[c.sonuc]:CEPHE_EVRE[c.evre]} · ${c.ay} / ${SEFER_AY_SINIRI} ay</small>
 <div class="harp-karsi"><b>${nefer(mevcutOrdu(c.biz))}</b> <span>asker</span> <b>${nefer(c.rakip)}</b></div>
 <div class="harp-denge"><i style="width:${c.ustun}%"></i></div>
 <div class="harp-karsi"><span>Biz · ${c.ustun}</span><span>Üstünlük</span><span>${100-c.ustun} · Rakip</span></div>
 <div class="harp-adet">${grup}</div>
 <p>${c.deniz?'Gemi '+c.gemi+' / '+c.rakipGemi+' · ':''}${c.evre==='yol'?c.kalan+' km kaldı':c.evre==='sur'?'Sur '+c.duvar+' · Kale erzağı '+c.kaleGida:'Düşman morali '+c.rakipMoral} · Keşif ${c.kesif}</p>
 ${son?`<p>${esc(son.tarih)} · ${EMIRLER[son.k][0]}<br>${esc(son.not)} ${son.biz>0?' · '+nefer(son.biz)+' asker saf dışı.':''}</p>`:''}</div>`
}
function cepheGunluk(c){
 return {t:'Sefer günlüğü',right:c.ay+' ay',hero:cephePanel(c),
  note:`${esc(c.serdar)} · ${SAVAS_HEDEF[c.hedef]}<br>Masraf ${fA(c.masraf)} · Kayıp ${nefer(c.kayip)} · Yaralı ${nefer(c.yarali)}${c.esya?'<br>'+esc(itm(c.esya).t):''}${c.baris?'<br>'+esc(c.baris)+' · Net '+fA(c.net)+' · '+c.ateskes+' ay ateşkes':''}`,
  items:[...gazilerSatir(c),...[...c.kayit].reverse().map(z=>({t:z.tarih+' · '+EMIRLER[z.k][0],s:`${CEPHE_EVRE[z.evre]} · ${CEPHE_HAVA[z.hava]} · ${z.hamle}${z.gorev?' · '+HAT_GOREV[z.gorev][0]:''}
    ${z.hatlar?hatCetvel(z.hatlar,z.eksen,z.rakipEksen):''}<br>${esc(z.not)}<br>Saf dışı · Biz ${nefer(z.biz)} / Rakip ${nefer(z.rakip)}${z.gemi?' · Gemi −'+z.gemi:''}
    <br>${z.guc!=null?'Güç oranı '+z.guc+' / 100 · ':''}Moral ${z.moral} · Yorgunluk ${z.yorgun}<br>Erzak ${z.erzak} · Mühimmat ${z.mermi}`}))]}
}
function seferDefteri(){
 return {t:'Sefer defteri',note:'Son sekiz seferin aylık kayıtları',items:S.seferler.map(c=>({t:c.ad+' · '+SON_AD[c.sonuc],s:(!c.gaziler&&(c.kayip||c.yarali)?'Dönüş divanı bekliyor · ':'')+Math.floor(c.bas/12)+' · '+esc(c.baris)+' · '+c.ay+' ay',ic:c.deniz?'ship':'flag',go:()=>cepheGunluk(c)}))}
}
function karargahScr(){
 const c=S.cephe;
 if(!c)return seferScr();
 return {t:'Karargâh',right:c.ay+' ay',hero:`<div class="harp"><div class="harp-bas">${seferRota(c.merkez,c.varis,1-c.kalan/c.km)}<div><small>${SAVAS_HEDEF[c.hedef]} · ${c.arazi} · ${CEPHE_HAVA[c.hava]}</small><h3>${esc(c.ad)}</h3><p>${esc(c.serdar)} · Komuta ${c.komuta}</p></div></div>${cephePanel(c)}${hatSavasi(c)?hatCetvel(hatDurum(c),c.eksen??-1,c.kesif>=40?rakipEkseni(c):null):''}
  ${c.kervan||yardimMetni(c)?'<div class="harp-plan">'+[kervanMetni(c),yardimMetni(c)].filter(Boolean).join('<br>')+'</div>':''}<div class="harp-plan">${orduSerit(c.biz)}</div></div>`,
  note:`${nefer(c.yarali)} yaralı · ${nefer(c.kayip)} kayıp · ${fA(c.masraf)} gider<br>Sefer düzeni ${isaret(c.duzen)}${c.dost?' · '+esc(c.dost)+' +'+c.muttefik:''}${c.esya?'<br>'+esc(itm(c.esya).t)+' · '+SEFER_ESYA[c.esya][0]:''}`,
  items:[
   {t:adimAdi()+' ilerle',s:'Zaman geçer ve cephe kararları açılır.',ic:'calendar',fn:()=>{closeAll();ageUp()}},
   {t:'Sefer günlüğü',s:'Aylık hava, kararlar ve kayıplar',ic:'book',go:()=>cepheGunluk(c)},
   ...cepheDestek(c),
   {t:'Seferi bitir',ic:'flag',go:()=>({t:'Geri çekil',note:'Sefer yenilgi sayılır. Masraflar iade edilmez.',items:[{t:'Ricat emri ver',ic:'flag',fn:()=>{
    if(S.cephe!==c)return;
    c.sonuc='ricat';c.evre='son';closeAll();return seferBitir(c,'don')
   }}]})}
  ]}
}
function cepheDestek(c){
 const k=hukumAnahtar('cepheDestek');
 const yardim=(t,f,acikla,uygula,dolu)=>({t,ic:'chest',k,nb:true,s:acikla+' · '+fxOzet(f)+(S.done[k]?' · Bu tur kullanıldı':hukumEngel(f)?' · '+hukumEngel(f):''),dis:dolu||!!S.done[k]||!!hukumEngel(f),fn:()=>{
  if(dolu||S.cephe!==c||S.done[k]||hukumEngel(f))return;
  const bakiye=S.st.ha;hukumEtki(f);c.masraf+=bakiye-S.st.ha;uygula();return c.ad+' · '+t+' emri uygulandı.'
 }});
 return [{sec:'Cepheye destek · Turda bir'},
  yardim('Ulufe gönder','hz-2','Moral +12',()=>{c.moral=cl(c.moral+12)},c.moral===100),
  yardim('Seyyar şifahane kur','hz-3','Yaralıların yarısını saflara döndür',()=>{const a=Math.ceil(c.yarali/2);c.biz[0]+=a;c.yarali-=a},!c.yarali),
  yardim('Kılavuz tut','hz-1','Keşif +25',()=>{c.kesif=cl(c.kesif+25)},c.kesif===100)]
}
function cepheTercih(c,k){
 const [l,aciklama,ay,,mermi]=EMIRLER[k],bedel=emirMaliyet(c,k),sure=Math.min(ay,c.vakit,SEFER_AY_SINIRI-c.ay,c.kervan?.kalan||ay,c.evre==='sur'&&!c.yardimGeldi?4-(c.kusatmaAy||0):ay,mermi?Math.floor(c.topMermi/mermi):ay);
 const neden=emirEngel(c,k,S.st.ha),gida=erzakGider(c,k);
 const {oran,plan}=cepheGuc(c,k);
 const hatlar=plan&&c.kesif>=65?plan.agirlik.map(a=>Math.round(oran*a/plan.etki*100)):[];
 const kol=hatlar.length?'Sol '+hatlar[0]+' / Merkez '+hatlar[1]+' / Sağ '+hatlar[2]:'';
 const uyari=gida>c.erzak?'Erzak yetersiz':gida*sure>=c.erzak&&gida?'Erzak tükenebilir':'';
 const tahmin=c.evre!=='yol'&&EVRE_EMIR[c.evre].includes(k)?(oran>1.16?'Üstünüz':oran<.87?'Zayıfız':'Denk')+(c.kesif>=65?' ('+Math.round(oran*100)+' / 100)':''):'';
 return {l,need:()=>!neden,nl:neden,hint:[aciklama,tahmin,kol,uyari,sure+' ay',gida?'Erzak −'+gida+'/ay':'',mermi?'Mühimmat −'+mermi+'/ay':'',bedel?fA(bedel):''].filter(Boolean).join(' · '),fn:()=>seferKarar(k)}
}
SP.cepheEmri={mount:kumandaBagla,cat:'Sefer meclisi',html:1,t:()=>{
 const c=S.cephe;if(!c)return 'Sefer sona erdi.';
 if(c.sonuc)return cephePanel(c)+`<b>${SON_AD[c.sonuc]} · ${esc(c.ad)}</b><br>Kayıp ${nefer(c.kayip)} · Yaralı ${nefer(c.yarali)} · Gider ${fA(c.masraf)}<br>Şartlarını seç.`;
 return cephePanel(c,true)+`<b>${cepheTarih(c)} · ${c.arazi} · ${CEPHE_HAVA[c.hava]}</b><br>${c.kesif>=40?'Düşman · '+dusmanHamle(c):'Düşmanın niyeti bilinmiyor.'} · Hazine ${fA(S.st.ha,1)}<div class="kumanda">${kumandaPanel(c)}</div>`
},o:()=>{
 const c=S.cephe;if(!c)return [['Kapat','','Sefer kapandı.']];
 if(c.sonuc)return barisSecenek(c).map(a=>({l:a.t,hint:a.s,fn:()=>seferBitir(c,a.id)}));
 const a=emirListe(c).flatMap(k=>[
  ...(!c.kervan&&k==='ikmal'?[kervanTercih(c)]:[]),cepheTercih(c,k)
 ]);
 a.splice(-1,0,{l:'Serdara bırak',hint:'Bu tur kalan '+c.vakit+' ayı yönetir, kol ve desteği seçer. İkmal için hazineden harcayabilir. Barış kararı senin.',fn:()=>seferKarar('vekil')});return a
}};

/* Şehzade olarak kazanılan deneyim aynı karakterin saltanatında korunur. */
function sancakTalim(){
 const p=S.p;
 return {t:'Sancak talimi',s:'Komuta tecrübesi '+(p.komuta||0)+' / 12 · Tahta çıktığında korunur',ic:'shield',go:()=>({
  t:'Sancak talimi',note:'Yılda bir talim seç. Her tecrübe puanı bizzat yönettiğin seferlerde komuta becerine eklenir.',
  items:[
   ['Kervanın erzağını hesapla','sm+2 hu.hat+1',1,'Her konağın un ve arpa ihtiyacını çıkardın.'],
   ['Sipahilerle araziye çık','hp-1 hu.ok+3 destek+1',2,'Sipahilerinle tepelerde işaretleşerek sancağa döndün.'],
   ['Kale savunma tatbikatı düzenle','akce-4 hu.kilic+2 itb+1',3,'Lalan ilk hücumu yönetti. Sen de yedekleri doğru zamanda çağırdın.']
  ].map(([t,f,n,metin])=>{
   const puan=Math.min(n,12-(p.komuta||0));
   return A({t,k:'sancakTalim',s:[fxOzet(f),'Komuta +'+puan,hukumEngel(f)].filter(Boolean).join(' · '),dis:!!hukumEngel(f),fn:()=>{
    if(S.done.sancakTalim||hukumEngel(f))return;
    FX(f);p.komuta=(p.komuta||0)+puan;if(puan)DL.push(['Komuta',puan]);pop();return metin
   }})
  })
 })}
}
function gazilerSatir(c){
 if(!c.kayip&&!c.yarali)return [];
 if(c.gaziler)return [{t:'Sefer sonrası',s:c.gaziler}];
 const bedel=cepheSinir(Math.ceil((c.kayip+c.yarali)/2500),1,6);
 return [{t:'Gaziler ve aileler',s:nefer(c.kayip)+' kayıp · '+nefer(c.yarali)+' yaralı · Destek seç',ic:'kin',go:()=>({
  t:'Dönüş divanı',note:'Bu sefer için tek karar verebilirsin. Harcama bugünkü hazine veya şahsi kesenden yapılır.',
  items:[
   ['Ailelere yardım dağıt','hz-'+bedel+' halk+4 yen+2','Hazine yardımları ailelere ulaştırıldı.'],
   ['Kendi kesenden şifahane aç','akce-'+(bedel*2)+' itb+3 halk+2','Yaralılar ve yakınları şifahaneye yerleşti.'],
   ['Gazileri talim hocası yap','ord+2 yen+2 halk-1','Gönüllü gaziler acemilere ders vermeye başladı.']
  ].map(([t,f,m])=>({t,nb:true,s:fxOzet(f)+(hukumEngel(f)?' · '+hukumEngel(f):''),dis:!!c.gaziler||!!hukumEngel(f),fn:()=>{
   if(c.gaziler||hukumEngel(f))return;
   hukumEtki(f);c.gaziler=t;pop();return m
  }}))
 })}]
}

function hatAdi(i){return HAT_AD[i]||'Dengeli'}
function hatCetvel(h,eksen,rakip,etkin=false){
 const ad=etkin?'button':'span';
 const satir=h.map((v,i)=>{
  const nitelik=etkin?` type="button" data-eksen="${i}" aria-pressed="${eksen===i}"`:'';
  return `<${ad}${nitelik}><b>${HAT_AD[i]}</b>${v}<i style="--pay:${v}%"></i></${ad}>`
 }).join('');
 return `<div class="hat-cetvel">
 <div><strong>${eksen<0?'Dengeli':hatAdi(eksen)+' ağırlıklı'}</strong> <small>Rakip · ${rakip==null?'Bilinmiyor':hatAdi(rakip)}</small></div>
 <div class="hat-kollar">${satir}</div></div>`
}
function yardimMetni(c){
 if(c.evre!=='sur'||c.yardimGeldi)return '';
 return c.tecrit>=100?'Kaleye yardım yolu kapalı.':`Yardım kolu ${4-(c.kusatmaAy||0)} ay uzakta · Tecrit %${c.tecrit||0}`
}
function kervanMetni(c){
 const a=c.kervan;
 if(!a)return '';
 return `Kervan · ${a.kalan} ay · ${a.erzak} erzak / ${a.mermi} mühimmat · Bu ay baskın riski %${kervanPlan(c).risk}`
}
function kumandaPanel(c){
 const hat=hatSavasi(c),g=c.gorev||'saf';
 const sec=Object.entries(HAT_GOREV).filter(([id])=>id==='yedek'?hat&&c.biz[3]>0:id==='koru'?c.kervan:id!=='gozcu'||c.kesif<100);
 const aciklama=g==='yedek'?nefer(Math.ceil(c.biz[3]/2))+' ihtiyat ilk muharebe ayında piyadeye geçer. Güç ve moral artar.':HAT_GOREV[g][1];
 return `
 ${hat?hatCetvel(hatDurum(c),c.eksen??-1,c.kesif>=40?rakipEkseni(c):null,true)+
 '<small>Bir kola dokunarak kuvvetin yarısını oraya yönelt. Tekrar dokunarak dengele.</small>':''}
 <label>Destek<select data-gorev>${sec.map(([id,[ad]])=>`<option value="${id}" ${id===g?'selected':''}>${ad}</option>`).join('')}</select></label>
 <small>${aciklama}</small>
 ${c.kervan?`<p>${kervanMetni(c)}</p>`:''}
 ${c.evre==='sur'&&!c.yardimGeldi?`<p>${yardimMetni(c)}${c.tecrit>=100?'':' · Kalan yardım kaleyi güçlendirir.'}</p>`:''}
 `
}
// Önizlemeyi yenilerken açık kart ve kaydırma konumu korunur.
function kumandaBagla(el){
 const c=S.cephe,alan=el.querySelector('.kumanda');
 if(!alan||!c||c.sonuc)return;
 el.querySelector('.emre-git').onclick=()=>{
  if(_mLock||S.cephe!==c)return;
  const ilk=$('mC').querySelector('button:enabled');
  ilk?.scrollIntoView({block:'start'});ilk?.focus({preventScroll:true})
 };
 const yenile=(hedef)=>{
  if(_mLock||S.cephe!==c)return;
  alan.innerHTML=kumandaPanel(c);
  const secim=SP.cepheEmri.o();
  for(const b of $('mC').querySelectorAll('button[data-o]')){
   const o=secim[+b.dataset.o],bilgi=b.querySelector('small');
   if(o&&bilgi&&!b.disabled)bilgi.textContent=o.hint
  }
  alan.querySelector(hedef)?.focus({preventScroll:true});save()
 };
 alan.onclick=e=>{
  const b=e.target.closest('[data-eksen]');
  if(!b||_mLock||S.cephe!==c)return;
  const i=+b.dataset.eksen;
  c.eksen=c.eksen===i?-1:i;yenile('[data-eksen="'+i+'"]')
 };
 alan.onchange=e=>{
  if(!e.target.matches('[data-gorev]')||_mLock||S.cephe!==c)return;
  c.gorev=e.target.value;yenile('[data-gorev]')
 }
}
function kervanTercih(c){
 const {sure,bedel,risk}=kervanPlan(c),neden=sevkEngel(c);
 return {l:'Menzilden kervan gönder',need:()=>!neden,nl:neden,
  hint:`${fA(bedel)} · ${sure} ay sonra +54 erzak, +36 mühimmat · Bu ay baskın riski %${risk} · Emir hakkın kalır. Depoya sığmayan yük kaybolur.`,
  fn:()=>{if(S.cephe===c){kervanSevk(c);chain({id:'cepheEmri'})}}
 }
}
