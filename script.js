// DOM Elementlerini Seçme
const questionContainerElement = document.getElementById('quiz-container');
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');
const resultsContainerElement = document.getElementById('results-container');
const scoreElement = document.getElementById('score-text');
const restartButton = document.getElementById('restart-btn');

// Soruları ve Cevapları Tanımlama (Cerrahi Bilimler 1. Döngü - 100 Soru)
const questions = [
  {
    "qNumber": "1",
    "question": "Meme hastalıkları ile ilgili aşağıdakilerden yanlış olanı belirtiniz.",
    "options": [
      "Intraduktal papillomlardan multipl olanlar periferi tutar ve malignite riskleri yoktur",
      "Jinekomasti genellikle ergenlikde tek, yaşlılıkda iki taraflıdır",
      "Meme başı retraksiyonu kanserin, süt kanallarını invaze etmesi ile gelişebilir",
      "Periduktal mastit (Zuska Hastalığı), subareolar duktusların kronik inflamasyonuyla gelişir",
      "Fibrokistik hastalıkda palpasyonda ağrılı nodülarite artışı vardır"
    ],
    "correctAnswer": "Intraduktal papillomlardan multipl olanlar periferi tutar ve malignite riskleri yoktur"
  },
  {
    "qNumber": "2",
    "question": "Tiroid kanseri ile ilgili aşağıdakilerden yanlış olanı belirtiniz.",
    "options": [
      "Papiller tiroid kanserlerinde lobektomi, 1cm den büyük tümörlerde önerilmekte",
      "Papiller tiroid kanserlerinde dispne, disfaji ve disfoni lokal ileri invaziv hastalığı gösterir",
      "Folliküler tiroid kanserlerinde tanı, kapsüler veya vasküler invazyon varlığı ile konur",
      "Hürtle hücreli tümörler, folliküler tiroid kanserlerine göre daha yüksek mortaliteyle seyrederler",
      "Medüller tiroid kanseri yıllık kalsitonin, CEA ölçümleri ve FM ile takip edilirler"
    ],
    "correctAnswer": "Papiller tiroid kanserlerinde lobektomi, 1cm den büyük tümörlerde önerilmekte"
  },
  {
    "qNumber": "3",
    "question": "Tiroid hastalıkları ile ilgili aşağıdakilerden yanlış olanı belirtiniz.",
    "options": [
      "Graves hastalarında sıklıkla barsak hareketlerinde azalma ve kabızlık görülür",
      "Toksik multinodüler guatr da nodüller otonomi kazanarak hipertiroidizm oluşturur",
      "Tirod fırtınasında hipertiroidiyle birlikte ateş de görülür",
      "Riedel tiroiditinde hipotiroidi varsa hormon replasmanı yapılır",
      "Ailesel quatr da hormon sentezinde görevli enzim eksiktir"
    ],
    "correctAnswer": "Graves hastalarında sıklıkla barsak hareketlerinde azalma ve kabızlık görülür"
  },
  {
    "qNumber": "44",
    "question": "Meme kanserleriyle ilgili aşağıdakilerden yanlış olanı belirtiniz.",
    "options": [
      "Medüller Karsinoma radyosensitiv olmayan meme kanseri tipidir",
      "Invaziv Duktal Karsinom NST (No Special Type), Inflamatuar kanserden sonra prognozu en kötü olan türdür",
      "Invaziv Lobüler Karsinomanın tanısı hem muayene hem de mamografi ile zordur",
      "Paget Hastalığı intraduktal kanserin meme başı derisine yayılmış şeklidir",
      "Inflamatuar meme kanserinde hastaların % 75 inde lenf bezi, % 25' inde uzak metastaz vardır"
    ],
    "correctAnswer": "Medüller Karsinoma radyosensitiv olmayan meme kanseri tipidir"
  },
  {
    "qNumber": "5",
    "question": "Böbrek nakli ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Kadavradan böbrek naklinin uzun dönem sonuçları canlıdan böbrek nakline göre daha iyidir",
      "Diabetes Mellitus ve hipertansiyona bağlı ortaya çıkan böbrek yetmezliği böbrek nakillerinin en sık nedenleridir",
      "Böbrek nakli son dönem böbrek yetmezliğinin en etkin tedavisidir.",
      "Böbrek nakli diyaliz ile kıyaslandığında hospitalizasyon oranında azalma, morbiditede ve mortalitede azalma sağlamaktadır.",
      "Ülkemizde canlıdan böbrek nakli kadavradan böbrek nakline göre daha sık uygulanmaktadır"
    ],
    "correctAnswer": "Kadavradan böbrek naklinin uzun dönem sonuçları canlıdan böbrek nakline göre daha iyidir"
  },
  {
    "qNumber": "6",
    "question": "Aşağıdaki morbid obezite cerrahisi tekniklerinden hangisi çoğunlukla malabsorbtif değildir?",
    "options": [
      "Sleeve gastrektomi",
      "Biliopankreatik diversiyon (BPD)",
      "Bilio-Pankreatik Diversiyon + Duodenal Switch (BPD-DS)",
      "Mini Gastrik by-pass",
      "SADI-S (Single Anastomosis Duodeno-lleal by-pass)"
    ],
    "correctAnswer": "Sleeve gastrektomi"
  },
  {
    "qNumber": "7",
    "question": "Obezite ve obezite cerrahisi ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Örgütü (WHO) sınıflamasına göre 30-35 kg/m² pre-obez olarak değerlendirilir",
      "Obezite günümüzde önlenebilir ölüm nedenleri arasında sigara içiminden sonra ikinci sırada yer alır",
      "Vücud kitle indeksi (BMI) Vücut ağırlığının (kg) boy uzunluğunun karesine (m²) bölünmesi ile hesaplanır.",
      "Morbid obez yandaş hastalıklarla birlikte BMI'nin 35 kg/m²'nin üzerinde olması veya yandaş hastalık olmaksızın BMI'nin 40 kg/m²'nin üzerinde olmasıdır",
      "Süper obez BMI'nin 50 kg/m²'nin üzerinde olmasıdır."
    ],
    "correctAnswer": "Örgütü (WHO) sınıflamasına göre 30-35 kg/m² pre-obez olarak değerlendirilir"
  },
  {
    "qNumber": "8",
    "question": "Kolanjit tablosunda görülen safra yolu tıkanıklığına aşağıdakilerden hangisi diğerlerinden daha sık neden olmaktadır?",
    "options": [
      "Safra taşları",
      "Benign darlıklar",
      "Malign darlıklar",
      "Paraziter",
      "Safra yolu enstrümantasyonu"
    ],
    "correctAnswer": "Safra taşları"
  },
  {
    "qNumber": "9",
    "question": "İnce barsak obstrüksiyonunun konservatif tedavisinde aşağıdakilerden hangisi yapılmamalıdır?",
    "options": [
      "Prokinetik ajan verilmesi",
      "Oral alımın kesilmesi",
      "Intravenöz sıvı verilmesi",
      "Nazogastrik sonda uygulanması",
      "Ardışık batın muayenesi yapılması"
    ],
    "correctAnswer": "Prokinetik ajan verilmesi"
  },
  {
    "qNumber": "10",
    "question": "35 yaşında obezite haricinde bir sağlık sorunu olmayan kadın hasta ilk kez olan sarılık, sağ üst kadran ağrısı ve ateş şikayeti ile acil servise başvurmuştur. Aşağıdaki görüntüleme yöntemlerinden hangisinin bu hastada ilk görüntüleme yöntemi olarak kullanılması uygundur?",
    "options": [
      "Batın ultrasonografisi",
      "Perkütan transhepatik kolanjiografi (PTK)",
      "Batın bilgisayarlı tomografisi (BT)",
      "Manyetik rezonans kolanjiopankreatikografi (MRCP)",
      "Endoskopik retrograd kolanjiopankreatikografi (ERCP)"
    ],
    "correctAnswer": "Batın ultrasonografisi"
  },
  {
    "qNumber": "11",
    "question": "Karaciğerin benign hastalıkları ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Hemanjionların tanısı karaciğer biyopsisi ile konulur",
      "Hemanjionlar karaciğerde en sık izlenen solid benign kitlelerdir",
      "Hepatik adenomlar çoğunlukla 30 yaş üzeri premenopozal kadınlarda izlenir",
      "Hepatik adenomlarda malign transformasyon riskinden dolayı tedavide cerrahi önerilmektedir",
      "Fokal nodüler hiperplazide spontan rüptür riski azdır"
    ],
    "correctAnswer": "Hemanjionların tanısı karaciğer biyopsisi ile konulur"
  },
  {
    "qNumber": "12",
    "question": "Transsfinkterik fistül tedavisi için hangisi yanlıştır?",
    "options": [
      "fistül hattı boyunca sfinkter kesilmelidir",
      "Seton uygulaması gibi sfinkteri koruyucu işlemler yapılmalıdır.",
      "Ameliyat öncesi hastanın trombosit sayısına bakılmalıdır",
      "Mutlaka ameliyathanede işlem yapılmalıdır",
      "İnkontinans olasılığı için hastaya bilgi verilmelidir."
    ],
    "correctAnswer": "fistül hattı boyunca sfinkter kesilmelidir"
  },
  {
    "qNumber": "13",
    "question": "Lateral Internal Sfinkterotomi hangisinin cerrahisinde uygulanan tekniktir?",
    "options": [
      "Anal fissür",
      "Hemoroidal hastalık",
      "anal fistül",
      "rektal prolapsus",
      "anal inkontinans"
    ],
    "correctAnswer": "Anal fissür"
  },
  {
    "qNumber": "14",
    "question": "Hangisi internal hemoroidal hastalıkta 3. Evreyi tanımlar?",
    "options": [
      "Elle içeri atılabilir defekasyon sonrası redüksiyon gerektirir",
      "Prolabe olmaz, kanamaz",
      "Kesinlikle cerrahi gerektirmez",
      "Defekasyon sonrasında kendiliğinden içeri girer",
      "Belirgin semptom yoktur"
    ],
    "correctAnswer": "Elle içeri atılabilir defekasyon sonrası redüksiyon gerektirir"
  },
  {
    "qNumber": "15",
    "question": "Orta distal rektum kanserinde hangi durumda radyoterapi alınması uygun değildir",
    "options": [
      "T1",
      "T3",
      "N1",
      "N2",
      "Prostata invaze"
    ],
    "correctAnswer": "T1"
  },
  {
    "qNumber": "16",
    "question": "Akut karında; perforan ağrıya neden olabilecek ve en sık görülen patoloji hangisidir?",
    "options": [
      "Duodenal ülser perforasyonu",
      "Gastrik ülser perforasyonu",
      "Mekel divertikülüm perforasyonu",
      "Akut apandisit perforasyonu",
      "Kolon perforasyonu"
    ],
    "correctAnswer": "Duodenal ülser perforasyonu"
  },
  {
    "qNumber": "17",
    "question": "Öğürme ve kusmaları takip eden şiddetli göğüs ağrısına neden olan sağlıklı bireyde masif üst GİS kanama oluşmasının etiyolojisi aşağıdakilerden hangisidir?",
    "options": [
      "Malory Weiss Sendromu",
      "Hiatal herni",
      "Boerhaave Sendromu",
      "Duodenal ülser",
      "Akut Gastrit"
    ],
    "correctAnswer": "Malory Weiss Sendromu"
  },
  {
    "qNumber": "18",
    "question": "Aşağıdaki ifadelerden yanlış olanı işaretleyiniz.",
    "options": [
      "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir",
      "Pankreas batın içerisinde retroperitoneal yerleşimli bir organımızdır.",
      "Pankreas dokusunun normal anatomik olan bulunması gereken yerin dışında başka bir organ içinde bulunmasına ektopik pankreas denir",
      "Ektopik pankreas en sık mide, duodenum ve ileumda bulunur",
      "Akut pankreatitin en sık nedeni safra yolu taşları ve alkol kullanımıdır"
    ],
    "correctAnswer": "Intrauterin dönemde emriyogenezis esnasında pankreasın dorsal ve ventral kısmının birleşmemesine annuler pankreas denir"
  },
  {
    "qNumber": "19",
    "question": "Akut pankreatit ile ilgili aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Alkol bağımlılığı olan hastalarda gelişen akut pankreatitte serum amilaz seviyesi düşük olabilir",
      "Akut pankreatitin tanısı laboratuvar, klinik ve görüntüleme yöntemlerinin en az ikisinin birlikte olması ile konulmaktadır.",
      "Akut pankreatit patofizyolojisinde asiner hücre içerisindeki tripsinojenin intrasellüler aktivasyonu düşünülmektedir",
      "Akut pankreatitte salınan inflamatuar mediatörler sistemik inflamatuar yanıt sendromuna (SIRS) neden olmaktadır",
      "Safra taşına bağlı akut pankreatit gelişen hastada amilaz seviyesi düşüktür"
    ],
    "correctAnswer": "Alkol bağımlılığı olan hastalarda gelişen akut pankreatitte serum amilaz seviyesi düşük olabilir"
  },
  {
    "qNumber": "20",
    "question": "Aşağıdakilerden hangisi Özofagus squamöz hücreli kanseri için risk faktörleri arasında değildir?",
    "options": [
      "Obezite",
      "Alkol",
      "Sigara",
      "Tylosis",
      "Akalazya"
    ],
    "correctAnswer": "Obezite"
  },
  {
    "qNumber": "21",
    "question": "Aşağıdakilerden hangisi Mide Esas (Chief) hücrelerinden salınır?",
    "options": [
      "Pepsinojen",
      "Gastrik asit",
      "Mukus",
      "Gastrin",
      "İntrensek faktör"
    ],
    "correctAnswer": "Pepsinojen"
  },
  {
    "qNumber": "22",
    "question": "Aşağıdakilerden hangisi herediter mide kanserinde en sık görülen genetik bozukluktur?",
    "options": [
      "E-cadherin delesyonu",
      "p53 delesyonu",
      "APC delesyonu",
      "COX-2 amplifikasyonu",
      "C-erb B2 overexpresyonu"
    ],
    "correctAnswer": "E-cadherin delesyonu"
  },
  {
    "qNumber": "23",
    "question": "Aşağıdakilerden hangisi Özofagusun mide sıvısına artmış maruziyetini göstermede diğerlerinden daha önemlidir?",
    "options": [
      "pH metre",
      "İmpedans",
      "Özofagus transit sintigrafisi",
      "Özofageal manometre",
      "Endoskopi"
    ],
    "correctAnswer": "pH metre"
  },
  {
    "qNumber": "24",
    "question": "Hangisi fekal inkontinans için etiyolojik faktördür değildir?",
    "options": [
      "hipertiroidizm",
      "kadın hastalar için doğum",
      "DM' a bağlı nöropati",
      "MULTIPLE SKLEROZİS",
      "PUDENTAL SİNİR HASARI"
    ],
    "correctAnswer": "hipertiroidizm"
  },
  {
    "qNumber": "25",
    "question": "Femoral herniler için yanlış olanı işaretleyiniz?",
    "options": [
      "Anteriorda conjuan tendon yer alır",
      "Femoral kanaldan çıkarlar",
      "Medialde laküner ligament bulunur",
      "Lateralde femoral ven vardır",
      "Posteriorda Cooper ligament yer alır"
    ],
    "correctAnswer": "Anteriorda conjuan tendon yer alır"
  },
  {
    "qNumber": "26",
    "question": "Primer hiperparatiroidinin klinik bulguları ile ilgili olarak aşağıda verilen bilgilerden yanlış olanı işaretleyin?",
    "options": [
      "Primer hiperparatiroidinin yaklaşık yarısında semptom görülmeyebilir",
      "Böbrek taşı görülebilir",
      "Kemik ağrısı görülebilir",
      "Abdominal yakınmalar görülebilir",
      "Gastrointestinal yakınmalar ve kabızlık görülebilir"
    ],
    "correctAnswer": "Primer hiperparatiroidinin yaklaşık yarısında semptom görülmeyebilir"
  },
  {
    "qNumber": "27",
    "question": "Parathormon ile ilgili olarak yanlış olan seçeneği işaretleyiniz?",
    "options": [
      "Parathormon kemikte osteoklastik aktiviteyi inhibe eder",
      "Parathormon böbrekte aktif transport yoluyla distal tübüliden Ca alımını azaltır",
      "Parathormon kemik, böbrek ve barsak üzerindeki etkisiyle serum Ca seviyelerini düzenler",
      "Parathormon karaciğerde metabolize edilir ve böbreklerden atılır",
      "Parathormonun serum yarı ömrü 2-4 dakikadır"
    ],
    "correctAnswer": "Parathormon kemikte osteoklastik aktiviteyi inhibe eder"
  },
  {
    "qNumber": "28",
    "question": "İnsizyonel Herniler ile ilgili olarak aşağıda verilen bilgilerden yanlışı işaretleyin?",
    "options": [
      "Bu herniler hemen daima ameliyattan sonra 6 ay içinde ortaya çıkarlar",
      "Tedavileri genellikle açık ya da laparoskopik mesh uygulamasıyla yapılır",
      "Genellikle geniş defektli olduklarından inkanserasyon ve strangülasyon olasılıkları daha azdır",
      "Yerleşimleri eski insizyonun yapıldığı yerdedir",
      "Tüm abdominal operasyon geçiren hastaların yaklaşık %14'ünde görülürler"
    ],
    "correctAnswer": "Bu herniler hemen daima ameliyattan sonra 6 ay içinde ortaya çıkarlar"
  },
  {
    "qNumber": "29",
    "question": "Safra kesesi karsinomu olan hastalarda ameliyat öncesi evreleme için aşağıdaki tetkiklerden hangisi kullanılmaz?",
    "options": [
      "Kemik sintigrafisi",
      "Trifazik abdominal bilgisayarlı tomografi",
      "ERCP (endoskopik retrograd kolanjio-pankreatografi)",
      "PTK (perkütan transhepatik kolanjografi)",
      "MRCP (manyetik rezonans kolanjio-pankreatografi)"
    ],
    "correctAnswer": "Kemik sintigrafisi"
  },
  {
    "qNumber": "30",
    "question": "Kolesistektomi sırasında meydana gelen yaralanmaları sınıflandıran Strasberg'e göre sağ ve sol ana safra yolları bileşkesini etkileyen yaralanmalar hangi gruba dahil edilmiştir?",
    "options": [
      "E",
      "A",
      "B",
      "D",
      "C"
    ],
    "correctAnswer": "E"
  },
  {
    "qNumber": "31",
    "question": "Akut apandisitin radyolojik tanısında bilgisayarlı Tomografi tetkikinin duyarlılık yüzdesi ne kadardır?",
    "options": [
      "%95",
      "%10",
      "%50",
      "%70",
      "%100"
    ],
    "correctAnswer": "%95"
  },
  {
    "qNumber": "32",
    "question": "Akut apandisit veya akut kolesistit gibi karın içi enfeksiyonlarda visseral periton ve parietal peritonun muayene sırasında temas ettirilmesi ile oluşan ağrı aşağıdaki hangi bulguya işaret eder?",
    "options": [
      "Hassasiyet",
      "Defans",
      "Direk Rebound",
      "İndirekt rebound",
      "Hiçbiri"
    ],
    "correctAnswer": "Hassasiyet"
  },
  {
    "qNumber": "33",
    "question": "Normal doğum eylemi sırasında yapılan elektronik fetal monitorizasyonda basal fetal bradikardi diyebilmek için dakikadaki fetal kalp atımı kaçın altında olmalıdır.",
    "options": [
      "120",
      "110",
      "100",
      "90",
      "130"
    ],
    "correctAnswer": "120"
  },
  {
    "qNumber": "34",
    "question": "Rüptüre vaza previa olgusunda en doğru tedavi yaklaşımı hangisinde doğru verilmiştir.",
    "options": [
      "Acil sezaryen ile doğum",
      "Tokoliz",
      "Eylem augmentasyonu",
      "Periumbilikal arter yolu le transfüzyon",
      "Amniotomi"
    ],
    "correctAnswer": "Acil sezaryen ile doğum"
  },
  {
    "qNumber": "35",
    "question": "Couvelaire uterus hangi klinik durumda daha sıklıkla görülür",
    "options": [
      "Ablasyo plasenta",
      "Plasenta previa",
      "Vaza previa",
      "Uterin rüptür",
      "Plasenta perkreata"
    ],
    "correctAnswer": "Ablasyo plasenta"
  },
  {
    "qNumber": "36",
    "question": "Çoğul gebelik aşağıdaki gebelik komplikasyonlarından hangisini artırmaz",
    "options": [
      "Maternal diabet",
      "SGA",
      "Preeklampsi",
      "Preterm eylem",
      "Preterm doğum"
    ],
    "correctAnswer": "Maternal diabet"
  },
  {
    "qNumber": "37",
    "question": "TAH+BSO olmuş, herhangi bir semptomu olmayan, daha önce DES maruziyeti (-), İntraepitelyal neoplazi öyküsü (-) olan olguda sitolojik tarama açısından rutin pelvik muayene sıklığı ne olmalıdır.",
    "options": [
      "Gerek yoktur",
      "6 ayda bir",
      "Yılda bir",
      "2 yılda bir",
      "5 yılda bir"
    ],
    "correctAnswer": "Gerek yoktur"
  },
  {
    "qNumber": "38",
    "question": "38 yaşında yeni evlenen herhangi bir sağlık sorunu olmayan bir kadın ve herhangi bir sorunu olmayan 40 yaşında eş olgusunda infertilite problemi değerlendirme zamanı minimum ne olmalıdır.",
    "options": [
      "Evlilik sonrası 6 aydan sonra",
      "Evlilik sonrası 3 aydan sonra",
      "Evlilik sonrası 12 aydan sonra",
      "Hemen",
      "Evlilik sonrası 24 aydan sonra"
    ],
    "correctAnswer": "Evlilik sonrası 6 aydan sonra"
  },
  {
    "qNumber": "39",
    "question": "Plasenta implantasyon alanından olan aşırı vaginal kanama primer olarak hangi mekanizma ile önlenir?",
    "options": [
      "Uterin kontraksiyonu",
      "Uterin vasküler alan konstrüksiyonu",
      "Damarlanma miktarının azalması",
      "Postpartum involüsyon süreci",
      "Loşiomemoraji kontrol"
    ],
    "correctAnswer": "Uterin kontraksiyonu"
  },
  {
    "qNumber": "40",
    "question": "Postpartum kanamanın en sık nedeni hangisinde doğru verilmiştir.",
    "options": [
      "Uterin diffuz atoni",
      "Uterin laserasyon",
      "Servikal laserasyon",
      "Plasenta/membran retansiyonu",
      "Vaginal laserasyon"
    ],
    "correctAnswer": "Uterin diffuz atoni"
  },
  {
    "qNumber": "41",
    "question": "Progesteron, östrojenin aktivitelerinden hangisini azaltır?",
    "options": [
      "HDL ve trigliserid düzeylerinde artış",
      "Kolesterol ve LDL'de azalma",
      "Antioksidan aktivite",
      "Myometriumun inhibisyonu",
      "Damar tonusunda azalma"
    ],
    "correctAnswer": "HDL ve trigliserid düzeylerinde artış"
  },
  {
    "qNumber": "42",
    "question": "Hangi jinekolojik kansere karşı aşı geliştirme çalışmaları yapılmaktadır?",
    "options": [
      "Serviks",
      "Tuba",
      "Endometrium",
      "Vulva",
      "Over"
    ],
    "correctAnswer": "Serviks"
  },
  {
    "qNumber": "43",
    "question": "Aşağıdakilerden hangisi invaziv serviks kanseri için uyarıcı olacak kolposkopi bulgularından değildir?",
    "options": [
      "Ektropion",
      "Servikste kıvrımlı, düzensiz seyir gösteren atipik damarlar",
      "Temasla kanamalı, ülsere, düzensiz alan varlığı",
      "Lugol negatif alanlar",
      "Asetik asit ile beyaz boyanan alanlar"
    ],
    "correctAnswer": "Ektropion"
  },
  {
    "qNumber": "44",
    "question": "Döllenmeden sonra uterusa implante olan yapı aşağıdakilerden hangisidir?",
    "options": [
      "Blastosist",
      "Zigot",
      "Morula",
      "Blastomer",
      "Gastrula"
    ],
    "correctAnswer": "Blastosist"
  },
  {
    "qNumber": "45",
    "question": "Yirmi beş yaşındaki kadın hasta, dismenore ve kronik pelvik ağrı şikayetleriyle başvuruyor. Hasta iki yıl önce evlendiğini, kontraseptif yöntem kullanmamasına rağmen gebe kalamadığını ve cinsel ilişki sırasında ağrı hissettiğini belirtiyor. Pelvik ultrasonografisinde, over lojunda yaklaşık 5 cm çapında ve internal ekojenite içeren kistik lezyon saptanıyor. Bu hasta için en olası tanı aşağıdakilerden hangisidir?",
    "options": [
      "Endometriyozis",
      "Adenomiyozis",
      "Tuboovaryen apse",
      "Hidrosalpenks",
      "Hematometra"
    ],
    "correctAnswer": "Endometriyozis"
  },
  {
    "qNumber": "46",
    "question": "Aşağıdakilerden hangisi postpartum endometrit risk faktörlerinden değildir?",
    "options": [
      "İlk gebelik",
      "EMR",
      "Uzanmış eylem",
      "Elle halas",
      "Sık servikal muayene"
    ],
    "correctAnswer": "İlk gebelik"
  },
  {
    "qNumber": "47",
    "question": "Aşağıdakilerden hangisi postpartum en sık görülen enfeksiyonlardan değildir?",
    "options": [
      "Üveit",
      "Mastit",
      "Pnömoni",
      "Atelektazi",
      "Tromboflebit"
    ],
    "correctAnswer": "Üveit"
  },
  {
    "qNumber": "48",
    "question": "Aşağıdakilerden hangisi anormal vaginal kanamaların vulvar nedenlerinden değildir?",
    "options": [
      "Myom",
      "Benign tümörler",
      "Enfeksiyon",
      "Travma",
      "Sistemik hastalık"
    ],
    "correctAnswer": "Myom"
  },
  {
    "qNumber": "49",
    "question": "Oligomenore nedir?",
    "options": [
      "35 günden fazla aralıklarla adet görme",
      "24 günden az aralıklarla adet görme",
      "Kanamanın fazla ve uzun süreli aralıklarla olması",
      "Kanamanın uzun süre ve fazla olması",
      "En az 3 siklus adet görmeme"
    ],
    "correctAnswer": "35 günden fazla aralıklarla adet görme"
  },
  {
    "qNumber": "50",
    "question": "\"Bir toplumda, bir yılda ölü doğan veya canlı doğup 0-7 günlük ölen bebek sayısı / Aynı toplumda aynı yıl içindeki toplam (canlı + ölü) doğum sayısı) x 1000\" şeklindeki tanım aşağıdakilerden hangisine aittir?",
    "options": [
      "Perinatal ölüm hızı",
      "Bebek ölüm hızı",
      "Neonatal ölüm hızı",
      "Postneonatal ölüm hızı",
      "Prematür ölüm hızı"
    ],
    "correctAnswer": "Perinatal ölüm hızı"
  },
  {
    "qNumber": "51",
    "question": "Aşağıdakilerden hangisinin varlığında sevk edilme endikasyonu yoktur?",
    "options": [
      "İlk izlemde 18 yaş altında gebe",
      "Hemoglobinin 7 gr/dl altında olması",
      "Kanama ve lekelenme",
      "Uterus fundus-pubis mesafesinin beklenen haftaya göre büyük veya küçük olması",
      "Çoğul gebelik şüphesi olması"
    ],
    "correctAnswer": "İlk izlemde 18 yaş altında gebe"
  },
  {
    "qNumber": "52",
    "question": "Aşağıdaki NST'nin reaktif olarak değerlendirildiğini gösteren doğru bilgi hangisidir?",
    "options": [
      "En fazla 20 dakika içinde en az iki kez ortaya çıkan bazal düzeyden 15 atım/dk fazla olan ve 15 saniye devam eden akselerasyonların gerçekleşmesi",
      "En fazla 20 dakika içinde en az üç kez ortaya çıkan bazal düzeyden 10 atım/dk fazla olan ve 10 saniye devam eden akselerasyonların gerçekleşmesi",
      "En fazla 10 dakika içinde en az üç kez ortaya çıkan bazal düzeyden 15 atım/dk fazla olan ve 15 saniye devam eden deselerasyonların gerçekleşmesi",
      "En fazla 20 dakika içinde en az iki kez ortaya çıkan bazal düzeyden 5 atım/dk fazla olan ve 5 saniye devam eden akselerasyonların gerçekleşmesi",
      "En fazla 10 dakika içinde en az iki kez ortaya çıkan bazal düzeyden 10 atım/dk fazla olan ve 10 saniye devam eden deselerasyonların gerçekleşmesi"
    ],
    "correctAnswer": "En fazla 20 dakika içinde en az iki kez ortaya çıkan bazal düzeyden 15 atım/dk fazla olan ve 15 saniye devam eden akselerasyonların gerçekleşmesi"
  },
  {
    "qNumber": "53",
    "question": "Doğum esnasında en sık görülen fetal başın pozisyonu aşağıdakilerden hangisidir?",
    "options": [
      "Sol oksiput anterior",
      "Sol oksiput posterior",
      "Sağ oksiput anterior",
      "Sağ oksiput posterior",
      "Sağ mentum posterior"
    ],
    "correctAnswer": "Sol oksiput anterior"
  },
  {
    "qNumber": "54",
    "question": "Miadında bir gebede intrapartum elektronik fetal monitorizasyonda, aşağıdaki trase bulgularından hangisinin varlığında kesinlikle sezaryen sectio ile doğum önerilir?",
    "options": [
      "Fetal kalp atım hızı varyabilitesinin kaybı ile birlikte tekrarlayan geç deselerasyonlar",
      "Erken deselerasyonlar",
      "Tekrarlayan variable deselerasyonlar",
      "Fetal taşikardi",
      "FHR'de akselerasyon olmaması"
    ],
    "correctAnswer": "Fetal kalp atım hızı varyabilitesinin kaybı ile birlikte tekrarlayan geç deselerasyonlar"
  },
  {
    "qNumber": "55",
    "question": "Gebelikte, aşağıdaki antihipertansif ajanlardan hangisinin kullanılması uygun değildir?",
    "options": [
      "ACE inhibitörleri",
      "Labetalol",
      "Nifedipin",
      "Alfa metildopa",
      "Hidralazin"
    ],
    "correctAnswer": "ACE inhibitörleri"
  },
  {
    "qNumber": "56",
    "question": "Normal vaginal flora için aşağıdaki önermelerden hangisi/hangileri doğrudur? \nI-Normal vaginal florada aerobik mikroorganizma / anaerobik mikroorganizma: 10/1 \nII-Reprodüktif dönemdeki kadınlarda normal vaginal ph 4-4,5 tur \nIII-Postmenopozal dönemdeki kadınlarda normal vaginal ph 4-4,5 tur. \nIV-Sağlıklı vaginal mukozada var olan glikojen, floradaki birçok bakteri türü için besin kaynağıdır",
    "options": [
      "II, IV",
      "I, II, IV",
      "I, III, IV",
      "I, II, III, IV",
      "III, IV"
    ],
    "correctAnswer": "II, IV"
  },
  {
    "qNumber": "57",
    "question": "Aşağıdakilerden hangisi Aşırı Aktif Mesanenin 1. Basamak tedavisinde yer almaz?",
    "options": [
      "İntravezikal botulinum toksin enjeksiyonu",
      "Kafein alımının azaltılması",
      "Mesane eğitimi",
      "Pelvik taban kas egzersizi",
      "Sıvı alımının ayarlanması"
    ],
    "correctAnswer": "İntravezikal botulinum toksin enjeksiyonu"
  },
  {
    "qNumber": "58",
    "question": "Aşağıdakilerden hangisi fonksiyonel üriner inkontinans görülen durumlara örnek teşkil etmez?",
    "options": [
      "Hipertansiyon",
      "Kabızlık",
      "Enfeksiyon",
      "Hareket kısıtlılığı",
      "Deliryum"
    ],
    "correctAnswer": "Hipertansiyon"
  },
  {
    "qNumber": "59",
    "question": "Su gelişi şikayeti ile tarafımıza başvuran, muayenede arka fornikste göllenen sıvının ph si alkali özellikte olan, son adet tarihi ve ultrasonografi ölçülerine göre 35+2 haftalık gebeliği olan, verteks prezentasyonlu, NST si reaktif olup tokogramda etkin kontraksiyonu olmayan gebede alkali ph in sebepleri aşağıdakilerden hangisi olabilir? \nI-servikal mukus \nII-sperm \nIII-trikomoniazis enfeksiyonu \nIV-amnion mayii",
    "options": [
      "I, II, III, IV",
      "I, II, III",
      "I, II, IV",
      "I, III, IV",
      "II, III, IV"
    ],
    "correctAnswer": "I, II, III, IV"
  },
  {
    "qNumber": "60",
    "question": "Aşağıdakilerden hangisi elektronik fetal kalp hızı monitorizasyonunda NST de baseline kalp hızından oluşan dalgalanmaları tanımlar ?",
    "options": [
      "Varyabilite",
      "Reaktivite",
      "Deselerasyon",
      "Akselerasyon",
      "Non-reaktivite"
    ],
    "correctAnswer": "Varyabilite"
  },
  {
    "qNumber": "61",
    "question": "Doğum eylemi sırasında fetal hipoksi/aortik kemoreseptör uyarıya bağlı hangi bulgu fetal kalp hızı monitorizasyonunda saptanır?",
    "options": [
      "Geç deselerasyon",
      "Erken deselerasyon",
      "Variable deselerasyon",
      "Akselerasyon",
      "Varyabilite artışı"
    ],
    "correctAnswer": "Geç deselerasyon"
  },
  {
    "qNumber": "62",
    "question": "Aşağıdakilerden hangisinin fetal büyüme kısıtlılığı taramasında tek başına sensitivitesi en yüksektir?",
    "options": [
      "Fetal Karın çevresi ölçümü",
      "Fetal transserebellar çap",
      "Maternal uterin arter dopleri",
      "Fetal umblikal arter dopleri",
      "Tahmini fetal ağırlık"
    ],
    "correctAnswer": "Fetal Karın çevresi ölçümü"
  },
  {
    "qNumber": "63",
    "question": "Aşağıdaki kromozomal anomalilerden hangisinin sıklığı ileri anne yaşı ile birlikte artar?",
    "options": [
      "47 XX, Trizomi 18",
      "69 XXY, Triploidi",
      "45 XO, Turner sendromu",
      "47 XXX",
      "47 XXY"
    ],
    "correctAnswer": "47 XX, Trizomi 18"
  },
  {
    "qNumber": "64",
    "question": "Aşağıdakilerden hangisi preeklampsi tanısı koyduran kriterlerden birisi değildir?",
    "options": [
      "Ödem",
      "Proteinüri",
      "Hipertansiyon",
      "Karaciğer enzimlerinde yükselme",
      "Serum kreatinin düzeyinin artarak en az 2 katına çıkması"
    ],
    "correctAnswer": "Ödem"
  },
  {
    "qNumber": "65",
    "question": "Aşağıdaki ilaç gruplarından hangisi Benign Prostat Hiperplazisi (BPH)nin semptomatik tedavisinde kullanılmamaktadır?",
    "options": [
      "Antienflamatuarlar",
      "Alfa blokörler",
      "Antimuskarinikler",
      "5 alfa redüktaz enzim inhibitörleri",
      "PDE5 enzim inhibitörleri"
    ],
    "correctAnswer": "Antienflamatuarlar"
  },
  {
    "qNumber": "66",
    "question": "BPH ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "BPH ayırıcı tanısında Mesane kanseri, prostatit, nörojenik mesane gibi hastalıklar olabilir.",
      "Medikal tedavide sık kullanılan alfa-blokör ilaçlar hastalığın progresyonunu yavaşlatırlar",
      "6 aydan uzun süredir 5-alfa redüktaz inhibitörü kullanan hastaların serum PSA değerlerinde bir değişiklik olmaz.",
      "BPH tedavisinde ilk seçenek TUR-P operasyonudur",
      "Yaş ilerledikçe leydig hücrelerinden salgılanan testosteron düzeyleri azaldığından prevalansı da azalmaktadır."
    ],
    "correctAnswer": "BPH ayırıcı tanısında Mesane kanseri, prostatit, nörojenik mesane gibi hastalıklar olabilir."
  },
  {
    "qNumber": "67",
    "question": "AAST renal hasar dereceleme skalasına göre aşağıdakilerden hangisi doğru değildir?",
    "options": [
      "Grade III böbrek yaralanmasında idrar ekstravazasyonu olur.",
      "Grade I böbrek yaralanması subkapsüler hematomu tanımlar",
      "Grade II böbrek yaralanmasında korteks laserasyonu 1 cm'den küçüktür.",
      "Renal pedikül kopması Grade V olarak sınıflandırılır.",
      "İçinde hematom ile birlikte segmental renal arter veya ven hasarı Grade IV olarak sınıflandırılır."
    ],
    "correctAnswer": "Grade III böbrek yaralanmasında idrar ekstravazasyonu olur."
  },
  {
    "qNumber": "68",
    "question": "Genitoüriner sistem travmaları ile ilgili aşağıdaki ifadelerden hangisi doğrudur?",
    "options": [
      "Penil fraktür olgularında penis sağlam kavernöz cisim kısmına doğru eğilmiştir.",
      "Posterior üretra travmasının en sık nedeni iyatrojenik travmalardır",
      "Mesanenin intraperitoneal yüzündeki büyük rüptürler geniş lümenli sonda ile konservatif tedavi edilebilir",
      "Üreter travmalarının çoğu ateşli silah yaralanmaları nedeniyle gelişir",
      "Derece 3 böbrek yaralanmalarında laserasyon toplayıcı sisteme uzanır."
    ],
    "correctAnswer": "Penil fraktür olgularında penis sağlam kavernöz cisim kısmına doğru eğilmiştir."
  },
  {
    "qNumber": "69",
    "question": "3 yaşında nonspesifik toplum kökenli üriner sistem enfeksiyonu gelişen bir kız çocuğunda ÜSE tedavisinde aşağıdaki antibiyotiklerin hangisi belirtilen dozlarda kullanılamaz?",
    "options": [
      "Siprofloksasin 5-10 mg/kg/gün",
      "Seftriakson 50-75 mg/kg/gün",
      "Trimetoprim/Sulfametaksazol 8 mg/kg/gün",
      "Sefuroksim 20-40 mg/kg/gün",
      "Gentamisin 5-7.5 mg/kg/gün"
    ],
    "correctAnswer": "Siprofloksasin 5-10 mg/kg/gün"
  },
  {
    "qNumber": "70",
    "question": "Aşağıdakilerden hangisi Yenidoğan dönemi Üriner Sistem Enfeksiyonu (ÜSE) bulgularından değildir?",
    "options": [
      "Dizüri",
      "Uzamış sarılık",
      "Hipotermi",
      "Ateş",
      "Kusma"
    ],
    "correctAnswer": "Dizüri"
  },
  {
    "qNumber": "71",
    "question": "Aşağıdaki CYBE'dan hangisinde yapılan fizik muayenede genital bölgede bulunan papüller zaman içinde tipik olarak ortası çökük veziküller şeklini alarak sonrasında ülserleşir?",
    "options": [
      "Genital Herpes",
      "Şankroid",
      "Lenfogranuloma Venerum",
      "Genital Siğil",
      "Conduloma Accuminata"
    ],
    "correctAnswer": "Genital Herpes"
  },
  {
    "qNumber": "72",
    "question": "Aşağıdakilerden hangisi Cinsel yolla bulaşan enfeksiyonlardan (CYBE) Lenfogranuloma Venerum'a neden olan patojendir?",
    "options": [
      "Clamydia Trachomatis",
      "Treponema Pallidum",
      "Human Papilloma Virus (özellikle Tip 6 ve Tip 11)",
      "Herpes Simpleks Virüs",
      "Heamophilus Ducrei"
    ],
    "correctAnswer": "Clamydia Trachomatis"
  },
  {
    "qNumber": "773",
    "question": "UÇEP 2020'de Obstrüktif Üropati ile ilişkilendirilmeyen semptom hangisidir?",
    "options": [
      "Pollaküri",
      "Kolik ağrı",
      "Pelvik kitle",
      "İdrar retansiyonu",
      "Karında kitle"
    ],
    "correctAnswer": "Pollaküri"
  },
  {
    "qNumber": "74",
    "question": "Obstüktif üropatiyle ilgili aşağıdaki ifadelerden hangisi doğru değildir?",
    "options": [
      "Akut üriner retansiyonlar genellikle asemptomatiktir.",
      "Üst üriner sistem obstrüksiyonunda kolik ağrı olabilir.",
      "Suprapubik aspirasyon yapılırken sterilite şartlarına özen gösterilmelidir.",
      "BPH'ya bağlı infravezikal obstrüksiyon karında kitleye ve kronik böbrek yetmezliğine neden olabilir.",
      "Hastanın kullandığı ilaçlar da potansiyel bir retansiyon sebebi olarak akılda tutulmalıdır."
    ],
    "correctAnswer": "Akut üriner retansiyonlar genellikle asemptomatiktir."
  },
  {
    "qNumber": "75",
    "question": "Aşağıdakilerden hangisi hematüri ile ilgili doğru bir tanımlamadır?",
    "options": [
      "Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir.",
      "Ağrısız hematüri sıklıkla patolojik bir duruma bağlı değildir.",
      "Üst üriner sistem tümörlerinde hematüri beklenen bir semptom değildir.",
      "Yaşlı erkeklerde hematürinin en sık sebebi hematolojik bozukluklardır.",
      "Renal ven trombozunda hematüri beklenen bir bulgu değildir."
    ],
    "correctAnswer": "Aksi kanıtlanmadıkça hematüriler üriner sistem kaynaklı bir tümörün belirtisi olarak kabul edilmelidir."
  },
  {
    "qNumber": "76",
    "question": "Testis torsiyonları için aşağıdakilerden hangisi yanlıştır?",
    "options": [
      "Testis torsiyonu antibiyotikle tedavi edilir",
      "Ekstravaginal torsiyon doğum öncesi veya doğum sonrası ilk 30 günlük dönemde görülür.",
      "İntravaginal torsiyon en sık 10-14 yaş arasında gözlenir.",
      "Testis torsiyonunda Phren bulgusu negatiftir.",
      "Testis torsiyonunda travmalar predispozan rol oynayabilirler."
    ],
    "correctAnswer": "Testis torsiyonu antibiyotikle tedavi edilir"
  },
  {
    "qNumber": "77",
    "question": "Aşağıdakilerden hangisi prostat kanserinde nüks ve metastazları tespit etmede duyarlılık ve özgüllüğü en yüksek yöntemdir?",
    "options": [
      "Ga-68 PSMA PET",
      "Multiparametrik Prostat MR",
      "Tüm vücut kemik sintigrafisi",
      "Bilgisayarlı Tomografi",
      "Tüm vücut MR"
    ],
    "correctAnswer": "Ga-68 PSMA PET"
  },
  {
    "qNumber": "78",
    "question": "Prostat kanseri ile ilgili aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür.",
      "Prostat kanserleri sıklıkla osteoklastik kemik metastazı yaparlar.",
      "Prostat kanserlerinin en sık semptomu ağrısız hematüridir.",
      "Prostat kanserleri için en önemli risk faktörü sigaradır.",
      "Orşiektominin prostat kanseri tedavisinde yeri yoktur."
    ],
    "correctAnswer": "Prostat kanseri tanısı için en önemli yöntemler parmakla rektal muayene ve serum PSA düzeyi ölçümüdür."
  },
  {
    "qNumber": "79",
    "question": "Mesane kanserlerinde, tüm evrelerde tedavinin birinci basamağı aşağıdakilerden hangisidir?",
    "options": [
      "Tümörlerin transüretral yoldan rezeke edilmesi",
      "Radikal sistektomi",
      "Pelvik radyoterapi",
      "Cisplatin bazlı neo-adjuvan kombinasyon kemoterapisi",
      "Uygun antibiyoterapi"
    ],
    "correctAnswer": "Tümörlerin transüretral yoldan rezeke edilmesi"
  },
  {
    "qNumber": "80",
    "question": "Aşağıdakilerden hangisi mesane tümörleri ile ilgili olarak doğru bir tanımlamadır.",
    "options": [
      "En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır",
      "Shistosomisis hematobium enfeksiyonu mesane tümörü gelişimi için bir risk faktörü değildir",
      "En sık görülen primer semptomlar dizüri, pollaküri ve urgencydir",
      "IVP mesane tümörlerinin tanısında günümüzde sık kullanılan görüntüleme yöntemlerinden biridir.",
      "Tanısal değerlendirmede sistoskopinin yeri yoktur"
    ],
    "correctAnswer": "En sık görülen histopatolojik tipi ürotelyal karsinoma ve varyantlarıdır"
  },
  {
    "qNumber": "81",
    "question": "Aşağıdakilerden hangisi böbrek tümörleri için doğrudur?",
    "options": [
      "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır.",
      "Böbrek tümörlerinin cerrahi tedavisinde rutin olarak adrenalektomi yapılır.",
      "Tüm hastalara cerrahi öncesi iğne biyopsisi ile tanı konulmalıdır.",
      "Nefron koruyucu cerrahinin günümüzde böbrek tümörlerinin cerrahi tedavisinde yeri yoktur.",
      "Wilms tümörü benign karakterli kitlelerdendir."
    ],
    "correctAnswer": "Böbreğin kistik lezyonlarının değerlendirilmesinde Bosniak klasifikasyonu kullanılır."
  },
  {
    "qNumber": "82",
    "question": "Hangisi metastatik böbrek tümörlerinin tedavisinde kullanılan ajanlardan değildir?",
    "options": [
      "Docetaksel",
      "IL-2",
      "INF-alfa",
      "Sunitinib",
      "Pazopanib"
    ],
    "correctAnswer": "Docetaksel"
  },
  {
    "qNumber": "83",
    "question": "Testis tümörleri ile ilgili olarak aşağıdakilerden hangisi doğrudur?",
    "options": [
      "AFP tüm hastaların %50-70'inde yükselir, seminomda yükselmez.",
      "hCG tüm hastaların %40-60'ında yükselir, seminomda yükselmez.",
      "Serum yarılanma ömrü AFP=3-4 gün, hCG=2-3 gündür.",
      "hCG koryokarsinomlarda %70, LDH sadece seminomlarda yükselir.",
      "Yolk sac tümöründe sadece AFP yükselir."
    ],
    "correctAnswer": "AFP tüm hastaların %50-70'inde yükselir, seminomda yükselmez."
  },
  {
    "qNumber": "84",
    "question": "Sistoskopi endikasyonlarından olmayan hangisidir?",
    "options": [
      "Böbreğe perkütan nefrostomi konulması amacıyla",
      "Mesaneden histolojik ve sitolojik örnek almak amacıyla",
      "Üretere kateter veya stent yerleştirmek amacıyla",
      "Makroskopik veya mikroskobik hematüride tanı amacıyla",
      "Üst üriner sistemi retrograd pyelografi ile görüntülemek amacıyla"
    ],
    "correctAnswer": "Böbreğe perkütan nefrostomi konulması amacıyla"
  },
  {
    "qNumber": "85",
    "question": "Üretral kateterizasyon konusu ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "French (F) üretral kateterin uzunluğunu ifade eden bir ölçü birimidir.",
      "Mesanenin uzun süreli kateterizasyonunda balonlu kateterler tercih edilmelidir.",
      "Üretral kateterizasyon sırasında kullanılacak olan suda eriyen steril içerikli lubrikanlar işlemi kolaylaştırır.",
      "Üretral yoldan kateter takılamayan hastalara perkütan sistostomi takılması alternatif bir yoldur.",
      "Farklı büyüklükte french (F) ölçülerine sahip üretral kateterler mevcuttur."
    ],
    "correctAnswer": "French (F) üretral kateterin uzunluğunu ifade eden bir ölçü birimidir."
  },
  {
    "qNumber": "86",
    "question": "Konjenital üriner sistem anomalileri ile ilgili doğru ifade aşağıdaki hangisidir?",
    "options": [
      "Hipospadias olgularında prepisyum defekti ve peniste eğrilik (kordi) eşlik edebilir.",
      "Ekstrofi vezikaliste mesane tabanı ve trigon gelişmemiştir.",
      "Böbrek malrotasyonları üreteropelvik bileşke darlığı ile beraber görülmez.",
      "Posterior üretral valv erkek ve kız çocuklarda görülen bir konjenital üretra anomalisidir.",
      "Konjenital üreteropelvik darlıkta hidronefroz beklenen bir bulgu değildir."
    ],
    "correctAnswer": "Hipospadias olgularında prepisyum defekti ve peniste eğrilik (kordi) eşlik edebilir."
  },
  {
    "qNumber": "87",
    "question": "Hipospadias ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Perineal hipospadias ile ambigius genitalya arasında ilişki yoktur.",
      "Hipospadias olgularının büyük çoğunluğunu distal (anterior) hipospadiaslar oluşturur.",
      "İnmemiş testis ve inguinal herni en sık eşlik eden anomaliler arasında yer alır.",
      "Cerrahi onarım sırasında penis, prepisyal ve skrotal cilt serbest greftler kullanılmaktadır.",
      "Perineal hipospadiasta interseks durumu araştırılmalıdır."
    ],
    "correctAnswer": "Perineal hipospadias ile ambigius genitalya arasında ilişki yoktur."
  },
  {
    "qNumber": "88",
    "question": "İnmemiş testis ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Retraktil testisin öncelikli tedavisi orşiopeksidir.",
      "İnfertilite ve kanser gelişim riski inmemiş testise eşlik edebilir.",
      "İnmemiş testisler palpe edilebilen ve palpe edilemeyen şeklinde 2 ana gruba ayrılırlar.",
      "Tanı ve sınıflamada esas yöntem fizik muayenedir.",
      "Ektopik testis bir inmemiş testis türüdür."
    ],
    "correctAnswer": "Retraktil testisin öncelikli tedavisi orşiopeksidir."
  },
  {
    "qNumber": "89",
    "question": "Aşağıdakilerden hangisi idrarın boşaltılmasıyla ilgili belirtilerden birisi değildir?",
    "options": [
      "Noktüri",
      "Zayıf idrar akımı",
      "Kesintili idrar akımı",
      "Terminal damlama",
      "İdrara geç başlayabilme"
    ],
    "correctAnswer": "Noktüri"
  },
  {
    "qNumber": "90",
    "question": "Alt üriner sistem disfonksiyonları ile ilgili doğru tanımlama hangisidir?",
    "options": [
      "Kadınlarda vaskülarize olan sağlıklı üretral mukoza ve submukoza kontinansa katkı sağlar.",
      "Normal mesane döngüsünün büyük kısmını boşaltım fazı oluşturur.",
      "Mesanenin depolama fazında baskın olarak parasempatik etki mevcuttur.",
      "Kronik kabızlık ve ağır egzersiz sıkışma tipi inkontinans için birer risk faktörü olarak sayılamaz.",
      "İnkontinans hastalarının değerlendirilmesinde üroflowmetrenin tanısal değeri yoktur."
    ],
    "correctAnswer": "Kadınlarda vaskülarize olan sağlıklı üretral mukoza ve submukoza kontinansa katkı sağlar."
  },
  {
    "qNumber": "91",
    "question": "Üriner sistem taş hastalığı ile ilgili aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Struvite taşlarında altta yatan herhangi bir bakteriyel etken yoktur.",
      "Benign prostat hiperplazisi mesane taşlarının etiyopatogenezinde yer alır.",
      "Tanı tetkiklerinden olan ultrasonografi çocuklarda ve gebelerde ilk seçenektir.",
      "Magnezyum, sitrat, sülfatlar taş oluşumunu inhibe eden moleküllerdir.",
      "Saf ürik asit, ksantin, dihidroksi adenin radyolüsent taşlar arasında yer almaktadır."
    ],
    "correctAnswer": "Struvite taşlarında altta yatan herhangi bir bakteriyel etken yoktur."
  },
  {
    "qNumber": "92",
    "question": "Üreter taşlarının tedavi seçeneklerinden olmayan hangisidir?",
    "options": [
      "Perkütan nefrolitotomi",
      "Medikal tedavi verilerek konservatif yaklaşım",
      "ESWL",
      "Üreterorenoskopi ile endoskopik taş tedavisi",
      "Laparoskopik üreterolitotomi"
    ],
    "correctAnswer": "Perkütan nefrolitotomi"
  },
  {
    "qNumber": "93",
    "question": "Erkekte fertilite potansiyelini olumsuz yönde etkileyebilecek durumların dışında kalan seçeneği bulunuz!",
    "options": [
      "egzersiz",
      "sigara",
      "alkol",
      "obezite",
      "inmemiş testis öyküsü"
    ],
    "correctAnswer": "egzersiz"
  },
  {
    "qNumber": "94",
    "question": "Erkekte erektil disfonksiyon varlığında yardım alınabilecek uzmanlık dalları ile ilgili verilenler içinde yanlış ifade içereni seçiniz!",
    "options": [
      "madde kullanımı ile erektil disfonksiyon arasında ilişki yoktur",
      "endokrinolojik patolojiler erektil disfonksiyon nedeni olabilir",
      "nörolojik patolojilerin erektil fonksiyonu olumsuz yönde etkileyemeyeceği iddia edilemez",
      "erektil disfonksiyon kardiyolojik patolojilerin ilk bulgusu olabilir",
      "erektil disfonksiyonun nedeni psikiyatrik bozukluklar olabilir"
    ],
    "correctAnswer": "madde kullanımı ile erektil disfonksiyon arasında ilişki yoktur"
  },
  {
    "qNumber": "95",
    "question": "Skrotum içinde yer alan kitlenin intratestiküler olduğu ortaya konulursa akla gelmesi gereken durum nedir?",
    "options": [
      "testis tümörü",
      "inguinal herni",
      "varikosel",
      "hidrosel",
      "spermatik kord kisti"
    ],
    "correctAnswer": "testis tümörü"
  },
  {
    "qNumber": "96",
    "question": "Pelvik ağrı ile ilişkilendirilmiş \"çekirdek hastalık\" veya \"klinik problem\" başlıkları içinde \"acil durumu tanımlayarak ilk tedavisini yapabilmeli, gerektiğinde uzmana yönlendirebilmeli\" düzeyine de sahip olan seçeneği bulunuz (UÇEP-2020 kapsamında)!",
    "options": [
      "Üriner sistem taş hastalığı",
      "Üriner sistem enfeksiyonları",
      "premenstrüel sendrom",
      "pelvik enflamatuvar hastalık",
      "pelvik ağrı sendromu"
    ],
    "correctAnswer": "Üriner sistem taş hastalığı"
  },
  {
    "qNumber": "97",
    "question": "Tuba uterinaların açıklığını değerlendirmek için aşağıdaki görüntüleme yöntemlerinden hangisi kullanılmalıdır?",
    "options": [
      "Histerosalpingografi",
      "Manyetik rezonans görüntüleme",
      "Ultrasonografi",
      "Bilgisayarlı tomografi",
      "Sonohisterografi"
    ],
    "correctAnswer": "Histerosalpingografi"
  },
  {
    "qNumber": "98",
    "question": "Çift toplayıcı sistem için aşağıdakilerden hangisi doğrudur?",
    "options": [
      "Üst kulbu drene eden üreter sıklıkla ektopik açılır.",
      "Toplayıcı sistemde daima tam ikiye ayrılma bulunur.",
      "Klinik önemi yoktur.",
      "Üst toplayıcı sisteme sıklıkla vezikoüreteral reflü olur.",
      "Üreterosel alt toplayıcı sistem üreterinde görülür."
    ],
    "correctAnswer": "Üst kulbu drene eden üreter sıklıkla ektopik açılır."
  },
  {
    "qNumber": "99",
    "question": "Aşağıdaki ifadelerden hangisi yanlıştır?",
    "options": [
      "Akut divertikülit düşünülen hastalarda ilk tercih edilmesi gereken görüntüleme yöntemi USG'dir.",
      "Akut kolesistit düşünülen hastalarda ilk tercih edilmesi gereken görüntüleme yöntemi USG'dir.",
      "Akut apandisit düşünülen hastalarda ilk tercih edilmesi gereken görüntüleme yöntemi USG'dir.",
      "İntestinal obstruksiyon düşünülen hastalarda ilk tercih edilmesi gereken görüntüleme yöntemi yatarak ve ayakta batın grafisidir.",
      "Safra yolları patolojilerini en iyi gösteren görüntüleme yöntemi MRKP (MR Kolanjiyopankreatikografi)'dir"
    ],
    "correctAnswer": "Akut divertikülit düşünülen hastalarda ilk tercih edilmesi gereken görüntüleme yöntemi USG'dir."
  },
  {
    "qNumber": "100",
    "question": "Aşağıdakilerden hangisi standardize bir mamografi raporunda bulunması gerekli bilgilerdendir? \n1. Tetkik endikasyonu \n2. Klinik bilgi \n3. Meme dansitesi \n4. Bulgular \n5. Eski tetkiklerle karşılaştırma \n6. Sonuç değerlendirmesi \n7. Öneriler",
    "options": [
      "1, 2, 3, 4, 5, 6, 7",
      "4, 6, 7",
      "1, 3, 4, 5, 6",
      "1, 2, 3, 4, 5, 6",
      "1, 2, 3, 4, 6, 7"
    ],
    "correctAnswer": "1, 2, 3, 4, 5, 6, 7"
  }
];


// --- Test Mantığı ---
// (Bir öncekiyle aynı, değişiklik yok)

let currentQuestionIndex = 0;
let score = 0;
let shuffledQuestions = [];

// Testi başlatan fonksiyon
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    questionContainerElement.classList.remove('hide');
    resultsContainerElement.classList.add('hide');
    nextButton.classList.add('hide');
    
    // Soruları ve her sorunun seçeneğini karıştır
    shuffledQuestions = [...questions].sort(() => Math.random() - 0.5);
    shuffledQuestions.forEach(q => {
        // Seçenekleri karıştır
        q.options.sort(() => Math.random() - 0.5);
    });
    
    showQuestion(shuffledQuestions[currentQuestionIndex]);
}

// Soruyu ekrana getiren fonksiyon
function showQuestion(question) {
    resetState();
    
    // Soru numarasını, toplam soru sayısını ve soru metnini göster
    questionElement.innerHTML = `<strong>Soru ${currentQuestionIndex + 1} / ${questions.length} (Orijinal No: ${question.qNumber}):</strong><br>${question.question.replace(/\n/g, '<br>')}`;
    
    // Karıştırılmış seçenekler için buton oluştur
    question.options.forEach(optionText => {
        const button = document.createElement('button');
        button.innerText = optionText;
        button.classList.add('btn');
        button.addEventListener('click', () => selectAnswer(button, optionText, question.correctAnswer));
        answerButtonsElement.appendChild(button);
    });
}

// Bir önceki sorunun durumunu sıfırlayan fonksiyon
function resetState() {
    nextButton.classList.add('hide');
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

// Cevap seçildiğinde çalışan fonksiyon
function selectAnswer(selectedButton, selectedAnswer, correctAnswer) {
    // Tüm butonları devre dışı bırak
    Array.from(answerButtonsElement.children).forEach(button => {
        button.disabled = true;
        // Doğru cevabı yeşil yap
        if (button.innerText === correctAnswer) {
            button.classList.add('correct');
        }
    });

    // Seçilen cevap yanlışsa kırmızı yap
    if (selectedAnswer !== correctAnswer) {
        selectedButton.classList.add('incorrect');
    } else {
        // Doğruysa skoru artır
        score++;
    }

    // "Sonraki Soru" butonunu göster
    if (shuffledQuestions.length > currentQuestionIndex + 1) {
        nextButton.innerText = `Sonraki Soru (${currentQuestionIndex + 2} / ${questions.length})`;
        nextButton.classList.remove('hide');
    } else {
        // Test bittiyse sonuçları göster
        showResults();
    }
}

// Sonuçları gösteren fonksiyon
function showResults() {
    questionContainerElement.classList.add('hide');
    resultsContainerElement.classList.remove('hide');
    scoreElement.innerText = `${score} / ${questions.length}`;
}

// "Sonraki Soru" butonuna tıklandığında
nextButton.addEventListener('click', () => {
    currentQuestionIndex++;
    showQuestion(shuffledQuestions[currentQuestionIndex]);
});

// "Tekrar Başla" butonuna tıklandığında
restartButton.addEventListener('click', startQuiz);

// Testi Başlat
startQuiz();
