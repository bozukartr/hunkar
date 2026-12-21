/* art/simgeler.webp — 8 sütun, 8 satır. Anahtarlar oyun verisinden bağımsız
   çizim konumlarıdır. Aynı nesne tüm ekranlarda aynı kareyi kullanır. */
const SIMGELER=[
 'kisrak','at','tay','yetis','kohlan','sam','yay','hancer',
 'kaftan','kurk','sorguc','yuzuk','tespih','ud','ney','divan',
 'kutuphane','murakka','sahin','kedi','aslan','kosk','kasir','mendil',
 'ipek','tepsi','bilezik','kutu','porselen','baharat','ayna','hali',
 'kahve','saat','kagit','keten','harita','fildisi','hazine','adalet',
 'ferman','ordu','gemi','carsi','kale','saray','kandil','lale',
 'Bursa','Edirne','İstanbul','Amasya','besik','ders','sancak','taht',
 'kafes','heybe','hekim','kalp','kalem','mektup','mehter','sofra'
];
const simgeKonum=new Map(SIMGELER.map((key,i)=>[key,i]));
function simge(key){
 const i=simgeKonum.get(key);
 if(i===undefined)return '';
 return `<span class="simge" data-simge="${key}" aria-hidden="true" style="background-position:${(i%8)*100/7}% ${Math.floor(i/8)*100/7}%"></span>`;
}
const sehirSimge=city=>({Manisa:'kosk',Konya:'ney'}[city]||city);
const evreSimge={bebek:'besik',cocuk:'ders',sancak:'sancak',padisah:'taht',kafes:'kafes',surgun:'heybe'};
const pazarSimge={
 'Çin porseleni':'porselen','Hint baharatı':'baharat','Venedik aynası':'ayna','Acem halısı':'hali',
 'Yemen kahvesi':'kahve','Frenk saati':'saat','Semerkant kâğıdı':'kagit','Mısır keteni kaftan':'keten',
 'Eski bir harita':'harita','Habeş fildişi':'fildisi'
};
const bolumSimge={
 'İmar':'saray',Maliye:'hazine',Ordu:'ordu',Donanma:'gemi','Asayiş':'kale','Din ve ilim':'ders',
 'Çarşı':'carsi','Taşra':'kale',Saray:'taht','Dış işleri':'mektup',Vezirlere:'ferman',
 Toprak:'kosk',Adalet:'adalet',Reaya:'sofra'
};
const eylemSimge={
 kfkitap:'divan',kfmusiki:'ud',kfhat:'kalem',kftesbih:'tespih',kftaraf:'mektup',kfkac:'heybe',kfdarbe:'ordu',
 sgmek:'mektup',sgdil:'murakka',sgyas:'kosk',sgaf:'ferman',sgord:'ordu',
 hk:'hekim',hkp:'baharat',hki:'kutu',dsifa:'kalp',
 agla:'besik',gul:'kalp',emek:'saray',baba0:'taht',ders:'ders',kir:'lale',ozel:'murakka',babaz:'taht',
 adalet:'adalet',imar:'kosk',ziyafet:'sofra',vergiT:'hazine',bahsis:'kutu',ulema:'ders',arz:'mektup',nakil:'harita',akin:'sancak',
 divan:'saray',sefer:'ordu',asker:'sancak',tersane:'gemi',bahsis2:'hazine',teftisO:'kohlan',hizmet:'sofra',
 unvan:'sorguc',idam:'ferman',selamlik:'kaftan',insa:'kosk',nedimM:'ud',
 hkilic:'sam',hok:'yay',hhat:'kalem',siir:'divan',hmusiki:'ud',hkuyum:'yuzuk',
 kitap:'kutuphane',tefekkur:'tespih',perhiz:'sofra',hamam:'mendil',ziyaret:'kandil',
 cirit:'at',fasil:'ney',kayik:'gemi',karagoz:'kandil',bahce:'lale',av:'sahin',gezi:'heybe',harem:'kalp',tebdil:'keten',
 divanD:'divan',nazire:'kalem',yuzukY:'yuzuk',yayY:'yay',levha:'murakka',minyatur:'kagit',laleY:'lale',nisan:'yay',
 mesire:'kosk',iftar:'sofra',sohbetM:'ders',bayram:'kaftan',mehter:'mehter',hac:'heybe',inziva:'tespih',nasihatname:'mektup',
 sadaka:'sofra',vakif:'saray',hz2ak:'hazine',ak2hz:'kutu'
};
const olaySimge={
 ...bolumSimge,Aile:'kalp',Harem:'kalp',Kişiler:'kalp',Sağlık:'hekim',Sancak:'sancak',Taht:'taht',Kanun:'adalet',
 'İsyan':'ordu',Sefer:'sancak',Savaş:'ordu',Muharebe:'ordu',Enderun:'ders',Eğitim:'murakka',Hüner:'kalem',
 Ulema:'ders',Misafir:'heybe',Diplomasi:'mektup',Arzuhal:'ferman',Halk:'carsi',Kafes:'kafes','Sürgün':'heybe',
 'Meydan okuma':'sam'
};
function olayResmi(id,d,cat){
 if(id==='tuccar')return pazarSimge[d.it]||'carsi';
 return ({kahve:'kahve',lale:'lale',harita:'harita',oyuncak:'tay',ilkSoz:'besik',culus:'taht',duello:'sam',korsan:'gemi',venedikGemi:'gemi'})[id]
  ||olaySimge[(cat||'').split(' · ')[0]];
}
function esyaBaslik(k,name,info){
 return `<div class="esya-baslik">${simge(k)}<div><small>${esc(itm(k).c)}</small><h3>${esc(name)}</h3><p>${info}</p></div></div>`;
}
