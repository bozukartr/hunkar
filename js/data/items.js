/* items.js — eşya kataloğu (kategori, fiyat, etki, yıllık etki) */
const ITEMCAT=['Atlar','Silahlar','Giyim','Mücevher','Musiki','Kitaplar','Hayvanlar','Köşkler'];
const ITEMS=[
 {k:'kisrak',c:'Atlar',t:'Rumeli kısrağı',p:40,s:'Sağlam ve uysal',f:'hp+2 hap+2'},
 {k:'at',c:'Atlar',t:'Arap atı',p:90,s:'Karizma +3 · avda kaza riski yarı',f:'ch+3'},
 {k:'kohlan',c:'Atlar',t:'Küheylan aygır',p:160,s:'Karizma +5 · ciritte üstünlük',f:'ch+5 hap+3'},
 {k:'sam',c:'Silahlar',t:'Şam işi kılıç',p:60,s:'Kılıç +5',f:'hu.kilic+5'},
 {k:'yay',c:'Silahlar',t:'Usta işi Türk yayı',p:45,s:'Okçuluk +6',f:'hu.ok+6'},
 {k:'hancer',c:'Silahlar',t:'Mücevherli hançer',p:55,s:'Karizma +2, mutluluk +3',f:'ch+2 hap+3'},
 {k:'kaftan',c:'Giyim',t:'Kemhâ kaftan',p:35,s:'Karizma +2',f:'ch+2'},
 {k:'kurk',c:'Giyim',t:'Samur kürk',p:70,s:'Karizma +4',f:'ch+4'},
 {k:'sorguc',c:'Giyim',t:'Elmas sorguç',p:120,s:'Karizma +5, itibar +3',f:'ch+5 itb+3'},
 {k:'yuzuk',c:'Mücevher',t:'Zümrüt yüzük',p:50,s:'Hediye etmeye de uygun',f:'hap+3'},
 {k:'tespih',c:'Mücevher',t:'Kehribar tespih',p:20,s:'Ulema hoşnut olur',f:'hap+1 itb+1'},
 {k:'ud',c:'Musiki',t:'Sedef kakmalı ud',p:45,s:'Musiki +6',f:'hu.musiki+6'},
 {k:'ney',c:'Musiki',t:'Mevlevî neyi',p:15,s:'Musiki +3, mutluluk +2',f:'hu.musiki+3 hap+2'},
 {k:'divan',c:'Kitaplar',t:'Nadir bir şiir divanı',p:30,s:'Şiir +5',f:'hu.siir+5 sm+1'},
 {k:'kutuphane',c:'Kitaplar',t:'Özel kütüphane',p:150,s:'Zekâ +5, her yıl +1',f:'sm+5',y:'sm+1'},
 {k:'murakka',c:'Kitaplar',t:'Hat murakkaı',p:40,s:'Hat +5',f:'hu.hat+5'},
 {k:'sahin',c:'Hayvanlar',t:'Av şahini',p:70,s:'Avda daha çok av',f:'hap+4'},
 {k:'kedi',c:'Hayvanlar',t:'Van kedisi',p:10,s:'Her yıl biraz mutluluk',f:'hap+4',y:'hap+1'},
 {k:'aslan',c:'Hayvanlar',t:'Aslan yavrusu',p:200,s:'Herkes konuşur · biraz tehlikeli',f:'ch+6 itb+4'},
 {k:'kosk',c:'Köşkler',t:'Bahçeli köşk',p:180,s:'Mutluluk +6, her yıl +1',f:'hap+6',y:'hap+1'},
 {k:'kasir',y0:1453,c:'Köşkler',t:'Boğaz\'da kasır',p:320,s:'Mutluluk +10, her yıl +2',f:'hap+10',y:'hap+2'}
];
const HEDIYE=[{t:'Mendil',p:5,r:3},{t:'İpek kumaş',p:15,r:7},{t:'Gümüş tepsi',p:30,r:11},{t:'Altın bilezik',p:60,r:16},{t:'Mücevher kutusu',p:120,r:24}];
