const {test}=require('node:test');
const {oyun}=require('./oyun.js');

function karargah(){
 const run=oyun();
 run(`function A(o){return o} function pop(){} function closeAll(){}
 newLife(null,{era:'kurulus',sehir:'Bursa'});
 Object.assign(S.p,{phase:'padisah',age:25,itb:70,ch:70,sm:70,akce:1e6,tr:[]});
 Object.assign(S.st,{hz:130,ord:70,don:68,yen:60});
 for(const [k] of OFF)S.of[k].id='test_'+k;
 for(const x of S.nat)x.pw=55;
 function basla(n=0,ayar={}){
  const d={...seferTaslak(n),...ayar},metin=seferBaslat(d);
  assert(S.cephe,metin);return S.cephe
 }
 function kopya(x){return JSON.parse(JSON.stringify(x))}
 function sec(i){
  curEv=S.q[0];assert.equal(curEv.id,'cepheEmri');
  const secenek=SP.cepheEmri.o().map(norm).find(o=>o.l.includes(i));
  assert(secenek,i);assert(!secenek.need||secenek.need(S));
  runC(secenek,{});S.q.shift();curEv=null
 }
 function kontrol(c){
  assert.equal(c.ay,c.kayit.length);
  assert(c.ay<=18);
  assert.equal(mevcutOrdu(c.biz)+c.kayip+c.yarali,c.ilk);
  assert(c.biz.every(v=>Number.isInteger(v)&&v>=0));
  for(const k of ['moral','rakipMoral','ustun','duvar','kaleGida','kesif','yorgun'])
   assert(Number.isFinite(c[k])&&c[k]>=0&&c[k]<=100,k);
  for(const k of ['erzak','topMermi','gemi','rakip','rakipGemi','vakit','kalan'])
   assert(Number.isFinite(c[k])&&c[k]>=0,k)
 }
 `);
 return run
}

test('Plan bütçeyi ve ittifakı onaya kadar korur, sefer yalnızca bir kez başlar',()=>{
 karargah()(`const x=nat(0),d=seferTaslak(0),once=S.st.ha;x.ally=1;
 const plan=seferHesap(d);assert(!plan.engel);
 assert.equal(mevcutOrdu(plan.biz),plan.ilk);
 assert.equal(S.st.ha,once);assert(x.ally);assert(!S.done.sefer);
 assert(seferHesap({...d,top:30,sip:50,yedek:30}).engel);
 assert(seferHesap({...d,bolge:'Bursa'}).engel);
 S.st.ha=plan.masraf-1;seferBaslat(d);assert(!S.cephe);assert(x.ally);
 S.st.ha=once;seferBaslat(d);seferBaslat(d);
 assert(S.done.sefer);assert(!x.ally);assert.equal(S.st.ha,once-plan.masraf);
 S.done={};assert(seferKilit(1));assert.equal(natScr(0).t,'Karargâh')`)
});

test('Naiplik, görevdeki vezir, veliaht ve müttefik desteği hesaba katılır',()=>{
 karargah()(`S.p.age=12;S.naib={v:1};assert(!serdarlar(0).some(a=>a.id==='ben'));
 S.emirler={sadr:{kim:S.of.sadr.id}};assert(seferHesap({...seferTaslak(0),komutan:'sadr'}).engel);
 const ogul=person('e',19,'cocuk');ogul.id='oglum';S.kids=[ogul];nat(2).ally=1;
 const c=basla(0,{komutan:'ogul_oglum',yardim:2});assert(c.muttefik>0);
 nat(2).ally=0;S.ay=3;seferVakti();assert.equal(c.muttefik,0);
 c.ay=3;c.sonuc='zafer';seferBitir(c,'dostluk');assert.equal(ogul.seferTecrube,5)`)
});

test('Görevden alınan serdarın sicili ve başarısı yeni kişiye aktarılmaz',()=>{
 karargah()(`const c=basla(1,{komutan:'aga'});S.of.aga=newOff('Ağa');S.ay=4;seferVakti();
 assert.equal(c.komutan,'vekil');assert.equal(c.komuta,42);
 c.ay=1;c.sonuc='zafer';seferBitir(c,'harac');assert(!S.of.aga.sicil)`)
});

test('Hava, arazi, karşı hamle, mühimmat, moral ve ikmal seçenekleri değiştirir',()=>{
 karargah()(`const c=basla(1,{sip:45,top:10});c.evre='alan';c.arazi='Ova';c.hava=0;
 const acik=cepheGuc(c,'kanat').oran;c.arazi='Geçit';
 assert(cepheGuc(c,'kanat').oran<acik);
 c.arazi='Ova';c.son='kanat';assert.equal(dusmanHamle(c),'Sıkı savunma');
 const once=cepheGuc(c,'merkez').oran;c.moral=12;c.yorgun=90;c.erzak=0;
 assert(cepheGuc(c,'merkez').oran<once*.5);
 c.vakit=4;c.topMermi=0;assert(!cepheEmret(c,'merkez'));
 S.st.ha=0;assert(!cepheEmret(c,'ikmal'));assert.equal(c.ay,0);
 const h=S.st.halk;assert(cepheEmret(c,'yerel'));assert(S.st.halk<h);
 S.st.hz=70;const bakiye=S.st.ha;
 assert(cepheEmret(c,'ikmal'));assert.equal(S.st.ha,bakiye-Math.round(2*c.birim));
 assert.equal(c.topMermi,50);kontrol(c)`)
});

test('Üç takvim aralığında cephe kuyruğu tekilleşir, ay ve bekleyen olaylar korunur',()=>{
 for(const adim of [3,4,12]){
  karargah()(`const c=basla(0);ilerle(${adim});seferVakti();
   assert.equal(S.q.filter(o=>o.id==='cepheEmri').length,1);
   assert.equal(c.vakit,${adim});const sira=S.q.slice(1);
   sec('Menzil yolundan');assert.equal(c.ay+c.vakit,${adim});
   if(!c.sonuc&&c.vakit)sec('Serdara bırak');
   if(c.sonuc)sec(SP.cepheEmri.o()[0].l);else assert.equal(c.ay,${adim});
   assert.deepEqual(S.q,sira);kontrol(c)`)
 }
});

test('Emir ekranı ve kaydı yeniden açmak hava veya kayıp zarlarını değiştirmez',()=>{
 karargah()(`const c=basla(1);S.ay=4;seferVakti();save();
 const ozet=JSON.stringify(c);
 for(let i=0;i<5;i++){SP.cepheEmri.t();SP.cepheEmri.o();cepheGuc(c,'siper')}
 assert.equal(JSON.stringify(c),ozet);
 sec('Serdara bırak');const sonuc=JSON.stringify(c);
 S=loadSave();hazineBagla();sec('Serdara bırak');assert.equal(JSON.stringify(S.cephe),sonuc)`)
});

test('Aynı koşullarda serdar ayları takvim aralığından bağımsız işler',()=>{
 karargah()(`const ilk=basla(0);const kopyala=()=>kopya(ilk);
 const sonuc=[3,4,12].map(n=>{
  S.st.hz=100;S.cephe=kopyala();const c=S.cephe;
  for(let i=0;i<12&&!c.sonuc;i+=n){c.vakit=n;S.q=[{id:'cepheEmri'}];sec('Serdara bırak')}
  return JSON.stringify(c.kayit)
 });
 assert.equal(new Set(sonuc).size,1)`)
});

test('Seçilen eyalet, yerel idare, tek seferlik barış, ateşkes ve gaziler',()=>{
 karargah()(`const c=basla(0,{bolge:'İstanbul'}),x=nat(0);c.vakit=1;cepheEmret(c,'yuruyus');
 c.sonuc='zafer';assert(seferBitir(c,'imtiyaz'));assert(!seferBitir(c,'ilhak'));
 assert.equal(S.f.zafer,1);assert.equal(S.f.fetih,1);assert(S.istanbul);
 assert(!x.p.includes('İstanbul'));assert.equal(S.prov.at(-1).n,'İstanbul');assert.equal(S.prov.at(-1).u,24);
 S.done={};assert.equal(sulhAy(x),12);assert(seferKilit(0));S.year++;assert(!seferKilit(0));
 const ops=gazilerSatir(c)[0].go().items;ops[2].fn();const once=S.st.ha;ops[0].fn();assert.equal(S.st.ha,once);
 assert(c.gaziler);assert(!S.cephe);assert.equal(S.seferler.length,1)`)
});

test('Tahkimat savunma üstünlüğü verir, bozgun yalnız tehdit altındaki eyaleti etkiler',()=>{
 karargah()(`const x=nat(1);x.kale=1;const once=S.prov.map(v=>v.n);seferBaskin(1,'aga');
 const c=S.cephe;assert.equal(c.ustun,63);assert.equal(c.masraf,0);assert.equal(c.evre,'alan');
 c.sonuc='bozgun';seferBitir(c,'don');assert(x.p.includes(c.yer));
 assert.deepEqual(S.prov.map(v=>v.n),once.filter(n=>n!==c.yer))`)
});

test('En çok 18 takvim ayı, çıkmaz ve ricat için kaynak gerekmiyor',()=>{
 karargah()(`const c=basla(1);S.st.ha=-1;
 S.year++;seferVakti();assert.equal(c.vakit,12);
 while(c.vakit){assert(cepheEmret(c,c.erzak<20?'yerel':'kamp'));kontrol(c)}
 S.q.shift();S.year++;seferVakti();assert.equal(c.vakit,6);
 while(!c.sonuc){assert(cepheEmret(c,c.erzak<20?'yerel':'kamp'));kontrol(c)}
 assert.equal(c.ay,18);assert.equal(c.sonuc,'cikmaz');
 assert(!barisSecenek(c).some(x=>x.id==='fidye'));assert(seferBitir(c,'don'));
 assert.equal(S.f.zafer,0);assert.equal(S.f.yenilgi,0)`)
});

test('Şehzade talimi tahta çıkınca komuta becerisine yansır',()=>{
 karargah()(`const puan=serdarlar(0)[0].beceri;S.p.phase='sancak';
 sancakTalim().go().items[2].fn();assert.equal(S.p.komuta,3);
 S.p.phase='padisah';assert.equal(serdarlar(0)[0].beceri,puan+3)`)
});

test('Farklı tohumlarda hiçbir asker kaybolmaz, kara ve deniz seferleri sonlanır',()=>{
 karargah()(`for(const n of [0,1]){
  const zaferler=[];
  for(const guc of [30,60,90]){
   let zafer=0;
   for(let i=1;i<=80;i++){
    S.done={};S.cephe=null;S.st.hz=90;S.st.ord=guc;S.st.don=guc;nat(n).pw=60;
    const c=basla(n,{hedef:i%2?'fetih':'akin',boy:i%4,yol:i%3,yuk:i%3});
    c.tohum=i*13247;c.hava=i%5;c.vakit=18;
    for(let j=0;j<18&&!c.sonuc;j++){
     const k=serdarEmri(c,S.st.ha);
     assert(cepheEmret(c,k,true));kontrol(c)
    }
    assert(c.sonuc);if(c.sonuc==='zafer')zafer++
   }
   zaferler.push(zafer)
  }
  assert(zaferler[0]<zaferler[1]&&zaferler[1]<zaferler[2],zaferler.join('/'))
 }`)
});

test('Teçhizat yalnızca uygun cephede ve bir kez kullanılır',()=>{
 karargah()(`const k='mal_portolan';satinAl(itm(k));
 assert(!seferEsya(1).includes(k));assert(seferEsya(0).includes(k));
 const d={...seferTaslak(0),esya:k};seferHesap(d);assert.equal(esD(k).dur,100);
 const c=basla(0,d);assert.equal(c.kesif,SEFER_YOL[d.yol][3]+24);
 assert.equal(esD(k).dur,98);assert(!esyaKullan(itm(k)));assert(!seferEsya(0).includes(k));
 assert.equal(atlasRows(1)[0].go().t,'Karargâh');
 assert(ferYeter(fer('tehditF'),{n:0}));assert(!ferYeter(fer('ahidname'),{n:1}));
 for(let i=0;i<8;i++)assert.notEqual(tok('n'),c.n)`)
});

test('Naip sefer teklifini hazırlığa yollar. Hazine ve orduya kendiliğinden dokunmaz',()=>{
 karargah()(`const para=S.st.ha;NT[0].y.fn({n:0});
 assert.equal(S.seferTeklif,0);assert.equal(S.st.ha,para);assert(!S.cephe);assert.equal(S.q.length,0);
 basla(1);assert.equal(S.seferTeklif,undefined);NT[0].y.fn({n:0});assert.equal(S.seferTeklif,undefined)`)
});

test('Savaşın sonunda bütçe değişse de açılıştaki akçe ölçeği korunur',()=>{
 karargah()(`const c=basla(1,{hedef:'akin'}),para=S.st.ha;
 S.prov[0].w+=10;c.sonuc='zafer';c.ay=4;seferBitir(c,'tazminat');
 assert.equal(S.st.ha-para,Math.round(c.birim*16));
 assert.equal(c.net,S.st.ha-para-c.masraf);
 assert.equal(S.f.fetih,0);assert(!barisSecenek(c).some(x=>x.id==='ilhak'))`)
});

test('Eski kayıtların sonuç ekranı tekrar açıldığında zafer ve fark korunur',()=>{
 karargah()(`const d={n:0,m:0,lead:'p',win:false,diff:-23};
 Math.random=()=>.99;SP.savas3.t(d);assert.equal(d.win,false);assert.equal(d.diff,-23)`)
});

test('Kanada yığınak diğer kolları zayıflatır, rakip son aya cevap verir',()=>{
 karargah()(`const c=basla(1);c.evre='alan';c.arazi='Nehir';c.vakit=5;c.hava=0;c.tohum=41;
 const ilk=kopya(c);const agir=hatPlani({...c,eksen:2},'kanat');
 assert.deepEqual(hatDagilim(2),[.25,.25,.5]);
 assert(agir.agirlik[2]>agir.agirlik[0]);assert.equal(agir.rakip,-1);
 assert.deepEqual(kopya(c),ilk);
 const dengeli=kopya(c);cepheAy(dengeli,'kanat');
 c.eksen=2;cepheEmret(c,'kanat',true);
 assert(c.hatlar[2]>dengeli.hatlar[2]);
 assert(c.hatlar[0]<dengeli.hatlar[0]);
 assert.equal(rakipEkseni(c),2);
 const ay=c.kayit[0].hatlar.slice();
 c.eksen=1;cepheEmret(c,'merkez',true);
 assert.deepEqual(c.kayit[0].hatlar,ay);
 assert.equal(c.kayit[1].rakipEksen,2);kontrol(c)`)
});

test('İhtiyat bir kez sevk edilir, gözcü ve koruma farklı bedeller taşır',()=>{
 karargah()(`const c=basla(1);c.evre='alan';c.vakit=5;c.kesif=48;
 const guc=cepheGuc(c,'merkez').oran,ilk=c.biz[3];
 c.gorev='gozcu';assert(cepheGuc(c,'merkez').oran<guc);
 cepheEmret(c,'siper',true);assert.equal(c.kesif,66);
 const yedek=c.biz[3];c.gorev='yedek';cepheEmret(c,'merkez');
 assert.equal(c.gorev,'saf');assert(c.biz[3]<=ilk/2);
 assert.equal(c.kayit[1].yedek,Math.ceil(yedek/2));
 assert.equal(c.kayit[2]?.yedek||0,0);kontrol(c)`)
});

test('Kervan ay harcamadan yola çıkar, kayıt ve teslimatta çift ödeme olmaz',()=>{
 karargah()(`const c=basla(0);c.km=900;c.vakit=5;c.erzak=56;c.topMermi=30;
 S.q=[{id:'cepheEmri'},{id:'sonraki'}];
 const para=S.st.ha,bedel=kervanPlan(c).bedel;
 sec('Menzilden kervan');assert.equal(c.ay,0);assert.equal(c.vakit,5);
 assert.deepEqual(S.q.map(o=>o.id),['cepheEmri','sonraki']);
 assert(!kervanSevk(c));assert.equal(S.st.ha,para-bedel);
 assert.equal(c.kervan.kalan,3);
 c.gorev='koru';c.kesif=100;
 cepheEmret(c,'kamp');save();const kayit=kopya(c);
 cepheEmret(c,'kamp');cepheEmret(c,'kamp');
 assert.equal(c.topMermi,66);assert(!c.kervan);
 S=loadSave();hazineBagla();assert.deepEqual(S.cephe,kayit);
 cepheEmret(S.cephe,'kamp');cepheEmret(S.cephe,'kamp');
 assert.deepEqual(S.cephe,kopya(c));assert.equal(S.st.ha,para-bedel);
 S.st.ha=0;assert(!kervanSevk(S.cephe));kontrol(c)`)
});

test('Baskın yalnız yoldaki yükü azaltır, muhafız riski düşürür',()=>{
 karargah()(`const c=basla(0);c.km=1200;c.vakit=4;c.yol=0;c.hava=3;c.kesif=0;
 c.tohum=1;assert(kervanSevk(c));const guvenli=kopya(c);
 guvenli.gorev='koru';assert(kervanPlan(guvenli).risk<kervanPlan(c).risk);
 const gida=c.erzak;
 assert(kervanAy(c).includes('baskın'));kervanAy(guvenli);
 assert(c.kervan.erzak<guvenli.kervan.erzak);
 assert(c.kervan.mermi<guvenli.kervan.mermi);
 assert.equal(c.erzak,gida);assert.equal(c.kervan.kalan,2)`)
});

test('Kuşatmanın dördüncü ayında tecrit yardım kolunu durdurur, takviye kayıp sayılmaz',()=>{
 karargah()(`const c=basla(0);c.evre='sur';c.vakit=8;c.yorgun=0;
 const acik=kopya(c);
 cepheEmret(c,'yolkes');cepheEmret(c,'abluka',true);
 assert.equal(c.tecrit,100);assert(emirEngel(c,'yolkes',1e8));
 cepheEmret(c,'kamp');cepheEmret(c,'kamp');
 assert(c.yardimGeldi);assert(!c.takviye);assert(c.kayit[3].not.includes('geri döndü'));
 S.cephe=acik;for(let i=0;i<5;i++)cepheEmret(acik,'kamp');
 assert.equal(acik.rakip,acik.ilkRakip+acik.takviye);
 assert(acik.takviye>0);assert(acik.kayit.every(z=>z.rakip===0));kontrol(acik)`)
});

test('Deniz aşamasındaki üstünlük yeni meydanın hatlarına aktarılmaz',()=>{
 karargah()(`const c=basla(0);c.evre='deniz';c.vakit=4;c.eksen=2;
 c.rakipGemi=1;c.hatlar=[75,85,65];c.rakip=Math.round(c.ilkRakip*.59);
 assert(cepheEmret(c,'salvo'));assert.equal(c.evre,'alan');
 assert.equal(c.meydanIlk,c.rakip);assert.equal(c.eksen,-1);
 assert.deepEqual(c.hatlar,[50,50,50]);assert.equal(c.ay,1);
 cepheEmret(c,'kamp');assert.equal(c.evre,'alan');kontrol(c)`)
});

test('Önceki sürümün devam eden seferi yeni alanlar olmadan oynanır',()=>{
 karargah()(`const c=basla(1);c.vakit=3;c.evre='alan';
 delete c.hatlar;delete c.eksen;delete c.gorev;
 assert(SP.cepheEmri.t().includes('Dengeli'));
 assert(cepheEmret(c,'merkez',true));assert.equal(c.hatlar.length,3);
 assert.equal(c.kayit[0].gorev,'saf');kontrol(c)`)
});

test('520 karma seferde aylık kuvvet, masraf, kervan ve hat kayıtları tutarlıdır',()=>{
 karargah()(`for(let i=0;i<520;i++){
  S.cephe=null;S.done={};S.st.hz=130;S.st.ord=35+i%63;S.st.don=48+i%48;
  S.st.yen=55;S.p.itb=67;S.st.halk=70;
  const n=i%2;nat(n).pw=28+i%61;
  const butce=S.st.ha;
  const c=basla(n,{boy:i%4,yol:i%3,yuk:(i+1)%3,top:5+(i%5)*5,yedek:5+(i%4)*5});
  c.tohum=23913*(i+1);c.vakit=18;c.hava=i%5;
  for(let j=0;j<18&&!c.sonuc;j++){
   const once=mevcutOrdu(c.biz),rakip=c.rakip,takviye=c.takviye||0;
   if((i+j)%3===0)kervanSevk(c);
   if(hatSavasi(c))c.eksen=(i+j)%4-1;
   c.gorev=c.kervan&&j%2?'koru':hatSavasi(c)&&j%3===0?'yedek':c.kesif<60?'gozcu':'saf';
   const uygun=EVRE_EMIR[c.evre].filter(k=>!emirEngel(c,k,S.st.ha));
   const k=c.erzak<22||!uygun.length?'ikmal':uygun[(i+j)%uygun.length];
   assert(cepheEmret(c,k,true));kontrol(c);
   const satir=c.kayit.at(-1);
   assert.equal(once+satir.donen-satir.biz,mevcutOrdu(c.biz));
   assert.equal(rakip+(c.takviye||0)-takviye-satir.rakip,c.rakip);
   assert.equal(butce-S.st.ha,c.masraf);
   assert(c.topMermi<=120&&c.erzak<=165);
   assert(!c.kervan||c.kervan.kalan>0);
   assert(c.hatlar.every(h=>Number.isInteger(h)&&h>=0&&h<=100))
  }
  assert(c.sonuc)
 }`)
});
