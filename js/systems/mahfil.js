/* Kişisel hatıralar görev değişiminde kişiyle gider. Makama bağlı dosyalar
   ayrıca atama kimliğini sınar. Takvim süreleri mutlak ay olarak saklanır. */
const MAHFIL={
 kalem:['Divan kalemi','scroll','Kâtipler ve divan görevlileri','itb+3','itb-2'],
 ilim:['İlmiye','book','Kadılar ve müderrisler','ulm+5','ulm-4'],
 ocak:['Ocak ileri gelenleri','shield','Ağalar ve bölük sözcüleri','yen+5','yen-4'],
 esnaf:['Loncalar','coins','Tüccarlar ve esnaf kethüdaları','halk+4','halk-3']
};
const MAKAM_CEVRE={sadr:'kalem',def:'esnaf',seyh:'ilim',aga:'ocak',kap:'kalem'};
const sarayAy=()=>S.year*12+gecenAy();
const sarayTarih=n=>AYLAR[n%12]+' '+Math.floor(n/12);
const sarayRol=()=>isSultan()||S.p.phase==='sancak';
const sarayKim=o=>o.pid?'p_'+o.pid:'v_'+o.id;
const sarayCanli=o=>o&&(!o.pid||!!byId(o.pid)?.alive&&!byId(o.pid).gone);
const sarayBag=(a,b)=>[sarayKim(a),sarayKim(b)].sort().join('/');
function sarayAg(){
 return S.mahfil??={kisiler:{},bag:{},destek:{},dosya:[],iz:[],gunluk:[],sira:0}
}
function sarayYaz(m){
 const a=sarayAg().gunluk;
 a.unshift({ay:sarayAy(),m});if(a.length>36)a.pop()
}
// Ekran açmak ve taslağı değiştirmek yeni kişilik ya da sonuç üretmez.
function sarayKisi(o){
 const id=sarayKim(o),eski=S.mahfil?.kisiler[id];
 if(eski)return eski;
 const kisi=o.pid&&byId(o.pid),h=makamHuyu(o);
 const puan=t=>15+[...id].reduce((s,x)=>(s*31+x.charCodeAt(0))%71,t);
 const hirs=kisi?.at?.hirs??(h==='Hırslı'?90:puan(3));
 const tamah=kisi?.at?100-kisi.at.comert:h==='Cimri'?85:h==='Cömert'?20:puan(17);
 const sir=h==='Kurnaz'?90:h==='Sadık'?82:puan(33);
 const grup=MAKAM_CEVRE[OFF.find(([k])=>S.of[k]===o)?.[0]]||'esnaf';
 // Sicildeki geçmiş açık güncel sadakatten bağımsızdır.
 const acik=puan(47)<tamah*.46?Math.round(birim()*2):0;
 return {ad:o.name,hirs,tamah,sir,grup,guven:50,hatira:[],acik,servet:acik,
  gaye:hirs>=70?'Divanda sözünü geçirmek':tamah>=60?'Servetini büyütmek':sir>=60?'Sırdaşın olmak':'Çevresini korumak'}
}
function sarayKaydet(o){
 const a=sarayAg();
 return a.kisiler[sarayKim(o)]??=sarayKisi(o)
}
function hatirla(o,m,puan){
 const p=sarayKaydet(o),once=p.guven;
 p.guven=cl(once+puan);
 p.hatira.unshift({ay:sarayAy(),m,v:p.guven-once});
 if(p.hatira.length>10)p.hatira.pop()
}
function yakinlik(a,b){
 return S.mahfil?.bag[sarayBag(a,b)]??(sarayKisi(a).grup===sarayKisi(b).grup?62:43)
}
function bagDegis(a,b,n){
 if(sarayKim(a)===sarayKim(b))return;
 sarayAg().bag[sarayBag(a,b)]=cl(yakinlik(a,b)+n)
}
function cevreDegis(g,n){
 const a=sarayAg();a.destek[g]=cl((a.destek[g]??50)+n)
}
function cevreDurum(g){
 const uyeler=OFF.filter(([k])=>sarayCanli(S.of[k])&&sarayKisi(S.of[k]).grup===g).map(([k])=>k);
 const halk={kalem:S.p.itb,ilim:S.st.ulm,ocak:S.st.yen,esnaf:S.st.halk}[g];
 const guc=cl(12+halk*.38+uyeler.reduce((n,k)=>n+6+S.of[k].yet*.095,0));
 const destek=cl((S.mahfil?.destek[g]??50)+uyeler.reduce((n,k)=>n+(sarayKisi(S.of[k]).guven-50)*.24,0));
 return {uyeler,guc,destek}
}
function sarayPay(o){
 const p=sarayKisi(o),{destek}=cevreDurum(p.grup);
 return Math.round((p.guven-50)*.18+(destek-50)*.1)
}
// Yılda bir, bir makam sahibi kendi hedefi için ortak arar.
function sarayYili(){
 if(!sarayRol())return;
 const a=sarayAg();if(a.yil===S.year)return;
 a.yil=S.year;
 const vezir=OFF.map(([k])=>S.of[k]).filter(sarayCanli);
 vezir.forEach(sarayKaydet);
 if(vezir.length<2)return;
 const o=vezir[S.year%vezir.length],p=sarayKisi(o);
 const diger=vezir.filter(x=>sarayKim(x)!==sarayKim(o));
 if(!diger.length)return;
 const deger=x=>yakinlik(o,x)+x.yet*.25+(p.hirs>65?cevreDurum(sarayKisi(x).grup).guc*.4:0);
 const b=diger.sort((x,y)=>deger(y)-deger(x))[0],q=sarayKisi(b);
 let metin;
 if(p.guven<34||yakinlik(o,b)<30){
  bagDegis(o,b,-12);cevreDegis(p.grup,-5);
  metin=o.name+' itiraz topladı. '+MAHFIL[p.grup][0]+' desteğini azalttı.'
 }else if(p.grup!==q.grup&&yakinlik(o,b)>=55&&p.hirs>=55){
  const eski=p.grup;p.grup=q.grup;
  cevreDegis(eski,-4);bagDegis(o,b,8);
  metin=o.name+', '+b.name+' ile anlaştı ve '+MAHFIL[q.grup][0]+' saflarına geçti.'
 }else if(p.tamah>65&&o.sad<50){
  const tutar=kA(3);p.servet+=tutar;p.acik+=tutar;bagDegis(o,b,-8);
  metin=o.name+' tüccarlardan '+fA(tutar)+' hediye aldı. '+b.name+' buna itiraz etti.'
 }else{
  bagDegis(o,b,10);cevreDegis(p.grup,p.guven>=55?4:1);
  metin=o.name+' ve '+b.name+' divanda birlikte hareket etmeye başladı.'
 }
 sarayYaz(metin);L(metin)
}
function cevreKararlari(g){
 const {uyeler,destek,guc}=cevreDurum(g),[ad,,,f,ters]=MAHFIL[g];
 const satir=(t,fx,degisim,m,ek)=>hukumSatir('mahfil',[t,fx,m],{},()=>{
  cevreDegis(g,degisim);ek?.();sarayYaz(m)
 },ad+' · Destek '+isaret(degisim));
 const bedel=isSultan()?'hz-2':'akce-3';
 const kullan=satir('Desteğini iste',isSultan()?f:'destek+'+(guc>=55?5:3),-18,ad+' sözcüleri senin için devreye girdi.');
 if(destek<60){kullan.dis=true;kullan.s+=' · En az 60 destek gerekli'}
 const a=[satir('Sözcüleri dinle','hap-1',6,ad+' temsilcilerini tek tek dinledin.'),
  satir('Ortak bir vakıf kur',bedel,14,ad+' ile bir vakıf kurdun.',()=>{
   for(const k of uyeler)hatirla(S.of[k],'Çevremizin vakfına destek verdi.',4)
  }),kullan];
 if(isSultan())a.push(satir('Ayrıcalıklarını geri al','hz+2 '+ters,-15,ad+' ayrıcalıklarını kaybetti.',()=>{
  for(const k of uyeler)hatirla(S.of[k],'Çevremizin imtiyazlarını kaldırdı.',-7)
 }));
 return a
}
