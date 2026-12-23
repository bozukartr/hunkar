/* meclis.js — kanun yapma (Divan müzakeresi, fetva, ilga) ve ferman verme (yılda 3 ferman, arzlara cevap)
 Veriler: js/data/kanunlar.js (LAWS) ve js/data/fermanlar.js (FERMAN). */
const FER_YIL=3;
const ferKalan=()=>FER_YIL-(S.done.ferSay||0);
// Eski kayıtlarda bekleme tarihi yalnızca yıl olarak tutuluyordu.
function ferTarih(x){
 const v=S.fcd?.[x.k];
 return typeof v==='number'?{y:v,ay:0}:v
}
function ferBekliyor(x){const v=ferTarih(x);return !!v&&kalanAy(v.y,v.ay)>0}
const ferOk=x=>inYears(x.y0,x.y1)&&(!x.ist||S.istanbul)&&!ferBekliyor(x);
/* bu yılın ferman hedefleri: en huzursuz eyalet ve ilişkisi en uygun yabancı devlet */
function ferD(){if(S.ferD&&S.ferD.y===S.year&&S.prov.some(v=>v.n===S.ferD.pv))return S.ferD;
 const pv=S.prov.slice().sort((a,b)=>b.u-a.u)[R(0,Math.min(2,S.prov.length-1))];
 return S.ferD={y:S.year,pv:pv?pv.n:'',n:R(0,S.nat.length-1)}}
/* etki dizgisini okunur özete çevirir */
function fxOzet(f,d){if(!f)return'';return String(f).split(/\s+/).map(t=>{const m=t.match(/^([a-z.]+)([+-])(\d+)$/);if(!m)return'';const[,k,s,n]=m,sg=s==='+'?'+':'−';
 if(k==='hz')return`Hazine ${sg}${fA(+n*birim(),1)}`;if(k==='akce')return`Kese ${sg}${fA(kA(+n),1)}`;
 if(k==='xrel')return`Yakınlık ${sg}${n}`;
 if(k==='pvu')return`${d&&d.pv||'Eyalet'} huzursuzluğu ${sg}${n}`;if(k==='pvw')return`${d&&d.pv||'Eyalet'} geliri ${sg}${n}`;
 if(k==='huz')return`Huzursuzluk ${sg}${n}`;if(k==='nrel')return`${d?nat(d.n).n:'Devlet'} ${sg}${n}`;
 const l=k.startsWith('hu.')?HU[k.slice(3)]:K[k];return l?`${l} ${sg}${n}`:''}).filter(Boolean).join(' · ')}
function fxMasraf(f){let hz=0,ak=0;String(f||'').split(/\s+/).forEach(t=>{let m=t.match(/^hz-(\d+)$/);if(m)hz+=+m[1];m=t.match(/^akce-(\d+)$/);if(m)ak+=+m[1]});return{hz,ak}}
function ferYeter(x,d){if(S.cephe&&S.cephe.n===d?.n&&['tehditF','ahidname'].includes(x.k))return 'Savaş sürüyor';const c=fxMasraf(x.f);if(c.hz&&S.st.hz<c.hz)return'Hazine yetmiyor';if(c.ak&&S.p.akce<kA(c.ak))return'Kesende akçe yetmiyor';if(x.need&&!x.need(S))return x.nl||'Şartlar uygun değil';return''}
/* fermanı uygular; arz cevabı yıllık sayıdan düşmez */
function ferUygula(x,d,arz){d=d||ferD();S.fcd=S.fcd||{};
 let txt;if(x.fn){txt=x.fn(d);if(txt==null)return'Ferman uygulanamadı.'}else{FX(x.f,d);txt=T(pick(x.r),d)}
 if(!arz)S.done.ferSay=(S.done.ferSay||0)+1;S.fcd[x.k]={y:S.year+(x.cd||3),ay:gecenAy()};S.f.ferman=(S.f.ferman||0)+1;
 if(x.risk&&chance(x.risk[0])){FX(x.risk[1],d);txt+=' '+T(x.risk[2],d)}
 if(x.son){(S.sonuc=S.sonuc||[]).push({y:S.year+x.son[0],ay:gecenAy(),p:x.son[1],f:x.son[2],t:x.son[3],d:{pv:d.pv,pvIndex:d.pvIndex,n:d.n}})}
 return txt}
function fermanSonuclari(){if(!S.sonuc||!S.sonuc.length)return;S.sonuc=S.sonuc.filter(o=>{if(kalanAy(o.y,o.ay)>0)return true;
 if(chance(o.p)){DL=[];FX(o.f,o.d);L(T(o.t,o.d),'g',DL.slice())}return false})}

function fermanScr(e={}){const d=e.hedef||ferD(),kal=ferKalan(),seg=(e&&e.seg)||FCAT[0];
 const list=FERMAN.filter(x=>x.c===seg&&ferOk(x));
 return{t:'Ferman yaz',right:kal+' / '+FER_YIL,
  note:kal>0?`Bu yıl <b>${kal}</b> ferman daha verebilirsin. Hazine: <b>${fA(S.st.ha)}</b> · Kese: <b>${fA(S.p.akce)}</b>`:'Bu yıl ferman hakkın doldu. Divan yeni yılda toplanacak.',
  segs:FCAT.map(c=>[c,c]),
  items:[...fermanHedefleri(e),{sec:seg+(seg==='Vezirlere'?' buyruk':'')},...(list.length?list.map(x=>{const why=ferYeter(x,d);return{t:T(x.t,d),ic:FICO[x.c],icc:'var(--cob)',nb:1,
   s:T(x.s,d)+(x.f?'<br><span class="fx">'+esc(fxOzet(x.f,d))+'</span>':'')+(why?' · <b>'+why+'</b>':'')+(x.risk?' · <i>riskli</i>':''),
   dis:kal<=0||!!why,fn:()=>ferUygula(x,d)}}):[{t:'Bu dönemde bu alanda verilebilecek ferman yok'}]),
   ...((S.fcd&&FERMAN.some(x=>x.c===seg&&ferBekliyor(x)))?[{sec:'Yakında yeniden verilebilir'},...FERMAN.filter(x=>x.c===seg&&ferBekliyor(x)).map(x=>({t:T(x.t,d),s:tarihMetni(ferTarih(x).y,ferTarih(x).ay),ic:FICO[x.c],icc:'var(--line)'}))]:[])]}}

/* ---------- Kanunlar ---------- */
function lawOzet(l){const a=[];if(l.y)a.push('Hemen: '+fxOzet(l.y));if(l.yr)a.push('Her yıl: '+fxOzet(l.yr));if(l.gel)a.push(`Devlet geliri ${l.gel>0?'+':'−'}%${Math.abs(l.gel)}`);if(l.gid)a.push(`Giderler ${l.gid>0?'+':'−'}%${Math.abs(l.gid)}`);return a.join(' · ')}
function kanunlarScr(){const yur=S.laws.map(law).filter(Boolean),yeni=LAWS.filter(lawOk);
 return{t:'Kanunlar',right:yur.length+' kanun',note:`Yılda bir kanun çıkarabilir ya da kaldırabilirsin. Kanunların gelir ve gider etkileri <b>Hazine-i Âmire</b> hesabına yansır.${S.done.kanunY?' <b>Bu yılın kanun hakkı kullanıldı.</b>':''}`,items:[
 tasariHazirlik(),{sec:'Yeni kanun teklif et'},
 ...KCAT.map(c=>{const n=yeni.filter(l=>l.c===c).length;return{t:c,s:n?`${n} tasarı hazır`:'Şu an tasarı yok',ic:KICO[c],icc:'var(--cob)',dis:!n,go:()=>kanunKatScr(c)}}),
 {sec:`Yürürlükteki kanunlar (${yur.length})`},
 ...(yur.length?yur.map(l=>({t:l.t,s:lawOzet(l)||l.d,ic:KICO[l.c],icc:'var(--tur)',go:()=>kanunScr(l.k)})):[{t:'Henüz kanun yok',s:'Yeni bir kanun teklif ederek başla.'}])]}}
function kanunKatScr(c){return{t:c,note:'Bir tasarı seç; Divan-ı Hümâyun müzakere edecek.',items:LAWS.filter(l=>l.c===c&&lawOk(l)).map(l=>{const ok=!l.req||l.req();
 return{t:l.t,s:esc(l.d)+'<br><span class="fx">'+esc(lawOzet(l))+'</span>'+(l.fetva?' · <i>fetva gerekir</i>':'')+(ok?'':' · <b>'+esc(l.rq||'Şartlar uygun değil')+'</b>'),ic:KICO[c],icc:'var(--cob)',nb:1,
  dis:!ok||!!S.done.kanunY,fn:()=>{closeAll();S.q.push({id:'kanunMeclis',d:{l:l.k}});return null}}})}}
function kanunScr(k){const l=law(k);return{t:l.t,note:esc(l.d)+(l.n?`<br><i>${esc(l.n)}</i>`:''),items:[
 {sec:'Etkiler'},{t:lawOzet(l)||'Kalıcı etkisi yok'},
 {sec:''},{t:'Kanunu ilga et',s:l.ilga?'Kaldırılınca: '+fxOzet(l.ilga):'İtibar −2',ic:'danger',icc:'var(--red)',nb:1,dis:!!S.done.kanunY,
  fn:()=>{S.laws=S.laws.filter(x=>x!==k);S.done.kanunY=1;FX(l.ilga||'itb-2');pop();return`${l.t} ilga edildi.`}}]}}
function lawCikar(l){if(S.laws.includes(l.k))return`${l.t} zaten yürürlükte.`;S.laws.push(l.k);S.f.kanun++;S.done.kanunY=1;FX(l.y);if(S.muzakere){FX(S.muzakere.etki);delete S.muzakere}(l.zit||[]).forEach(z=>S.laws=S.laws.filter(x=>x!==z));return`${l.t} kanunnâmesi ilan edildi; nüshaları bütün kadılıklara gönderildi.`}
function fetvaP(){const o=S.of.seyh;return Math.max(.1,Math.min(.98,Math.min(.92,.15+o.sad/220+S.st.ulm/250)+(S.muzakere?.fetva||0)/100))}
/* divan üyelerinin görüşü */
function lawGorus(l){const g=[];const s=S.of.sadr,df=S.of.def,sy=S.of.seyh,ag=S.of.aga;
 const net=(l.gel||0)-(l.gid||0)+((l.y||'').match(/hz\+(\d+)/)?3:0)-((l.y||'').match(/hz-(\d+)/)?3:0);
 g.push(`Defterdar ${df.name}: ${net>2?'"Hazine için hayırlı olur, hünkârım."':net<-2?'"Bu kanun hazineye ağır gelir."':'"Hazineye pek dokunmaz."'}`);
 const ul=/ulm-/.test(l.y||'')||l.fetva;g.push(`Şeyhülislâm ${sy.name}: ${l.fetva?'"Bu iş fetva ister; şer\'e uygunluğuna bakmak gerekir."':/ulm\+/.test(l.y||'')?'"Din-i mübîne hizmettir."':'"Şer\'e aykırı bir yanı yok."'}`);
 if(/yen[-+]/.test(l.y||'')||l.c==='Ordu')g.push(`Yeniçeri ağası ${ag.name}: ${/yen-/.test(l.y||'')?'"Ocak bundan hoşlanmaz, hünkârım."':'"Ocak memnun olur."'}`);
 g.push(`Sadrazam ${s.name}: ${s.sad>60?'"Ferman efendimizindir."':s.yet>65?'"Dikkatle uygulanırsa faydalı olur."':'"Divanda itiraz edenler olacaktır."'}`);
 return g}
SP.kanunMeclis={cat:'Kanun',html:1,t:d=>{const l=law(d.l);return`<b>${l.t}</b><br>${l.d}<br><br>${lawGorus(l).join('<br>')}`},o:d=>{const l=law(d.l);const o=[];
 if(l.fetva)o.push({l:'Fetva iste ve ilan et',hint:`Fetva ihtimali %${Math.round(fetvaP()*100)}`,fn:()=>{if(chance(fetvaP())){FX('ulm+1');return'Şeyhülislâm fetvayı verdi. '+lawCikar(l)}chain({id:'fetvaRet',d});return`Şeyhülislâm ${S.of.seyh.name} fetva vermedi.`}});
 else o.push({l:'Kanunnâmeyi ilan et',hint:lawOzet(l),fn:()=>lawCikar(l)});
 o.push({l:'Divanda bir yıl daha tartışılsın',fn:()=>{FX('sm+1');S.done.kanunY=1;S.lawBekle=l.k;return'Tasarı gelecek yıla kaldı; vezirler üzerinde çalışacak.'}});
 o.push(['Tasarıyı geri çek','','Tasarı rafa kaldırıldı.']);return o}};
SP.fetvaRet={cat:'Kanun',t:d=>`Şeyhülislâm ${S.of.seyh.name}, "${law(d.l).t}" için fetva vermedi: "Bu iş şer-i şerife uygun düşmez."`,o:d=>{const l=law(d.l);return[
 {l:'Fetvasız ilan et',hint:'Ulema öfkelenir',fn:()=>{FX('ulm-10 itb-3');return lawCikar(l)}},
 {l:'Şeyhülislâmı azlet, yenisinden fetva al',hint:'Ulema kırılır',fn:()=>{const o=S.of.seyh.name;S.of.seyh=newOff('Efendi');S.of.seyh.sad=R(65,90);FX('ulm-6');return`${o} azledildi. Yeni şeyhülislâm ${S.of.seyh.name} fetvayı verdi. `+lawCikar(l)}},
 ['Vazgeç','ulm+2','Tasarı geri çekildi; ulema memnun.']]}};
/* divan bazen kendiliğinden tasarı getirir */
function kanunTeklifYil(){if(S.lawBekle){const l=law(S.lawBekle);S.lawBekle=null;if(l&&lawOk(l)){S.q.push({id:'kanunMeclis',d:{l:l.k}});return}}
 if(S.p.reign>0&&chance(.3)){const c=LAWS.filter(l=>lawOk(l)&&(!l.req||l.req()));if(c.length)S.q.push({id:'kanunMeclis',d:{l:pick(c).k}})}}

/* ---------- Arzlar: halktan ve vezirlerden gelen, ferman isteyen meseleler ---------- */
const ARZF=[
 ['Kıtlık','{pv} kadısı yazıyor: kuraklık yüzünden ekmek bulunmuyor, halk açlıktan kırılıyor.','musluk','zahire'],
 ['Eşkıya','{pv} yollarında eşkıya kervanları soyuyor; tüccar yola çıkamıyor.','eskiya','menzilF'],
 ['Yangın','{pay}\'da büyük yangın: üç mahalle kül oldu.','yangin','tulumbaci'],
 ['Kadı zulmü','{pv} ahalisi kadının rüşvet aldığını, davaları sattığını söylüyor.','kadiTeftis','kadilik'],
 ['Pahalılık','Çarşıda ekmek ve et fiyatları bir ayda ikiye katlandı.','narhF','ihtikar'],
 ['Susuzluk','{pay} çeşmeleri kurudu; sakalar suyu altın fiyatına satıyor.','suyolu','kemer'],
 ['Korsanlar','Ege kıyılarında korsanlar köyleri yağmalıyor.','devriye','kadirga'],
 ['Salgın','{pv}\'da veba görüldü; hekimler çaresiz.','darussifaF','mezarlik'],
 ['Zorbalık','Yeniçeriler çarşıda esnafı haraca bağlamış.','agaDisiplin','kisla'],
 ['Boş hazine','Defterdar ulufe gününe yetecek akçe olmadığını bildiriyor.','imdadiye','borcF'],
 ['Ayaklanma','{pv} beylerbeyinin zulmüne dayanamayan köylüler ayaklandı.','beylerbeyiAz','vergiAf'],
 ['Göçebeler','Yörük obaları ekili tarlaları otlatıyor; köylüler şikâyetçi.','yerlesim','koyluDin'],
 ['Ulema','Medreselerde talebe çoğaldı, hücre ve burs yetmiyor.','medreseF','kutup'],
 ['Elçi','{n} elçisi kapıda; hükümdarı bir ahidname istiyor.','ahidname','hediyeF'],
 ['Kervan yolları','Tüccarlar yollarda konaklayacak yer olmadığından yakınıyor.','kervansaray','kopru'],
 ['Tersane','Kaptan-ı derya gemilerin çürüdüğünü, kereste kalmadığını bildiriyor.','kerestE','kadirga']];
SP.arzFerman={cat:'Arz',t:d=>T(ARZF[d.i][1],d),o:d=>{const a=ARZF[d.i],o=[];[a[2],a[3]].forEach(k=>{const x=fer(k);if(!x||!ferOk(x))return;const why=ferYeter(x,d);
  o.push({l:T(x.t,d),hint:why||fxOzet(x.f,d),need:()=>!ferYeter(x,d),nl:why,fn:()=>ferUygula(x,d,1)})});
 o.push(['Kadıya havale et','halk-2','Mesele kadıya havale edildi; halk sonuçtan pek umutlu değil.']);
 o.push(['Görmezden gel','halk-4 itb-2 huz+3','Arz cevapsız kaldı.']);return o}};
function arzYil(){if(!chance(.6))return;const ok=ARZF.map((a,i)=>i).filter(i=>[ARZF[i][2],ARZF[i][3]].some(k=>{const x=fer(k);return x&&ferOk(x)}));if(!ok.length)return;
 const d=ferD();S.q.push({id:'arzFerman',d:{i:pick(ok),pv:pick(S.prov).n,n:d.n}})}

/* ---------- Hazine-i Âmire ---------- */
function hazineScr(){const b=S.butce,st=S.st,G=gelirTaban();const row=([t,v])=>({t,e:fA(v,1),en:v<0?1:0});
 return{t:'Hazine-i Âmire',right:fA(st.ha,1),
  hero:`<div class="hzhero"><small>Dış Hazine bakiyesi</small><b class="${st.ha<0?'neg':''}">${fA(st.ha)}</b><span>Yıllık vergi geliri yaklaşık ${fA(G)}${st.ha<0?' · <em>hazine borçta</em>':''}</span></div>`,
  note:'Devletin hazinesi (Dış Hazine) ile padişahın şahsi hazinesi (İç Hazine) ayrıdır. Ulufeler, tersane ve saray masrafları Dış Hazine\'den ödenir.',items:[
  siyasetSatir('maliye'),{t:'Vergi oranı',s:'Halkı ve hazineyi etkiler',e:['','Düşük','Orta','Yüksek'][S.vergi],ic:'coins',nb:1,go:vergiScr},
  {t:'Kese-i hümâyun (İç Hazine)',s:S.icBorc?`Devletin keseye borcu ${fA(S.icBorc)}`:'Padişahın şahsi hazinesi',e:fA(S.p.akce,1),ic:'chest',icc:'var(--gold)',go:mulkSekme('kese')},
  ...(b?[{sec:`${b.y} yılı gelirleri · ${fA(b.g.reduce((a,x)=>a+x[1],0),1)}`},...b.g.map(row),
   {sec:`${b.y} yılı giderleri · ${fA(b.c.reduce((a,x)=>a+x[1],0),1)}`},...b.c.map(([t,v])=>({t,e:'−'+fA(v,1),en:1})),
   {sec:''},{t:b.net>=0?'Yıl sonu fazlası':'Yıl sonu açığı',e:(b.net>=0?'+':'')+fA(b.net,1),en:b.net<0?1:0,ic:b.net>=0?'coins':'danger',icc:b.net>=0?'var(--tur)':'var(--red)'}]
   :[{sec:''},{t:'İlk yıllık hesap yıl sonunda çıkacak'}])]}}
