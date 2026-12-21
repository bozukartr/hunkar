/* egitim.js — bebeklik ve Enderun (6–13): dersler, not, hocalar, arkadaşlar, mezuniyet */
function bebekScr(){const p=S.p;return{t:'Bebeklik',note:`Henüz çok küçüksün. Takvimle büyü; 6 yaşında ${edu()} başlar.`,items:[
 A({k:'agla',t:'Ağla',s:'Annen koşar gelir',fn:()=>{FX('mrel+3 hap-1');return'Avazın çıktığı kadar ağladın; annen hemen kucağına aldı.'}}),
 A({k:'gul',t:'Gülücük dağıt',s:'Herkes bayılır',fn:()=>{FX('hap+3 ch+1');return'Dadılara gülücük dağıttın; harem seni konuşuyor.'}}),
 A({k:'emek',t:'Emekle, keşfe çık',dis:p.age<1,fn:()=>{if(chance(.85)){FX('hp+2 sm+1');return'Saray koridorlarını emekleyerek keşfettin.'}FX('hp-4');return'Merdivenden yuvarlandın; dadın çok korktu.'}}),
 A({k:'baba0',t:'Babana gülümse',dis:p.age<2||!S.father.alive,fn:()=>{FX('frel+5');return'Baban seni kucağına alıp tahtına oturttu.'}})]}}
function enderunStart(){S.p.not=50;S.hoca=[0,1].map(()=>{const h=person('e',R(45,70),'hoca');h.name=pick(HOCA);h.rel=R(40,60);return h});
 S.arkadas=[0,1,2].map(()=>{const a=person('e',S.p.age+R(-1,2),'arkadas');a.rel=R(30,60);return a});
 L(`${eduL()[0].toUpperCase()+eduL().slice(1)} ders başladı. Hocaların: ${S.hoca.map(h=>h.name).join(' ve ')}.`,'g')}
function enderunYear(){const p=S.p;p.not=cl(p.not+Math.round((p.sm-55)/12)+R(-3,2));
 if([8,11,13].includes(p.age))S.q.push({id:'imtihan',d:{}});
 if(p.age>=14){const n=p.not;S.f.mezun=n>=85?2:n>=65?1:0;const d=n>=85?'aliyyülâlâ (üstün)':n>=65?'âlâ (iyi)':n>=45?'vasat':'zayıf';L(`${eduAbl()[0].toUpperCase()+eduAbl().slice(1)} ${d} derecesiyle mezun oldun.`,n>=65?'g':'');FX(n>=85?'destek+8 frel+6 itb+4':n>=65?'destek+4 frel+3':n<45?'frel-5':'');}}
function enderunScr(){const p=S.p;const h0=(S.hoca||[]).find(h=>h.alive)||{rel:0};return{t:edu(),right:'Not '+p.not,note:`${edu()} notun <b>${p.not}</b>. İmtihanlar 8, 11 ve 13 yaşında. İyi bir derece, iyi bir sancak ve taht desteği demek.`,items:[
 ...sehzadeSatirlar(),{sec:'Dersler'},
 A({k:'ders',t:'Derse çalış',s:'Not ve zekâ',f:'not+5 sm+2',r:'Hocalarının önünde diz çöküp ders çalıştın.'}),
 A({k:'ders',t:'Gece gündüz çalış',s:'Daha çok not · mutluluk düşer',f:'not+9 sm+3 hap-4',r:'Kandil ışığında sabahladın.',e:''}),
 A({k:'kir',t:'Dersi kır',s:'Eğlence · yakalanırsan baban duyar',fn:()=>{if(chance(.6)){FX('hap+5 not-4');return'Bahçeye kaçıp güvercin besledin; kimse fark etmedi.'}FX('hap+2 not-6 frel-6');return'Kapıağası seni yakaladı ve babana bildirdi.'}}),
 A({k:'ozel',t:'Hocadan özel ders iste',s:'Hocalar maaşlıdır; ama gönlü olmalı · yakınlık 50+',dis:(S.hoca||[]).every(h=>!h.alive||h.rel<50),f:'not+7 sm+3',r:'Hocan seni akşam ayrıca çalıştırdı.'}),
 A({k:'babaz',t:'Babanın huzuruna çık',s:'Zekâ belirler',dis:!S.father.alive,f:'frel+8',r:'Babanın sorularına parlak cevaplar verdin.',p:'sm',ff:'frel-3',fr:'Babanın huzurunda kekeledin.'}),
 {sec:'Hocaların'},...(S.hoca||[]).map(x=>({t:x.name,s:relRole(x)+' · '+x.hy+mini(x.rel),av:pav(x),go:personScr(x)})),
 {sec:'Arkadaşların'},...(S.arkadas||[]).map(x=>({t:x.name,s:'İç oğlanı · '+x.hy+mini(x.rel),av:pav(x),go:personScr(x)}))]}}
SP.imtihan={cat:'Enderun',t:()=>`${edu()} imtihanı! Hocan ${S.hoca&&S.hoca[0]?S.hoca[0].name:'Molla'} sana zor bir soru sordu.`,o:()=>[
 {l:'Bildiğin gibi cevap ver',p:'sm',fn:()=>{if(chance(prob('sm')*.6+S.p.not/250)){FX('not+10 frel+5 ch+2');return'Kusursuz bir cevap verdin; hocan seni övdü.'}FX('not-6 hap-3');return'Cevabın eksik kaldı.'}},
 {l:'Arkadaşından kopya çek',fn:()=>{if(chance(has('Kurnaz')?.75:.5)){FX('not+6');S.f.entrika++;return'Kopya işe yaradı; kimse anlamadı.'}FX('not-12 frel-8 itb-4');return`Yakalandın! Bütün ${edu().toLocaleLowerCase('tr')} duydu.`}},
 ['Ezberlediğin bir şiirle konuyu dağıt','not+2 hu.siir+3 ch+2','Hocan güldü ve geçer not verdi.','hu.siir','not-5','Hocan hiç etkilenmedi.']]};
