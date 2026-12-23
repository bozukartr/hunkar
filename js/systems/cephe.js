/* Bir adım bir aydır. Hesap yalnızca verilen cepheyi değiştirir.
   Zar dizisi kayıtla taşınır. Ekran, önizleme ve yapay zekâ sorguları zar atmaz. */
const SEFER_AY_SINIRI=18;
const CEPHE_EVRE={yol:'İntikal',deniz:'Deniz muharebesi',alan:'Meydan muharebesi',sur:'Kuşatma',son:'Müzakere'};
const CEPHE_BIRLIK=['Piyade','Sipahi','Topçu','İhtiyat'];
const CEPHE_HAVA=['Açık','Yağmur','Kar','Fırtına','Sıcak'];
const cepheSinir=(v,a,b)=>Math.max(a,Math.min(b,v));
const mevcutOrdu=a=>a.reduce((s,n)=>s+n,0);
const cepheTarih=c=>AYLAR[(c.bas+c.ay)%12]+' '+Math.floor((c.bas+c.ay)/12);
function cepheZar(c){
 c.tohum=(Math.imul(c.tohum,1664525)+1013904223)>>>0;
 return c.tohum/4294967296
}
function cepheHava(c){
 const ay=(c.bas+c.ay)%12,r=cepheZar(c);
 if(ay<2||ay===11)return r<.46?(c.deniz?3:2):r<.8?1:0;
 if(ay>=5&&ay<=7)return r<.44?4:0;
 return r<.15&&c.deniz?3:r<.52?1:0
}
function birlikBol(n,sip,top,yedek){
 const a=[sip,top,yedek].map(v=>Math.floor(n*v/100));
 return [n-mevcutOrdu(a),...a]
}
// Yer, hava, hasar ve son emir düşmanın yeni tutumunu belirler.
function dusmanHamle(c){
 if(c.evre==='yol')return c.kesif>=50?'Gözetleme':'Pusu';
 if(c.evre==='sur')return c.erzak<26?'Oyalama':c.duvar<38?'Gedikleri kapatma':c.topMermi<18?'Huruç':'Tahkimat';
 if(c.evre==='deniz')return c.hava===3?'Limana çekilme':c.son==='salvo'?'Borda baskını':c.gemi<c.rakipGemi?'Abluka':'Uzak atış';
 if(c.rakipMoral<40||c.arazi==='Geçit'||c.son==='kanat')return 'Sıkı savunma';
 if(c.moral<40||c.son==='siper'||c.son==='kamp')return 'Merkez hücumu';
 return c.arazi==='Ova'?'Kanat akını':'Sıkı savunma'
}
// ad, açıklama, ay, erzak/ay, mühimmat/ay, yorgunluk/ay, ücret (gelir yüzdesi)
const EMIRLER={
 yuruyus:['Menzil yolundan ilerle','Düzenli yürüyüş, orta hız',2,10,0,4,0],
 hizli:['Cebri yürüyüş','Daha hızlı, bitkinlik ve pusu riski',1,15,0,15,0],
 kesif:['Öncüleri gönder','Keşif artar, pusu kaybı azalır',1,8,0,2,0],
 salvo:['Uzaktan salvo','Top avantajı, yüksek mühimmat gideri',2,11,15,6,0],
 aborda:['Borda bordaya gir','Piyade etkili, gemi kaybı yüksek',1,13,4,11,0],
 hilal:['Filoyu iki kola ayır','Keşif ve açık hava avantaj sağlar',2,12,6,8,0],
 merkez:['Merkezden yüklen','Piyade ve ocak sadakati etkili',2,12,5,9,0],
 kanat:['Kanatlardan çevir','Sipahi ve ova avantajı',2,13,3,10,0],
 ricat:['Sahte ricat','Keşif ve serdar becerisi kritik',1,11,4,7,0],
 siper:['Siper hattı kur','Az kayıp, hücuma karşı etkili',2,9,6,-3,0],
 batarya:['Surları döv','Topçular gedik açar',2,12,17,5,0],
 lagim:['Lağım kazdır','Mühendisler sur altına ilerler',2,11,3,7,1],
 abluka:['Kaleyi tecrit et','Kale erzağı −24 · Tecrit +30',2,9,0,2,0],
 hucum:['Gediğe hücum et','Sağlam surlarda çok ağır kayıp',1,14,6,14,0],
 kamp:['Ordugâhta dinlen','Yaralıların bir kısmı döner, düşman toparlanır',1,7,0,-24,0],
 yolkes:['Yardım yolunu kes','Tecrit +70 · Sur hasarı yok, sipahi ve keşif etkili',1,12,4,7,0],
 ikmal:['Acil ikmal satın al','Erzak +65, mühimmat +50',1,0,0,-6,2],
 yerel:['Yerinden erzak topla','Erzak +32, halk −3, itibar −2',1,0,0,3,0],
 cekil:['Orduyu geri çek','Kalan birlikleri koru, yenilgiyi kabul et',1,0,0,0,0]
};
const EVRE_EMIR={yol:['yuruyus','hizli','kesif'],deniz:['salvo','aborda','hilal'],alan:['merkez','kanat','ricat','siper'],sur:['batarya','lagim','abluka','hucum','yolkes']};
function emirListe(c){return c.evre==='son'?[]:[...EVRE_EMIR[c.evre],'ikmal','kamp','yerel','cekil']}
function emirMaliyet(c,k){return Math.round(c.birim*EMIRLER[k][6])}
function emirEngel(c,k,para){
 if(!emirListe(c).includes(k))return 'Bu aşamaya uygun değil';
 if(emirMaliyet(c,k)>Math.max(0,para))return 'Hazine yetmiyor';
 if(c.topMermi<EMIRLER[k][4])return 'Mühimmat yetersiz';
 if(k==='yolkes'&&(c.yardimGeldi||c.tecrit>=100))return 'Yardım kolu artık tehdit değil';
 if(k==='kesif'&&c.kesif>=90)return 'Güzergâh keşfedildi';
 if(k==='hizli'&&c.yorgun>=85)return 'Önce dinlen';
 return ''
}
function erzakGider(c,k){
 const n=EMIRLER[k][3];
 return n?Math.ceil(n*c.tuketim*(1+.22*(c.hava===2||c.hava===4))*(.55+.45*mevcutOrdu(c.biz)/c.ilk)):0
}
function cepheGuc(c,k){
 const [p,s,t,y]=c.biz,n=mevcutOrdu(c.biz),deniz=c.evre==='deniz',sur=c.evre==='sur';
 const hamle=dusmanHamle(c),acik=c.hava===0,ova=c.arazi==='Ova',yagis=c.hava===1||c.hava===2;
 // İhtiyat muharebenin başında sınırlı, kayıplar arttıkça daha etkili.
 const hat=p+s*(ova?1.12:c.arazi==='Geçit' ? 0.66:.88)+t*(sur?1.6:yagis ? 0.72:1.05)+y*(n<.78*c.ilk?1.32:.55);
 const taban=deniz?c.gemi*420+hat*.24:hat;
 const rakip=deniz?c.rakipGemi*420+c.rakip*.24:c.rakip;
 const disiplin=.90+c.komuta/320+c.kesif/800;
 const hal=(.62+c.moral/160)*(1-c.yorgun*.0042)*(c.erzak?1:.61);
 const arazi=deniz?(c.hava===3 ? 0.76:1):c.savunma?1.09:c.arazi==='Geçit' ? 0.89:c.arazi==='Nehir' ? 0.93:1;
 const dusman=(.65+c.rakipMoral/170)*(.93+c.dusmanBeceri/500)*(sur?1+c.duvar/190:1);
 const pay=a=>a/Math.max(1,n);
 const taktik={
  merkez:.79+pay(p)*.45+c.ocak/520-(hamle==='Sıkı savunma' ? 0.11:0),
  kanat:.74+pay(s)*.85+(ova ? 0.25:-.08)-(hamle==='Sıkı savunma' ? 0.14:0),
  ricat:.47+c.kesif/220+c.komuta/285+(hamle==='Merkez hücumu' ? 0.3:0),
  siper:hamle==='Merkez hücumu'?1.25:.87,
  salvo:.87+pay(t)*1.5-(hamle==='Borda baskını' ? 0.24:0),
  aborda:.79+pay(p)*.65-(hamle==='Uzak atış' ? 0.09:0),
  hilal:.72+c.kesif/205+(acik ? 0.15:0),
  yolkes:.78+pay(s)*.8+c.kesif/240,batarya:.87+pay(t)*1.9,lagim:.86+c.komuta/255,abluka:1,hucum:1.43-c.duvar/120
 }[k]||1;
 const plan=hatSavasi(c)&&EVRE_EMIR[c.evre].includes(k)?hatPlani(c,k):null;
 const destek=(1+(c.duzen+c.muttefik)/100)*destekGucu(c)*(plan?.etki||1);
 const biz=taban*disiplin*hal*arazi*taktik*destek,onlar=rakip*dusman;
 return {plan,biz:Math.round(biz),onlar:Math.round(onlar),oran:biz/Math.max(onlar,1),hamle}
}
// Kayıplar birliklerin mevcuduyla sınırlı. Kesirler son kalan birliğe taşınır.
function cepheKayip(c,n,k){
 const agirlik=[1.2,k==='kanat'?1.85:.96,.61,.33];
 if(k==='hucum')agirlik[0]=2.1;
 let toplam=0;
 n=Math.min(mevcutOrdu(c.biz),Math.round(n));
 while(n>0){
  const agir=c.biz.map((v,i)=>v*agirlik[i]),sum=mevcutOrdu(agir);
  const tur=n;
  for(let i=0;i<4&&n;i++){
   if(!c.biz[i])continue;
   const a=Math.min(c.biz[i],n,Math.max(1,Math.round(tur*agir[i]/sum)));
   n-=a;c.biz[i]-=a;toplam+=a
  }
 }
 const yarali=Math.floor(toplam*.34);
 c.yarali+=yarali;c.kayip+=toplam-yarali
}
function cepheAy(c,k){
 const tarih=cepheTarih(c),evre=c.evre,hava=c.hava,emir=EMIRLER[k];
 const once=mevcutOrdu(c.biz),ilkRakip=c.rakip,ilkGemi=c.gemi,ilkSur=c.duvar;
 const {oran,hamle,plan}=cepheGuc(c,k);
 const gorev=c.gorev||'saf';
 let rapor={},donen=0,yedek=0;
 if(gorev==='gozcu'){c.kesif=cl(c.kesif+18);c.yorgun=cl(c.yorgun+3)}
 if(gorev==='yedek'){
  yedek=Math.ceil(c.biz[3]/2);
  c.biz[3]-=yedek;c.biz[0]+=yedek;
  c.moral=cl(c.moral+Math.min(8,Math.round(yedek*90/once)));
  c.gorev='saf'
 }
 const oynak=(cepheZar(c)+cepheZar(c)-1)*(.42-c.kesif*.0016);
 const fark=cepheSinir((oran-1)/(oran+1)*1.65+oynak,-.82,.82);
 const deniz=evre==='deniz',sur=evre==='sur';
 const gida=erzakGider(c,k);
 c.erzak=Math.max(0,c.erzak-gida);c.topMermi-=emir[4];
 c.yorgun=cl(c.yorgun+emir[5]-(evre==='yol'&&emir[5]>0&&c.matara?1:0)+(hava===2||hava===4?3:0));
 let not='',tut=0;
 if(k==='cekil'){c.sonuc='ricat';not='Ordu geri çağrıldı.'}
 else if(['ikmal','yerel','kamp'].includes(k)){
  if(k==='kamp'){
   donen=Math.ceil(c.yarali*.38);
   c.yarali-=donen;c.biz[0]+=donen;c.moral=cl(c.moral+7);
   not=donen+' yaralı saflara döndü.'
  }else{
   c.erzak=Math.min(165,c.erzak+(k==='ikmal'?65:32));
   if(k==='ikmal')c.topMermi=Math.min(120,c.topMermi+50);
   not=k==='ikmal'?'Acil ikmal satın alındı.':'Yöre halkından erzak toplandı.'
  }
  if(evre!=='yol'){
   c.rakipMoral=cl(c.rakipMoral+5);c.ustun=cl(c.ustun-6);
   if(sur)c.duvar=cl(c.duvar+5);
   tut=.009
  }
 }else if(evre==='yol'){
  c.kesif=cl(c.kesif+(k==='kesif'?50:6));
  const hiz=k==='hizli'?510:k==='kesif'?100:315;
  c.kalan=Math.max(0,c.kalan-Math.round(hiz*(hava===2||hava===3 ? 0.64:hava===1 ? 0.85:1)));
  tut=(k==='hizli' ? 0.019:.006)+(hamle==='Pusu'&&k!=='kesif' ? 0.015:0)+(hava===2 ? 0.009:0);
  not=c.kalan?c.kalan+' km kaldı.':'Hedefe ulaşıldı.';
  if(!c.kalan)c.evre=c.deniz?'deniz':'alan'
 }else{
  const sertlik=({siper:.47,abluka:.26,batarya:.45,lagim:.57,hucum:1.9,aborda:1.42,salvo:.68,merkez:1.15})[k]||1;
  const basari=fark>=0;
  tut=(.043-.036*fark)*sertlik*(sur&&k==='hucum'?1+c.duvar/100:1);
  if(plan){
   rapor=hatIlerle(c,plan,oran,oynak);
   tut+=rapor.kirilan*.008
  }
  const darbe=(rapor.yarilan||0)*.008+(.055+.049*fark)*Math.min(1.35,sertlik);
  // Deniz savaşında karadaki garnizonun tamamı gemilerde değildir.
  c.rakip=Math.max(0,c.rakip-Math.ceil(c.rakip*darbe*(deniz ? .64:1)));
  c.moral=cl(c.moral+fark*14-sertlik*1.5);
  c.rakipMoral=cl(c.rakipMoral-fark*15-2);
  if(!plan)c.ustun=cl(c.ustun+fark*32+(basari?6:-2));
  not=rapor.satir||'';
  if(deniz){
   if(hamle==='Abluka')c.erzak=Math.max(0,c.erzak-4);
   c.gemi=Math.max(0,c.gemi-Math.ceil(c.gemi*tut*(hava===3?2.2:1.35)));
   c.rakipGemi=Math.max(0,c.rakipGemi-Math.ceil(c.rakipGemi*darbe*1.7));
   tut*=.58
  }
  if(sur){
   const hasar=k==='yolkes'?0:k==='batarya'?15+55*c.biz[2]/Math.max(1,once):k==='lagim'?17:k==='hucum'?10:3;
   c.duvar=cl(c.duvar-hasar*(1+fark*.56)*(hava===1&&k==='batarya' ? 0.75:1));
   c.kaleGida=cl(c.kaleGida-(k==='abluka'?24:7));
   if(!c.kaleGida)c.rakipMoral=cl(c.rakipMoral-22);
   if(hamle==='Huruç')tut+=.014;
   if(hamle==='Gedikleri kapatma'&&c.duvar&&k!=='hucum')c.duvar=cl(Math.min(ilkSur,c.duvar+4));
   if(hamle==='Oyalama')c.erzak=Math.max(0,c.erzak-3);
   if(k==='hucum'&&ilkSur<=35&&fark>-.08)c.duvar=0;
   not='Sur −'+(ilkSur-c.duvar)+' · Kale erzağı '+c.kaleGida+'.'
  }
 }
 const dusmanKayip=ilkRakip-c.rakip;
 if(!c.sonuc){
  if(sur)not=[not,kusatmaYardim(c,k)].filter(Boolean).join(' ');
  if(c.kervan)not+=' '+kervanAy(c);
  if(yedek)not+=' '+yedek+' ihtiyat piyadeye katıldı.'
 }
 if(!c.erzak&&!c.sonuc){tut+=.035;c.moral=cl(c.moral-12);not+=' Erzak tükendi.'}
 if(c.yorgun>=85&&k!=='cekil'){tut+=.012;c.moral=cl(c.moral-5)}
 cepheKayip(c,once*tut,k);
 c.ay++;c.son=k;
 if(!c.sonuc){
  if(!c.moral||mevcutOrdu(c.biz)<c.ilk*.44||c.ustun<=10||(deniz&&!c.gemi))c.sonuc='bozgun';
  else if(sur&&(!c.duvar||!c.rakipMoral||!c.rakip))c.sonuc='zafer';
  else if(plan&&(c.ustun>=(deniz?76:82)||c.rakipMoral<18||c.rakip<(c.meydanIlk||c.ilkRakip)*.62||(deniz&&c.rakipGemi<c.gemi*.48))){
   if(deniz&&c.hedef==='fetih'){
    c.evre='alan';c.ustun=57;c.meydanIlk=c.rakip;
    c.rakipMoral=Math.max(49,c.rakipMoral);not+=' Deniz yolu açıldı. Çıkarma başladı.'
   }else if(c.hedef==='fetih'){
    c.evre='sur';c.ustun=55;c.rakipMoral=Math.max(40,c.rakipMoral);not+=' Meydan kazanıldı. Garnizon kaleye çekildi.'
   }else c.sonuc='zafer'
  }
  if(!c.sonuc&&c.ay>=SEFER_AY_SINIRI)c.sonuc='cikmaz'
 }
 if(c.sonuc)c.evre='son';
 if((gorev==='koru'&&!c.kervan)||(gorev==='gozcu'&&c.kesif>=100))c.gorev='saf';
 if(evre!==c.evre){
  c.eksen=-1;
  if(!c.sonuc)c.hatlar=[50,50,50]
 }
 const farkBiz=once+donen-mevcutOrdu(c.biz);
 c.kayit.push({tarih,evre,hava,hamle,k,biz:Math.max(0,farkBiz),donen,gorev,yedek,...rapor,rakip:dusmanKayip,gemi:ilkGemi-c.gemi,not,
  guc:evre!=='yol'&&EVRE_EMIR[evre].includes(k)?Math.round(oran*100):null,
  moral:c.moral,yorgun:c.yorgun,erzak:c.erzak,mermi:c.topMermi});
 if(!c.sonuc)c.hava=cepheHava(c)
}
