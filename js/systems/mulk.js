/* Çarşı, konutlar, sandık ve şahsi hesap aynı ekranın sekmeleridir. */
const malTab=[['carsi','Çarşı'],['konut','Konut'],['sandik','Sandık'],['kese','Kese']];
const mulkSekme=seg=>e=>{e.seg??=seg;return mulkScr(e)};
const malIkon=c=>shopIcons[c]||'chest';
const malRenk=c=>['#885435','#ac3940','#3656a3','#946719','#7d4674','#247779','#586735','#183f79'][ITEMCAT.indexOf(c)%8];
const satisAcik=i=>!i.gizli&&inYears(i.y0)&&(!i.arsa||arsaAcik(i.arsa));
const tamAkce=n=>n.toLocaleString('tr-TR')+' akçe';
const bulMetin=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('ı','i');
function satinEngel(i){
 if(S.own.includes(i.k))return 'Sende';
 if(S.rehin?.[i.k])return 'Rehinde';
 if(i.tek&&S.done['kullan_'+i.k])return 'Bu yıl tüketildi';
 if(!satisAcik(i))return 'Satışta değil';
 if(S.p.age<8)return '8 yaşında açılır';
 if(S.p.akce<kA(i.p))return 'Yetersiz akçe';
 return '';
}
function satinAl(i){
 if(satinEngel(i))return;
 const bedel=kA(i.p);
 S.p.akce-=bedel;DL.push(['Kese','−'+fA(bedel,1)]);
 FX(i.f);
 S.own.push(i.k);
 esD(i.k);
 return i.t+' edindin.';
}
function urunScr(i){
 const fiyat=kA(i.p),engel=satinEngel(i);
 const detay=konutMu(i)?konutOzeti(i):esc(i.s),es=takimEsi(i);
 return {t:'Satın al',hero:`<div class="mal-kart">${motif(malIkon(i.c))}<small>${konutMu(i)?'Konut':i.c}</small><h3>${esc(i.t)}</h3><p>${detay}</p>
 ${i.use?`<strong>${fxOzet(i.use)} · ${i.tek?'Tüketilir':'Yılda bir'}</strong>`:''}
 ${es?`<p>Birlikte kullanılabilir · ${esc(es.t)}${S.own.includes(es.k)?' (sandıkta)':''}</p>`:''}
 ${i.guc?`<strong>Kuşanıldığında güç +${i.guc}</strong>`:''}</div>
 <div class="kesif"><div>Şahsi kese<b>${tamAkce(S.p.akce)}</b></div><div>Bedel<b>${tamAkce(fiyat)}</b></div>
 <div>${S.p.akce>=fiyat?'Kalan':'Eksik'}<b>${tamAkce(Math.abs(S.p.akce-fiyat))}</b></div></div>`,
 items:[{t:engel||'Satın al',ic:'coins',icc:'var(--tur)',dis:!!engel,e:fA(fiyat,1),fn:()=>{
  const mesaj=satinAl(i);
  if(mesaj){const e=topScr();e.build=esyaScr(i.k);e.el.querySelector('.sbody').scrollTop=0}
  return mesaj;
 }}]};
}
function sahipSatir(i){
 const d=esD(i.k),dn=S.don||{},tag=dn.at===i.k?'Binek':dn.silah===i.k?'Kuşanıldı':dn.giyim===i.k?'Giyildi':S.ikamet===i.k?'İkamet':S.kira?.[i.k]?'Kirada':'';
 return {t:esAd(i.k),s:['Atlar','Hayvanlar'].includes(i.c)?`${d.yas} yaşında · bağlılık ${d.bag}`:`${esc(i.s)} · Durum %${d.dur}`,e:tag,ic:malIkon(i.c),icc:malRenk(i.c),go:esyaScr(i.k)};
}
function pazarSatir(i){
 const why=satinEngel(i);
 if(why==='Sende')return sahipSatir(i);
 const etki=konutMu(i)?'Kira '+fA(kiraBedeli(i),1)+'/yıl':i.use?fxOzet(i.use):'';
 return {t:i.t,s:[esc(i.s),etki?'<span class="fx">'+etki+'</span>':'',why?'<span class="mal-kilit">'+why+'</span>':''].filter(Boolean).join('<br>'),e:fA(kA(i.p),1),ic:malIkon(i.c),icc:malRenk(i.c),go:()=>urunScr(i)};
}
function hesapSatir(own){
 const evler=own.filter(konutMu),gelir=evler.reduce((a,i)=>a+(S.kira?.[i.k]?kiraBedeli(i):0),0),bakim=evler.reduce((a,i)=>a+bakimBedeli(i),0);
 return `<div class="kesif"><div>${isSultan()?'İç Hazine':'Şahsi kese'}<b>${tamAkce(S.p.akce)}</b></div>${S.keseSon?`<div>${esc(S.keseSon[0])}<b>+${tamAkce(S.keseSon[1])}</b></div>`:''}
 <div>Yıllık kira<b>${tamAkce(gelir)}</b></div><div>Yıllık bakım<b>${tamAkce(bakim)}</b></div>
 <div class="yekun">Net kira ve bakım<b>${tamAkce(gelir-bakim)}</b></div></div>`;
}
function mulkScr(e={}){
 const p=S.p,pad=isSultan(),seg=e.seg||'carsi',ev=seg==='konut',sandik=seg==='sandik';
 const own=S.own.map(itm).filter(Boolean);
 const model={t:'Mülk',right:String(S.year),segs:malTab};
 if(seg==='kese')return {...model,hero:hesapSatir(own),items:keseSatirlar(p,pad)};
 const kaynak=sandik?own:ITEMS.filter(i=>satisAcik(i)&&konutMu(i)===ev);
 const turler=ITEMCAT.filter(c=>kaynak.some(i=>i.c===c));
 const state=e[seg]??={q:'',tur:'',sira:'',butce:false};
 if(!turler.includes(state.tur))state.tur='';
 const giris=[];
 if(ev){
  const aktif=S.santiye;
  giris.push({t:aktif?aktif.t:'Özel yapı yaptır',s:aktif?`${insaatAsama(aktif)} · ${aySure(insaatKalan(aktif))} kaldı`:S.taslak?'Taslağa dön · '+esc(yapiAdi(S.taslak)):'Köşk, yalı veya saray tasarla',ic:'palace',icc:'#a67528',go:aktif?santiyeScr:mimarScr});
  const evler=own.filter(konutMu);
  if(evler.length)giris.push({t:'Konutlarım',s:S.ikamet?'İkamet · '+esc(esAd(S.ikamet)):'Taşın, kiraya ver veya onar',ic:'chest',e:evler.length,go:()=>({t:'Konutlarım',items:S.own.map(itm).filter(i=>i&&konutMu(i)).map(sahipSatir)})});
 }
 if(sandik&&Object.keys(S.rehin||{}).length)giris.push({t:'Rehindekiler',ic:'coins',go:rehinScr});
 const baslik=ev?'Emlak defteri':sandik?'Şahsi sandık':S.istanbul?'Kapalıçarşı':'Şehir çarşısı';
 const goster=()=>!ev&&!sandik&&!state.tur&&!state.q.trim()&&!state.butce&&!state.sira;
 const hero=`<div class="pazar">
 <div class="pazar-bas">${motif(ev?'palace':sandik?'chest':'scales')}<div><h3>${baslik}</h3><span>${ev?kaynak.length+' konut':sandik?own.length+' parça':kaynak.length+' ürün · '+turler.length+' bölüm'}</span></div>
 <button data-seg="kese">Kese ›<b>${fA(p.akce,1)}</b></button></div>
 ${cells(giris)}
 <div class="suz">
 <input type="search" aria-label="Ara" placeholder="${ev?'Konut veya şehir ara':'Eşya veya etki ara'}" value="${esc(state.q)}">
 <div>${ev?'':`<select aria-label="Kategori" data-tur><option value="">Tümü</option>${turler.map(c=>`<option ${state.tur===c?'selected':''}>${c}</option>`).join('')}</select>`}
 <select aria-label="Sırala" data-sira>${[['','Sırala'],['az','En ucuz'],['cok','En pahalı'],['ad','A → Z'],...(ev?[['kira','En yüksek kira']]:[])].map(([v,l])=>`<option value="${v}" ${state.sira===v?'selected':''}>${l}</option>`).join('')}</select>
 ${sandik?'':`<button data-butce aria-pressed="${state.butce}">Bütçeme uyan</button>`}</div></div>
 <div data-liste></div></div>`;
 return {...model,hero,mount:el=>{
  const root=el.querySelector('.pazar'),liste=root.querySelector('[data-liste]');
  function listele(){
   const q=bulMetin(state.q.trim());
   const a=kaynak.filter(i=>(!state.tur||i.c===state.tur)&&(!state.butce||(!S.own.includes(i.k)&&!S.rehin?.[i.k]&&kA(i.p)<=p.akce))&&
    (!q||bulMetin([i.t,i.c,i.s,fxOzet(i.use||i.f),S.esya?.[i.k]?.ad].join(' ')).includes(q)));
   const cmp={az:(i,j)=>i.p-j.p,cok:(i,j)=>j.p-i.p,ad:(i,j)=>i.t.localeCompare(j.t,'tr'),kira:(i,j)=>kiraBedeli(j)-kiraBedeli(i)};
   if(cmp[state.sira])a.sort(cmp[state.sira]);
   const grid=goster();
   const rows=grid?turler.map(c=>({t:c,ic:malIkon(c),icc:malRenk(c),s:kaynak.filter(i=>i.c===c).length+' ürün',fn:()=>{state.tur=c;refresh();e.el.querySelector('.sbody').scrollTop=0}})):a.map(sandik?sahipSatir:pazarSatir);
   e.c.items=[...giris,...rows];
   liste.classList.toggle('pazar-grid',grid);
   liste.innerHTML=`<div class="pazar-ad"><b aria-live="polite">${grid?'Bölümler':a.length+' sonuç'}</b>${state.q||state.tur||state.sira||state.butce?'<button data-temizle>Filtreleri temizle</button>':''}</div>`+
    (rows.length?cells(rows,giris.length):`<p class="snote">${sandik&&!own.length?'Sandığın boş. Çarşıdan bir eşya edinebilirsin.':'Bu seçimle eşleşen kayıt yok.'}</p>`);
  }
  listele();
  root.querySelector('input').oninput=ev=>{state.q=ev.target.value;listele()};
  root.onchange=ev=>{if(ev.target.matches('select')){state[ev.target.hasAttribute('data-tur')?'tur':'sira']=ev.target.value;listele()}};
  root.onclick=ev=>{
   if(ev.target.closest('[data-temizle]')){delete e[seg];refresh()}
   const b=ev.target.closest('[data-butce]');
   if(b){state.butce=!state.butce;b.setAttribute('aria-pressed',state.butce);listele()}
  };
 }};
}
function keseSatirlar(p,pad){return [
 {sec:'Hayır'},
 A({k:'sadaka',t:'Fakirlere sadaka dağıt',s:fK(10),e:fA(kA(10),1),dis:p.akce<kA(10),fn:()=>{FX('akce-10 hap+3 itb+2 '+(pad?'halk+2':'destek+1'));return'İmarethane önünde fakirlere akçe dağıttırdın.'}}),
 A({k:'vakif',t:'Vakıf kur',s:fK(1500)+' · kalıcı hayır',e:fA(kA(1500),1),dis:p.akce<kA(1500),fn:()=>{FX('akce-1500 itb+8 hap+5 '+(pad?'halk+5 ulm+4':'destek+6'));S.f.vakif=(S.f.vakif||0)+1;return'Adına bir vakıf kuruldu; imareti her gün yüzlerce fakiri doyuracak.'}}),
 ...(pad?[{sec:'Hazine'},
  A({k:'hz2ak',t:'Dış Hazine\'den İç Hazine\'ye aktar',s:`${fA(10*birim(),1)} · halk ve ulema hoş karşılamaz`,dis:S.st.hz<10,fn:()=>{const a=Math.round(10*birim());S.st.ha-=a;S.p.akce+=a;DL.push(['Hazine','−'+fA(a,1)],['Kese','+'+fA(a,1)]);if(chance(.35))FX('halk-3 itb-3');return`Dış Hazine'den kese-i hümâyuna ${fA(a)} aktarıldı.`}}),
  A({k:'ak2hz',t:'İç Hazine\'den devlete bağış',s:`${fA(Math.min(p.akce,10*birim()),1)} · itibar ve halk`,dis:p.akce<birim(),fn:()=>{const a=Math.round(Math.min(p.akce,10*birim()));p.akce-=a;S.st.ha+=a;FX('halk+1 itb+2');DL.push(['Kese','−'+fA(a,1)],['Hazine','+'+fA(a,1)]);return`Kendi kesenden Dış Hazine'ye ${fA(a)} bağışladın.`}})]:[])]}
function itemsYear(){S.own.forEach(k=>{const i=itm(k);if(i&&i.y)FX(i.y)});if(S.own.includes('aslan')&&chance(.04)){FX('hp-15');L('Aslan yavrun artık yavru değil: seni pençeledi!','b')}}
