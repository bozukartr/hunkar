/* savas.js — üç aşamalı muharebe (öncü, ana savaş, sonuç), sınır baskınları, güç hesabı */
function power(lead,n){const st=S.st,x=nat(n),p=S.p;
 let base=x.sea?(lead==='k'?st.don:st.ord*.55+st.don*.45):st.ord;
 base+=lead==='p'?8+p.ch*.1+p.hu.kilic*.08+(has('Cesur')?10:0):lead==='v'?S.of.sadr.yet*.15:S.of.kap.yet*.2;
 return base+seferBonusu(x)+(lead==='p'?donGuc():0)+S.nat.filter(a=>a.ally&&a!==x).length*3}
SP.savas1={cat:'Muharebe · öncü',t:d=>{const x=nat(d.n);return`Ordu ${x.p.length?pick(x.p):x.n} önlerine vardı. Düşman öncüleri ileride. İlk hamle ne olsun?`},o:d=>{const nx=(m,txt,fx)=>()=>{if(fx)FX(fx);chain({id:'savas2',d:{...d,m:d.m+m}});return txt};return[
 {l:'Akıncılarla keşif ve baskın',hint:'Düşmanı yıpratır',fn:()=>{const g=chance(d.akinci?.8:.6);return nx(g?6:-3,g?'Akıncılar düşman öncülerini dağıttı.':'Akıncılar pusuya düştü.',g?'':'ord-2')()}},
 {l:'Topçu ateşiyle başla',hint:d.top?'Topçun güçlü':'Topçu azsa etkisiz',fn:()=>nx(d.top?9:2,d.top?'Toplar düşman safında gedikler açtı.':'Birkaç top atıldı; pek etkisi olmadı.')()},
 {l:'Siper kaz, bekle',hint:'Güvenli · küçük avantaj',fn:nx(3,'Ordugâh tahkim edildi; askerler dinlendi.')},
 {l:'Düşmana elçi gönder, teslim çağrısı yap',hint:'İtibarın yüksekse işe yarar',fn:()=>{if(S.p.itb+S.st.ord>nat(d.n).pw+R(70,120)){const x=nat(d.n);let pn=null;if(x.p.length){pn=x.p.splice(R(0,x.p.length-1),1)[0];addProv(pn);S.f.fetih++;DL.push(['Eyalet',1])}S.f.zafer++;FX('itb+6 ch+3');return pn?`Düşman savaşmadan teslim oldu! ${pn} kan dökülmeden alındı.`:'Düşman savaşmadan tazminat ödedi.'}return nx(-2,'Elçin geri çevrildi; düşman hazırlandı.')()}}]}};
SP.savas2={cat:'Muharebe · meydan',t:()=>'İki ordu karşı karşıya. Davullar çalıyor. Ana taarruz nasıl olsun?',o:d=>{const nx=(m,txt)=>()=>{chain({id:'savas3',d:{...d,m:d.m+m}});return txt};return[
 {l:'Merkezden yeniçerilerle yüklen',hint:'Sağlam ama kanlı',fn:()=>{FX('ord-'+R(2,5));return nx(8,'Yeniçeriler merkezde çelikten bir duvar gibi ilerledi.')()}},
 {l:'Kanatlardan sar (hilal düzeni)',hint:d.hiz?'Sipahilerin hızlı':'Riskli ama büyük kazanç',fn:()=>{const g=chance(d.hiz?.75:.5);return nx(g?14:-6,g?'Sipahiler düşmanı iki yandan kuşattı!':'Kanatlar dağıldı; merkez yalnız kaldı.')()}},
 {l:'Sahte ricat ile düşmanı çek',hint:'Kurnaz bir tuzak · zekâ belirler',fn:()=>{const g=chance(prob('sm'));return nx(g?16:-8,g?'Düşman tuzağa düştü; toplar karşıladı!':'Ricat gerçek bir kaçışa dönüştü.')()}},
 {l:'Savunmada kal',hint:'Kayıp az, kazanç az',fn:nx(2,'Ordun yerinden kımıldamadı; düşman saldırıları kırıldı.')}]}};
SP.savas3={cat:'Muharebe · sonuç',t:d=>{const me=power(d.lead,d.n)+d.m+R(-12,12),en=nat(d.n).pw+R(-10,10);d.win=me>en;d.diff=me-en;return d.win?`Düşman çekiliyor! ${d.diff>25?'Bozgun büyük.':'Ama hâlâ düzenli.'} Şimdi ne yapılsın?`:`Ordu zor durumda; saflar sarsılıyor. Karar ver!`},o:d=>{const x=nat(d.n),p=S.p;
 const lead=()=>{if(d.lead==='p'&&chance(.035)){S.f.sehit=1;die('Sefer yolunda şehit düştü');return true}if(d.pid){const c=byId(d.pid);if(c&&c.alive){if(chance(.04)){c.alive=false;L(`Şehzade ${c.name} seferde şehit düştü.`,'b');FX('hap-10')}else{c.sm=cl((c.sm||50)+3);c.rel=cl(c.rel+5)}}}return false};
 const conquer=g=>{const won=[];for(let i=0;i<g&&x.p.length;i++){const pn=x.p.splice(R(0,x.p.length-1),1)[0];addProv(pn);won.push(pn)}S.f.fetih+=won.length;if(won.length)DL.push(['Eyalet',won.length]);return won};
 const winEnd=(g,loot,extra)=>{if(lead())return null;S.f.zafer++;x.pw=Math.max(20,x.pw-R(5,10));x.rel=Math.max(-100,x.rel-20);const won=conquer(g);FX(`hz+${loot} halk+5 yen+6 itb+5 ord-${R(3,8)}`+(d.lead==='p'?' ch+5 hu.kilic+3 hap+5':''));if(extra)extra();return won.length?`Zafer! ${won.join(' ve ')} fethedildi.`:`Zafer! ${x.n} ağır bir yenilgi aldı; ganimet büyük.`};
 if(d.win)return[
  {l:'Kaçanları kovala, kaleleri al',hint:'Daha çok toprak · ordu yorulur',fn:()=>winEnd(d.diff>20?2:1,R(4,10),()=>FX('ord-4'))},
  {l:'Ganimeti topla',hint:'Hazine dolar',fn:()=>winEnd(d.akinci?0:1,R(12,22))},
  {l:'Barış şartlarını sen koy',hint:'Eyalet, haraç, tazminat ya da sulh',fn:()=>{if(lead())return null;chain({id:'barisSart',d:{n:d.n}});return null}}];
 return[
  {l:'Son bir hücum!',hint:'Ya hep ya hiç',fn:()=>{if(chance(.3)){return winEnd(1,R(4,8))}if(lead())return null;S.f.yenilgi++;FX(`ord-${R(15,25)} halk-8 yen-8 itb-6`);if(d.lead==='p')FX(`hp-${R(4,14)} hap-8`);const l=chance(.35)?loseProv():null;if(l){x.p.push(l);DL.push(['Eyalet',-1]);return`Hücum kırıldı; bozgun! ${l} düşmana geçti.`}return'Hücum kırıldı; ordu bozguna uğradı.'}},
  {l:'Düzenli ricat',hint:'Kayıpları sınırla',fn:()=>{S.f.yenilgi++;FX(`ord-${R(6,12)} itb-3 yen-4`);return'Ordu düzenini bozmadan geri çekildi.'}},
  {l:'Barış iste',hint:'Şartları düşman koyar',fn:()=>{S.f.yenilgi++;chain({id:'barisIste',d:{n:d.n}});return null}}]}};
SP.baskin={cat:'Savaş',t:d=>`${nat(d.n).n} ordusu sınırı geçti ve kalelerimizi kuşattı!`,o:d=>{const x=nat(d.n),al=S.nat.filter(a=>a.ally&&a!==x);const o=[
 {l:'Karşı koy',p:'ord',fn:()=>{if(power('v',d.n)+R(-10,15)>x.pw+R(-10,10)){FX('ch+3 ord-5 yen+4 itb+3');x.pw=Math.max(20,x.pw-5);return'Düşman püskürtüldü!'}FX('ord-10 halk-5 itb-3');const l=loseProv();if(l){x.p.push(l);DL.push(['Eyalet',-1]);return`Savunma çöktü; ${l} kaybedildi.`}return'Savunma zor durumda kaldı.'}},
 {l:'Bizzat ordunun başına geç',hint:'Daha güçlü · tehlikeli',need:s=>s.p.age>=16,nl:'Bu yaşta ordunun başına geçemezsin',fn:()=>{if(chance(.03)){S.f.sehit=1;die('Sınır savaşında şehit düştü');return null}if(power('p',d.n)+R(-10,15)>x.pw+R(-10,10)){FX('ch+5 ord-4 yen+6 itb+6 hu.kilic+2');return'Bizzat kumanda ettiğin ordu düşmanı perişan etti!'}FX('ord-12 hp-8 itb-4');return'Yaralandın; ordu geri çekildi.'}},
 {l:'Barış için haraç öde',f:'hz-15',fn:()=>{FX('hz-15 ch-3 itb-5 nrel+25',d);return'Barış satın alındı.'}}];
 if(al.length)o.push({l:`Müttefikin ${al[0].n}'dan yardım iste`,fn:()=>{if(chance(.7)){FX('ord-2');return`${al[0].n} ordusu yetişti; düşman geri çekildi.`}al[0].ally=0;FX('ord-8');return`${al[0].n} sözünü tutmadı! İttifak bozuldu.`}});return o}};
