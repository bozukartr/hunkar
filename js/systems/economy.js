/* economy.js — yıllık devlet hesabı, eyalet huzursuzluğu, kanunların yıllık etkileri, vezir etkileri */
function addProv(n){S.prov.push({n:n||pick(['Yeni Sancak','Uç Beyliği']),u:R(40,65),w:R(3,6)});if(n==='İstanbul'&&!S.istanbul){S.istanbul=true;L('İstanbul fethedildi! Payitaht artık İstanbul.','g')}}
function loseProv(){if(S.prov.length<=4)return null;const i=R(4,S.prov.length-1);return S.prov.splice(i,1)[0].n}
function economy(){const st=S.st,o=S.of,p=S.p;
 const b=butce();st.ha+=b.net;S.butce=b;siyasetYil();
 let au=0;S.prov.forEach(v=>{v.u=Math.max(0,Math.min(100,v.u+(S.vergi-2)*R(1,3)+R(-3,2)+(st.yen<30?1:0)-(has('Zalim')?1:0)-(p.itb>75?1:0)));au+=v.u});au/=S.prov.length;
 const hb=st.halk;st.halk=cl(st.halk+Math.round(((100-au)-st.halk)*.12)+(S.vergi===1?1:S.vergi===3?-2:0)+((has('Cömert')||has('Merhametli'))?1:0)-(has('Zalim')?1:0));
 st.yen=cl(st.yen-R(0,2)+(o.aga.sad>60?1:o.aga.sad<30?-2:0));
 st.ulm=cl(st.ulm+(st.ulm<50?1:st.ulm>65?-1:0)+(o.seyh.sad>60?1:0)+(has('Sofu')?1:0));
 st.don=cl(st.don+(o.kap.yet>70?1:-1));st.ord=cl(st.ord-R(0,2));
 p.itb=cl(p.itb+Math.round((st.halk-p.itb)*.08));
 OFF.forEach(([k])=>o[k].sad=cl(o[k].sad-R(0,2)));
 DL=[];S.laws.forEach(k=>{const l=law(k);if(l&&l.yr)FX(l.yr,{pv:pick(S.prov).n,n:R(0,S.nat.length-1)})});DL=[];
 if(st.ha<0){S.f.borc++;FX('yen-4');L(`Hazine ${fA(-st.ha)} borçta; yeniçeri ulufeleri gecikti.`,'b')}
 fermanSonuclari();beyYil();haracYil();
 const hot=S.prov.filter(v=>v.u>80);if(hot.length&&chance(.35))S.q.push({id:'eyaletIsyan',d:{pv:pick(hot).n}});
 natYear();naibYear();
 if(st.yen<18&&p.itb<70&&chance(.75))S.q.unshift({id:'isyanYen'});else if(st.halk<15&&chance(.75))S.q.unshift({id:'celali'});
 else{if(st.yen<32)L('Ocakta homurtu var; yeniçeriler huzursuz.','b');if(st.halk<28)L('Şehirlerde halk söyleniyor; isyan kokusu var.','b')}
 kanunTeklifYil();arzYil()}
/* yıllık bütçe: gerçek akçe. Gelir kalemleri vergi tabanından, giderler ordu, donanma, saray ve kalelerden */
function butce(){const G=gelirTaban(),st=S.st,v=vergiP()/100,df=S.of.def;
 const g=G*v*(1+(df.yet-50)/500)*(1+lawGel()/100)*beyGelir(),af=S.year>=1560?'Avarız ve nüzul':'Örfî vergiler';
 const gl=[['Cizye',g*.27],['Mukataalar ve iltizam',g*.33],[af,g*.13],['Has-ı hümâyun ve öşür',g*.12],['Gümrük, madenler ve darphane',g*.15]];
 const tr=S.nat.filter(n=>n.trib);if(tr.length)gl.push(['Haraç ('+tr.map(n=>n.n).slice(0,2).join(', ')+(tr.length>2?'…':'')+')',tr.reduce((a,n)=>a+G*.015*(n.harac||1),0)]);
 const cm=has('Cömert')?1.12:1,lg=1+lawGid()/100;
 const zam=Math.max(0,S.year-1520)*.0006;
 const cl=[['Kapıkulu ulufesi',G*(.30+.004*st.ord+zam)*lg],['Cebehane, top ve barut',G*.04],['Tersâne-i Âmire',G*.003*st.don*lg],['Saray ve Harem',G*(.10+.004*S.harem.length)*cm],
  ['Mevâcib (erkân, ulema, kalemiye)',G*.10],['Kaleler ve muhafızlar',G*Math.max(.06,Math.min(.12,.006*S.prov.length))],['Eserler ve vakıfların bakımı',G*Math.min(.08,.004*S.build.length)]];
 if(S.year<1453)cl.push(['Uç beylerine ve akıncılara ihsan',G*.1]);
 if(st.ha<0)cl.push(['Borç faizi',-st.ha*.08]);
 siyasetButce(gl,cl,G);
 const R2=a=>a.map(([t,x])=>[t,Math.round(x)]),G2=R2(gl),C2=R2(cl);
 return{y:S.year,g:G2,c:C2,net:G2.reduce((a,x)=>a+x[1],0)-C2.reduce((a,x)=>a+x[1],0)}}
