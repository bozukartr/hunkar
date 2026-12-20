/* random.js — rastgelelik yardımcıları ve isim havuzları */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
const chance=p=>Math.random()<p;
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b};
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $=i=>document.getElementById(i);

const MN=['Ahmed','Mehmed','Selim','Murad','Bayezid','Orhan','Osman','Mustafa','Süleyman','Korkud','Cem','Alaeddin','Kasım','İbrahim','Mahmud','Yusuf','Şehinşah','Abdullah','Halil','Yakub','Ömer','Hasan','Hüseyin','Davud','Emir','Musa','İsa','Kemal','Rüstem','Hızır'];
const FN=['Hatice','Gülbahar','Mihrimah','Nurbanu','Safiye','Gülfem','Şehsuvar','Hümaşah','Ayşe','Fatma','Esma','Gevherhan','Hanzade','Dilaşub','Mahfiruze','Gülnuş','Şahhuban','Nilüfer','Şebsefa','Rabia','Emine','Zeynep','Hafsa','Mihrişah','Bezmiâlem','Pertevniyal'];
const PRE=['Kara','Koca','Topal','Damat','Hadım','Çelebi','Gedik','Sarı','Kemankeş','Boşnak','Arnavud','Kuyucu','Hersekzade','Lala','Semiz','Tiryaki','Uzun','Kalaylıkoz'];
/* hocalar kurgusaldır: gerçek âlimlerin adları farklı yüzyıllarda yaşadıkları için kullanılmaz */
const HOCA=['Molla Ahmed Efendi','Hoca Yusuf Efendi','Mevlânâ Hasan Efendi','Molla Kasım Efendi','Hoca Mahmud Efendi','Molla Abdullah Efendi','Mevlânâ Davud Efendi','Hoca Halil Efendi'];
const BEYIT=['Gönül bir bülbül olmuş, gül bahçesinde inler','Saray-ı dil yıkıldı, bir bakışın onarır','Kalem ağlar, mürekkep dökülür sabaha dek','Ne taç kalır ne taht; kalır bir hoş sadâ','Bir lâle açtı bahar, felek yine döndü','Ey saba, götür selâmım ol serv-i revâna','Dünya bir han imiş, biz de misafir','Sabah yeli eser, ah ile uyanır gönül'];
const KONU=['Acem şiiri','eski seferler','yıldızlar','satranç','av hikâyeleri','çocukluk anıları','Hint baharatları','Frenk diyarı','rüyalar','at cinsleri'];
