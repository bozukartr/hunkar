/* mulk.js — mülk: dükkân kategorileri, sahip olunanlar, satış, hayır, hazine-kese aktarımı */
function mulkScr(){const p=S.p,pad=isSultan();const own=S.own.map(k=>ITEMS.find(i=>i.k===k)).filter(Boolean);
 return{t:'Mülk',right:p.akce+' akçe',note:`Kese-i hümâyun: <b>${p.akce} akçe</b>.`,items:[
 {sec:'Çarşı'},...ITEMCAT.map((c,i)=>({t:c,s:ITEMS.filter(i=>i.c===c&&inYears(i.y0)).map(i=>i.t).join(', '),ic:shopIcons[i],icc:'var(--gold)',go:()=>shopScr(c)})),
 {sec:`Sahip oldukların (${own.length})`},...(own.length?own.map(i=>({t:i.t,s:i.s+(i.y?' · yıllık '+i.y:''),e:'sat: '+Math.round(i.p/2),fn:()=>{S.own=S.own.filter(k=>k!==i.k);FX('akce+'+Math.round(i.p/2)+' hap-1');return`${i.t} satıldı.`}})):[{t:'Henüz bir şeyin yok'}]),
 {sec:'Hayır'},
 A({k:'sadaka',t:'Fakirlere sadaka dağıt',s:'30 akçe',e:'30',dis:p.akce<30,fn:()=>{FX('akce-30 hap+3 itb+2 '+(pad?'halk+2':'destek+1'));return'İmarethane önünde fakirlere akçe dağıttırdın.'}}),
 A({k:'vakif',t:'Vakıf kur',s:'250 akçe · kalıcı hayır',e:'250',dis:p.akce<250,fn:()=>{FX('akce-250 itb+8 hap+5 '+(pad?'halk+5 ulm+4':'destek+6'));S.f.vakif=(S.f.vakif||0)+1;return'Adına bir vakıf kuruldu; imareti her gün yüzlerce fakiri doyuracak.'}}),
 ...(pad?[{sec:'Hazine'},
  A({k:'hz2ak',t:'Devlet hazinesinden keseye aktar',s:'Hazine −10 → 100 akçe',dis:S.st.hz<10,fn:()=>{FX('hz-10 akce+100');if(chance(.3))FX('halk-3 itb-3');return'Hazineden kese-i hümâyuna akçe aktarıldı.'}}),
  A({k:'ak2hz',t:'Kesenden hazineye bağışla',s:'100 akçe → Hazine +10',dis:p.akce<100,fn:()=>{FX('akce-100 hz+10 halk+1 itb+2');return'Kendi kesenden devlet hazinesine bağış yaptın.'}})]:[])]}}
function shopScr(c){const p=S.p;return{t:c,right:p.akce+' akçe',items:ITEMS.filter(i=>i.c===c&&inYears(i.y0)).map(i=>{const h=S.own.includes(i.k);return{t:i.t,s:i.s+(i.y?' · her yıl '+i.y:''),e:h?'sende':i.p+' akçe',dis:h||p.akce<i.p||p.age<8,fn:()=>{FX('akce-'+i.p+' '+i.f);S.own.push(i.k);return`${i.t} edindin.`}}})}}
function itemsYear(){S.own.forEach(k=>{const i=ITEMS.find(x=>x.k===k);if(i&&i.y)FX(i.y)});if(S.own.includes('aslan')&&chance(.04)){FX('hp-15');L('Aslan yavrun artık yavru değil: seni pençeledi!','b')}}
