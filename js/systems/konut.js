/* Özel yapılar yalnızca ilgili hanedanın kaydında tutulur. S.build kamu eserleridir. */
const konutMu=i=>i.c==='Köşkler';
const kiraBedeli=i=>kA(i.p*(i.oran||5)/100);
const bakimBedeli=i=>i.plan?kA(i.p*i.bakim/100):0;
const ikametEtki=i=>i.ikamet||(i.k==='kasir'?'hap+2 hp+1':'hap+1 hp+1');
const uygunArsa=(k,tip)=>arsaAcik(k)&&(tip!=='yali'||ARSA[k][3]);
const yapiAdi=d=>d.ad.trim()||ARSA[d.arsa][0].split(' · ')[1]+' '+({kosk:'Köşkü',yali:'Yalısı',saray:'Sarayı'})[d.tip];
function yeniPlan(tip='kosk'){
 const t=YAPI_TIP[tip];
 return {tip,ad:'',arsa:Object.keys(ARSA).find(k=>uygunArsa(k,tip)),kat:t.kat,oda:t.min,
  uslup:'erken',malzeme:'ahsap',renk:'krem',ic:'sade',bahce:'avlu',usta:'yerel',ek:[]};
}
function yapiHesap(d){
 const t=YAPI_TIP[d.tip],arsa=ARSA[d.arsa],ek=d.ek.map(k=>BOLUMLER[k]);
 const dolu=2+ek.reduce((n,b)=>n+b[2],0);
 const govde=t.p+(d.kat-1)*95+d.oda*(d.tip==='saray'?32:16);
 const kaplama=['uslup','malzeme','renk','ic','bahce'].reduce((n,k)=>n+MIMARI[k][1][d[k]][1],0);
 const donati=ek.reduce((n,b)=>n+b[1],0),iscilik=Math.round((govde+kaplama+donati)*MIMARI.usta[1][d.usta][1]/100);
 const p=arsa[1]+govde+kaplama+donati+iscilik;
 const yil=Math.max(1,t.yil+d.kat-t.kat+Math.floor((d.oda-t.min)/12)+Math.floor(ek.length/4)
  +(d.malzeme==='mermer'?1:0)+(d.usta==='hizli'?-1:d.usta==='hassa'?1:0));
 const itb=t.itb+Math.floor(ek.length/3)+(d.usta==='hassa'?3:0);
 const ikamet=['hap+'+(t.itb+(d.bahce==='gul'?1:0)),'hp+'+(d.bahce==='koru'?2:1),d.ic==='cini'?'hu.hat+1':d.ic==='sedef'?'ch+1':''].join(' ').trim();
 const bakim={ahsap:2,karma:1.5,mermer:1}[d.malzeme];
 return {p,dolu,yil,itb,ikamet,bakim,oran:t.oran,toplam:kA(p),kalem:[['Arsa',arsa[1]],['Yapı ve odalar',govde],['Cephe, bezeme ve bahçe',kaplama],['Özel bölümler',donati],['Ek işçilik',iscilik]]};
}
function planEngel(d){
 const t=YAPI_TIP[d.tip];
 if(!uygunArsa(d.arsa,d.tip))return 'Bu arsa uygun değil.';
 if(!Number.isInteger(d.kat)||d.kat<t.kat||d.kat>4||!Number.isInteger(d.oda)||d.oda<t.min||d.oda>t.max)return 'Kat veya oda sayısını düzelt.';
 if(!inYears(MIMARI.uslup[1][d.uslup][3]))return 'Bu üslup henüz kullanılamıyor.';
 if(d.ek.includes('iskele')&&!ARSA[d.arsa][3])return 'İskele için kıyı arsası seç.';
 const eksik=yapiHesap(d).dolu-d.oda;
 return eksik>0?eksik+' oda daha gerekli. Oda sayısını artır veya bölüm çıkar.':'';
}
function insaatEngel(d){
 if(S.santiye)return 'Önce süren inşaat bitsin.';
 if(S.p.age<8)return '8 yaşında açılır.';
 const hata=planEngel(d);
 if(hata)return hata;
 const eksik=yapiHesap(d).toplam-S.p.akce;
 return eksik>0?'Eksik tutar '+tamAkce(eksik):'';
}
function insaatBaslat(d){
 const engel=insaatEngel(d);
 if(engel)return;
 const {toplam,p,yil,itb,oran,bakim,ikamet}=yapiHesap(d);
 const no=(S.yapiNo||0)+1;
 S.yapiNo=no;
 const isim=yapiAdi(d);
 const ev={k:'yapi_'+no,c:'Köşkler',t:isim,p,oran,bakim,ikamet,arsa:d.arsa,oda:d.oda,
  s:ARSA[d.arsa][0]+' · '+d.oda+' oda',plan:{...d,ek:d.ek.slice()},bas:S.year,ay:gecenAy(),teslim:S.year+yil,odenen:toplam,itb};
 S.santiye=ev;
 delete S.taslak;
 S.p.akce-=toplam;
 DL.push(['Kese','−'+fA(toplam,1)]);
 return isim+' için temel atıldı. Teslim tarihi '+tarihMetni(ev.teslim,ev.ay)+'.';
}
const insaatKalan=ev=>kalanAy(ev.teslim,ev.ay);
function insaatAsama(ev){
 const oran=1-insaatKalan(ev)/((ev.teslim-ev.bas)*12);
 return ['Temel ve istinat','Duvarlar ve taşıyıcılar','Çatı ve doğrama','Bezeme ve bahçe'][Math.max(0,Math.min(3,Math.floor(oran*4)))];
}
function insaatYil(){
 const ev=S.santiye;
 if(!ev)return;
 if(insaatKalan(ev)>0){
  L(ev.t+' · '+insaatAsama(ev)+'. Teslime '+aySure(insaatKalan(ev))+' kaldı.');
  return;
 }
 (S.konutlar??={})[ev.k]=ev;
 S.own.push(ev.k);
 esD(ev.k);
 delete S.santiye;
 DL=[];FX('itb+'+ev.itb);
 L(ev.t+' tamamlandı. Mülk menüsünden taşınabilir veya kiraya verebilirsin.','g',DL.slice());
}
function konutYil(){
 let kira=0,bakim=0;
 const ihmal=[];
 for(const k of S.own){
  const i=itm(k);
  if(!i||!konutMu(i))continue;
  if(S.kira?.[k])kira+=kiraBedeli(i);
 }
 S.p.akce+=kira;
 for(const i of Object.values(S.konutlar||{})){
  const bedel=bakimBedeli(i);
  if(S.p.akce>=bedel){S.p.akce-=bedel;bakim+=bedel}
  else{const d=esD(i.k);d.dur=Math.max(0,d.dur-10);ihmal.push(i.t)}
 }
 if(kira||bakim)L('Mülk hesabı · kira '+tamAkce(kira)+' · bakım '+tamAkce(bakim)+'.');
 if(ihmal.length)L('Bakım ödenemedi. Durum −10 · '+ihmal.join(', '),'b');
 const ev=itm(S.ikamet);
 if(ev&&S.own.includes(ev.k)&&!S.kira?.[ev.k]&&esD(ev.k).dur>0)FX(ikametEtki(ev));
 insaatYil();
}
function konutOzeti(i){
 const kalem=[i.s,'İkamette her yıl '+fxOzet(ikametEtki(i)),'Yıllık kira '+tamAkce(kiraBedeli(i))];
 if(i.plan)kalem.push('Yıllık bakım '+tamAkce(bakimBedeli(i)));
 return kalem.map(esc).join('<br>');
}
