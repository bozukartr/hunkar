/* Ortak 24 birimlik çizimler. Renkleri, kullanıldıkları yüzeyden alırlar. */
const motifs={
 seal:'M6 17v-4q0-2 3-3L8 6a4 4 0 1 1 8 0l-1 4q3 1 3 3v4M4 17h16v4H4zM9 10h6',
 anchor:'M15 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0ZM12 8v14M6 11h12M2 15q3 6 10 7 7-1 10-7M2 19v-4h4m12 0h4v4',
 tent:'M12 7V2l6 2-6 2M2 21 12 7l10 14H2Zm6 0 4-8 4 8',
 basin:'M2 13h20q-1 8-10 8T2 13ZM7 10q-2-2 0-4t0-3m5 7q-2-2 0-4t0-3m5 7q-2-2 0-4t0-3',
 hammer:'M8 4l3 3-8 8a3 3 0 0 0 4 4l8-8 3 3 3-3L11 1zM8 11l4 4',
 stage:'M2 3h20v18H2ZM3 4q0 8 5 10l-5 6m18-16q0 8-5 10l5 6M3 14h5m8 0h5M8 4q4 6 8 0',
 yearPlus:'M14 21H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7M7 2v4m10-4v4M3 9h18M18 15v7m-3.5-3.5h7M7 13h1m3 0h1m-5 4h1',
 calendar:'M5 4h14q2 0 2 2v13q0 2-2 2H5q-2 0-2-2V6q0-2 2-2ZM7 2v4m10-4v4M3 10h18',
 hourglass:'M5 3h14M5 21h14M7 3v3q0 3 5 6-5 3-5 6v3M17 3v3q0 3-5 6 5 3 5 6v3M9 18h6',
 marker:'M20 10q0 5-8 12-8-7-8-12a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
 person:'M16.5 7.5a4.5 4.5 0 1 1-9 0 4.5 4.5 0 1 1 9 0ZM4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1Z',
 skill:'M12 2c0 6 4 10 10 10-6 0-10 4-10 10 0-6-4-10-10-10 6 0 10-4 10-10ZM19 2v5m-2.5-2.5h5M5 17v5m-2.5-2.5h5',
 cradle:'M2 10h20a10 8 0 0 1-20 0ZM3 10a8 8 0 0 1 8-8v8M8 18l-2 3m10-3 2 3M4 21h16',
 smile:'M22 12A10 10 0 1 1 2 12a10 10 0 1 1 20 0ZM8 14q4 5 8 0M8.5 9h.1m6.8 0h.1',
 alert:'M12 5v9m0 4v.5',
 palace:'M2 21h20M3 21V10l2-4 2 4v11m10 0V10l2-4 2 4v11M3 12h4m10 0h4M7 13h10C17 8 12 8 12 5c0 3-5 3-5 8Zm3 8v-4l2-2 2 2v4M12 5V2',
 chest:'M3 11V8q0-4 4-4h10q4 0 4 4v3M2 11h20v9H2zM6 5v6m12-6v6M10 11v4h4v-4M6 16v4m12-4v4',
 kin:'M3 21v-2q0-5 6-5t6 5v2M9 12a4 4 0 1 1 0-8 4 4 0 1 1 0 8M5 7h8m2-1a3.5 3.5 0 1 1 1 7m1 2q5 0 5 5',
 bow:'M4 4Q16 5 20 20L4 4ZM3 21 21 3m-6 0h6v6M3 17l1 3 3 1',
 atlas:'M2 6l7-3 6 3 7-3v15l-7 3-6-3-7 3zM9 3v15m6-12v15',
 compass:'M12 22a10 10 0 1 1 0-20 10 10 0 1 1 0 20Zm5-15-3 7-7 3 3-7zM10 10l4 4',
 castle:'M4 21v-9L2 9V4h4v3h4V4h4v3h4V4h4v5l-2 3v9H4Zm0-9h16M10 21v-4q2-4 4 0v4',
 flag:'M5 22V3q4-2 8 0t8 0v10q-4 2-8 0t-8 0M2 22h6',
 turban:'M4 17C-2 9 6 4 12 4s14 5 8 13M4 17q8-4 16 0v3H4zM5 16Q6 9 16 5M9 5q9 5 10 11M12 8l2 3-2 3-2-3z',
 tulip:'M12 22V12M5 4q2 1 4 4l3-6 3 6q2-3 4-4c0 7-3 9-7 9S5 11 5 4Zm7 17q-7 0-9-6 6 1 9 6Zm0 0q7 0 9-6-6 1-9 6Z',
 coins:'M2 15v4c0 4 13 4 13 0v-4M2 15c0-4 13-4 13 0s-13 4-13 0Zm7-9c0-4 13-4 13 0s-13 4-13 0Zm0 0v5m13-5v9q0 2-4 3m4-8q0 2-6 3',
 gem:'M2 9l5-5h10l5 5-10 12zM2 9h20M12 21 8 9l4-5 4 5z',
 ship:'M2 15h20l-4 5H6zM11 15V2l-8 10h8m3-8 6 8h-6z',
 lyre:'M6 3C-4 14 9 21 12 21S28 14 18 3M4 8h16m-8 0v13m-4-13v10m8-10v10',
 scales:'M12 3v18M6 21h12M2 7l10-2 10 2M5 7l-4 9h8zm14 0-4 9h8z',
 shield:'M12 2 3 6v5q0 7 9 11 9-4 9-11V6zM8 12l3 3 5-6',
 chat:'M4 4h16q2 0 2 2v9q0 2-2 2h-9l-6 5v-5H4q-2 0-2-2V6q0-2 2-2Zm3 6h10',
 gift:'M2 8h20v4H2zm2 4v9h16v-9M12 8v13M12 8C0 8 6-4 12 8c12 0 6-12 0 0Z',
 pen:'M3 21 16 8M6 18Q5 6 21 3q0 6-3 9h-4l2 2q-4 5-10 4Z',
 tree:'M9 2h6v6H9zM2 16h6v6H2zm14 0h6v6h-6zM5 16v-4h14v4m-7-4V8',
 tune:'M3 7h4m4 0h10M3 17h10m4 0h4M7 5h4v4H7zm6 10h4v4h-4z',
 horse:'M5 21h15l-2-11q-1-5-6-6L9 2v4l-7 7 3 3 6-3q-6 5-6 8ZM9 9h.5',
 coat:'M9 3 3 6l-1 7 4 1 1-4-1 11h12l-1-11 1 4 4-1-1-7-6-3-3 5zM12 8v13M7 14h10',
 sun:'M12 17a5 5 0 1 1 0-10 5 5 0 1 1 0 10Zm0-15v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1',
 fit:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6M8 12h8m-4-4v8',
 next:'M4 12h16m-6-6 6 6-6 6',
 danger:'M12 2 1 21h22zM12 9v5m0 3v.1'
};
function motif(k){
 const shape=motifs[k]?`<path d="${motifs[k]}"/>`:ICO[k]||EMB[k];
 return shape?`<svg class="motif" aria-hidden="true" viewBox="0 0 24 24">${shape}</svg>`:'';
}
const shopIcons={
 Atlar:'horse',Silahlar:'sword',Giyim:'coat',Mücevher:'gem',Musiki:'lyre',Kitaplar:'book',Hayvanlar:'horse',Köşkler:'palace',
 'Hat ve nakış':'pen',Sofra:'gift',Dokuma:'coat',Bahçe:'tulip',İlim:'compass','Oyun ve spor':'bow',Kiler:'chest',
 Divan:'seal',Denizcilik:'anchor',Sefer:'tent',Hamam:'basin',Zanaat:'hammer',Seyirlik:'stage'
};
const statIcons={'Sağlık':'heart',Mutluluk:'sun','Zekâ':'book',Karizma:'gem','İtibar':'star','Taht desteği':'turban','Ders notu':'pen',
 Hazine:'coins',Ordu:'shield',Donanma:'ship',Halk:'kin','Yeniçeri':'sword',Ulema:'scroll',
 'Kılıç':'sword','Okçuluk':'bow',Hat:'pen','Şiir':'scroll',Musiki:'lyre',Kuyumculuk:'gem'};
