/* sinir.js — Atlas üzerinde Memâlik-i Şâhâne sınırları
 Her eyalet merkezinin çevresinde, komşu merkezlere göre bölünmüş bir bölge (Voronoi hücresi) çizilir;
 bölge, merkezin etki yarıçapıyla sınırlanır ve KARA poligonuyla denizden kırpılır.
 Sahip olunan bölgeler birleşik bir toprak olarak, haraçgüzar devletlerinkiler taralı olarak gösterilir.
 Sınırlar temsilîdir; gerçek eyalet sınırı verisi değildir. Koordinatlar Atlas kâğıdınınkilerdir. */
const SINIR_ARA={Napoli:[14.25,40.85],Roma:[12.5,41.9],Kiev:[30.52,50.45],Tahran:[51.4,35.7],İsfahan:[51.67,32.65],Hemedan:[48.5,34.8],
 Basra:[47.8,30.5],Hicaz:[38.6,26.5],Necid:[45,26.5],Trablusgarp:[13.2,32.9],Bingazi:[20.07,32.1],Tunus:[10.2,36.8],Viyana:[16.37,48.21],
 Kırım:[34.1,44.9],Ragusa:[18.1,42.65],Moskova:[37.6,55.7],Erdel:[23.6,46.77]};
/* geniş eyaletlerin etki yarıçapı daha büyüktür */
const SINIR_GENIS=new Set(['Mısır','Bağdat','Anadolu','Rûm','Budin','Erzurum','Diyarbekir','Şam','Halep','Rumeli','Bosna','Temeşvar','Eflak','Boğdan','Kırım','Hicaz','Necid','Basra','Trablusgarp','Bingazi','Kudüs']);
/* bazı devletlerin sınır hesabındaki merkezi, haritadaki iğneden farklıdır (ör. Eflak'ın Tuna'nın kuzeyinde kalması için) */
const SINIR_KONUM={Eflak:[25.4,45.3],'Eflak Voyvodalığı':[25.4,45.3],Boğdan:[27.2,47.4]};
const kxy=([lon,lat])=>[(lon-9)*60,(53-lat)*75];
/* sahiplik: 2 = Osmanlı, 1 = haraçgüzar (ve 1478–1783 Kırım), 0 = başkası.
 Hiçbir devletin eyaleti olmayan şehirler (ör. Edirne, Gelibolu) en yakın eyalet merkezinin sahibine bağlanır. */
function sinirSiteleri(){const own=new Set(S.prov.map(v=>v.n)),trib=new Set(),yab=new Set(),sites=new Map();
 S.nat.forEach(n=>{const t=n.trib?trib:yab;(n.p||[]).forEach(x=>t.add(x));t.add(n.n)});
 /* tarihte ortadan kalkmış devletlerin toprakları (Bizans, Bulgar, Karaman…) Osmanlı'ya geçmiş sayılır */
 NATS.forEach(n=>{if(n.y1&&S.year>n.y1&&!S.nat.some(x=>x.n===n.n)){(n.p||[]).forEach(x=>{if(!yab.has(x)&&!trib.has(x))own.add(x)});own.add(n.n)}});
 Object.keys(SINIR_ARA).forEach(n=>yab.add(n));if(S.year>=1478&&S.year<1783){yab.delete('Kırım');trib.add('Kırım')}
 const add=(name,ll)=>{ll=SINIR_KONUM[name]||ll;if(!ll)return;const k=ll[0].toFixed(2)+','+ll[1].toFixed(2);let s=sites.get(k);
  if(!s)sites.set(k,s={xy:kxy(ll),c:-1,r:235,names:[]});s.names.push(name);
  const c=own.has(name)?2:trib.has(name)?1:yab.has(name)?0:-1;if(c>s.c)s.c=c;if(SINIR_GENIS.has(name))s.r=330};
 Object.entries(places).forEach(([n,ll])=>add(n,ll));Object.entries(statesGeo).forEach(([n,ll])=>add(n,ll));Object.entries(SINIR_ARA).forEach(([n,ll])=>add(n,ll));
 const all=[...sites.values()],sahipli=all.filter(s=>s.c>=0);
 all.filter(s=>s.c<0).forEach(s=>{let best=null,bd=1e18;sahipli.forEach(q=>{const d=(q.xy[0]-s.xy[0])**2+(q.xy[1]-s.xy[1])**2;if(d<bd){bd=d;best=q}});s.c=best?best.c:0});
 return all}
/* yarıçap çemberinden başlayıp komşu merkezlerin orta dikmeleriyle kırpılan hücre; her kenar komşu indeksiyle etiketli (-1: dış yay) */
function sinirHucre(i,sites){const s=sites[i],[px,py]=s.xy,N=36;
 let poly=[];for(let k=0;k<N;k++){const a=k/N*Math.PI*2;poly.push({x:px+Math.cos(a)*s.r,y:py+Math.sin(a)*s.r,l:-1})}
 sites.forEach((q,j)=>{if(j===i||!poly.length)return;const[qx,qy]=q.xy,dx=qx-px,dy=qy-py,d2=dx*dx+dy*dy;if(d2>4*s.r*s.r||d2<1)return;
  const c=(qx*qx+qy*qy-px*px-py*py)/2,f=v=>dx*v.x+dy*v.y-c,inside=v=>f(v)<=0;
  const out=[];for(let k=0;k<poly.length;k++){const a=poly[(k+poly.length-1)%poly.length],b=poly[k],L=b.l;
   const I=()=>{const fa=f(a),fb=f(b),t=fa/(fa-fb);return{x:a.x+(b.x-a.x)*t,y:a.y+(b.y-a.y)*t}};
   if(inside(b)){if(!inside(a))out.push({...I(),l:j});out.push({x:b.x,y:b.y,l:L})}else if(inside(a))out.push({...I(),l:L})}
  poly=out});
 return poly}
function sinirSVG(){const sites=sinirSiteleri(),f=v=>Math.round(v);
 let fill={2:'',1:''},line={2:'',1:''};
 sites.forEach((s,i)=>{if(!s.c)return;const poly=sinirHucre(i,sites);if(poly.length<3)return;
  fill[s.c]+='M'+poly.map(v=>f(v.x)+' '+f(v.y)).join('L')+'Z';
  poly.forEach((b,k)=>{const a=poly[(k+poly.length-1)%poly.length];const o=b.l<0?0:sites[b.l].c;
   if(b.l<0||(s.c===2?o!==2:o===0))line[s.c]+=`M${f(a.x)} ${f(a.y)}L${f(b.x)} ${f(b.y)}`})});
 return`<svg viewBox="0 0 2760 2100" width="2760" height="2100" aria-hidden="true"><defs>
  <clipPath id="karaKirp"><path clip-rule="evenodd" d="${KARA}"/></clipPath>
  <pattern id="harac" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="18" height="18" fill="#c99a2e1f"/><path d="M0 0V18" stroke="#b5832299" stroke-width="5"/></pattern></defs>
  <g clip-path="url(#karaKirp)">
   <path class="sn-tf" d="${fill[1]}" fill="url(#harac)"/>
   <path class="sn-of" d="${fill[2]}"/>
   <path class="sn-tl" d="${line[1]}" vector-effect="non-scaling-stroke"/>
   <path class="sn-oh" d="${line[2]}" vector-effect="non-scaling-stroke"/>
   <path class="sn-ol" d="${line[2]}" vector-effect="non-scaling-stroke"/>
  </g></svg>`}
