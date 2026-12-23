/* diplomasi.js — komşu devletler: elçi, hediye, haraç, ittifak, evlilik, savaş ilanı */
function newNats(era){return NATS.filter(x=>(!x.y0||era.y>=x.y0)&&(!x.y1||era.y<=x.y1)).map(x=>({n:x.n,p:x.p.filter(pv=>!(era.ext||[]).includes(pv)),sea:x.sea,pw:Math.max(25,Math.min(95,R(35,85)+(era.pw||0))),rel:R(-30,30),trib:0,ally:0}))}
function natYear(){S.nat.forEach((x,i)=>{x.rel+=x.rel>0?-1:x.rel<0?1:0;x.pw=Math.max(20,Math.min(95,x.pw+R(-2,3)));
 if(x.trib&&x.rel<-35){x.trib=0;L(`${x.n} haraç ödemeyi kesti.`,'b')}
 if(x.rel<-40&&!x.ally&&!sulhAy(x)&&!S.cephe&&!S.q.some(e=>e.id==='baskin')&&chance(x.kale ? .025 : .07))S.q.push({id:'baskin',d:{n:i}})})}
function natsScr(){return{t:'Dış ilişkiler',note:'Düşman devletler sınıra baskın yapabilir. Haraçgüzarlar her yıl hazineye katkı yapar; müttefikler savaşta yardım eder.',items:S.nat.map((x,i)=>({t:x.n,s:`${relWord(x.rel)} (${x.rel}) · ${pwWord(x.pw)}${x.trib?' · haraç veriyor':''}${x.ally?' · müttefik':''} · ${x.p.length} eyalet`,e:S.cephe?.n===i?'Savaş':sulhAy(x)?'Ateşkes':relWord(x.rel),en:x.rel<-15,ic:'flag',icc:x.rel<-15?'var(--red)':x.rel>15?'var(--tur)':'var(--mute)',go:()=>natScr(i)}))}}
function natScr(i){if(S.cephe?.n===i)return karargahScr();const x=S.nat[i],k='nt'+i,D={n:i};return{t:x.n,note:`İlişki <b>${x.rel}</b> · Güç <b>${pwWord(x.pw)}</b>${x.p.length?' · Fethedilebilir: '+x.p.join(', '):''}`,items:[
 {t:'Özel heyet gönder',s:'Takas, tutsaklar, gümrük ve sınır',ic:'scroll',go:()=>devletHeyet(i)},
 {sec:'Barış yolu'},
 A({k:k+'e',t:'Elçi gönder',s:'İlişki iyileşir',fn:()=>{FX('nrel+'+R(6,12),D);return`${x.n} sarayına elçi gönderdin.`}}),
 A({k:k+'h',t:'Hediye gönder',s:'İlişki çok iyileşir',dis:S.st.hz<6,e:'−'+fA(6*birim(),1),en:1,fn:()=>{FX('hz-6 nrel+15',D);return`${x.n} hükümdarına değerli hediyeler gönderdin.`}}),
 A({k:k+'t',t:'Ticaret ahitnamesi öner',s:'Hazineye gelir',dis:x.rel<0,fn:()=>{if(chance(.4+x.rel/150)){FX('hz+8 nrel+5',D);return`${x.n} ile ticaret ahitnamesi imzalandı.`}FX('nrel-3',D);return`${x.n} teklifini geri çevirdi.`}}),
 A({k:k+'a',nb:1,t:x.ally?'İttifakı boz':'İttifak teklif et',s:x.ally?'':'İlişki 40+ olmalı',dis:!x.ally&&x.rel<40,fn:()=>{if(x.ally){x.ally=0;FX('nrel-25 itb-2',D);return`${x.n} ile ittifak bozuldu.`}x.ally=1;FX('nrel+10',D);return`${x.n} ile ittifak ahitnamesi imzalandı.`}}),
 A({k:k+'ev',nb:1,t:'Kızını iste (evlilik ittifakı)',s:'Haremine bir prenses gelir',dis:S.p.age<16||x.rel<20||S.harem.filter(h=>h.alive).length>=5,fn:()=>{const h=addHaseki(pick(['Despina','Mara','Tamara','Olivera','Elena','Mariya','Pari','Ana']));h.prenses=x.n;FX('nrel+20 ulm-2',D);return`${x.n} prensesi ${h.name} haremine geldi.`}}),
 ...natEk(i),
 {sec:'Kılıç yolu'},
 A({k:k+'tr',nb:1,t:'Haraç iste',s:'Ordun çok güçlüyse kabul ederler',dis:!!x.trib,fn:()=>{if(S.st.ord+R(0,30)>x.pw+15){x.trib=1;FX('nrel-15 ch+3 itb+3',D);return`${x.n} haraç ödemeyi kabul etti.`}FX('nrel-20',D);return`${x.n} haraç talebini hakaretle reddetti.`}}),
 A({k:k+'tz',nb:1,t:'Tehdit mektubu gönder',s:'İlişki düşer · ordu ve itibarın güçlüyse geri adım atarlar',fn:()=>{if(S.st.ord+S.p.itb/2>x.pw+40){FX('hz+6 nrel-8',D);return`${x.n} korkup tazminat gönderdi.`}FX('nrel-15',D);return`${x.n} mektubunu yırttı.`}}),
 {t:'Sefer hazırlığı',s:seferKilit(i)||'Hedef, komutan ve ikmal seç',dis:!!seferKilit(i),ic:'sword',icc:'var(--red)',go:seferPlan(i)}]}}
