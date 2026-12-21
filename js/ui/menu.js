/* menu.js — menü, profil, lakap koleksiyonu, hanedan şeceresi, ayarlar, yardım, ilişkiler listesi */
function menuScr(){return{t:'Menü',items:[
 {t:'Hünkâr Atlası',s:pay()+' · '+S.prov.length+' eyalet',ic:'atlas',go:atlasScreen()},
 {t:'Profil',s:'Huylar, hünerler, kayıtlar',ic:'turban',go:profileScr},
 {t:'Hedefler',s:`${S.hedef?S.hedef.a.length:0} etkin · ${Object.keys(ACH).length} / ${HEDEF.length} başarım`,ic:'flag',go:hedefScr},
 {t:'Lakap koleksiyonu',s:`${Object.keys(ribs).length} / ${LAKAP.length} lakap`,ic:'star',go:()=>ribsScr()},
 {t:'Hanedan şeceresi',s:`${S.dyn.length} kayıt · ${S.gen}. kuşak`,ic:'tree',go:dynScr},
 {t:'Ayarlar',s:'Yaşlanma · '+adimAdi()+' · Ses ve titreşim',ic:'tune',go:ayarScr},
 {t:'Nasıl oynanır',ic:'q',go:helpScr},
 {sec:''},
 {t:'Yeni hayata başla',s:'Bu hayat silinir',ic:'sun',icc:'var(--red)',fn:()=>{closeAll();ask('Yeni hayat','Bu hayat silinecek. Emin misin?',['Evet, yeni hayat','Vazgeç'],i=>{if(i===0){S=null;try{localStorage.removeItem(SAVE)}catch(e){}showStart()}});return undefined}}]}}
function profileScr(){const p=S.p;const tg=p.tr.map(t=>`<div class="tag">${esc(t)}<small>${esc(TR[t])}</small></div>`).join('');
 const sm=[['Yaş',yasMetni(p.age,gecenAy())],['Kuşak',S.gen],['Zorluk',DIFF[S.diff][0]],['Dönem',ERA[S.era]?ERA[S.era].t:''],['Saltanat',p.reign+' yıl'],['Eyalet',S.prov.length],['Zafer',S.f.zafer],['Eser',S.build.length],['Çocuk',alive(S.kids).length],['İdam',S.f.idam],['Entrika',S.f.entrika],['Doğum yeri',p.sehir||'İstanbul']];
 return{t:'Profil',hero:`<div class="pc"><span class="pcav">${avatar()}</span><div><h3>${esc(title())}</h3><p>${esc(role())} · ${p.born} doğumlu</p></div></div>`,items:[
 {t:'İkamet ve mülkler',ic:'palace',s:esc(S.ikamet?esAd(S.ikamet):'Saray dairesi')+(S.santiye?' · İnşaat sürüyor':''),e:S.own.length+' parça',go:mulkSekme('konut')},
 {html:`<h3 class="gh">Huyların</h3><div class="tags">${tg}</div>`},
 {html:`<h3 class="gh">Statlar</h3><div class="gl pad"><div class="bars">${bar('Sağlık',p.hp)}${bar('Mutluluk',p.hap)}${bar('Zekâ',p.sm)}${bar('Karizma',p.ch)}${bar('İtibar',p.itb)}</div></div>`},
 {html:`<h3 class="gh">Hünerler</h3><div class="gl pad"><div class="bars">${Object.keys(HU).map(k=>bar(HU[k],p.hu[k])).join('')}</div></div>`},
 {html:`<h3 class="gh">Kayıtlar</h3><div class="tags">${sm.map(([a,b])=>`<div class="tag">${esc(b)}<small>${a}</small></div>`).join('')}</div>`},
 {sec:''},{t:'Şu anki lakap adayın',s:'Bugün ölsen mezar taşına yazılacak lakap',e:curLakap()}]}}
function ribsScr(fromStart){return{t:'Lakap koleksiyonu',note:'Her hayatın sonunda mezar taşına bir lakap yazılır.'+(fromStart?' Geri dönmek için Kapat\'a bas.':''),items:LAKAP.map(l=>({t:l.k,s:l.d,e:ribs[l.k]?ribs[l.k]+'×':'—',ic:ribs[l.k]?'✓':'·',icc:ribs[l.k]?'var(--tur)':'var(--line)'}))}}
function dynScr(){return{t:'Hanedan şeceresi',items:S.dyn.length?S.dyn.map(d=>({t:`${d.n} «${d.l}»`,s:`${d.y} · ${yasMetni(d.a,d.ay)} · ${d.r}`})):[{t:'Henüz kayıt yok',s:'Ölen her hanedan üyesi buraya yazılır.'}]}}
function adimSec(ay){SET.adim=ay;saveSet();render();refresh()}
function ayarScr(){return{t:'Ayarlar',note:'Takvime her dokunuşunda seçtiğin süre kadar ilerlersin. Yıllık gelirler, giderler ve kullanım hakları ocakta yenilenir. Süreyi değiştirirsen mevcut ay korunur.',items:[
 {sec:'Yaşlanma aralığı'},
 ...[3,4,12].map(ay=>({t:ay===12?'1 yıl':ay+' ay',s:'Yılda '+12/ay+' tur',ic:'calendar',e:ay===adimAy()?'✓ Seçili':'',fn:()=>adimSec(ay)})),
 {sec:'Ses ve titreşim'},
 {t:'Dokunma sesi',e:SET.ses?'Açık':'Kapalı',fn:()=>{SET.ses=!SET.ses;saveSet();refresh();return undefined}},
 {t:'Titreşim',s:'Destekleyen cihazlarda',e:SET.vib?'Açık':'Kapalı',fn:()=>{SET.vib=!SET.vib;saveSet();refresh();return undefined}}]}}
function helpScr(){return{t:'Nasıl oynanır',items:[
 {t:'Hünkâr Atlası',s:'Payitaht manzarasına dokun. Haritayı sürükleyebilir, iki parmağınla yakınlaştırabilir veya listeden bir yer seçebilirsin. Tahta çıkınca eyaletleri yönetebilir ve diplomasiye geçebilirsin.'},
 {t:'Ana ekran',s:'Simgenin ne yaptığını görmek için üzerine basılı tut. Bir göstergeye dokunarak değerini ve varsa değişimini oku. Artılı takvim Ayarlar’da seçtiğin süre kadar ilerletir. Altın ünlem, bekleyen kararı açar.'},
 {t:'Karar özgürlüğü',s:'Dönem olaylarında olası sonuçları incele. Bir kararı bekletip önce başka işlerini yapabilirsin. Altın ünlemle karara geri dönmeden zaman geçmez.'},
 {t:'Ortak planlar',s:'İlişkiler veya Faaliyet üzerinden birini seç ve birlikte bir işe giriş. Hazırlık yapabilir ya da şartları değiştirebilirsin. Sonraki turda son kararı sen verirsin. Sözlerini tutman o kişinin sana güvenini etkiler.'},
 {t:'Mülk ve inşaat',s:'Çarşıda ad veya etki ara. Aldıklarını Sandık sekmesinden kullan. Konut sekmesinde ev alabilir ya da Mimar defterinde kendi yapını tasarlayabilirsin. İnşaat yaş aldıkça ilerler. Kira ve bakım hesabı için üstteki keseye dokun.'},
 {t:'Menüler',s:'Alttaki sekmelerden görevlerine, mülküne, ilişkilerine ve faaliyetlere ulaşırsın. Sol kenardan sağa kaydırarak geri dönebilirsin.'},
 {t:'Enderun / saray mektebi (6–13)',s:'Notunu yükselt, hocaların ve arkadaşlarınla ilişki kur. İmtihanlar 8, 11, 13 yaşında.'},
 {t:'Sancak (14+)',s:'Taht desteği topla, beylerini kazan, rakip kardeşlerini zayıflat.'},
 {t:'Saltanat',s:'Devleti yönet, itibarını koru. Halka hizmet itibarı yükseltir; hiçe saymak düşürür.'},
 {t:'Kişiler',s:'Her kişinin bir huyu var: bazıları iltifat sever, bazıları sırrını saklamaz. Profillerine bak.'},
 {t:'Mini oyunlar',s:'Okçuluk ve kılıç talimi, düellolar ve Kafes\'ten kaçış birer mini oyundur.'},
 {t:'Ölüm ve hanedan',s:'Ölünce lakap kazanırsın. Veliahdın ya da başka bir oğlunla hanedanı sürdürebilirsin.'}]}}
function relScr(){const g=[['Aile',[S.father,S.mother]],['Kardeşler',S.sibs],['Harem',S.harem.filter(h=>!h.gone)],['Çocuklar',S.kids],['Hocalar',S.p.phase==='cocuk'?S.hoca||[]:[]],[edu()+' arkadaşları',S.arkadas||[]],['Sancak beyleri',S.p.phase==='sancak'?S.beyler||[]:[]],['Nedimler',S.nedim||[]],['Saray',S.hekim?[S.hekim]:[]]];const it=[sozSatir()];
 g.forEach(([t,a])=>{if(!a.length)return;it.push({sec:t});a.forEach(x=>{const ds=x.sex==='e'&&S.sibs.includes(x)&&S.p.phase==='sancak'&&!x.status&&x.age>=14?` · destek ${x.destek}`:'';
  it.push({t:x.name+(x.sex==='k'?(S.harem.includes(x)||x===S.mother?' Hatun':' Sultan'):''),s:`${esc(relRole(x))} · ${x.alive?x.age+' yaşında':'vefat etti'}${ds}${x.alive?mini(x.rel):''}`,av:pav(x),go:personScr(x)})})});
 return{t:'İlişkiler',items:it}}
