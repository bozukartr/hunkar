/* para.js — akçe, fiyat seviyesi ve iki ayrı hazine
 Hazine-i Âmire (Dış Hazine): devletin hazinesi. S.st.ha gerçek akçe bakiyesidir.
   Eski etki dilindeki "hz±N", yıllık vergi gelirinin %N'i kadar akçe demektir; S.st.hz bu birimle okunur ve yazılır.
 İç Hazine / Kese-i hümâyun: padişahın ve şehzadenin şahsi parası. S.p.akce gerçek akçedir.
   Etki dilindeki "akce±N", 1500 yılı fiyatlarıyla N bin akçe demektir; yılın fiyat seviyesine göre çevrilir.
 Gelir çapaları merkezî hazinenin yıllık gelirine dayanır (yaklaşık; 1567–1690 arası yayımlanmış bütçe icmallerinden,
 öncesi ve sonrası tahmindir). Fiyat seviyesi, akçenin gümüş ayarındaki düşüşleri (özellikle 1585–86) yansıtır. */
const GELIR=[[1300,.6e6],[1360,6e6],[1400,22e6],[1453,60e6],[1495,105e6],[1527,250e6],[1567,348e6],[1582,314e6],[1652,517e6],[1669,612e6],[1687,700e6],[1690,566e6],[1720,900e6],[1750,1.4e9],[1800,2.6e9],[1840,4e9]];
const FIYAT=[[1300,1],[1450,1],[1490,1.05],[1550,1.3],[1580,1.6],[1590,2.6],[1620,3],[1660,3.4],[1700,4],[1750,5],[1800,9],[1840,14]];
function ara(T,y){if(y<=T[0][0])return T[0][1];for(let i=1;i<T.length;i++)if(y<=T[i][0]){const[a,b]=T[i-1],[c,d]=T[i];return b+(d-b)*(y-a)/(c-a)}return T[T.length-1][1]}
const PI=y=>ara(FIYAT,y||S.year);
/* N bin akçe (1500 fiyatıyla) → bu yılın gerçek akçesi */
const kA=n=>Math.round(n*1000*PI());
/* akçe biçimi: 1.250 · 45 bin · 1,2 milyon · 3,4 milyar */
function fA(a,kisa){a=Math.round(a);const s=a<0?'−':'',x=Math.abs(a),f=(v,d)=>v.toFixed(d).replace('.',',').replace(/,0+$/,'');
 const t=x>=1e9?f(x/1e9,x<1e10?2:1)+(kisa?' mr':' milyar'):x>=1e6?f(x/1e6,x<1e7?1:0)+(kisa?' mn':' milyon'):x>=1e4?Math.round(x/1e3)+' bin':x.toLocaleString('tr-TR');
 return s+t+(kisa?'':' akçe')}
const fK=n=>fA(kA(n));
/* devletin yıllık vergi geliri (vergi oranı ve kanunlar hariç taban) */
function gelirTaban(){const st=S.st;if(!st)return ara(GELIR,S.year||1500);if(!st.gk){st.gk=ara(GELIR,S.year)/Math.max(1,sumW());st.gy=S.year}
 return Math.max(2e5,sumW()*st.gk*PI(S.year)/PI(st.gy))}
const birim=()=>gelirTaban()/100;
const provGelir=v=>v.w/Math.max(1,sumW())*gelirTaban();
const fH=n=>fA(n*birim());
/* S.st.hz: hazinedeki akçenin yıllık gelire oranı (%). Okunur ve yazılır; gerçek bakiye S.st.ha'dadır. */
function hazineBagla(){const st=S.st;if(!st)return;
 if(st.ha==null){const v=typeof st.hz==='number'?st.hz:30;delete st.hz;st.ha=Math.round(v*birim())}
 const d=Object.getOwnPropertyDescriptor(st,'hz');if(d&&d.get)return;if(d)delete st.hz;
 Object.defineProperty(st,'hz',{configurable:true,enumerable:false,get(){return Math.round(st.ha/birim())},set(v){st.ha=Math.round(Math.max(-150,Math.min(400,v))*birim())}})}
/* şahsi kese gelirleri (yıllık) */
function keseYil(){const p=S.p;let a=0,t='';
 if(p.phase==='cocuk'){a=kA(R(2,6));t='Bayram harçlığı'}
 else if(p.phase==='sancak'){const w={Manisa:1.3,Amasya:1.2,Konya:1.15,'Kütahya':1.1,Trabzon:1.05}[p.sancak]||1;a=Math.round(Math.max(kA(15),gelirTaban()*R(45,85)/10000*w));t='Sancak hassı'}
 else if(p.phase==='padisah'){a=Math.round(gelirTaban()*(.035+(S.prov.some(v=>v.n==='Mısır')?.02:0))*(R(90,110)/100));t='İç Hazine geliri'}
 else if(p.phase==='kafes'){a=kA(R(6,14));t='Yevmiye'}
 if(a>0){p.akce+=a;S.keseSon=[t,a]}else S.keseSon=null}
