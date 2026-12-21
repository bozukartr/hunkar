/* saglik.js — hekim sistemi
 Tarihte saray hekimleri (etıbbâ-i hâssa) hekimbaşının emrinde çalışır ve hazineden maaş alırdı; padişah ve şehzadeler
 muayene için para ödemezdi. Bu yüzden oyunda muayene ücretsizdir. Hekimin ehliyeti tedavinin başarısını belirler.
 Hekime ihsan (ödül) vermek isteğe bağlıdır; sadakatini ve gayretini artırır.
 Hekim kimdir? Çocukken saray hekimlerinden biri, sancakta babanın verdiği şehzade hekimi, padişahken senin atadığın
 hekimbaşı, Kafes'te ise hükümdarın gönderdiği hekim. */
const EKOL={
 'Hassa tabibi':{d:'Medrese ve darüşşifa yetiştirmesi',y0:1300,yet:[35,80],ad:()=>'Hekim '+pick(MN)+' Çelebi'},
 'Yahudi hekim':{d:'Endülüs geleneği; saray hekimlerinin önemli bir kısmı',y0:1450,yet:[45,88],ad:()=>'Hekim '+pick(['İshak','Yusuf','Musa','Avraham','Yakub','Daniel'])},
 'Acem tabip':{d:'İran tıbbı; macun ve şerbetlerde usta',y0:1300,yet:[35,78],ad:()=>'Mevlânâ '+pick(['Kutbüddin','Şükrullah','Nureddin','Celaleddin'])+' Şirazî'},
 'Frenk hekim':{d:'Avrupa usulü; yeni ilaçlar ve teşrih bilgisi',y0:1650,yet:[50,90],ad:()=>'Doktor '+pick(['Lorenzo','Giovanni','Pietro','Antonio'])}
};
function hekimUnv(){return{padisah:'Hekimbaşı',sancak:'Şehzade hekimi',kafes:'Kafes\'e gönderilen hekim',surgun:'Misafir olduğun sarayın hekimi'}[S.p.phase]||'Hassa hekimi'}
function newHekim(unv,ekol){const ks=Object.keys(EKOL).filter(k=>EKOL[k].y0<=S.year);const e=ekol||pick(ks);
 const h=person('e',R(35,62),'hekim');h.name=EKOL[e].ad();h.unv=unv||hekimUnv();h.ekol=e;h.yet=R(...EKOL[e].yet);h.rel=R(40,60);
 if(S.p.phase==='kafes')h.at.sad=R(5,45);return h}
function setHekim(unv,why){S.hekim=newHekim(unv);if(why)L(`${why} ${S.hekim.name} (${S.hekim.ekol.toLowerCase()}) artık senin hekimin.`)}
function hekimYear(){if(!S.hekim||!S.hekim.alive)setHekim(null,S.hekim?'Hekimin vefat etti.':'')}
const hekimRisk=()=>{const h=S.hekim;let r=Math.max(.02,(100-h.yet)/500);if(S.p.phase==='kafes'&&h.at.sad<30)r+=.06;return r};
function hekimScr(){const p=S.p,h=S.hekim,pad=isSultan();return{t:'Hekim',right:'Sağlık '+p.hp,
 hero:`<div class="pc"><span class="pcav">${pav(h)}</span><div><h3>${esc(h.name)}</h3><p>${esc(h.unv)} · ${esc(h.ekol)}</p>${mini(h.yet,'var(--tur)')}<small>Ehliyet ${h.yet} · Sadakat ${h.at.sad}</small></div></div>`,
 note:`Saray hekimleri hazineden maaş alır; muayene için akçe ödenmez. ${p.phase==='kafes'&&h.at.sad<30?'<b>Bu hekime güvenmek zor; Kafes\'te hekimler bazen başka emirler de alır.</b>':'Ehliyeti yüksek bir hekim hastalıkları daha iyi tedavi eder ve ömrünü uzatır.'}`,items:[
 {sec:'Tedavi'},
 A({k:'hk',t:'Muayene ol',s:'Ehliyet belirler · ücretsiz',fn:()=>{if(chance(hekimRisk())){FX('hp-'+R(4,9));return`${h.name}'in verdiği ilaç sana dokundu; birkaç gün yattın.`}FX(`hp+${R(3,6)+Math.round(h.yet/14)} xrel+2`,{x:h.id});return`${h.name} nabzını tuttu, ${pick(['bir macun','gül şerbeti','bir merhem','ılık su kürü'])} verdi.`}}),
 A({k:'hkp',t:'Tavsiyesine uy: perhiz ve şerbet',s:'Sağlık artar, keyif biraz kaçar',f:'hp+5 hap-3',r:'Bir ay boyunca hekimin perhizine sadık kaldın.'}),
 A({k:'gezi',t:'Kaplıca kürü',s:'Bursa kaplıcaları · yılın gezisi yerine',dis:p.phase==='kafes'||p.age<6,f:'hp+8 hap+3',r:'Bursa kaplıcalarında bir ay dinlendin.'}),
 {sec:'Hekimin'},
 A({k:'hki',t:'Hekime ihsan ver',s:`İsteğe bağlı ödül · ${fK(5)} · sadakati ve gayreti artar`,e:fA(kA(5),1),dis:p.akce<kA(5),fn:()=>{FX('akce-5 xrel+8',{x:h.id});h.at.sad=cl(h.at.sad+10);h.yet=Math.min(100,h.yet+2);DL.push(['Hekimin sadakati',10],['Ehliyet',2]);return`${h.name}'e bir kese akçe ve kürk ihsan ettin; elini öptü.`}}),
 {t:'Hekiminle konuş',s:'Kişi ekranı',av:pav(h),go:personScr(h)},
 ...(pad?[{t:'Yeni hekimbaşı ata',s:'Üç aday arasından seç',go:hekimAdayScr}]:[]),
 ...(pad?[A({k:'dsifa',t:'Darüşşifayı ziyaret et',s:'Halk ve itibar',f:'halk+3 itb+3',r:'Darüşşifadaki hastaları bizzat ziyaret ettin.'})]:[])]}}
function hekimAdayScr(){const ks=Object.keys(EKOL).filter(k=>EKOL[k].y0<=S.year);const cs=shuffle(ks).slice(0,3).map(k=>newHekim('Hekimbaşı',k));
 return{t:'Hekimbaşı adayları',note:'Hekimbaşı, saray hekimlerinin başıdır ve ülkedeki hekimleri de denetler.',items:cs.map(c=>({t:c.name,s:`${c.ekol} · ${EKOL[c.ekol].d} · Ehliyet ${c.yet}`,av:pav(c),fn:()=>{const o=S.hekim;S.hekim=c;pop();return`${o.name} görevden alındı; ${c.name} hekimbaşı oldu.`}}))}}
