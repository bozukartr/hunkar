/* state.js — oyun durumu, kayıt, ayarlar, ortak sorgular */
const SAVE='hunkar3.save',RIBS='hunkar.lakap',SETK='hunkar.ayar';
let S=null,ribs={},SET={ses:true,vib:true};
try{ribs=JSON.parse(localStorage.getItem(RIBS)||'{}')}catch(e){ribs={}}
try{SET={...SET,...JSON.parse(localStorage.getItem(SETK)||'{}')}}catch(e){}
function save(){try{localStorage.setItem(SAVE,JSON.stringify(S))}catch(e){}}
function saveSet(){try{localStorage.setItem(SETK,JSON.stringify(SET))}catch(e){}}
function loadSave(){try{const s=JSON.parse(localStorage.getItem(SAVE)||'null');return s&&s.v===3&&s.p?s:null}catch(e){return null}}
function saveRibs(){try{localStorage.setItem(RIBS,JSON.stringify(ribs))}catch(e){}}

const has=t=>S.p.tr.includes(t);
const alive=a=>a.filter(x=>x.alive);
const sib=id=>S.sibs.find(b=>b.id===id)||{name:'?',rel:0,at:{}};
const hrm=id=>S.harem.find(b=>b.id===id)||{name:'?',rel:0,at:{}};
const kid=id=>S.kids.find(b=>b.id===id)||{name:'?',rel:0,at:{}};
const nat=i=>S.nat[i]||S.nat[0];
const sumW=()=>S.prov.reduce((a,p)=>a+p.w,0);
const PEOPLE=()=>[S.father,S.mother,...S.sibs,...S.harem,...S.kids,...(S.hoca||[]),...(S.arkadas||[]),...(S.beyler||[]),...(S.nedim||[]),...(S.hekim?[S.hekim]:[])];
const byId=id=>PEOPLE().find(x=>x.id===id);
function names(){return S?[S.p.name,S.father.name,S.mother.name,...S.sibs.map(x=>x.name),...S.harem.map(x=>x.name),...S.kids.map(x=>x.name)]:[]}
function relWord(r){return r>=50?'Dost':r>=15?'Yakın':r>-15?'Tarafsız':r>-50?'Soğuk':'Düşman'}
function pwWord(p){return p<45?'Zayıf':p<65?'Denk':p<80?'Güçlü':'Çok güçlü'}
const isSultan=()=>S.p.phase==='padisah';
function title(){const p=S.p;return p.phase==='padisah'?(p.unvan==='Han'?`Sultan ${p.name} Han`:`${p.unvan} ${p.name}`):p.phase==='surgun'?`Firari ${p.name}`:`Şehzade ${p.name}`}
function role(){const p=S.p;return{bebek:'Bebek',cocuk:eduL(),sancak:p.sancak+' sancakbeyi',padisah:`${p.reign}. saltanat yılı`+(S.naib&&!S.naib.bitti?' · naibli':''),kafes:'Kafes\'te',surgun:'Sürgünde'}[p.phase]||''}
/* olay kayıtları: olaylar/*.js EVS'ye ekler, sistemler SP'ye özel olay ekler, kişi menülerine XACTS ile eylem eklenir */
const EVS=[],SP={},XACTS=[];

/* Ocak = 0. Eski v3 kayıtları yıl başından devam eder. */
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const adimAy=()=>[3,4].includes(SET.adim)?SET.adim:12;
const adimAdi=()=>adimAy()===12?'1 yıl':adimAy()+' ay';
const gecenAy=()=>S?.ay||0;
const kalanAy=(yil,ay=0)=>(yil-S.year)*12+ay-gecenAy();
const ayli=()=>adimAy()<12||gecenAy()>0;
function yasMetni(yas,ay=0){
 return ay?(yas?yas+' yaş '+ay+' ay':ay+' ay'):yas+' yaş'
}
function aySure(n){
 const yil=Math.floor(n/12),ay=n%12;
 return [yil&&yil+' yıl',ay&&ay+' ay'].filter(Boolean).join(' ')||'0 ay'
}
function tarihMetni(yil,ay){
 return ay||adimAy()<12?AYLAR[ay||0]+' '+yil:String(yil)
}
