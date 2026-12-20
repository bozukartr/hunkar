/* harem.js — haseki, doğumlar, harem eylemleri, cariye olayları */
function addHaseki(n){const h=person('k',R(16,24),'haseki');if(n)h.name=n;h.rel=R(60,85);S.harem.push(h);return h}
function haremYear(){const p=S.p;if(p.age<16||p.age>66||['kafes'].includes(p.phase)&&!p.exile)return;
 S.harem.forEach(h=>{if(h.alive&&!h.gone&&h.rel>35&&h.age<42&&chance(.16+(h.nikah?.04:0)+(h.gozde?.05:0))){const k=person(chance(.5)?'e':'k',0,'cocuk');k.sm=R(20,90);k.mother=h.name;S.kids.push(k);L(`${h.name} Hatun'dan bir ${k.sex==='e'?'oğlun':'kızın'} oldu: ${k.name}.`,'g');FX('hap+8')}});
 if(S.harem.filter(h=>h.alive&&!h.gone).length>=2&&chance(.08)){const g=S.harem.find(h=>h.gozde&&h.alive);if(g)S.q.push({id:'haremKiskanc',d:{h:g.id}})}}
XACTS.push(x=>{if(!S.harem.includes(x)||!x.alive||x.gone)return[];const a=[{sec:'Harem'}];
 if(!x.gozde)a.push(iact(x,'gz',{t:'Gözden ilan et',s:'Diğer hasekiler kıskanır',fn:()=>{S.harem.forEach(h=>h.gozde=0);x.gozde=1;FX('xrel+15 hap+4',{x:x.id});return`${x.name} Hatun artık gözden.`}}));
 if(!x.nikah)a.push(iact(x,'n',{t:'Nikâh kıy',s:'Haseki çok mutlu olur · annen ve ulema söylenebilir',fn:()=>{x.nikah=1;FX('xrel+25 hap+6',{x:x.id});if(S.mother.alive)FX('mrel-6');if(isSultan())FX('ulm-2');return`${x.name} Hatun ile nikâhlandın. Saray düğünle çalkalandı.`}}));
 a.push(iact(x,'si',{t:'Şiir oku',s:'Şiir hünerin konuşur',fn:()=>{if(chance(prob('hu.siir'))){FX('xrel+10 hu.siir+2',{x:x.id});return`${x.name} için yazdığın gazeli okudun; gözleri doldu.`}FX('xrel+2',{x:x.id});return'Şiirin biraz aksadı ama niyetin güzeldi.'}}));
 a.push({t:'Eski Saray\'a gönder',s:'Haremden ayrılır',fn:()=>{x.gone=1;x.alive=false;FX('hap-2');return`${x.name} Hatun Eski Saray'a gönderildi.`}});
 return a});
SP.haremKiskanc={cat:'Harem',t:d=>`Diğer hasekiler gözden ${hrm(d.h).name}'yi kıskanıyor; harem iki kampa bölündü.`,o:()=>[
 ['Gözdeni koru','hrel+8 hap-2','Gözdeni korudun; harem söyleniyor.'],
 {l:'Herkese eşit davran',fn:d=>{S.harem.forEach(h=>{h.gozde=0;if(h.alive)h.rel=cl(h.rel+3)});return'Gözde unvanını kaldırdın; harem yatıştı.'}},
 ['Valide Sultan\'a havale et','mrel+5','Annen haremi tek bakışla susturdu.']]};
SP.cariye={cat:'Harem',t:d=>`Harem'de ${d.z} adında bir cariye dikkatini çekti. Musikiye yatkın ve zeki biri.`,o:d=>[
 {l:'Haseki yap',fn:()=>{addHaseki(d.z);FX('hap+6');if(S.mother.alive&&chance(.3))FX('mrel-6');return`${d.z} Hatun artık hasekin.`}},
 ['İlgilenme','','Bir şey demeden yürüyüp gittin.']]};
