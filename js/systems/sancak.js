/* sancak.js — sancakbeyliği: beyler, taht desteği, rakip kardeşler */
const rivals=()=>S.sibs.filter(b=>b.alive&&b.sex==='e'&&b.age>=14&&!b.status);
function sancakStart(){const p=S.p;const i=Math.max(0,Math.min(7,7-Math.floor((S.father.rel+(p.not||50)/4-12+R(-10,10))/12.5)));p.sancak=SANCAK[i];
 S.beyler=[['Lala','Lala Paşa'],['Kadı','Kadı Efendi'],['Subaşı','Subaşı']].map(([r,u])=>{const b=person('e',R(35,60),'bey');b.unv=u;if(r==='Lala')b.name='Lala '+b.name;b.rel=R(40,70);return b});
 L(`Baban seni ${p.sancak} sancağına sancakbeyi olarak gönderdi.${NEAR[p.sancak]>9?' İstanbul\'a yakın; büyük avantaj!':''}`,'g')}
function sancakScr(){const p=S.p,rv=rivals();return{t:p.sancak+' Sancağı',right:'Destek '+p.destek,
 note:`Taht desteğin <b>${p.destek}</b>${rv.length?' · Rakipler: '+rv.map(b=>`${esc(b.name)} <b>${b.destek}</b>`).join(', '):''}. Baban vefat edince en güçlü şehzade tahtı alır.`,items:[
 {sec:'Yönetim'},
 A({k:'adalet',t:'Sancakta adalet dağıt',s:'Destek, itibar',f:'destek+3 itb+2',r:'Kadıyla birlikte şikâyetleri dinledin.'}),
 A({k:'imar',t:'Sancağı imar et',s:'30 akçe · kalıcı destek',e:'30',dis:p.akce<30,f:'akce-30 destek+5 itb+2',r:'Bir çeşme ve bir köprü yaptırdın.'}),
 A({k:'ziyafet',t:'Beylere ziyafet ver',s:'25 akçe',e:'25',dis:p.akce<25,fn:()=>{FX('akce-25 destek+4 hap+2');S.beyler.forEach(b=>b.rel=cl(b.rel+4));DL.push(['Beyler',4]);return'Beyler sofrandan memnun kalktı.'}}),
 A({k:'vergiT',t:'Ek vergi topla',s:'Akçe kazanırsın · halk söylenir',f:'akce+40 destek-4 itb-3',r:'Tahsildarlar köy köy dolaştı.'}),
 {sec:'Taht yolu'},
 A({k:'bahsis',t:'Kapıkulu askerine bahşiş gönder',s:'40 akçe · güçlü destek',e:'40',dis:p.akce<40,f:'akce-40 destek+8',r:'Yeniçeri ağalarına kese kese akçe gönderdin.'}),
 A({k:'ulema',t:'Ulemayla sohbet et',s:'Destek, zekâ',f:'destek+3 sm+1',r:'Müftüyle uzun bir ilmî sohbet ettin.'}),
 A({k:'arz',t:'Babana arz mektubu yaz',s:'Babanın gönlünü kazan',dis:!S.father.alive,f:'frel+6',r:'Babana hürmet dolu bir mektup gönderdin.'}),
 A({k:'nakil',t:'Daha yakın bir sancak iste',s:'Babanla yakınlık belirler',dis:!S.father.alive||NEAR[p.sancak]>=14,fn:()=>{if(chance(S.father.rel/140)){const i=SANCAK.indexOf(p.sancak);p.sancak=SANCAK[Math.max(0,i-R(1,2))];FX('destek+3');return`Baban isteğini kabul etti: artık ${p.sancak} sancakbeyisin!`}FX('frel-4');return'Baban isteğini reddetti: "Bulunduğun yerde hizmet et."'}}),
 A({k:'akin',t:'Uç beylerine akın emri ver',s:'Ganimet ve şöhret · babanı kızdırabilir',f:'akce+35 destek+5 ch+2',r:'Akıncılar ganimetle döndü.',p:.65,ff:'frel-10',fr:'Baban izinsiz akını duydu ve öfkelendi.'}),
 {sec:'Sancak beylerin'},...(S.beyler||[]).map(x=>({t:x.name,s:x.unv+' · '+x.hy+mini(x.rel),av:pav(x),go:personScr(x)}))]}}
