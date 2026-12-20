/* pwa.js — iOS ve Android için PWA katmanı: service worker, ana ekrana ekleme, iOS dokunma titreşimi, kayıt güvenliği */
const IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const STANDALONE=(()=>{try{return matchMedia('(display-mode: standalone)').matches||navigator.standalone===true}catch(e){return false}})();
document.documentElement.classList.toggle('standalone',STANDALONE);
document.documentElement.classList.toggle('ios',IOS);
/* Service worker: yalnızca kendi sitesinde (ör. GitHub Pages) çalışır; korumalı önizlemede sessizce atlanır */
try{if('serviceWorker' in navigator&&window.isSecureContext&&location.protocol==='https:'&&window.top===window.self)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}catch(e){}
/* iOS Safari titreşim API'sini desteklemez; iOS 18+ "switch" onay kutusuna dokunuşta hafif bir titreşim verir */
let _hapLbl=null;
function iosTick(){if(!IOS)return;try{if(!_hapLbl){_hapLbl=document.createElement('label');_hapLbl.setAttribute('aria-hidden','true');_hapLbl.style.cssText='position:fixed;left:-99px;top:-99px;opacity:0;pointer-events:none';const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');_hapLbl.appendChild(i);document.body.appendChild(_hapLbl)}_hapLbl.click()}catch(e){}}
/* iOS ana ekran uygulamaları arka plana atılınca kapatılabilir: her fırsatta kaydet */
addEventListener('pagehide',()=>{if(S)save()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&S)save()});
/* Yakınlaştırma hareketlerini engelle */
document.addEventListener('gesturestart',e=>e.preventDefault());
/* Yükleme önerisi */
let _bip=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();_bip=e;if($('start').classList.contains('on'))showStart()});
function installHint(){if(STANDALONE)return'';try{if(localStorage.getItem('hunkar.kurma')==='gizle')return''}catch(e){}
 if(_bip)return`<div class="inst"><img src="icons/icon-120.png" alt=""><div><b>Hünkâr'ı yükle</b><small>Ana ekranından tam ekran oyna, çevrimdışı da çalışsın.</small></div><button id="instBtn">Yükle</button><button class="ix" id="instX" aria-label="Kapat">×</button></div>`;
 if(IOS)return`<div class="inst"><img src="icons/icon-120.png" alt=""><div><b>Ana ekrana ekle</b><small>Safari'de <svg viewBox="0 0 20 24" width="13" height="16" aria-label="Paylaş"><path d="M10 15V2M5 6l5-5 5 5M3 10v12h14V10" fill="none" stroke="currentColor" stroke-width="2"/></svg> Paylaş'a, ardından "Ana Ekrana Ekle"ye dokun. Tam ekran ve çevrimdışı oynarsın.</small></div><button class="ix" id="instX" aria-label="Kapat">×</button></div>`;
 return''}
document.addEventListener('click',e=>{if(e.target.id==='instBtn'&&_bip){_bip.prompt();_bip.userChoice.finally(()=>{_bip=null;showStart()})}
 if(e.target.id==='instX'){try{localStorage.setItem('hunkar.kurma','gizle')}catch(x){}const el=e.target.closest('.inst');if(el)el.remove()}});
