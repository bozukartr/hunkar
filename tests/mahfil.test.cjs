const {test}=require('node:test');
const {oyun}=require('./oyun.js');
function baslat(){
 const run=oyun();
 run(`function pop(){} function motif(k){return k}
 Object.assign(S.p,{phase:'padisah',age:25,akce:kA(50),tr:[]});
 S.st.hz=120;
 for(const [k] of OFF)Object.assign(S.of[k],{id:k+'1',sad:60,yet:65});
 S.prov.forEach((v,i)=>v.bey={id:'bey'+i,name:'Bey '+i,sad:60,yet:70});
 function yukle(){save();S=loadSave();hazineBagla()}
 function dosya(ek={}){
  const d={...talimatTaslak('sadr'),...ek};
  assert(!talimatDurum(d).engel,talimatDurum(d).engel);
  assert(talimatVer(d));return ozelEmir(d.k)
 }
 function bul(id){return S.q.filter(x=>x.id===id)}
 function rapor(e){
  S.year=Math.floor(e.bit/12);S.ay=e.bit%12;sarayVakti();
  return bul('ozelRapor').find(x=>x.d.no===e.id).d
 }`);
 return run
}
test('Taslak, görevlendirme, bütçe ve birbirini dışlayan vazifeler',()=>{
 baslat()(`const d=talimatTaslak('sadr'),para=S.st.ha;
 const a=talimatDurum(d);assert(!a.engel);assert(!S.mahfil);
 assert(talimatDurum({...d,hedef:'msadr'}).engel);
 assert(talimatDurum({...d,para:-2}).engel);
 assert(talimatDurum({...d,is:'vakif'}).engel);
 assert(talimatDurum({...d,sure:12}).sans>a.sans);
 assert(talimatDurum({...d,rapor:'divan'}).risk<a.risk);
 assert.equal(para,S.st.ha);
 const e=dosya();assert.equal(para-a.maliyet,S.st.ha);
 assert(!talimatVer(d));assert(serdarlar(1).find(z=>z.id==='sadr').mesgul);
 assert(emirVerScr('sadr','yol').items.every(o=>o.dis));
 assert(talimatTakip(e,'iptal'));assert(!talimatVer(d));
 assert.equal(para-a.maliyet,S.st.ha);assert(!ozelEmir('sadr'));
 S.ay=4;S.st.ha=0;assert(!talimatVer(d));assert.equal(S.st.ha,0)`)
});
test('Şehzade yazışma sonrası kendi kesesinden çalışır, taht yetkisi kullanamaz',()=>{
 baslat()(`S.p.phase='sancak';const once=S.st.ha,kese=S.p.akce;
 const d=talimatTaslak('sadr');assert(!talimatVer(d));
 S.yazisma={sadr:S.of.sadr.id};
 for(const ek of [{is:'hesap'},{rapor:'divan'},{yetki:'tam'}])assert(!talimatVer({...d,...ek}));
 const e=dosya();assert.equal(S.st.ha,once);assert.equal(S.p.akce,kese-kA(2));
 assert.equal(e.is,'nabiz');assert(!e.sultan);assert.equal(mahfilScr({seg:'emir'}).items[1].t,S.of.sadr.name);
 e.zar=1;e.itiraz=100;const d2=rapor(e);assert(raporMetni(d2).includes('kazanç'));
 const o=raporSecenekleri(d2);assert.equal(o.length,3);o[0].fn();
 assert(sarayKisi(S.of.def).biliniyor);assert.equal(S.st.ha,once)`)
});
test('Üç takvim adımında vade ve tek rapor, bekleyen dosyada kayıt tutarlılığı',()=>{
 for(const n of [3,4,12])baslat()(`const e=dosya({sure:6});const zar=[e.zar,e.itiraz];yukle();
 Math.random=()=>.51;ilerle(${n});
 if(${n}<6){assert.equal(bul('ozelRapor').length,0);ilerle(${n})}
 sarayVakti();assert.equal(bul('ozelRapor').length,1);
 const d=bul('ozelRapor')[0].d,m=raporMetni(d);
 yukle();sarayVakti();assert.equal(bul('ozelRapor').length,1);
 assert.equal(raporMetni(d),m);assert.deepEqual([raporBul(d).zar,raporBul(d).itiraz],zar);
 const sec=raporSecenekleri(d)[0];sec.fn();const s=JSON.stringify(S);sec.fn();assert.equal(JSON.stringify(S),s)`)
});
test('Becayişte hafıza kişiyle kalır ve halef eski dosyayı tamamlayamaz',()=>{
 baslat()(`const a=S.of.sadr,b=S.of.aga;hatirla(a,'Sözünü tuttu',13);
 const e=dosya();[S.of.sadr,S.of.aga]=[b,a];sarayVakti();
 assert.equal(sarayKisi(S.of.aga).guven,63);assert.equal(sarayKisi(S.of.sadr).guven,50);
 assert.equal(S.mahfil.dosya.length,0);assert.equal(bul('ozelRapor').length,0);
 S.of.aga=newOff();assert.equal(sarayKisi(S.of.aga).hatira.length,0)`)
});
test('Denetçi ve ek süre tek seçimdir, gizli dosyada yolsuzluk örtülebilir',()=>{
 baslat()(`const e=dosya(),r=e.risk,son=e.bit;
 assert(talimatTakip(e,'denetle'));assert(!talimatTakip(e,'sure'));
 assert.equal(e.risk,Math.max(0,r-15));assert.equal(e.bit,son);
 const x=dosya({k:'def',hedef:'maga'});assert(talimatTakip(x,'sure'));assert.equal(x.bit,son+3);
 x.itiraz=1;Object.assign(sarayKaydet(S.of.def),{tamah:99,servet:0,acik:0});
 const d=rapor(x);assert.equal(x.hazir,'rusvet');
 const sec=raporSecenekleri(d).find(z=>z.l.includes('Sessizlik'));assert(sec);sec.fn();
 assert.equal(sarayKisi(S.of.def).servet,x.maliyet)`)
});
test('Açık soruşturmada kanıt ve tam yetki varsa azil mümkün, naiplikte kapalı',()=>{
 baslat()(`S.of.def.sad=20;sarayKaydet(S.of.def).acik=12000;const e=dosya({yetki:'tam',rapor:'divan'});
 e.itiraz=100;e.zar=1;const d=rapor(e);assert.equal(e.hazir,'delil');
 const sec=()=>raporSecenekleri(d).find(z=>z.l.includes('Görevden'));
 assert(!raporSecenekleri(d).some(z=>z.l.includes('işlem yapmadan')||z.l.includes('Sessizlik')));
 S.naib={v:1};assert(!sec());delete S.naib;sec().fn();
 assert.notEqual(S.of.def.id,e.hedefKim);assert.equal(sarayKisi(S.of.def).guven,50);
 S.q=[];S.year++;sarayVakti();const x=bul('eskiDefter')[0].d;
 assert(SP.eskiDefter.t(x).includes('maiyeti'));
 SP.eskiDefter.o(x)[1].fn();assert.equal(sarayKisi(S.of.def).guven,50)`)
});
test('Eyalet adı yinelense ve sıra değişse bile rapor doğru beye ulaşır',()=>{
 baslat()(`const v=S.prov[1],u=S.prov[0],once=v.w;
 v.n=u.n;const e=dosya({is:'ticaret',hedef:'e1'});
 e.itiraz=100;e.zar=1;S.prov.reverse();const d=rapor(e);
 raporSecenekleri(d)[0].fn();assert.equal(v.w,once+1);
 assert.equal(S.mahfil.iz.length,1);S.q=[];S.year++;sarayVakti();assert(!S.q.length);
 S.year++;sarayVakti();sarayVakti();yukle();assert.equal(bul('eskiDefter').length,1);
 const iz=bul('eskiDefter')[0].d;const sec=SP.eskiDefter.o(iz)[0];sec.fn();
 assert(!S.mahfil.iz.length);const durum=JSON.stringify(S);sec.fn();assert.equal(JSON.stringify(S),durum)`)
});
test('Vezirler kendileri ittifak kurar, güven ve çevre mevcut emirlerin hesabına girer',()=>{
 baslat()(`const k=OFF[S.year%OFF.length][0],a=S.of[k],b=S.of[k==='def'?'aga':'def'];
 const p=sarayKaydet(a),q=sarayKaydet(b);p.hirs=95;q.grup='ilim';p.grup='kalem';bagDegis(a,b,60);
 sarayYili();sarayYili();assert.equal(p.grup,q.grup);
 assert.equal(S.mahfil.gunluk.length,1);
 const e={usul:'serbest'},once=emirOran(k,e);
 hatirla(a,'Korudu',20);cevreDegis(q.grup,15);assert(emirOran(k,e)>once);
 const sec=cevreKararlari(q.grup)[2];assert(!sec.dis);sec.fn();
 assert(cevreKararlari('ocak').every(o=>o.dis));
 for(let i=0;i<20;i++)hatirla(a,'Hatıra '+i,2);
 assert.equal(p.hatira.length,10);assert.equal(p.guven,100)`)
});

test('Her dosyanın özel bir devamı var, vade atlandığında tek kez ele alınır',()=>{
 for(const is of ['hesap','nabiz','sulh','vakif','ticaret']){
  baslat()(`const e=dosya({is:'${is}',hedef:emirEyalet('${is}')?'e0':'mdef'});
  e.itiraz=100;e.zar=1;const d=rapor(e),karar=raporSecenekleri(d)[0];
  karar.fn();S.q=[];S.year+=3;sarayVakti();sarayVakti();
  assert.equal(S.q.length,1);yukle();
  const veri=S.q[0].d,x=izBul(veri),ek=izTeklifi(x);
  assert(ek);assert(SP.eskiDefter.t(veri).includes(ek[0]));
  const sec=SP.eskiDefter.o(veri).at(-1);assert.equal(sec.l,ek[1]);
  const h=S.st.ha;sec.fn();assert(!izBul(veri));
  const sonBakiye=S.st.ha;sec.fn();assert.equal(sonBakiye,S.st.ha);
  if(e.is==='ticaret'||e.is==='vakif')assert(sonBakiye<h)`)
 }
});
test('Görev ve yetki seçenekleri geçerli olasılık üretir, önizleme oyun durumunu değiştirmez',()=>{
 baslat()(`const once=JSON.stringify(S);
 for(const [k] of OFF)for(const is of talimatListe())for(const [hedef] of talimatHedefler(k,is)){
  for(const para of [1,5])for(const sure of [3,12])for(const usul of ['gizli','acik']){
   const d={...talimatTaslak(k),is,hedef,sure,para,usul};
   const a=talimatDurum(d);assert(!a.engel);
   const ilk=Math.round((100-a.risk)*a.sans/100);
   assert(ilk>=0&&a.risk>=0&&100-ilk-a.risk>=0)
  }
 }
 assert.equal(JSON.stringify(S),once)`)
});
test('Serdar ve vazifedeki vezir yeni iş alamaz. Kaybolan eyalet ödül üretmez',()=>{
 baslat()(`const d=talimatTaslak('sadr');S.cephe={kim:S.of.sadr.id};
 assert(!talimatVer(d));delete S.cephe;
 S.emirler={sadr:{kim:S.of.sadr.id}};assert(!talimatVer(d));delete S.emirler;
 const e=dosya({is:'vakif',hedef:'e0'});S.prov.shift();S.year++;
 sarayVakti();assert(!ozelEmir('sadr'));assert(!bul('ozelRapor').length);
 assert(!S.mahfil.iz.length)`)
});

test('Düşük sadakat tek başına delil sayılmaz. İki raporda tek tahsilat yapılır',()=>{
 baslat()(`const t=S.of.def,p=sarayKaydet(t);t.sad=1;p.acik=0;
 const e=dosya(),b=dosya({k:'aga',hedef:'mdef'});
 for(const x of [e,b]){x.itiraz=100;x.zar=1;assert.equal(talimatSonuc(x),'temiz')}
 p.servet=p.acik=35679;
 const d=rapor(e),d2=bul('ozelRapor').find(x=>x.d.no===b.id).d;
 assert.equal(b.hazir,'delil');const eski=raporSecenekleri(d2)[0];
 const once=S.st.ha;raporSecenekleri(d)[0].fn();eski.fn();
 assert.equal(S.st.ha,once+35679);assert.equal(p.servet,0);assert(!acikTahsil(t));
 assert.equal(raporSecenekleri(d2).length,1);raporSecenekleri(d2)[0].fn();assert(!S.mahfil.dosya.length)`)
});
test('Beylerbeyinin bağlarından açılan emir o eyaleti seçili getirir',()=>{
 baslat()(`const v=S.prov[2],e={};beyBaglari(v,v.bey).items[1].go(e);
 assert.equal(e.talimat.hedef,'e2');assert.equal(talimatHedef(e.talimat),v.bey)`)
});
