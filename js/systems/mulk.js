/* mulk.js — mülk: dükkân kategorileri, sahip olunanlar, satış, hayır, hazine-kese aktarımı */
const satilik=c=>ITEMS.filter(i=>i.c===c&&inYears(i.y0)&&!i.gizli);
function mulkScr(){const p=S.p,pad=isSultan();const own=S.own.map(k=>ITEMS.find(i=>i.k===k)).filter(Boolean);
 const kn=pad?'İç Hazine (kese-i hümâyun)':p.phase==='sancak'?'Şehzade kesesi':'Kesen';
 return{t:'Mülk',right:fA(p.akce,1),note:`${kn}: <b>${fA(p.akce)}</b>.${S.keseSon?` Geçen yıl: ${S.keseSon[0]} +${fA(S.keseSon[1],1)}.`:''}`,items:[
 {sec:'Çarşı'},...ITEMCAT.map(c=>({t:c,vitrin:satilik(c).map(i=>i.k),go:()=>shopScr(c)})),
 {sec:`Sahip oldukların (${own.length})`},...(own.length?own.map(i=>{const d=esD(i.k),dn=S.don||{},tag=dn.at===i.k?'binek':dn.silah===i.k?'kuşanıldı':S.ikamet===i.k?'ikametgâh':S.kira&&S.kira[i.k]?'kirada':'';return{t:esAd(i.k),s:i.c==='Atlar'||i.c==='Hayvanlar'?`${d.yas} yaşında · bağlılık ${d.bag}`:`${i.s} · durum ${d.dur}`,e:dn.giyim===i.k?'giyildi':tag,resim:i.k,go:esyaScr(i.k)}}):[{t:'Henüz bir şeyin yok',s:'Çarşıdan bir şey edin ya da kendi elinle yap.'}]),
 ...(S.rehin&&Object.keys(S.rehin).length?[{t:'Rehindekiler',s:Object.keys(S.rehin).map(k=>itm(k).t).join(', '),ic:'coins',icc:'var(--mute)',go:rehinScr}]:[]),
 {sec:'Hayır'},
 A({k:'sadaka',t:'Fakirlere sadaka dağıt',s:fK(10),e:fA(kA(10),1),dis:p.akce<kA(10),fn:()=>{FX('akce-10 hap+3 itb+2 '+(pad?'halk+2':'destek+1'));return'İmarethane önünde fakirlere akçe dağıttırdın.'}}),
 A({k:'vakif',t:'Vakıf kur',s:fK(1500)+' · kalıcı hayır',e:fA(kA(1500),1),dis:p.akce<kA(1500),fn:()=>{FX('akce-1500 itb+8 hap+5 '+(pad?'halk+5 ulm+4':'destek+6'));S.f.vakif=(S.f.vakif||0)+1;return'Adına bir vakıf kuruldu; imareti her gün yüzlerce fakiri doyuracak.'}}),
 ...(pad?[{sec:'Hazine'},
  A({k:'hz2ak',t:'Dış Hazine\'den İç Hazine\'ye aktar',s:`${fA(10*birim(),1)} · halk ve ulema hoş karşılamaz`,dis:S.st.hz<10,fn:()=>{const a=Math.round(10*birim());S.st.ha-=a;S.p.akce+=a;DL.push(['Hazine','−'+fA(a,1)],['Kese','+'+fA(a,1)]);if(chance(.35))FX('halk-3 itb-3');return`Dış Hazine'den kese-i hümâyuna ${fA(a)} aktarıldı.`}}),
  A({k:'ak2hz',t:'İç Hazine\'den devlete bağış',s:`${fA(Math.min(p.akce,10*birim()),1)} · itibar ve halk`,dis:p.akce<birim(),fn:()=>{const a=Math.round(Math.min(p.akce,10*birim()));p.akce-=a;S.st.ha+=a;FX('halk+1 itb+2');DL.push(['Kese','−'+fA(a,1)],['Hazine','+'+fA(a,1)]);return`Kendi kesenden Dış Hazine'ye ${fA(a)} bağışladın.`}})]:[])]}}
function shopScr(c){const p=S.p;return{t:c,right:fA(p.akce,1),items:satilik(c).map(i=>{
 const h=S.own.includes(i.k),why=h?'Sende':p.age<8?'8 yaşında açılır':p.akce<kA(i.p)?'Akçen yetmiyor':'';
 return{t:i.t,resim:i.k,urun:true,s:i.s+(why?`<strong>${why}</strong>`:''),e:fA(kA(i.p),1),dis:!!why,fn:()=>{FX('akce-'+i.p+' '+i.f);S.own.push(i.k);return`${i.t} edindin.`}}})}}
function itemsYear(){S.own.forEach(k=>{const i=ITEMS.find(x=>x.k===k);if(i&&i.y)FX(i.y)});if(S.own.includes('aslan')&&chance(.04)){FX('hp-15');L('Aslan yavrun artık yavru değil: seni pençeledi!','b')}}
