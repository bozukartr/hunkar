/* esya.js — sahip olunan eşyalarla yaşamak: binmek, kuşanmak, giymek, çalmak, okumak, beslemek, oturmak, ad koymak,
 rehin bırakmak, hil'at olarak giydirmek, vakfetmek. Her eşyanın yaşı, bağlılığı ve durumu vardır (S.esya). */
const ESYA_AD={Atlar:['Rüzgâr','Yıldırım','Karayel','Kır Bulut','Doru','Sisli','Bozok','Şimşek','Ceylan','Kızılca','Tufan','Akbaş'],
 Hayvanlar:['Pamuk','Tarçın','Karabaş','Mestan','Duman','Zümrüt','Gülbahar','Sırma','Kaplan','Boncuk'],
 Köşkler:['Ferahfeza','Neşatâbâd','Hümâyunâbâd','Gülşen','Şevkâbâd','Hayrâbâd','Cennetâbâd','Feyzâbâd']};
const OMUR={kisrak:24,at:24,kohlan:22,yetis:26,tay:30,sahin:12,kedi:16,aslan:15};
const AT_GUC={kisrak:2,at:4,kohlan:6,yetis:5},SILAH_GUC={sam:4,hancer:2,yay:2};
const itm=k=>ITEMS.find(i=>i.k===k)||S?.konutlar?.[k];
const silahGucu=k=>SILAH_GUC[k]||itm(k)?.guc||1;
const takimBul=i=>TAKIMLAR.find(([a,b])=>a===i.k||b===i.k);
function takimEsi(i){
 const t=takimBul(i);
 return t&&itm(i.k===t[0]?t[1]:t[0])
}
function takimSatirlari(i){
 const es=takimEsi(i);
 if(!es)return [];
 const baslik={sec:'Birlikte kullan'};
 if(!S.own.includes(es.k)){
  const neden=S.rehin?.[es.k]?'Rehinde':!satisAcik(es)?es.y0+' yılında açılır':'';
  return [baslik,{t:es.t,s:neden||'İkinci parçayı çarşıda incele',ic:malIkon(es.c),dis:!!neden,go:()=>urunScr(es)}]
 }
 const engel=()=>{
  for(const x of [i,es]){
   if(!S.own.includes(x.k))return x.t+' sandıkta yok';
   if(!esD(x.k).dur)return x.t+' onarım bekliyor';
   if(S.done['kullan_'+x.k])return x.t+' bu yıl kullanıldı'
  }
  return ''
 };
 const neden=engel();
 return [baslik,{t:es.t,s:neden||'İki eşyanın da yıllık kullanım hakkını harcar.',ic:malIkon(es.c)},
  ...takimBul(i).slice(2).map(([t,f,r])=>({t,s:fxOzet(f),dis:!!neden,fn:()=>{
   if(engel())return;
   kullanimiKaydet(i);kullanimiKaydet(es);FX(f);return r
  }}))]
}
function kullanimiKaydet(i){
 S.done['kullan_'+i.k]=1;
 if(i.tek)esCikar(i.k);
 else{const d=esD(i.k);d.dur=Math.max(0,d.dur-2)}
}
function esyaKullan(i){
 if(!S.own.includes(i.k)||S.done['kullan_'+i.k]||(!i.tek&&!esD(i.k).dur))return;
 FX(i.use);kullanimiKaydet(i);
 return i.sonuc;
}
function esD(k){S.esya=S.esya||{};if(!S.esya[k]){const c=(itm(k)||{}).c;S.esya[k]={yas:k==='tay'?0:c==='Atlar'?R(3,6):c==='Hayvanlar'?R(0,2):0,bag:k==='yetis'?70:20,dur:100}}return S.esya[k]}
const esAd=k=>{const i=itm(k),d=esD(k);return d.ad?`${d.ad} · ${i.t}`:i.t};
const S_DON=()=>S.don||(S.don={});
function donGuc(){const d=S_DON();let g=0;if(d.at&&S.own.includes(d.at))g+=(AT_GUC[d.at]||0)+Math.round(esD(d.at).bag/30);if(d.silah&&S.own.includes(d.silah))g+=silahGucu(d.silah);return g}
function esCikar(k){S.own=S.own.filter(x=>x!==k);const d=S_DON();['at','silah','giyim'].forEach(s=>{if(d[s]===k)d[s]=null});if(S.ikamet===k)S.ikamet=null;if(S.esya)delete S.esya[k];if(S.kira)delete S.kira[k];if(S.konutlar)delete S.konutlar[k]}
function adKoyScr(k){const i=itm(k),d=esD(k),L=ESYA_AD[i.c]||ESYA_AD.Hayvanlar;return{t:'Ad koy',note:`${i.t} için bir ad seç.`,items:shuffle(L.slice()).slice(0,6).map(n=>({t:n,fn:()=>{d.ad=n;d.bag=cl(d.bag+5);pop();return`${i.t} artık "${n}" diye anılıyor.`}}))}}
function hilatScr(k){const i=itm(k),kisi=PEOPLE().filter(x=>x&&x.alive&&!x.gone&&x.age>=14&&x!==S.p);
 return{t:'Kime giydirilsin?',items:[...(isSultan()?[{sec:'Vezirler'},...OFF.map(([o,t])=>({t:S.of[o].name,s:t,fn:()=>{S.of[o].sad=cl(S.of[o].sad+(k==='kurk'?18:10));esCikar(k);pop();pop();FX('itb+1');DL.push([S.of[o].name,'+']);return`${S.of[o].name}'ya ${i.t.toLowerCase()} hil'at olarak giydirildi.`}}))]:[]),
  {sec:'Yakınların'},...kisi.map(x=>({t:x.name,s:x.role||'',fn:()=>{x.rel=cl(x.rel+(k==='kurk'?20:12));esCikar(k);pop();pop();DL.push([x.name,'+']);return`${x.name}'e ${i.t.toLowerCase()} giydirdin.`}}))]}}
function esyaScr(k){return()=>{const i=itm(k),d=esD(k),c=i.c,p=S.p,dn=S_DON(),key=a=>'es'+k+a,it=[];
 const ozel=[];if(dn.at===k)ozel.push('seferde bindiğin at');if(dn.silah===k)ozel.push('kuşandığın silah');if(dn.giyim===k)ozel.push('giydiğin');if(S.ikamet===k)ozel.push('ikametgâhın');if(S.kira&&S.kira[k])ozel.push('kirada');
 const durum=c==='Atlar'||c==='Hayvanlar'?`${d.yas} yaşında · bağlılık ${d.bag}`:`durum ${d.dur}`;
 it.push({sec:'Kullan'});
 if(i.use)it.push(A({k:'kullan_'+k,t:i.action,dis:!i.tek&&!d.dur,s:!i.tek&&!d.dur?'Onarım gerekli':fxOzet(i.use)+(i.tek?' · Tüketilir':''),ic:malIkon(c),icc:malRenk(c),fn:()=>{
  const mesaj=esyaKullan(i);if(mesaj&&i.tek)pop();return mesaj
 }}));
 if(c==='Atlar'){
  if(k==='tay')it.push(A({k:key('eg'),t:'Tayı eğit',s:'Üç yaşında binilecek ata dönüşür',ic:'heart',icc:'var(--tur)',fn:()=>{d.bag=cl(d.bag+10);FX('hap+3');return`${esAd(k)} ile çayırda koştun; sana alışıyor.`}}));
  else{
   it.push(A({k:key('bin'),t:'Ata bin, kırlarda dolaş',ic:'compass',icc:'var(--tur)',fn:()=>{d.bag=cl(d.bag+6);FX('hap+3 hp+2');return`${esAd(k)} ile ${pick(['Kâğıthane çayırlarında','Edirne kırlarında','dere boyunca','sabah sisinde'])} dörtnala koştun.`}}));
   it.push(A({k:key('yr'),t:'At yarışına sok',s:'Kazanırsan ödül ve şöhret',ic:'star',icc:'var(--gold)',dis:p.age<10,fn:()=>{const q=(AT_GUC[k]||3)/6;if(chance(.25+q*.35+d.bag/300)){const a=kA(R(2,6)*(1+q));p.akce+=a;DL.push(['Kese','+'+fA(a,1)]);FX('itb+2 ch+1');d.bag=cl(d.bag+4);return`${esAd(k)} yarışı açık farkla kazandı! Ödül ${fA(a)}.`}FX('hap-2');if(chance(.15)){d.dur=Math.max(0,d.dur-20);return`${esAd(k)} yarışta sakatlandı.`}return`${esAd(k)} yarışı ancak üçüncü bitirebildi.`}}));
   if(dn.at!==k)it.push({t:'Seferde bu ata bin',s:`Bizzat komutada güç +${(AT_GUC[k]||3)+Math.round(d.bag/30)}`,ic:'sword',icc:'var(--red)',fn:()=>{dn.at=k;return`Seferlerde artık ${esAd(k)} ile çıkacaksın.`}});
   if(['at','kohlan','yetis'].includes(k)&&S.own.includes('kisrak')&&!S.own.includes('tay'))it.push(A({k:key('dm'),t:'Damızlık yap',s:'Rumeli kısrağınla',ic:'heart',icc:'var(--gold)',fn:()=>{if(chance(.6)){S.own.push('tay');esD('tay');FX('hap+5');return'Ahırında sağlıklı bir tay doğdu!'}return'Bu yıl tay olmadı.'}}));
  }
 }
 if(c==='Silahlar'){
  if(dn.silah!==k)it.push({t:'Kuşan',s:`Bizzat komutada güç +${silahGucu(k)}`,ic:'sword',icc:'var(--red)',fn:()=>{dn.silah=k;FX('ch+1');return`${i.t} artık belinde.`}});
  if(!i.use)it.push(A({k:key('tl'),t:'Talim yap',s:k==='yay'?'Okçuluk':'Kılıç',ic:k==='yay'?'bow':'sword',icc:'var(--cob)',dis:p.age<8,fn:()=>{FX(k==='yay'?`hu.ok+${R(2,4)}`:`hu.kilic+${R(2,4)}`);d.dur=Math.max(0,d.dur-5);return`${i.t} ile ${k==='yay'?'Okmeydanı\'nda nişan attın':'ustanla kılıç talimi yaptın'}.`}}));
  if(!i.use&&d.dur<75)it.push({t:k==='yay'?'Kirişini yenilet':'Bilettir, kınını yenilet',s:fK(.3),ic:'gift',icc:'var(--mute)',dis:p.akce<kA(.3),fn:()=>{S.p.akce-=kA(.3);DL.push(['Kese','−'+fA(kA(.3),1)]);d.dur=100;return`${i.t} usta elinden yeni gibi çıktı.`}});
 }
 if(c==='Giyim'){
  if(i.use&&dn.giyim!==k)it.push({t:'Giy',ic:'coat',fn:()=>{dn.giyim=k;return i.t+' giydin.'}});
  if(!i.use)it.push(A({k:key('bay'),t:'Bayram alayında giy',s:'Herkesin gözü üstünde',ic:'star',icc:'var(--gold)',fn:()=>{dn.giyim=k;FX(k==='sorguc'?'itb+4 ch+2':'itb+2 ch+1');d.dur=Math.max(0,d.dur-6);return`Bayram alayında ${i.t.toLowerCase()} ile göz kamaştırdın.`}}));
  if(k!=='sorguc'&&p.age>=14)it.push({t:'Hil\'at olarak giydir',s:'Eşya senden çıkar · sadakat ve yakınlık',ic:'gift',icc:'var(--tur)',go:()=>hilatScr(k)});
 }
 if(c==='Mücevher'){
  if(!i.use)it.push(A({k:key('tk'),t:k==='tespih'?'Tespihle zikret':'Tak, meclise çık',ic:k==='tespih'?'book':'star',icc:'var(--gold)',fn:()=>{FX(k==='tespih'?'hap+3 ulm+1':'itb+1 hap+2');return k==='tespih'?'Kehribar taneleri parmaklarında, gönlün ferahladı.':`${i.t} meclisteki herkesin gözünü aldı.`}}));
  if(i.p>=5)it.push({t:'Rehin bırak',s:`${fA(kA(i.p*.6))} alırsın · üç yıl içinde %20 fazlasıyla geri alabilirsin`,ic:'coins',icc:'var(--gold)',fn:()=>{const a=kA(i.p*.6);(S.rehin=S.rehin||{})[k]={a:Math.round(a*1.2),y:S.year+3,ay:gecenAy()};esCikar(k);p.akce+=a;DL.push(['Kese','+'+fA(a,1)]);pop();return`${i.t} bir sarrafa rehin bırakıldı; ${fA(a)} aldın.`}});
 }
 if(c==='Musiki'){
  if(!i.use)it.push(A({k:key('cal'),t:k==='ney'?'Ney üfle':'Ud çal',ic:'lyre',icc:'var(--tur)',fn:()=>{FX(`hu.musiki+${R(2,3)} hap+3`);return k==='ney'?'Neyin iniltisi gecenin sessizliğine karıştı.':'Uşşak makamında bir peşrev çaldın.'}}));
  if(p.hu.musiki>=40)it.push(A({k:key('mc'),t:'Meclis kur, sen çal',s:'Musiki hünerin konuşur',ic:'lyre',icc:'var(--gold)',fn:()=>{if(chance(prob('hu.musiki'))){FX('itb+2 ch+2 hap+3');return'Meclistekiler nefeslerini tutup dinledi; alkışlar sabaha kadar sürdü.'}FX('hap-1');return'Bir telin koptu, fasıl yarıda kaldı.'}}));
 }
 if(c==='Kitaplar'){
  if(!i.use)it.push(A({k:key('ok'),t:'Oku',ic:'book',icc:'var(--cob)',dis:p.age<6,fn:()=>{FX(k==='kutuphane'?'sm+3':k==='divan'?'hu.siir+2 sm+1':'hu.hat+2 sm+1');return k==='kutuphane'?`Kütüphanende ${pick(['bir Acem tarihine','Kâtip Çelebi\'nin bir eserine','bir Arap coğrafyacısının kitabına','Firdevsî\'nin Şehnâmesi\'ne'])} daldın.`:`${i.t} sayfalarında saatlerce kayboldun.`}}));
  if(p.age>=14)it.push(A({k:key('is'),t:'İstinsah ettir',s:'Hattatlara çoğalttır · ulema memnun',ic:'pen',icc:'var(--mute)',dis:p.akce<kA(1),fn:()=>{FX('akce-1 itb+1 ulm+1');return`${i.t} hattatlara istinsah ettirildi.`}}));
 }
 if(c==='Hayvanlar'){
  if(k==='sahin')it.push(A({k:key('uc'),t:'Avda uçur',ic:'bow',icc:'var(--tur)',dis:p.age<12,fn:()=>{S.f.av++;d.bag=cl(d.bag+6);FX('hap+4 hp+1');return`${esAd(k)} gökten bir turnaya süzüldü.`}}));
  if(k==='kedi')it.push(A({k:key('sv'),t:'Sev, oyna',ic:'heart',icc:'var(--tur)',fn:()=>{d.bag=cl(d.bag+8);FX('hap+3');return`${esAd(k)} kucağında mırlayarak uyudu.`}}));
  if(k==='aslan'){
   it.push(A({k:key('gz'),t:'Divanda yanında gezdir',s:'Herkes korkar · biraz tehlikeli',ic:'crown',icc:'var(--gold)',fn:()=>{if(chance(.06-d.bag/2000)){FX('hp-10');return`${esAd(k)} bir anda kükreyip sana pençe attı!`}FX('itb+3 ch+2');return`${esAd(k)} yanında yürürken vezirler nefeslerini tuttu.`}}));
   if(isSultan())it.push(A({k:key('el'),t:'Yabancı elçilere göster',s:'Bir devletle ilişki iyileşir',ic:'flag',icc:'var(--tur)',fn:()=>{const n=R(0,S.nat.length-1);FX('nrel+8 itb+2',{n});return`${nat(n).n} elçisi aslanı görünce hayranlığını gizleyemedi.`}}));
   it.push(A({k:key('tb'),t:'Besle, terbiye et',s:'Bağlılık artar, tehlike azalır',ic:'heart',icc:'var(--tur)',fn:()=>{d.bag=cl(d.bag+10);return`${esAd(k)} artık seni görünce kuyruğunu sallıyor.`}}));
  }
 }
 if(konutMu(i)){
  if(S.ikamet!==k&&!S.kira?.[k])it.push({t:'İkametgâhın yap',s:'Her yıl '+fxOzet(ikametEtki(i)),ic:'palace',icc:'var(--gold)',dis:!d.dur,fn:()=>{S.ikamet=k;return 'Yeni ikametgâhın '+esAd(k)+'.'}});

  if(i.plan){
   it.push({t:'Mimar defteri',ic:'scroll',s:i.teslim+' yılında tamamlandı',go:()=>({t:'Yapı kaydı',hero:mimarOzet(i.plan)+planDoku(i.plan),note:tamAkce(i.odenen+(i.ekUcret||0))+' · '+i.bas+'–'+i.teslim})});
   for(const b of i.plan.ek){
    const [ad,,,eylem,etki]=BOLUMLER[b];
    const kilit=S.ikamet!==k?'Önce buraya taşın':d.dur<=0?'Onarım gerekli':'';
    it.push(A({k:key('bolum_'+b),t:eylem,s:ad+' · '+(kilit||fxOzet(etki)),dis:!!kilit,ic:'palace',fn:()=>{
     FX(etki);return esAd(k)+' · '+ad+' kullanıldı.'
    }}));
   }
  }
  it.push(A({k:key('ck'),t:'Birkaç hafta dinlen',ic:'sun',icc:'var(--tur)',dis:!!(S.kira&&S.kira[k]),fn:()=>{FX('hap+5 hp+3');return`${esAd(k)}'ta ${pick(['havuz başında','çınarların gölgesinde','fıskiyelerin sesiyle'])} günler geçirdin.`}}));
  it.push(A({k:key('zf'),t:'Ziyafet ver',s:'Bütün yakınların davetli · '+fK(4),ic:'gift',icc:'var(--gold)',dis:p.akce<kA(4)||!!(S.kira&&S.kira[k]),fn:()=>{FX('akce-4 itb+2 hap+3');PEOPLE().forEach(x=>{if(x&&x.alive&&!x.gone&&x!==S.p)x.rel=cl(x.rel+3)});if(isSultan())OFF.forEach(([o])=>S.of[o].sad=cl(S.of[o].sad+3));return`${esAd(k)}'ta verdiğin ziyafet günlerce konuşuldu.`}}));
  it.push({t:S.kira&&S.kira[k]?'Kiracıyı çıkar':'Kiraya ver',s:S.kira&&S.kira[k]?'Yeniden kullanabilirsin':`Her yıl yaklaşık ${fA(kiraBedeli(i),1)}`,ic:'coins',icc:'var(--gold)',fn:()=>{S.kira=S.kira||{};S.kira[k]=!S.kira[k];if(S.kira[k]&&S.ikamet===k)S.ikamet=null;return S.kira[k]?`${esAd(k)} kiraya verildi.`:`${esAd(k)} yeniden senin.`}});
  if(d.dur<80)it.push({t:'Onar ve genişlet',s:fK(i.p*.1),ic:'palace',icc:'var(--mute)',dis:p.akce<kA(i.p*.1),fn:()=>{const a=kA(i.p*.1);S.p.akce-=a;DL.push(['Kese','−'+fA(a,1)]);d.dur=100;return`${esAd(k)} onarıldı; yeni bir sofa eklendi.`}});
 }
 if(i.use&&!i.tek&&d.dur<80){
  const a=kA(i.p*.1);
  it.push({t:'Ustaya onart',s:tamAkce(a),dis:p.akce<a,ic:'tune',fn:()=>{p.akce-=a;d.dur=100;DL.push(['Kese','−'+fA(a,1)]);return i.t+' onarıldı.'}});
 }
 it.push(...takimSatirlari(i),{sec:'Diğer'});
 if(ESYA_AD[c]||c==='Atlar')it.push({t:d.ad?'Adını değiştir':'Ad koy',s:d.ad||'',ic:'pen',icc:'var(--mute)',go:()=>adKoyScr(k)});
 if(!['Hayvanlar'].includes(c)&&k!=='tay')it.push({t:'Vakfet',s:'Bir camiye ya da medreseye bağışla · itibar',ic:'palace',icc:'var(--tur)',fn:()=>{esCikar(k);FX(`itb+${Math.min(6,2+Math.round(i.p/40))} ulm+2 hap+1`);pop();return`${i.t} vakfedildi.`}});
 if(!itm(k).gizli||k==='yetis')it.push({t:'Sat',e:fA(kA(i.p/2),1),ic:'coins',icc:'var(--mute)',fn:()=>{esCikar(k);S.p.akce+=kA(i.p/2);FX('hap-1');DL.push(['Kese','+'+fA(kA(i.p/2),1)]);pop();return`${i.t} satıldı.`}});
 return{t:konutMu(i)?'Konut':i.use?i.c:esAd(k),
  hero:i.use?`<div class="mal-kart">${motif(malIkon(i.c))}<small>${i.tek?'Tek kullanımlık':'Sandık · '+esc(i.c)}</small><h3>${esc(esAd(k))}</h3>
   ${i.tek?'':`<p>Durum %${d.dur} ${ozel.join(' · ')}</p><progress max="100" value="${d.dur}" aria-label="Eşya durumu"></progress>`}</div>`:i.plan?mimarOzet(i.plan):'',
  note:i.use?'':`${konutMu(i)?'<b>'+esc(esAd(k))+'</b><br>'+konutOzeti(i):esc(i.s)}<br>${durum}${ozel.length?' · <b>'+ozel.join(', ')+'</b>':''}`,items:it}}}
/* yıllık: yaşlanma, yıpranma, ölüm, tayın büyümesi, kira, rehin süresi, ikamet */
function esyaYil(){S.own.slice().forEach(k=>{const i=itm(k);if(!i)return;const d=esD(k);
 if(i.c==='Atlar'||i.c==='Hayvanlar'){d.yas++;if(OMUR[k]&&d.yas>=OMUR[k]-3&&chance(.25)){esCikar(k);DL=[];FX('hap-6');L(`${d.ad||i.t} yaşlılıktan öldü. Ahırda yeri boş kaldı.`,'b',DL.slice());return}}
 else d.dur=Math.max(0,d.dur-R(1,4));
 if(k==='tay'&&d.yas>=3){const ad=d.ad,bag=d.bag;esCikar('tay');if(!S.own.includes('yetis')){S.own.push('yetis');const n=esD('yetis');n.ad=ad;n.bag=Math.max(bag,60);n.yas=3;L(`Tayın ${ad?ad+' ':''}büyüdü; artık binilecek bir at.`,'g')}}
 });
 konutYil();
 rehinKontrol()}
function rehinKontrol(){
 if(S.rehin)Object.entries(S.rehin).forEach(([k,r])=>{if(kalanAy(r.y,r.ay??11)<0){delete S.rehin[k];L(`${itm(k).t} rehin süresi doldu; sarrafın oldu.`,'b')}})}
function rehinScr(){return{t:'Rehindekiler',items:Object.entries(S.rehin||{}).map(([k,r])=>({t:itm(k).t,s:`${tarihMetni(r.y,r.ay??11)} sonuna kadar`,e:fA(r.a,1),dis:S.p.akce<r.a,fn:()=>{S.p.akce-=r.a;delete S.rehin[k];S.own.push(k);DL.push(['Kese','−'+fA(r.a,1)]);pop();return`${itm(k).t} rehinden kurtarıldı.`}}))}}
