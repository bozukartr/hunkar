/* ozel.js — taht kavgası, cülus, isyanlar ve Kafes'ten çıkış gibi oyunun dönüm noktası olayları */
function resolveThrone(bonusFn){const p=S.p,r=rivals();const bonus=bonusFn();
 const mine=p.destek+p.ch*.2+p.sm*.1+p.itb*.15+bonus+R(0,25)+(p.age<14?-30:0);
 let best=null,bs=-1;r.forEach(b=>{const s=b.destek+R(0,25)+(b.age>p.age?5:0)+R(0,12);if(s>bs){bs=s;best=b}});
 if(mine>=bs){becomeSultan();chain({id:'kardesler'});return`Taht senin! ${title()} olarak kılıç kuşandın.`}
 best.status='sultan';S.ruler=best.name;chain({id:'kaybettin',d:{r:best.name}});return`${best.name} payitahta senden önce ulaştı.`}
SP.tahtBos={cat:'Taht',t:()=>{const r=rivals();return`Baban Sultan ${S.father.name} Han vefat etti. Taht boş!${r.length?` Kardeşlerin ${r.map(b=>b.name).join(', ')} de harekete geçti.`:' Karşında rakip yok.'}`},o:()=>{const r=rivals();
 if(!r.length)return[{l:'Tahta çık',fn:()=>{becomeSultan();return`Kılıç kuşandın. ${title()} olarak tahta çıktın!`}}];
 return [...hamiYolu(),{l:'Payitahta at sür',hint:'Sancağın payitahta ne kadar yakınsa o kadar iyi',fn:()=>resolveThrone(()=>(S.p.sancak?sancakNear(S.p.sancak):0)+R(0,15))},
  {l:'Yeniçerilere cülus bahşişi vaat et',f:'hz-15',fn:()=>resolveThrone(()=>{FX('yen+10 hz-15');return 14})},
  {l:'Annenin harem desteğini iste',hint:'Annenle yakınlığın belirler',fn:()=>resolveThrone(()=>S.mother.alive?Math.round(S.mother.rel/5)+R(0,6):0)},
  {l:'Ulemadan fetva al',hint:'İtibarın belirler',fn:()=>resolveThrone(()=>Math.round(S.p.itb/6)+R(0,6))},
  {l:'Kardeşlerine ortak saltanat teklif et',hint:'Karizman yüksekse işe yarar',fn:()=>resolveThrone(()=>S.p.ch>60?R(5,18):R(-5,8))}]}};
SP.kardesler={cat:'Taht',t:()=>`Kardeşlerinin akıbetine karar vermelisin: ${S.sibs.filter(b=>b.alive&&b.sex==='e'&&!b.status).map(b=>b.name).join(', ')}.`,o:()=>{const set=(l,st,fx,m,h)=>({l,hint:h,fn:()=>{S.sibs.forEach(b=>{if(b.alive&&b.sex==='e'&&!b.status)b.status=st});FX(fx);return m}});return[
 set('Kafes\'e kapat','kafes','ulm+4 halk-2','Kardeşlerin Kafes\'e kapatıldı. Tahtın şimdilik güvende.','Güvenli'),
 set('Sancaklarında bırak','sancak','halk+5 itb+5','Kardeşlerini affettin. Halk merhametini konuşuyor; ama tehlike geçmedi.','Merhametli · isyan riski'),
 set('Sürgüne gönder','surgun','itb+1','Kardeşlerin uzak diyarlara sürüldü.','Orta yol'),
 {l:'Nizam-ı âlem için idam ettir',hint:'Taht tartışmasız olur · vicdanın ağırlaşır',fn:()=>{let n=0;S.sibs.forEach(b=>{if(b.alive&&b.sex==='e'&&!b.status){b.alive=false;n++}});S.f.idam+=n;FX('yen+5 halk-6 hap-6 ulm-2 itb-6');if(has('Merhametli'))FX('hap-12');return'Kardeşlerin idam edildi. Taht artık tartışmasız seninki; ama gecelerin uykusuz.'}}]}};
SP.kaybettin={cat:'Taht',t:d=>`Kardeşin ${d.r} senden önce davrandı ve tahta çıktı. Akıbetin artık onun elinde.`,o:d=>[
 {l:'Teslim ol',hint:'Büyük ihtimalle Kafes',fn:()=>{if(chance(.25)){die('Kardeşi tarafından idam ettirildi');return null}S.p.phase='kafes';S.p.destek=cl(S.p.destek/2);setHekim("Kafes'e gönderilen hekim");return`Yeni Sultan ${d.r} seni Kafes'e kapattı. Hayattasın.`}},
 {l:'İsyan et',p:'destek',fn:()=>{const b=S.sibs.find(x=>x.name===d.r&&x.status==='sultan');if(S.p.destek+R(0,40)>(b?b.destek:50)+R(10,50)){if(b)b.alive=false;becomeSultan();return'İsyanın başarılı oldu! Kardeşini tahttan indirip tahta çıktın.'}die('Taht kavgasında isyanı bastırıldı');return null}},
 {l:'Yabancı bir hükümdara sığın',hint:'Sürgün hayatı',fn:()=>{S.p.phase='surgun';setHekim('Misafir olduğun sarayın hekimi');FX('hap-8 sm+3');return'Kardeşinin elinden kaçıp yabancı bir sarayda misafir (ve esir) oldun.'}}]};
SP.culus={cat:'Taht',t:()=>'Cülus töreni yapıldı. Yeniçeriler, geleneğe uygun olarak cülus bahşişi bekliyor.',o:()=>[
 ['Cömert davran','hz-15 yen+20 itb+3','Ocak sevinçle "Padişahım çok yaşa!" diye bağırdı.'],['Az ver','hz-5 yen-5','Yeniçeriler bahşişi az buldu.'],['Hiç verme','yen-20 itb-3','Kazanlar devrildi! Ocak sana küstü.']]};
SP.isyanYen={cat:'İsyan',t:()=>`Yeniçeriler kazan kaldırdı! ${cap1(atmL())} toplanıp saray kapısına yürüyorlar.`,o:()=>[
 ['İsteklerini kabul et','hz-20 yen+25 ch-5 itb-4','İstekleri yerine getirildi. Kazanlar yerine kondu.'],
 {l:'Sipahilerle bastır',p:'ord',fn:()=>{if(S.st.ord+R(0,30)+(has('Zalim')?12:0)+S.p.itb/10>60){FX('yen+10 ord-8');return'İsyan bastırıldı; elebaşları cezalandırıldı.'}if(chance(.6)){FX('ord-15 yen+8 halk-5');return'İsyan kanlı çatışmalarla güçbela bastırıldı.'}S.mahlu=true;die('Yeniçeri isyanında tahttan indirildi');return null}},
 {l:'Sadrazamı feda et',fn:()=>{const o=S.of.sadr.name;S.of.sadr=newOff();FX('yen+15 itb-2');return`${o} azledilip ocağa teslim edildi. İsyancılar dağıldı.`}},
 {l:`${cap1(atmA())} bizzat çık ve konuş`,p:'ch',fn:()=>{if(chance(prob('ch')*.6+S.p.itb/250)){FX('yen+18 itb+6 ch+3');return'Sözlerin ocağın yüreğine dokundu; kazanlar sevinçle vuruldu!'}if(chance(.5)){FX('yen-5 hp-8 itb-4');return'Taşlar havada uçuştu; zor kurtuldun.'}S.mahlu=true;die('Atmeydanı\'nda isyancılar tarafından tahttan indirildi');return null}}]};
SP.celali={cat:'İsyan',t:()=>'Anadolu\'da halk ayaklandı! Celali eşkıyası kasabaları yağmalıyor.',o:()=>[
 {l:'Ordu gönder',fn:()=>{FX('ord-8');if(S.st.ord+(has('Zalim')?10:0)>R(20,70)){FX('halk+8');return'İsyan bastırıldı; Anadolu yeniden sükûnete kavuştu.'}FX('halk-4 eyalet-1');return'Ordu yenildi. Bir eyalet eşkıyanın eline geçti.'}},
 ['Vergileri affet','hz-15 halk+18 itb+3','Vergiler bir yıl affedildi. Halk yatıştı.'],
 {l:'Elebaşına beylerbeyilik ver',fn:()=>{FX('halk+8 yen-4');return'Eşkıya reisi beylerbeyi oldu; isyan bitti ama ocak bu işi beğenmedi.'}}]};
SP.eyaletIsyan={cat:'İsyan',t:d=>`${d.pv} eyaletinde isyan çıktı! Beylerbeyi kaçtı.`,o:d=>{const v=()=>S.prov.find(x=>x.n===d.pv)||{u:0,w:1};return[
 {l:'Ordu gönder',p:'ord',fn:()=>{const x=v();if(S.st.ord+R(0,30)+(has('Zalim')?10:0)>55){x.u=25;FX('ord-5');return`${d.pv} isyanı bastırıldı.`}const i=S.prov.indexOf(x);if(i>3){S.prov.splice(i,1);DL.push(['Eyalet',-1])}FX('ord-10 halk-5 itb-4');return`Ordu yenildi; ${d.pv} elden çıktı.`}},
 {l:'Taleplerini karşıla',f:'hz-10',fn:()=>{v().u=Math.max(0,v().u-40);FX('hz-10');return`${d.pv} halkının talepleri karşılandı.`}},
 {l:'Vergiden muaf tut',fn:()=>{const x=v();x.u=20;x.w=Math.max(1,x.w-1);DL.push(['Gelir',-1]);return`${d.pv} bir süre vergiden muaf tutuldu.`}}]}};
SP.kafesCikis={cat:'Taht',t:()=>`Sultan ${S.ruler} öldü ve geride oğul bırakmadı! Ağalar ${S.p.phase==='surgun'?'seni sürgünden çağırıyor':'Kafes\'in kapısını açtı'}: Seni tahta davet ediyorlar.`,o:()=>[
 {l:'Tahta çık',fn:()=>{S.sibs.forEach(b=>{if(b.status==='sultan')b.alive=false});becomeSultan();return`Yıllar sonra güneşi gördün. ${title()} olarak tahta çıktın!`}}]};
SP.darbe={cat:'Taht',t:()=>`Taraftarların hazır. Bu gece Sultan ${S.ruler}'e karşı harekete geçeceksiniz.`,o:()=>[
 {l:'Harekete geç',p:'destek',fn:()=>{if(chance(.4+S.p.destek/400)){S.sibs.forEach(b=>{if(b.status==='sultan')b.alive=false});becomeSultan();return'Darbe başarılı! Kafes\'ten çıkıp tahta oturdun.'}die('Darbe girişimi sonrası idam edildi');return null}},
 ['Vazgeç','destek-10','Son anda vazgeçtin. Taraftarların dağıldı.']]};
SP.kardesIsyan={cat:'İsyan',t:d=>`Kardeşin ${sib(d.k).name} ${sib(d.k).status==='surgun'?'sürgünden döndü ve':'sancağında'} asker topluyor. Tahtına göz dikti!`,o:d=>[
 {l:'Ordu gönder',p:'ord',fn:()=>{const b=sib(d.k);FX('hz-6');if(S.st.ord+R(0,40)>60){b.status='kafes';FX('ord-4');return`${b.name}'in ordusu dağıtıldı; kendisi Kafes'e kapatıldı.`}FX('ord-12 halk-6 eyalet-1 itb-5');return`${b.name} ordunu yendi ve bir eyaleti ele geçirdi!`}},
 ['Barış teklif et','hz-10 krel+15','Kardeşine hil\'at ve akçe gönderdin. Şimdilik sustu.'],
 {l:'Suikastçı gönder',fn:()=>{const b=sib(d.k);if(chance(has('Kurnaz')?.7:.55)){b.alive=false;S.f.idam++;FX('hap-5');return`${b.name} esrarengiz bir şekilde öldü. Kimse bir şey soramadı.`}FX('halk-8 ulm-6 itb-8');return'Suikast başarısız oldu; herkes kimin gönderdiğini biliyor.'}}]};
