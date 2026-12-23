/* sancak.js — sancakbeyliği: beyler, taht desteği, rakip kardeşler */
const rivals=()=>S.sibs.filter(b=>b.alive&&b.sex==='e'&&b.age>=14&&!b.status);
function sancakStart(){const p=S.p,av=sancaklar(),n=av.length;const i=Math.max(0,Math.min(n-1,Math.floor((1-(S.father.rel+(p.not||50)/4-12+R(-10,10))/100)*n)));p.sancak=av[i];
 S.beyler=[['Lala','Lala Paşa'],['Kadı','Kadı Efendi'],['Subaşı','Subaşı']].map(([r,u])=>{const b=person('e',R(35,60),'bey');b.unv=u;if(r==='Lala')b.name='Lala '+b.name;b.rel=R(40,70);return b});
 L(`Baban seni ${p.sancak} sancağına sancakbeyi olarak gönderdi.${sancakNear(p.sancak)>9?' Payitahta yakın; büyük avantaj!':''}`,'g');setHekim('Şehzade hekimi','Baban yanına bir hekim verdi:')}
function sancakScr(){const p=S.p,rv=rivals();return{t:p.sancak+' Sancağı',right:'Destek '+p.destek,
 note:`Taht desteğin <b>${p.destek}</b>${rv.length?' · Rakipler: '+rv.map(b=>`${esc(b.name)} <b>${b.destek}</b>`).join(', '):''}. Baban vefat edince en güçlü şehzade tahtı alır.`,items:[
 ...sehzadeSatirlar(),mahfilSatir(),sancakTalim(),{sec:'Yönetim'},
 A({k:'adalet',t:'Sancakta adalet dağıt',s:'Destek, itibar',f:'destek+3 itb+2',r:'Kadıyla birlikte şikâyetleri dinledin.'}),
 A({k:'imar',t:'Sancağı imar et',s:fK(120)+' · kalıcı destek',e:fA(kA(120),1),dis:p.akce<kA(120),f:'akce-120 destek+5 itb+2',r:'Bir çeşme ve bir köprü yaptırdın.'}),
 A({k:'ziyafet',t:'Beylere ziyafet ver',s:fK(40),e:fA(kA(40),1),dis:p.akce<kA(40),fn:()=>{FX('akce-40 destek+4 hap+2');S.beyler.forEach(b=>b.rel=cl(b.rel+4));DL.push(['Beyler',4]);return'Beyler sofrandan memnun kalktı.'}}),
 A({k:'vergiT',t:'Ek vergi topla',s:'Akçe kazanırsın · halk söylenir',f:'akce+90 destek-4 itb-3',r:'Tahsildarlar köy köy dolaştı.'}),
 {sec:'Taht yolu'},
 A({k:'bahsis',t:'Kapıkulu askerine bahşiş gönder',s:fK(150)+' · güçlü destek',e:fA(kA(150),1),dis:p.akce<kA(150),f:'akce-150 destek+8',r:'Yeniçeri ağalarına kese kese akçe gönderdin.'}),
 A({k:'ulema',t:'Ulemayla sohbet et',s:'Destek, zekâ',f:'destek+3 sm+1',r:'Müftüyle uzun bir ilmî sohbet ettin.'}),
 A({k:'arz',t:'Babana arz mektubu yaz',s:'Babanın gönlünü kazan',dis:!S.father.alive,f:'frel+6',r:'Babana hürmet dolu bir mektup gönderdin.'}),
 A({k:'nakil',t:'Daha yakın bir sancak iste',s:'Babanla yakınlık belirler',dis:!S.father.alive||sancaklar()[0]===p.sancak,fn:()=>{if(chance(S.father.rel/140)){const av=sancaklar(),i=Math.max(0,av.indexOf(p.sancak));p.sancak=av[Math.max(0,i-R(1,2))];FX('destek+3');return`Baban isteğini kabul etti: artık ${p.sancak} sancakbeyisin!`}FX('frel-4');return'Baban isteğini reddetti: "Bulunduğun yerde hizmet et."'}}),
 A({k:'akin',t:'Uç beylerine akın emri ver',s:'Ganimet ve şöhret · babanı kızdırabilir',f:'akce+60 destek+5 ch+2',r:'Akıncılar ganimetle döndü.',p:.65,ff:'frel-10',fr:'Baban izinsiz akını duydu ve öfkelendi.'}),
 {sec:'Sancak beylerin'},...(S.beyler||[]).map(x=>({t:x.name,s:x.unv+' · '+x.hy+mini(x.rel),av:pav(x),go:personScr(x)}))]}}
