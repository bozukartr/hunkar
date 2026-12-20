/* minigame.js — ok atışı (zamanlama) ve Kafes'ten kaçış (labirent) mini oyunları */
function mgOpen(html){const m=$('mg');m.innerHTML=html;m.classList.add('on')}
function mgClose(){const m=$('mg');m.classList.remove('on');m.innerHTML=''}

/* Ok atışı: ibre gidip gelir, hedefin ortasında durdur. shots atış, sonuç 0..1 */
function miniOk(o,cb){const shots=o.shots||3,res=[];let pos=0,dir=1,raf=0,last=0,busy=false;const sp=(o.speed||1)*(.9+Math.random()*.3);
 mgOpen(`<div class="mgc"><h2>${esc(o.title)}</h2><p>${esc(o.sub||'İbre hedefin ortasındayken bırak.')}</p>
 <div class="tgt"><div class="z z1"></div><div class="z z2"></div><div class="z z3"></div><div class="ndl" id="ndl"></div></div>
 <div class="shots" id="shots">${Array.from({length:shots},()=>'<i></i>').join('')}</div>
 <button class="mgb" id="mgShoot">Bırak!</button><p class="mgr" id="mgRes"></p></div>`);
 const ndl=$('ndl');
 const loop=t=>{const dt=last?Math.min(40,t-last):16;last=t;if(!busy){pos+=dir*dt*.11*sp*(1+res.length*.18);if(pos>=100){pos=100;dir=-1}if(pos<=0){pos=0;dir=1}ndl.style.left=pos+'%'}raf=requestAnimationFrame(loop)};
 raf=requestAnimationFrame(loop);
 const shoot=()=>{if(busy)return;tap(true);busy=true;const d=Math.abs(pos-50);const sc=d<5?1:d<12?.7:d<22?.35:0;res.push(sc);
  const dots=$('shots').children;dots[res.length-1].className=sc>=1?'p':sc>=.7?'g':sc>0?'o':'m';
  $('mgRes').textContent=sc>=1?'Tam on ikiden!':sc>=.7?'Çok iyi!':sc>0?'Hedefte.':'Iska!';
  setTimeout(()=>{busy=false;if(res.length>=shots){cancelAnimationFrame(raf);const avg=res.reduce((a,b)=>a+b,0)/shots;setTimeout(()=>{mgClose();cb(avg)},500)}},650)};
 $('mgShoot').onclick=shoot;$('mg').onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();shoot()}};$('mgShoot').focus()}

/* Kaçış: muhafız her hamlende iki adım atar; önce yatay, sonra dikey. Duvarlar ona engel olur. */
function miniKacis(o,cb){const N=o.n||6;let g,pl,gd,ex,over=false;
 const free=(x,y)=>x>=0&&y>=0&&x<N&&y<N&&!g[y][x];
 const path=()=>{const seen=new Set(['0,'+(N-1)]),q=[[0,N-1]];while(q.length){const[x,y]=q.shift();if(x===N-1&&y===0)return true;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{const k=(x+a)+','+(y+b);if(free(x+a,y+b)&&!seen.has(k)){seen.add(k);q.push([x+a,y+b])}})}return false};
 do{g=Array.from({length:N},()=>Array.from({length:N},()=>Math.random()<.24));g[N-1][0]=false;g[0][N-1]=false;g[Math.floor(N/2)][N-2]=false}while(!path());
 pl=[0,N-1];ex=[N-1,0];gd=[N-2,Math.floor(N/2)];
 const draw=()=>{let h='';for(let y=0;y<N;y++)for(let x=0;x<N;x++){const c=g[y][x]?'w':(x===ex[0]&&y===ex[1])?'e':'';const who=(x===pl[0]&&y===pl[1])?'<span class="me"></span>':(x===gd[0]&&y===gd[1])?'<span class="gu"></span>':'';h+=`<div class="gc ${c}">${who}</div>`}$('grid').innerHTML=h};
 mgOpen(`<div class="mgc"><h2>${esc(o.title||'Kafes\'ten kaçış')}</h2><p>Altın kapıya ulaş. Muhafız her hamlende iki adım atar: önce yana, sonra aşağı-yukarı. Duvarları kalkan olarak kullan.</p>
 <div class="grid" id="grid" style="grid-template-columns:repeat(${N},minmax(0,1fr))"></div>
 <div class="dpad"><span></span><button data-m="0,-1" aria-label="Yukarı">▲</button><span></span><button data-m="-1,0" aria-label="Sol">◀</button><button data-m="0,0" aria-label="Bekle">•</button><button data-m="1,0" aria-label="Sağ">▶</button><span></span><button data-m="0,1" aria-label="Aşağı">▼</button><span></span></div>
 <p class="mgr" id="mgRes"></p></div>`);
 draw();
 const end=ok=>{over=true;$('mgRes').textContent=ok?'Kaçtın!':'Yakalandın!';tap(true);setTimeout(()=>{mgClose();cb(ok)},900)};
 const mv=(a,b)=>{if(over)return;const nx=pl[0]+a,ny=pl[1]+b;if((a||b)&&!free(nx,ny))return;tap();pl=[nx,ny];
  if(pl[0]===ex[0]&&pl[1]===ex[1]){draw();return end(true)}
  for(let s=0;s<2;s++){const dx=Math.sign(pl[0]-gd[0]),dy=Math.sign(pl[1]-gd[1]);if(dx&&free(gd[0]+dx,gd[1]))gd=[gd[0]+dx,gd[1]];else if(dy&&free(gd[0],gd[1]+dy))gd=[gd[0],gd[1]+dy];if(gd[0]===pl[0]&&gd[1]===pl[1]){draw();return end(false)}}
  draw()};
 $('mg').onclick=e=>{const b=e.target.closest('[data-m]');if(b){const[a,c]=b.dataset.m.split(',').map(Number);mv(a,c)}};
 $('mg').onkeydown=e=>{const m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();mv(...m)}};
 let sx=0,sy=0;$('grid').ontouchstart=e=>{sx=e.touches[0].clientX;sy=e.touches[0].clientY};$('grid').ontouchend=e=>{const dx=e.changedTouches[0].clientX-sx,dy=e.changedTouches[0].clientY-sy;if(Math.max(Math.abs(dx),Math.abs(dy))<24)return;Math.abs(dx)>Math.abs(dy)?mv(Math.sign(dx),0):mv(0,Math.sign(dy))};
 $('mg').tabIndex=-1;$('mg').focus()}
