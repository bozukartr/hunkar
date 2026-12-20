/* kafes.js — Kafes olayları. Biçim için olaylar/motor.js başındaki açıklamaya bak. */
EVS.push(
['kfCariye','k',0,99,'Kafes','Kafes\'e, sana hizmet etmesi için yaşlı bir cariye verildi.',[
 ['Onunla dertleş','hap+6','Yaşlı cariye sana eski sultanların hikâyelerini anlattı.'],
 ['Sessiz kal','sm+1','Günler sessizce geçti.']]],
['kfZehir','k',0,99,'Kafes','Akşam yemeğinin tadı tuhaf geliyor.',[
 ['Yeme','hap-2 hp-1','Aç yattın.'],
 ['Önce kedine ver','hap-3','Kedi hiçbir şey olmadan yedi. Belki de evhamlısın.'],
 ['Ye','','Hiçbir şey olmadı.',.75,'hp-25','Gece kıvranarak uyandın. Hekim zor kurtardı.']]],
['kfMektup','k',0,99,'Kafes','Dışarıdan gizli bir mektup geldi: "Taraftarların hazır, işaret bekliyoruz."',[
 ['Cevap yaz','destek+8','Mektup yerine ulaştı.',.8,'destek-5 hap-8','Mektup yakalandı! Nöbetçiler sıkılaştırıldı.'],
 ['Mektubu yak','hap-1','Tehlikeye girmedin.']]],
['kfHat','k',0,99,'Kafes','Sana bir hat hocası verilmesine izin çıktı.',[
 ['Gece gündüz çalış','hu.hat+8 sm+2','Levhaların Kafes\'in duvarlarını süslüyor.'],
 ['İsteksizce çalış','hu.hat+3','Yine de bir şeyler öğrendin.']]],
['kfBunalim','k',0,99,'Kafes','Kafes\'in duvarları üstüne geliyor.',[
 ['Kendini musikiye ver','hu.musiki+6 hap+4','Ney üflemeyi öğrendin.'],
 ['Pencereden dışarıyı seyret','hap+2','Gelip geçenleri saydın.'],
 ['Duvarlara bak','hap-6 sm+1','Günler birbirine karıştı.']]]
);
