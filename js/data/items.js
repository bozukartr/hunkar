/* items.js — eşya kataloğu (kategori, fiyat: bin akçe 1500 fiyatıyla, etki, yıllık etki) */
const ITEMCAT=['Atlar','Silahlar','Giyim','Mücevher','Musiki','Kitaplar','Hayvanlar','Köşkler'];
const ITEMS=[
 {k:'kisrak',c:'Atlar',t:'Rumeli kısrağı',p:3,s:'Sağlam ve uysal',f:'hp+2 hap+2'},
 {k:'at',c:'Atlar',t:'Arap atı',p:12,s:'Karizma +3 · avda kaza riski yarı',f:'ch+3'},
 {k:'tay',c:'Atlar',t:'Tay',p:2,gizli:1,s:'Kendi ahırında doğdu',f:''},
 {k:'yetis',c:'Atlar',t:'Ahırında yetişmiş at',p:20,gizli:1,s:'Sana çok bağlı · karizma',f:'ch+3'},
 {k:'kohlan',c:'Atlar',t:'Küheylan aygır',p:40,s:'Karizma +5 · ciritte üstünlük',f:'ch+5 hap+3'},
 {k:'sam',c:'Silahlar',t:'Şam işi kılıç',p:8,s:'Kılıç +5',f:'hu.kilic+5'},
 {k:'yay',c:'Silahlar',t:'Usta işi Türk yayı',p:2,s:'Okçuluk +6',f:'hu.ok+6'},
 {k:'hancer',c:'Silahlar',t:'Mücevherli hançer',p:15,s:'Karizma +2, mutluluk +3',f:'ch+2 hap+3'},
 {k:'kaftan',c:'Giyim',t:'Kemhâ kaftan',p:4,s:'Karizma +2',f:'ch+2'},
 {k:'kurk',c:'Giyim',t:'Samur kürk',p:25,s:'Karizma +4',f:'ch+4'},
 {k:'sorguc',c:'Giyim',t:'Elmas sorguç',p:80,s:'Karizma +5, itibar +3',f:'ch+5 itb+3'},
 {k:'yuzuk',c:'Mücevher',t:'Zümrüt yüzük',p:10,s:'Hediye etmeye de uygun',f:'hap+3'},
 {k:'tespih',c:'Mücevher',t:'Kehribar tespih',p:1,s:'Ulema hoşnut olur',f:'hap+1 itb+1'},
 {k:'ud',c:'Musiki',t:'Sedef kakmalı ud',p:3,s:'Musiki +6',f:'hu.musiki+6'},
 {k:'ney',c:'Musiki',t:'Mevlevî neyi',p:0.4,s:'Musiki +3, mutluluk +2',f:'hu.musiki+3 hap+2'},
 {k:'divan',c:'Kitaplar',t:'Nadir bir şiir divanı',p:5,s:'Şiir +5',f:'hu.siir+5 sm+1'},
 {k:'kutuphane',c:'Kitaplar',t:'Özel kütüphane',p:60,s:'Zekâ +5, her yıl +1',f:'sm+5',y:'sm+1'},
 {k:'murakka',c:'Kitaplar',t:'Hat murakkaı',p:8,s:'Hat +5',f:'hu.hat+5'},
 {k:'sahin',c:'Hayvanlar',t:'Av şahini',p:6,s:'Avda daha çok av',f:'hap+4'},
 {k:'kedi',c:'Hayvanlar',t:'Van kedisi',p:0.2,s:'Her yıl mutluluk +1',f:'hap+4',y:'hap+1'},
 {k:'aslan',c:'Hayvanlar',t:'Aslan yavrusu',p:30,s:'Herkes konuşur · biraz tehlikeli',f:'ch+6 itb+4'},
 {k:'kosk',c:'Köşkler',t:'Bahçeli köşk',p:800,s:'Mutluluk +6, her yıl +1',f:'hap+6',y:'hap+1'},
 {k:'kasir',y0:1453,c:'Köşkler',t:'Boğaz\'da kasır',p:3000,s:'Mutluluk +10, her yıl +2',f:'hap+10',y:'hap+2'}
];
/* fiyatlar bin akçe, 1500 yılı fiyatıyla; para.js kA() ile o yılın akçesine çevrilir */
const HEDIYE=[{resim:'mendil',t:'İşlemeli mendil',p:.3,r:3},{resim:'ipek',t:'İpek kumaş',p:2,r:7},{resim:'tepsi',t:'Gümüş tepsi',p:5,r:11},{resim:'bilezik',t:'Altın bilezik',p:15,r:16},{resim:'kutu',t:'Mücevher kutusu',p:60,r:24}];
