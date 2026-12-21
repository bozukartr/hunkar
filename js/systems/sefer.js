/* sefer.js — sefer planı: hedef, komutan, ordu düzeni (sonra savas.js muharebeyi yürütür) */
function seferScr(){return{t:'Sefer hedefi',note:`Ordu <b>${S.st.ord}</b> · Donanma <b>${S.st.don}</b> · Hazine <b>${S.st.hz}</b>`,items:S.nat.map((x,i)=>({t:x.n,s:`Güç: ${pwWord(x.pw)} · ${x.p.length?x.p.length+' fethedilebilir eyalet':'sadece ganimet'}${x.sea?' · deniz seferi':''}${x.ally?' · müttefikin!':''}`,e:pwWord(x.pw),en:x.pw>=65,fn:()=>{S.done.sefer=1;if(x.ally){x.ally=0;x.rel-=40;FX('itb-5')}S.q.push({id:'sefer',d:{n:i}});return null}}))}}
SP.sefer={cat:'Sefer',t:d=>{const x=nat(d.n);return`${x.n} üzerine sefer kararı verildi. ${x.sea?'Donanma ve ordu':'Ordu'} ${pay()} ordugâhında toplanıyor. Düşman gücü: ${pwWord(x.pw).toLowerCase()}. Kim komuta edecek?`},o:d=>{
 const go=(l,lead,h)=>({l,hint:h,fn:()=>{FX('hz-10');chain({id:'seferDuzen',d:{n:d.n,lead,m:0}});return null}});
 const o=[{...go('Bizzat komuta et','p','Karizma ve kılıç hünerin sayılır · tehlikeli'),need:s=>s.p.age>=16,nl:'Bu yaşta sefere bizzat çıkamazsın'},go(`Sadrazam ${S.of.sadr.name} serdar olsun`,'v',`Ehliyeti ${S.of.sadr.yet}`)];
 if(nat(d.n).sea)o.push(go(`Kaptan-ı Derya ${S.of.kap.name} komuta etsin`,'k',`Deniz seferi · ehliyeti ${S.of.kap.yet}`));
 o.push(['Seferden vazgeç','yen-5 itb-2','Sefer iptal edildi. Yeniçeriler hayal kırıklığında.']);return o}};
SP.seferDuzen={cat:'Sefer',t:d=>`Ordu nasıl düzenlensin? ${d.lead==='p'?'Bütün kumandanlar senin emrini bekliyor.':'Serdar senin fermanını bekliyor.'}`,o:d=>{const nx=(m,fx,extra)=>()=>{FX(fx);chain({id:'savas1',d:{...d,m:d.m+m,...(extra||{})}});return null};return[
 {l:'Yeniçeri ağırlıklı',hint:'Güçlü merkez · yeniçeri memnun',fn:nx(5,'yen+3')},
 {l:'Sipahi ağırlıklı',hint:'Hızlı kanatlar · eyaletler asker verir',fn:nx(3,'',{hiz:1})},
 {l:'Topçu ağırlıklı',hint:'Kuşatmada çok güçlü · hazine −6',f:'hz-6',need:s=>s.st.hz>=6,nl:'Hazine 6 gerekiyor',fn:nx(2,'hz-6',{top:1})},
 {l:'Akıncıları öne sür',hint:'Ganimet bol · disiplin zayıf',fn:nx(1,'',{akinci:1})}]}};
