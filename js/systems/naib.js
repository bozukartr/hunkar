/* naib.js — çocuk padişah ve naiplik
 Padişah 16 yaşından küçükken tahta çıkarsa devleti bir naib yönetir: annesi hayattaysa Valide Sultan (naibe-i saltanat),
 değilse sadrazam. Bu sürede:
  - "nb" işaretli önemli kararlar naibin onayına bağlıdır (onay ihtimali naible yakınlık, karizma ve itibara göre),
  - idam fermanı verilemez, bizzat sefere çıkılamaz,
  - naib her yıl kendi tekliflerini getirir; onaylamak, reddetmek ya da divanda söz almak oyuncuya kalır,
  - sadrazamın ehliyeti ve sadakati hazineyi doğrudan etkiler.
 16 yaşında rüşd töreniyle ya da daha erken, "Hükümeti bizzat devral" denemesiyle naiplik biter. */
const RUSD=16;
const naibli=()=>!!(S&&isSultan()&&S.naib&&!S.naib.bitti);
function naibKim(){const v=S.naib&&S.naib.v&&S.mother.alive;return v?{v:1,name:S.mother.name+' Sultan',kisa:'Valide Sultan',unv:'Valide Sultan · naibe-i saltanat',rel:S.mother.rel,x:S.mother}:{v:0,name:S.of.sadr.name,kisa:'Sadrazam',unv:'Sadrazam · naib',rel:S.of.sadr.sad,x:null}}
function naibBasla(){if(S.p.age>=RUSD)return;S.naib={v:S.mother.alive?1:0,bitti:0,yil:S.year};hedefNaib();const n=naibKim();
 L(`Yaşın küçük olduğu için ${n.name} senin adına devleti yönetecek.${n.v?` Divanı Sadrazam ${S.of.sadr.name} yürütüyor.`:''} Önemli kararlar naibin onayına bağlı.`,'g')}
function naibOnayP(){const n=naibKim();return Math.max(.15,Math.min(.85,.1+n.rel/400+S.p.ch/500+S.p.itb/600+(S.p.age-8)*.03))}
function naibRel(v){if(naibKim().v)S.mother.rel=cl(S.mother.rel+v);else S.of.sadr.sad=cl(S.of.sadr.sad+v);DL.push([naibKim().kisa,v])}
/* runItem bu fonksiyonu çağırır: onay çıkmazsa eylem yapılmaz */
function naibKapi(r){if(!r.nb||!naibli())return true;if(chance(naibOnayP()))return true;
 DL=[];naibRel(-2);if(r.k)S.done[r.k]=1;const n=naibKim();
 const t=`${n.kisa} bu kararı onaylamadı: "${pick(['Hünkârım, bu işler için henüz çok gençsiniz.','Devlet işini bana bırakın.','Zamanı değil; divan böyle uygun gördü.','Önce derslerinize bakın, hünkârım.'])}"`;
 L(t,'b',DL.slice());toast(t,DL.slice());afterAct();return false}
function naibSection(){if(!naibli())return[];const n=naibKim(),p=S.p,pr=Math.round(naibOnayP()*100);return[
 {sec:'Naiplik'},
 {t:n.name,s:`${n.unv} · onay ihtimali %${pr}`+mini(n.rel,'var(--gold)'),av:n.x?pav(n.x):'',ic:n.x?'':'N',icc:'var(--gold)',...(n.x?{go:personScr(n.x)}:{})},
 A({k:'nbdan',ic:'chat',icc:'var(--gold)',t:'Naibine danış',s:'Yakınlığınız artar, devlet işlerini öğrenirsin',fn:()=>{DL=[];naibRel(R(4,8));FX('sm+2');return`${n.kisa} sana divanın işleyişini sabırla anlattı.`}}),
 A({k:'nbders',ic:'book',icc:'var(--gold)',t:'Hünkâr hocasıyla ders çalış',s:'Zekâ, itibar',f:'sm+3 itb+1',r:'Hocan sana ecdadın siyasetnamelerini okuttu.'}),
 A({k:'nbdivan',ic:'palace',icc:'var(--gold)',t:'Divanı kafes penceresinden izle',s:'Vezirleri tanırsın',f:'sm+2 vsad+3',r:'Divan-ı Hümâyun\'u kafesli pencereden sessizce izledin.'}),
 A({k:'nbrusd',ic:'crown',icc:'var(--gold)',t:'Hükümeti bizzat devral',s:`${RUSD} yaşında kendiliğinden olur · erken denemek riskli`,dis:p.age<12,fn:()=>{S.q.push({id:'rusd',d:{erken:1}});return null}})]}
const NT=[
 {t:'Sadrazam {v}, {n} üzerine sefer açılmasını istiyor; serdar olarak kendisi gidecek.',y:{fn:d=>{FX('hz-10');chain({id:'seferDuzen',d:{n:d.n,lead:'v',m:0}});return null}},r:'yen-3',rt:'Sefer ertelendi; ocak hayal kırıklığında.'},
 {t:'Naib, hazine için vergilerin artırılmasını istiyor.',y:{fn:()=>{S.vergi=Math.min(3,S.vergi+1);FX('hz+5 halk-3');return'Vergiler artırıldı.'}},r:'halk+2',rt:'Vergiler aynı kaldı; halk rahatladı.'},
 {t:'Naib, yeniçeri ağasını azledip kendi adamını getirmek istiyor.',y:{fn:()=>{const o=S.of.aga.name;S.of.aga=newOff('Ağa');S.of.aga.sad=R(60,85);FX('yen-6');return`${o} azledildi; yerine ${S.of.aga.name} geldi.`}},r:'',rt:'Ağa yerinde kaldı.'},
 {t:'Naib, senin adına bir camii yaptırmak istiyor.',y:{fn:()=>{if(S.st.hz<20)return'Hazine yetmedi; camii sonraya kaldı.';FX('hz-20 ulm+8 halk+4 itb+3');addBuild('Camii');return'Adına bir camii yükselmeye başladı.'}},r:'',rt:'Hazine korundu.'},
 {t:'Naib, {n} ile ittifak ahitnamesi imzalamak istiyor.',y:{fn:d=>{const x=nat(d.n);x.ally=1;x.rel=Math.min(100,x.rel+15);return`${x.n} ile ittifak imzalandı.`}},r:'nrel-5',rt:'İttifak teklifi reddedildi.'},
 {t:'Naib, kendi adamını defterdar yapmak istiyor.',y:{fn:()=>{const o=S.of.def.name;S.of.def=newOff();S.of.def.sad=R(70,90);return`${o} yerine naibin adamı ${S.of.def.name} defterdar oldu.`}},r:'',rt:'Defterdar yerinde kaldı.'},
 {t:'Naib, Kafes\'teki kardeşin {kk}\'in "fitne çıkmasın diye" ortadan kaldırılmasını istiyor.',y:{fn:d=>{const b=sib(d.kk);b.alive=false;S.f.idam++;FX('hap-6 itb-4');if(has('Merhametli'))FX('hap-8');return`${b.name} Kafes'te boğduruldu. Bu kararın ağırlığı hep omuzlarında olacak.`}},r:'itb+3 krel+10',rt:'Kardeşinin hayatını bağışladın.'},
 {t:'Naib, ulemanın isteğiyle medreselere yeni vakıflar bağlamak istiyor.',y:{fn:()=>{FX('hz-8 ulm+8 sm+1');return'Medreselere yeni vakıflar bağlandı.'}},r:'ulm-3',rt:'Ulema hoşnutsuz.'}
];
SP.naibTeklif={cat:'Naiplik',t:d=>`${naibKim().kisa}: ${NT[d.i].t}`,o:d=>{const x=NT[d.i];return[
 {l:'Onayla',fn:()=>{DL=[];naibRel(R(3,6));const r=x.y.fn(d);return r}},
 {l:'Reddet',hint:'Naib kırılabilir',fn:()=>{naibRel(-R(5,10));FX(x.r,d);return x.rt}},
 {l:'Divanda kendi fikrini söyle',hint:'Karizma belirler',fn:()=>{if(chance(prob('ch'))){FX('itb+4 ch+2');naibRel(2);return'Sözlerin divanda yankı buldu; vezirler genç hünkârı ciddiye almaya başladı.'}FX('itb-2');naibRel(-4);return'Vezirler sözlerine kibarca gülümsedi; karar naibe kaldı.'}}]}};
SP.rusd={cat:'Taht',t:d=>d.erken?`Divanda ayağa kalkıp hükümeti bizzat devralmak istediğini açıkladın. ${naibKim().name} sana dikkatle bakıyor.`:`Rüşdüne erdin; artık devleti bizzat yönetebilirsin. ${naibKim().name} ne olacak?`,o:d=>{const n=naibKim();
 const bit=(m,fx)=>{S.naib.bitti=1;if(fx)FX(fx);L('Naiplik sona erdi; artık devleti bizzat yönetiyorsun.','g');return m};
 if(d.erken)return[
  {l:'İradeni açıkla',hint:'İtibar, karizma ve yeniçeri desteği belirler',fn:()=>{const p=.15+S.p.itb/300+S.p.ch/400+S.st.yen/400-n.rel/500;if(chance(p))return bit('Yeniçeriler ve ulema arkanda durdu; naib geri çekildi.','itb+6 ch+3');DL=[];naibRel(-10);FX('itb-4 hap-4');return`${n.kisa} seni divanın ortasında çocuk gibi azarladı.`}},
  ['Vazgeç','hap-2','Sesini çıkarmadan yerine oturdun.']];
 return n.v?[
  {l:'Validene danışman olarak saygı göster',fn:()=>bit('Annen artık gölgeden yol gösterecek.','mrel+8')},
  {l:'Valideni Eski Saray\'a gönder',hint:'Gücünü gösterir · annen kırılır',fn:()=>bit('Valide Sultan Eski Saray\'a taşındı; saray artık senin.','mrel-25 ch+4 itb+3')}]:[
  {l:'Sadrazamı görevde bırak',fn:()=>bit('Sadrazam minnettar; devlet çarkı sorunsuz dönüyor.','vsad+10')},
  {l:'Sadrazamı azlet, yenisini seç',fn:()=>{const o=S.of.sadr.name;S.of.sadr=newOff();S.of.sadr.sad=R(60,85);return bit(`${o} azledildi; yeni sadrazam ${S.of.sadr.name}.`,'itb+3')}}]}};
function naibYear(){if(!naibli())return;const v=S.of.sadr,p=S.p;
 const fark=Math.round((v.yet-55)/12);if(fark)S.st.hz=Math.max(-60,Math.min(100,S.st.hz+fark));
 if(v.sad<35&&chance(.5)){S.st.hz-=R(3,8);L('Sadrazamın hazineden pay aldığı fısıldanıyor.','b')}
 if(p.age>=RUSD)S.q.push({id:'rusd',d:{}});
 else if(chance(.55)){const ok=NT.map((x,i)=>i).filter(i=>i!==6||alive(S.sibs).some(b=>b.status==='kafes'));const i=pick(ok);const d={i,n:R(0,S.nat.length-1),...(i===6?{kk:pick(alive(S.sibs).filter(b=>b.status==='kafes')).id}:{})};S.q.push({id:'naibTeklif',d})}}
