/* Birlikler her hat için ayrı ayrı sayılmaz. Bir eksene yığılan güç diğerlerinden çekilir.
   Öngörüler yalnız geçmiş aylara bakar, yazma ve zar atma ay sonunda yapılır. */
const HAT_AD=['Sol','Merkez','Sağ'];
const HAT_GOREV={
 saf:['Safları tut','Bütün birlikler cephede.'],
 gozcu:['Gözcü çıkar','Keşif +18/ay · Yorgunluk +3/ay · Güç −%5'],
 koru:['Yükü koru','Kervan baskını riski −35 puan · Güç −%7'],
 yedek:['İhtiyatı sür','İhtiyatın yarısı kalıcı olarak piyadeye geçer. İlk ay güç ve moral artar.']
};
const hatSavasi=c=>c.evre==='alan'||c.evre==='deniz';
const hatDurum=c=>c.hatlar||[50,50,50];
const hatUstun=h=>Math.round((h[0]+1.3*h[1]+h[2])/3.3);
const hatDagilim=i=>[0,1,2].map(j=>i<0?1/3:i===j ? .5:.25);
function rakipEkseni(c){
 const h=hatDurum(c),son=c.kayit.at(-1);
 // En yakın kırılma noktasını zorla. Tekrarlanan yığınağı karşıla.
 if(!son||son.evre!==c.evre)return c.arazi==='Geçit'?1:c.arazi==='Ova'?0:-1;
 if(son.eksen>=0&&c.dusmanBeceri>=45)return son.eksen;
 if(son.rakipEksen>=0||Math.max(...h)>=63)return -1;
 if(Math.min(...h)<=42)return h.indexOf(Math.min(...h));
 if(c.moral<40||c.son==='siper')return 1;
 return -1
}
function destekGucu(c){
 if(c.gorev==='gozcu')return .95;
 if(c.gorev==='koru')return .93;
 if(c.gorev==='yedek')return 1+Math.min(.32,1.45*c.biz[3]/Math.max(1,mevcutOrdu(c.biz)));
 return 1
}
function hatPlani(c,k){
 const h=hatDurum(c),eksen=c.eksen??-1,rakip=rakipEkseni(c);
 const bizim=hatDagilim(eksen),onlar=hatDagilim(rakip);
 const kanat=k==='kanat'||k==='hilal',merkez=k==='merkez'||k==='aborda';
 const agirlik=h.map((v,i)=>{
  const cevir=i!==1&&kanat,del=i===1&&merkez;
  const karsiladi=eksen===i&&rakip===i;
  const uyum=karsiladi ? .94:eksen===i&&(cevir||del)?1.18:1;
  const komsu=i===1?[h[0],h[2]]:[h[1]];
  const kusatma=komsu.reduce((s,x)=>s+(x>=72 ? .1:x<=28?-.1:0),0);
  return bizim[i]/onlar[i]*uyum*(1+(v-50)*.002+kusatma)
 });
 // Aralıkları daraltarak tek zayıf kanadın güç tahminini şişirmesini engelle.
 const etki=Math.exp(agirlik.reduce((s,x)=>s+Math.log(x),0)/3);
 return {eksen,rakip,agirlik,etki}
}
function hatIlerle(c,plan,oran,oynak){
 const ilk=hatDurum(c),once=hatUstun(ilk);
 c.hatlar=ilk.map((v,i)=>{
  const guc=oran*plan.agirlik[i]/plan.etki;
  const sapma=(cepheZar(c)-.5)*.16;
  const fark=cepheSinir((guc-1)/(guc+1)*1.65+oynak+sapma,-.82,.82);
  return cl(v+fark*30+(fark>=0?4:-3))
 });
 const degisim=hatUstun(c.hatlar)-once;
 const kirilan=c.hatlar.filter(x=>x<=22).length;
 const yarilan=c.hatlar.filter(x=>x>=78).length;
 c.ustun=cl(c.ustun+degisim+2*(yarilan-kirilan));
 const satir=c.hatlar.map((v,i)=>HAT_AD[i]+' '+(v>ilk[i]?'+':'')+(v-ilk[i])).join(' · ');
 return {eksen:plan.eksen,rakipEksen:plan.rakip,hatlar:c.hatlar.slice(),kirilan,yarilan,satir}
}
// Kervan, muharebe emrine ek olarak yola çıkar. Risk her ay yeniden hesaplanır.
function kervanPlan(c){
 const sure=cepheSinir(1+Math.floor(c.km/800)+(c.deniz?1:0),1,3);
 const bedel=Math.round(1.5*c.birim);
 const saldiri=['Pusu','Huruç','Abluka','Kanat akını'].includes(dusmanHamle(c));
 const risk=cepheSinir(Math.round(14+c.dusmanBeceri*.18-c.kesif*.21+
  (c.yol===1?-9:0)+(saldiri?12:0)+([2,3].includes(c.hava)?10:0)-
  (c.gorev==='koru'?35:0)),0,65);
 return {sure,bedel,risk}
}
function kervanAy(c){
 const a=c.kervan;
 if(!a)return '';
 const {risk}=kervanPlan(c);
 const vuruldu=cepheZar(c)*100<risk;
 let yazi='';
 if(vuruldu){
  a.erzak=Math.floor(a.erzak*.65);a.mermi=Math.floor(a.mermi*.65);
  yazi='Kervan baskınında yükün %35’i kayboldu. '
 }
 if(--a.kalan>0)return yazi+'Kervan '+a.kalan+' ay uzakta.';
 const gida=Math.min(165-c.erzak,a.erzak),barut=Math.min(120-c.topMermi,a.mermi);
 c.erzak+=gida;c.topMermi+=barut;delete c.kervan;
 return yazi+'Kervan ulaştı. Erzak +'+gida+' · Mühimmat +'+barut+'.'
}
// İlk üç ayda yapılan tecrit ve yol kesme, dördüncü aydaki yardımı sınırlar.
function kusatmaYardim(c,k){
 if(c.yardimGeldi)return '';
 c.kusatmaAy=(c.kusatmaAy||0)+1;
 c.tecrit=cl((c.tecrit||0)+(k==='yolkes'?70:k==='abluka'?30:0));
 if(c.kusatmaAy<4||!c.duvar||!c.rakipMoral||!c.rakip)return '';
 c.yardimGeldi=true;
 if(c.tecrit>=100){
  c.rakipMoral=cl(c.rakipMoral-12);
  return 'Yardım kolu geri döndü. Garnizon morali −12.'
 }
 const pay=1-c.tecrit/100;
 const asker=Math.ceil(c.ilkRakip*.12*pay);
 c.rakip+=asker;c.takviye=asker;
 c.kaleGida=cl(c.kaleGida+36*pay);
 c.rakipMoral=cl(c.rakipMoral+16*pay);
 return 'Yardım kolundan '+asker+' asker ve erzak kaleye ulaştı.'
}
