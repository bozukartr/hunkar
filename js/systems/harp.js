/* Seferin devlet, kişiler ve takvimle bağlantısı. Masraflar tam akçeyle tutulur. */
const SAVAS_HEDEF={fetih:'Fetih',harac:'Haraca bağlama',akin:'Akın',savunma:'Sınır savunması'};
const ORDU_BOY=[['Öncü kuvvet',.74,6],['Sefer ordusu',1,10],['Büyük ordu',1.22,16],['Tam seferberlik',1.42,23]];
const ERZAK_YUK=[['Hafif',55,40,0],['Mutat',90,70,2],['Uzun sefer',140,105,5]];
const SEFER_YOL=[['En kısa yol',1,0,16],['Güvenli menziller',1.19,2,48],['Kılavuzlu geçiş',.91,4,65]];
const harpTakvim=()=>S.year*12+gecenAy();
const sulhAy=x=>Math.max(0,(x.sulhSon||0)-harpTakvim());
const seferBolge=n=>nat(n).p.filter(p=>!S.prov.some(v=>v.n===p));
function seferKilit(n){
 if(!isSultan()||S.dead)return 'Tahtta değilsin';
 if(S.cephe)return 'Önce mevcut seferi bitir';
 if(S.done.sefer)return 'Bu yıl sefere çıktın';
 if(!S.nat[n])return 'Hedef yok';
 if(sulhAy(nat(n)))return 'Ateşkes · '+aySure(sulhAy(nat(n)));
 return ''
}
function serdarlar(n){
 const p=S.p,a=[];
 if(p.age>=16&&!naibli())a.push({id:'ben',ad:title(),beceri:cl(.45*p.sm+.32*p.ch+.23*p.hu.kilic+(has('Cesur')?8:0)+donGuc()+(p.komuta||0))});
 for(const k of ['sadr','aga',...(nat(n).sea?['kap']:[])]){
  const o=S.of[k];
  a.push({id:k,kim:o.id,ad:OFFK(k)+' · '+o.name,beceri:cl(.78*o.yet+.22*o.sad+(k==='kap'?7:0)),mesgul:!!emirBul(k)||!!ozelEmir(k)})
 }
 for(const o of S.kids.filter(x=>x.alive&&!x.gone&&!x.kafes&&x.sex==='e'&&x.age>=16))
  a.push({id:'ogul_'+o.id,kim:o.id,ad:'Şehzade '+o.name,beceri:cl((o.sm??50)*.75+o.rel*.25+(o.seferTecrube||0))});
 return a
}
// Bir eşya kendi yıllık eylemi yerine sefere tahsis edilebilir.
const SEFER_ESYA={
 mal_menzil:['Keşif +18','kesif',18],
 mal_heybe:['Erzak +20','erzak',20],
 mal_matara:['Yürüyüş yorgunluğu −1/ay','matara',1],
 mal_tug:['Moral +9','moral',9],
 mal_okluk:['Mühimmat +15','topMermi',15],
 mal_portolan:['Denizde keşif +24','kesif',24,true],
 mal_iskandil:['Deniz komutası +8','komuta',8,true],
 mal_yelken:['Denizde erzak gideri −%12','yelken',1,true]
};
function seferEsya(n){
 return S.own.filter(k=>SEFER_ESYA[k]&&(!SEFER_ESYA[k][3]||nat(n).sea)&&!S.done['kullan_'+k]&&(S.esya?.[k]?.dur??100)>0)
}
function seferTaslak(n){
 const bolge=seferBolge(n)[0],a=serdarlar(n);
 return {n,esya:'',hedef:bolge?'fetih':'harac',bolge,komutan:(a.find(s=>!s.mesgul)||a[0]).id,boy:1,yuk:1,yol:1,sip:25,top:15,yedek:15,yardim:-1}
}
function seferZemin(ad,deniz){
 if(['İstanbul','Belgrad','Rodos','Budin','Kanije','Girit','Kıbrıs','Semendire'].includes(ad))return ['Kale',99];
 if(deniz)return ['Kıyı',72];
 if(['Erzurum','Tiflis','Kars','Van','Tebriz','Sofya','Revan','Kütahya'].includes(ad))return ['Geçit',83];
 if(['Vidin','Niş','Hotin','Şam','Bağdat','Mısır','Üsküp'].includes(ad))return ['Nehir',74];
 return ['Ova',63]
}
function sinirHedef(x){
 const [u,v]=statesGeo[x.n]||places[pay()];
 const uzaklik=p=>Math.hypot((places[p.n][0]-u)*85,(places[p.n][1]-v)*111);
 // İlk dört çekirdek eyalet ve payitaht el değiştirmez.
 const hedef=S.prov.slice(4).filter(p=>places[p.n]&&p.n!==pay()).sort((a,b)=>uzaklik(a)-uzaklik(b))[0];
 return hedef?.n||pay()
}
function seferHesap(d){
 if(!S.nat[d.n]||!ORDU_BOY[d.boy]||!ERZAK_YUK[d.yuk]||!SEFER_YOL[d.yol])return {engel:'Sefer planını yenile'};
 const x=nat(d.n),deniz=!!x.sea,savunma=d.hedef==='savunma';
 const hedef=savunma?sinirHedef(x):d.hedef==='fetih'?d.bolge:x.n;
 const [arazi,duvar]=seferZemin(hedef,deniz);
 const merkez=places[pay()],varis=places[hedef]||statesGeo[x.n]||merkez;
 const km=Math.round(Math.max(90,Math.hypot((varis[0]-merkez[0])*85,(varis[1]-merkez[1])*111)*SEFER_YOL[d.yol][1]));
 const serdar=serdarlar(d.n).find(a=>a.id===d.komutan);
 const boy=ORDU_BOY[d.boy],yuk=ERZAK_YUK[d.yuk],dost=S.nat[d.yardim];
 const bedel=boy[2]+yuk[3]+SEFER_YOL[d.yol][2]+Math.ceil(km/670)+(deniz?2:0)+(d.top>20?2:0)+(dost?2:0);
 const masraf=savunma?0:Math.round(bedel*birim());
 const ilk=Math.round((5000+S.st.ord*360)*boy[1]),gemi=deniz?Math.round((6+S.st.don*.67)*boy[1]):0;
 const piyade=100-d.sip-d.top-d.yedek;
 let engel=savunma?(S.dead||S.cephe||!isSultan()||sulhAy(x)?'Ordu meşgul':''):seferKilit(d.n);
 if(!engel){
  if(!['fetih','akin','harac','savunma'].includes(d.hedef)||![d.sip,d.top,d.yedek].every(v=>Number.isInteger(v)&&v>=5&&v<=50&&v%5===0)||d.sip<10||d.top>30||d.yedek>30)engel='Geçersiz birlik dağılımı';
  else if(d.esya&&!seferEsya(d.n).includes(d.esya))engel='Bu eşya kullanılamıyor';
  else if(!serdar||serdar.mesgul)engel='Komutan başka bir vazifede';
  else if(d.hedef==='fetih'&&!seferBolge(d.n).includes(d.bolge))engel='Fethedilebilir bir eyalet seç';
  else if(d.yardim!==-1&&(!dost?.ally||d.yardim===d.n))engel='Müttefik bulunamadı';
  else if(piyade<20)engel='Piyade payı en az %20 olmalı';
  else if(!savunma&&S.st.ha<masraf)engel='Hazine yetmiyor';
  else if(!savunma&&(S.st.ord<8||deniz&&S.st.don<8))engel='Önce kuvvetlerini toparla'
 }
 return {masraf,hedef,km,arazi,duvar,serdar,ilk,gemi,biz:birlikBol(ilk,d.sip,d.top,d.yedek),engel,merkez,varis,deniz,yuk,piyade}
}
function seferBaslat(d){
 const a=seferHesap(d);
 if(a.engel)return a.engel;
 const x=nat(d.n),savunma=d.hedef==='savunma',dost=S.nat[d.yardim];
 const rakip=Math.round((5000+x.pw*360)*(1+(DIFF[S.diff][1]-1)*.34));
 const c={...d,ad:x.n,yer:a.hedef,merkez:a.merkez,varis:a.varis,cikis:pay(),arazi:a.arazi,duvar:a.duvar,kaleGida:100,
  bas:harpTakvim(),ay:0,eksen:-1,gorev:'saf',hatlar:[50,50,50],tohum:R(1,2147483646),vakit:0,kayit:[],savunma,deniz:a.deniz,
  evre:savunma?(a.deniz?'deniz':'alan'):'yol',km:a.km,kalan:savunma?0:a.km,
  birim:birim(),masraf:a.masraf,serdar:a.serdar.ad,kim:a.serdar.kim,komuta:a.serdar.beceri,
  ilk:a.ilk,biz:a.biz,ilkGemi:a.gemi,gemi:a.gemi,ilkRakip:rakip,rakip,rakipGemi:a.deniz?Math.round(6+x.pw*.67):0,
  yarali:0,kayip:0,erzak:a.yuk[1],topMermi:a.yuk[2],tuketim:.82+.115*d.boy+(d.top>20 ? 0.08:0),
  ocak:S.st.yen,moral:cl(38+S.st.yen*.28+S.p.itb*.18+a.serdar.beceri*.14),yorgun:0,
  rakipMoral:cl(46+x.pw*.38),dusmanBeceri:cl(20+x.pw*.62),ustun:savunma&&x.kale?63:50,
  kesif:SEFER_YOL[d.yol][3],duzen:seferBonusu(x),muttefik:dost?Math.round(4+dost.pw*.095):0,
  dost:dost?.n};
 if(d.esya){
  const [,k,v]=SEFER_ESYA[d.esya];
  if(k==='yelken')c.tuketim*=.88;
  else c[k]=Math.min(k==='erzak'?165:k==='topMermi'?120:100,(c[k]||0)+v);
  kullanimiKaydet(itm(d.esya))
 }
 c.hava=cepheHava(c);
 S.cephe=c;delete S.seferTeklif;
 if(!savunma){
  S.done.sefer=1;S.st.ha-=a.masraf;
  DL.push(['Hazine','−'+fA(a.masraf,1)]);
  if(x.ally)FX('itb-5');
  if(d.boy>=2)FX(d.boy===3?'halk-4 yen+2':'halk-2')
 }
 x.ally=0;x.trib=0;delete x.harac;x.rel=Math.max(-100,x.rel-25);
 return c.ad+' · '+SAVAS_HEDEF[c.hedef]+' başladı. '+c.serdar+' komutasında '+c.ilk.toLocaleString('tr-TR')+' asker.'
}
function seferBaskin(n,k){
 const d=seferTaslak(n);
 d.hedef='savunma';d.komutan=k;
 return seferBaslat(d)
}
function seferDavet(n){
 const neden=seferKilit(n);
 if(neden)return neden;
 S.seferTeklif=n;
 return nat(n).n+' için sefer teklifi Ordu sekmesine alındı. Hazırlıkları tamamlayıp son emri oradan verebilirsin.'
}
function seferVakti(){
 const c=S.cephe;
 if(!c||!isSultan()||S.dead||S.q.some(z=>z.id==='cepheEmri'))return;
 c.vakit=cepheSinir(harpTakvim()-c.bas-c.ay,0,SEFER_AY_SINIRI-c.ay);
 if(!c.vakit)return;
 c.duzen=seferBonusu(nat(c.n));
 const g=serdarlar(c.n).find(z=>z.id===c.komutan&&z.kim===c.kim);
 if(!g&&c.komutan!=='vekil'){
  c.komutan='vekil';c.serdar='Vekil kumandan';c.komuta=42;c.moral=cl(c.moral-9);
  L('Serdar görevden ayrıldı. Vekil kumandan komutayı devraldı.','b')
 }
 if(c.dost&&!S.nat[c.yardim]?.ally){c.dost=null;c.muttefik=0;L('Müttefik kuvvetleri cepheden ayrıldı.','b')}
 S.q.unshift({id:'cepheEmri'})
}
// Kervan ayrı bir sevk emridir. Yola çıkması bir muharebe ayını tüketmez.
function sevkEngel(c){
 const {sure,bedel}=kervanPlan(c);
 if(c.kervan)return 'Zaten yolda';
 if(c.sonuc||!c.vakit||c.ay+sure>SEFER_AY_SINIRI)return 'Yetişemez';
 if(S.st.ha<bedel)return 'Hazine yetmiyor';
 return ''
}
function kervanSevk(c){
 if(c!==S.cephe||sevkEngel(c))return false;
 const {sure,bedel}=kervanPlan(c);
 S.st.ha-=bedel;c.masraf+=bedel;
 c.kervan={kalan:sure,erzak:54,mermi:36};
 return true
}
function serdarDuzeni(c){
 c.gorev='saf';c.eksen=-1;
 const {sure,risk}=kervanPlan(c);
 if(c.erzak>=24&&c.erzak<=22+sure*14&&c.ay+sure<SEFER_AY_SINIRI)kervanSevk(c);
 if(c.kervan&&risk>=26)c.gorev='koru';
 else if(c.kesif<45&&c.evre==='yol')c.gorev='gozcu';
 else if(hatSavasi(c)&&c.biz[3]>c.ilk*.04&&(c.ustun<30||c.moral<33))c.gorev='yedek';
 if(hatSavasi(c)&&c.kesif>=40){
  const h=hatDurum(c),enZayif=h.indexOf(Math.min(...h));
  if(h[enZayif]<32&&rakipEkseni(c)===enZayif)c.eksen=enZayif
 }
}
// Serdarın emri yalnızca mevcut evrede ve yeterli kaynakla uygulanabilir.
function serdarEmri(c,para){
 const sec=(...liste)=>liste.find(k=>!emirEngel(c,k,para));
 if(c.erzak<24&&(!c.kervan||c.kervan.kalan>1||c.erzak<12))return sec('ikmal','yerel');
 if(c.yorgun>=68)return 'kamp';
 if(c.evre==='yol')return sec('yuruyus');
 if(c.evre==='sur'&&!c.yardimGeldi&&c.kusatmaAy===3&&c.duvar>48&&(c.tecrit||0)<60)return sec('yolkes','abluka');
 if(c.evre==='sur')return sec(...(c.duvar<30?['hucum']:[]),'batarya','lagim','abluka');
 const hamle=EVRE_EMIR[c.evre].filter(k=>!emirEngel(c,k,para));
 return hamle.sort((a,b)=>cepheGuc(c,b).oran-cepheGuc(c,a).oran)[0]||sec('ikmal','yerel')
}
function cepheEmret(c,k,tekAy=false){
 if(c!==S.cephe||!c.vakit||emirEngel(c,k,S.st.ha))return false;
 const tutar=emirMaliyet(c,k);
 S.st.ha-=tutar;c.masraf+=tutar;
 if(k==='yerel')FX('halk-3 itb-2');
 const evre=c.evre;
 if(!EVRE_EMIR[evre].includes(k)&&c.gorev==='yedek')c.gorev='saf';
 for(let i=0;i<(tekAy?1:EMIRLER[k][2])&&c.vakit&&evre===c.evre&&c.topMermi>=EMIRLER[k][4];i++){
  const haber=c.kervan?.kalan===1||evre==='sur'&&c.kusatmaAy===3;
  cepheAy(c,k);c.vakit--;
  if(haber)break
 }
 return true
}
function seferKarar(k){
 const c=S.cephe;
 if(!c)return;
 const ilk=c.ay,otomatik=k==='vekil';
 do{
  if(otomatik)serdarDuzeni(c);
  if(!cepheEmret(c,otomatik?serdarEmri(c,S.st.ha):k,otomatik))break
 }while(otomatik&&c.vakit&&!c.sonuc);
 if(c.sonuc||c.vakit)chain({id:'cepheEmri'});
 if(c.ay>ilk){
  const satir=c.kayit.slice(ilk),son=satir.at(-1);
  const metin=c.ad+' · '+(k==='vekil'?'Serdar idaresi':EMIRLER[k][0])+' · '+satir.length+' ay. '+son.not;
  if(c.sonuc||c.vakit){L(metin);return null}
  return metin+' Yeni emir için zamanı ilerlet.'
 }
}
const SON_AD={zafer:'Zafer',bozgun:'Bozgun',cikmaz:'Çıkmaz',ricat:'Ricat'};
function barisSecenek(c){
 const a=[],ek=(id,t,s)=>a.push({id,t,s});
 if(c.sonuc==='zafer'){
  if(c.hedef==='fetih'&&seferBolge(c.n).includes(c.yer)){
   ek('imtiyaz','Yerel idareyi koru','Eyalet kazan · düşük huzursuzluk · sınırlı gelir');
   ek('ilhak','Merkeze bağla','Eyalet kazan · yüksek gelir · isyan riski')
  }
  ek('harac','Yıllık haraç al','Yıllık gelir · ilişki gerilir');
  ek('tazminat','Tazminat iste',fA(Math.round(c.birim*(c.hedef==='akin'?16:11)))+' · toprak alınmaz');
  ek('dostluk','Esirleri bırak, kalıcı sulh kur','36 ay ateşkes · güçlü ilişki')
 }else{
  if(c.sonuc!=='ricat'&&S.st.ha>=Math.round(c.birim*4))ek('fidye','Tazminat öde','24 ay ateşkes · '+fA(Math.round(c.birim*4)));
  ek('don','Kalanları geri getir',c.savunma&&c.sonuc==='bozgun'&&S.prov.slice(4).some(v=>v.n===c.yer&&v.n!==pay())?c.yer+' kaybedilir':'İtibar ve ocak desteği azalır')
 }
 return a
}
function seferBitir(c,id){
 if(!c||c!==S.cephe||!c.sonuc)return;
 const sec=barisSecenek(c).find(a=>a.id===id);if(!sec)return;
 const x=nat(c.n),zafer=c.sonuc==='zafer',once=S.st.ha;
 const kayip=c.kayip+Math.round(c.yarali*.35),oran=kayip/c.ilk;
 const ord=Math.round(oran*37),don=c.deniz?Math.round((c.ilkGemi-c.gemi)*.54):0;
 if(ord)FX('ord-'+ord);if(don)FX('don-'+don);
 let mesaj=sec.t;
 if(zafer){
  S.f.zafer++;FX('itb+4 yen+3');x.pw=Math.max(20,x.pw-Math.max(3,Math.round(30*(1-c.rakip/(c.ilkRakip+(c.takviye||0))))));
  if(id==='imtiyaz'||id==='ilhak'){
   x.p.splice(x.p.indexOf(c.yer),1);addProv(c.yer);
   Object.assign(S.prov.at(-1),id==='imtiyaz'?{u:24,w:3}:{u:72,w:6});
   S.f.fetih++;DL.push(['Eyalet',1]);mesaj=c.yer+' fethedildi. '+(id==='imtiyaz'?'Yerel beyler görevde kaldı':'Merkezden vali atandı')
  }
  if(id==='harac'){x.trib=1;x.harac=c.hedef==='harac'?1.5:1;x.rel=-28}
  if(id==='tazminat')S.st.ha+=Math.round(c.birim*(c.hedef==='akin'?16:11));
  if(id==='dostluk'){x.rel=45;FX('halk+3 itb+3')}
 }else{
  if(c.sonuc!=='cikmaz')S.f.yenilgi++;
  FX(c.sonuc==='bozgun'?'itb-6 yen-5':'itb-2 yen-2');
  if(id==='fidye')S.st.ha-=Math.round(c.birim*4);
  else if(c.savunma&&c.sonuc==='bozgun'){
   const i=S.prov.findIndex((v,j)=>j>=4&&v.n===c.yer&&v.n!==pay());
   if(i>=0){S.prov.splice(i,1);if(!x.p.includes(c.yer))x.p.push(c.yer);mesaj=c.yer+' kaybedildi';DL.push(['Eyalet',-1])}
  }
 }
 if(S.st.ha!==once)DL.push(['Hazine',(S.st.ha>once?'+':'−')+fA(Math.abs(S.st.ha-once),1)]);
 const sure=id==='dostluk'?36:id==='fidye'?24:zafer?12:6;
 x.sulhSon=harpTakvim()+sure;
 if(c.ay)seferTecrube(c,zafer);
 c.net=S.st.ha-once-c.masraf;c.baris=mesaj;c.ateskes=sure;
 const arsiv=S.seferler??=[];arsiv.unshift(c);arsiv.length=Math.min(8,arsiv.length);
 delete S.cephe;
 return SON_AD[c.sonuc]+' · '+c.ad+' · '+c.ay+' ay. '+mesaj+'. '+c.kayip.toLocaleString('tr-TR')+' kayıp, '+c.yarali.toLocaleString('tr-TR')+' yaralı. '+sure+' ay ateşkes.'
}
function seferTecrube(c,zafer){
 if(c.komutan==='ben'){
  S.p.komuta=Math.min(12,(S.p.komuta||0)+(zafer?2:1));
  if(zafer)FX('ch+3 hu.kilic+2');
  else if(c.sonuc==='bozgun')FX('hp-9 hap-5')
 }else if(S.of[c.komutan]?.id===c.kim&&c.kim){
  const o=S.of[c.komutan];makamEtki(o,zafer?4:-3,zafer?3:1);sicile(o,c.ad+' · '+SON_AD[c.sonuc])
 }else if(c.komutan.startsWith('ogul_')){
  const o=byId(c.kim);
  if(o?.alive){o.seferTecrube=Math.min(15,(o.seferTecrube||0)+(zafer?5:2));o.rel=cl(o.rel+(zafer?6:-3));o.sm=cl(o.sm+2)}
 }
}
