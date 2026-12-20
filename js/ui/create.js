/* create.js — Yeni Hayat ekranı: rastgele hayat ya da özel hayat (ad, doğum yeri, anne, sıra, dönem, huy, zorluk, kader puanları) */
const CR={nm:'',sehir:'İstanbul',anne:'Haseki',sira:'Ortanca',era:'yukselme',tr:'Rastgele',df:'normal',pts:{hp:0,hap:0,sm:0,ch:0}};
const POOL=12;
function crGrid(key,obj,desc){return`<div class="pickg">${Object.keys(obj).map(k=>`<button data-k="${key}" data-v="${esc(k)}" class="${CR[key]===k?'on':''}">${esc(obj[k].t||k)}<small>${esc(desc(obj[k],k))}</small></button>`).join('')}</div>`}
function showStart(){const has=!!loadSave();const left=POOL-Object.values(CR.pts).reduce((a,b)=>a+b,0);
 const trO={Rastgele:{}};STARTTR.forEach(t=>trO[t]={});
 $('start').innerHTML=`<div class="crw">
 <svg class="tug" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="none" stroke="#d9a521" stroke-width="3"/><path d="M30 78c10-30 22-46 30-50 8 4 20 20 30 50" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M40 78V44M52 78V36M68 78V36M80 78V44" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M24 84c20 10 52 10 72 0" fill="none" stroke="#c4302b" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="22" r="5" fill="#d9a521"/></svg>
 <h1>Hünkâr</h1><p class="lead">Şehzade olarak doğ, taht kavgasından sağ çık, imparatorluğu yönet.</p>
 ${has?'<button class="btn" id="contBtn">Kaldığın yerden devam et</button>':''}
 <button class="btn r" id="rndBtn">Rastgele hayat</button>
 <h2 class="crh">Özel hayat</h2>
 <label class="lb" for="nmIn">Adın</label><div class="nmrow"><input id="nmIn" maxlength="16" placeholder="Boş bırakırsan rastgele" value="${esc(CR.nm)}"><button class="dice" id="dice" aria-label="Rastgele ad">⚄</button></div>
 <label class="lb">Doğum yeri</label>${crGrid('sehir',SEHIR,o=>o.d)}
 <label class="lb">Annen</label>${crGrid('anne',ANNE,o=>o.d)}
 <label class="lb">Doğum sırası</label>${crGrid('sira',SIRA,o=>o.d)}
 <label class="lb">Dönem</label>${crGrid('era',ERA,o=>o.y+' · '+o.d)}
 <label class="lb">Huyu</label>${crGrid('tr',trO,(o,k)=>k==='Rastgele'?'Kader seçsin':TR[k])}
 <label class="lb">Zorluk</label>${crGrid('df',Object.fromEntries(Object.entries(DIFF).map(([k,v])=>[k,{t:v[0],d:v[2]}])),o=>o.d)}
 <label class="lb">Kader puanları <span id="left">${left}</span> / ${POOL}</label>
 <div class="pts">${[['hp','Sağlık'],['hap','Mutluluk'],['sm','Zekâ'],['ch','Karizma']].map(([k,l])=>`<div><span>${l}</span><button data-pt="${k}" data-d="-1" aria-label="${l} azalt">−</button><b>+${CR.pts[k]*3}</b><button data-pt="${k}" data-d="1" aria-label="${l} artır" ${left<=0||CR.pts[k]>=6?'disabled':''}>+</button></div>`).join('')}</div>
 <button class="btn r" id="newBtn">Bu hayata başla</button>
 <button class="btn o" id="ribBtn">Lakap koleksiyonu (${Object.keys(ribs).length}/${LAKAP.length})</button>
 <p class="fine">Prototip · kurgusal Âl-i Tuğrul hanedanı</p></div>`;
 $('start').classList.add('on')}
$('start').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tap();
 if(b.dataset.k){CR[b.dataset.k]=b.dataset.v;CR.nm=$('nmIn').value;const y=$('start').scrollTop;showStart();$('start').scrollTop=y;return}
 if(b.dataset.pt){const k=b.dataset.pt,d=+b.dataset.d,left=POOL-Object.values(CR.pts).reduce((a,c)=>a+c,0);if(d>0&&left<=0)return;CR.pts[k]=Math.max(0,Math.min(6,CR.pts[k]+d));CR.nm=$('nmIn').value;const y=$('start').scrollTop;showStart();$('start').scrollTop=y;return}
 if(b.id==='dice'){$('nmIn').value=pick(MN);CR.nm=$('nmIn').value;return}
 if(b.id==='contBtn'){S=loadSave();if(S)begin();return}
 if(b.id==='rndBtn'){newLife(null,{rnd:1});begin();return}
 if(b.id==='newBtn'){CR.nm=$('nmIn').value;newLife(null,{...CR,pts:{...CR.pts}});begin();return}
 if(b.id==='ribBtn'){$('stack').classList.add('over');push(()=>ribsScr(true))}});
