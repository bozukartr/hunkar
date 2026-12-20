/* economy.js — yıllık devlet hesabı, eyalet huzursuzluğu, kanunların yıllık etkileri, vezir etkileri */
function addProv(n){S.prov.push({n:n||pick(['Yeni Sancak','Uç Beyliği']),u:R(40,65),w:R(3,6)});if(n==='İstanbul'&&!S.istanbul){S.istanbul=true;L('İstanbul fethedildi! Payitaht artık İstanbul.','g')}}
function loseProv(){if(S.prov.length<=4)return null;const i=R(4,S.prov.length-1);return S.prov.splice(i,1)[0].n}
function economy(){const st=S.st,o=S.of,p=S.p;
 const inc=sumW()*(.12+.08*S.vergi)+S.nat.filter(n=>n.trib).length*3+(o.def.yet>65?2:0),up=st.ord*.1+st.don*.06+6+S.build.length*.15+(has('Cömert')?1:0);
 const before=st.hz;st.hz=Math.max(-60,Math.min(100,Math.round(st.hz+inc-up)));
 let au=0;S.prov.forEach(v=>{v.u=Math.max(0,Math.min(100,v.u+(S.vergi-2)*R(1,3)+R(-3,2)+(st.yen<30?1:0)-(has('Zalim')?1:0)-(p.itb>75?1:0)));au+=v.u});au/=S.prov.length;
 const hb=st.halk;st.halk=cl(st.halk+Math.round(((100-au)-st.halk)*.12)+(S.vergi===1?1:S.vergi===3?-2:0)+((has('Cömert')||has('Merhametli'))?1:0)-(has('Zalim')?1:0));
 st.yen=cl(st.yen-R(0,2)+(o.aga.sad>60?1:o.aga.sad<30?-2:0));
 st.ulm=cl(st.ulm+(st.ulm<50?1:st.ulm>65?-1:0)+(o.seyh.sad>60?1:0)+(has('Sofu')?1:0));
 st.don=cl(st.don+(o.kap.yet>70?1:-1));st.ord=cl(st.ord-R(0,2));
 p.itb=cl(p.itb+Math.round((st.halk-p.itb)*.08));
 OFF.forEach(([k])=>o[k].sad=cl(o[k].sad-R(0,2)));
 DL=[];S.laws.forEach(k=>{const l=LAWS.find(x=>x.k===k);if(l&&l.yr)FX(l.yr)});const lawDL=DL;DL=[];
 L('Yıllık devlet hesabı','',[['Hazine',st.hz-before],['Halk',st.halk-hb],...lawDL].filter(x=>x[1]));
 if(st.hz<0){S.f.borc++;FX('yen-4');L('Hazine borçta; yeniçeri ulufeleri gecikti.','b')}
 const hot=S.prov.filter(v=>v.u>80);if(hot.length&&chance(.35))S.q.push({id:'eyaletIsyan',d:{pv:pick(hot).n}});
 natYear();
 if(st.yen<18&&p.itb<70&&chance(.75))S.q.unshift({id:'isyanYen'});else if(st.halk<15&&chance(.75))S.q.unshift({id:'celali'});
 else{if(st.yen<32)L('Ocakta homurtu var; yeniçeriler huzursuz.','b');if(st.halk<28)L('Şehirlerde halk söyleniyor; isyan kokusu var.','b')}
 if(p.reign>0&&p.reign%2===0&&chance(.45)&&LAWS.some(lawOk))S.q.push({id:'kanunTasari',d:{l:pick(LAWS.filter(lawOk)).k}})}
