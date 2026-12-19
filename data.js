// Kas Atlası — demo verisi
// Her kas: Latince ad, Türkçe ad, bölge, görev, zayıflık, güçlülük ve egzersiz listesi.

export const MUSCLES = {
  pectoralis: {
    latin: 'Musculus pectoralis major', tr: 'Büyük göğüs kası', side: 'Ön', region: 'Göğüs',
    func: [
      'Kolu gövdeye doğru yaklaştırır ve içe döndürür.',
      'Kapı itmek, yerden kalkmak gibi itme hareketlerinin ana gücünü üretir.',
      'Derin nefes alırken göğüs kafesinin genişlemesine yardım eder.'
    ],
    weak: [
      'İtme gücünde belirgin düşüş, günlük işlerde çabuk yorulma.',
      'Sırt kaslarıyla dengesizlik oluştuğunda omuzların öne düşmesine katkı.',
      'Omuz ekleminin ön tarafında stabilite kaybı.'
    ],
    strong: [
      'Ağır kapı, mobilya ve yük itmede kolaylık.',
      'Omuz eklemini önden destekleyerek sakatlık riskini azaltır.',
      'Yüzme, atma ve dövüş sporlarında güçlü kol hareketi.'
    ],
    ex: ['pushup', 'floorpress']
  },
  deltoideus: {
    latin: 'Musculus deltoideus', tr: 'Omuz kası', side: 'Ön ve arka', region: 'Omuz',
    func: [
      'Kolu öne, yana ve arkaya kaldırır.',
      'Omuz eklemini üç yönden sararak kolu yerinde tutar.',
      'Baş üstü taşıma ve uzanma hareketlerini mümkün kılar.'
    ],
    weak: [
      'Kolu baş üstüne kaldırmada zorlanma, rafa uzanırken güçsüzlük.',
      'Omuz sıkışma sendromu ve rotator manşet zorlanmasına yatkınlık.',
      'Taşıma sırasında omuzda çabuk yorgunluk.'
    ],
    strong: [
      'Baş üstü yük kaldırmada güven ve kontrol.',
      'Omuz ekleminin daha dayanıklı ve stabil olması.',
      'Tenis, voleybol ve yüzme gibi sporlarda performans artışı.'
    ],
    ex: ['press', 'frontraise']
  },
  biceps: {
    latin: 'Musculus biceps brachii', tr: 'Pazı kası', side: 'Ön', region: 'Üst kol',
    func: [
      'Dirseği büker.',
      'Ön kolu avuç yukarı bakacak şekilde dışa çevirir.',
      'Kolu öne kaldırmaya yardımcı olur.'
    ],
    weak: [
      'Poşet, çanta ve çocuk taşırken çabuk yorulma.',
      'Çekme hareketlerinde güç kaybı.',
      'Dirsek önünde aşırı yüklenme ve tendon ağrılarına yatkınlık.'
    ],
    strong: [
      'Günlük taşıma işlerinde kolaylık.',
      'Barfiks, kürek çekme gibi çekme hareketlerinde güç.',
      'Dirsek ekleminin daha iyi korunması.'
    ],
    ex: ['curl', 'bandcurl']
  },
  triceps: {
    latin: 'Musculus triceps brachii', tr: 'Arka kol kası', side: 'Arka', region: 'Üst kol',
    func: [
      'Dirseği düzeltir (açar).',
      'İtme hareketlerinin bitiş gücünü sağlar.',
      'Omuz eklemini arkadan destekler.'
    ],
    weak: [
      'Sandalyeden kollarla destek alarak kalkmada zorlanma.',
      'İtme hareketlerinde güç kaybı.',
      'Dirsek arkasında ağrı ve zorlanma.'
    ],
    strong: [
      'Yerden kalkma ve itmede kolaylık.',
      'Düşme anında kolla güvenli destek.',
      'Kolun arka tarafında daha sıkı ve güçlü görünüm.'
    ],
    ex: ['overhead', 'pushup']
  },
  forearm: {
    latin: 'Musculi flexores antebrachii', tr: 'Ön kol bükücü kasları', side: 'Ön', region: 'Ön kol',
    func: [
      'Bileği ve parmakları büker; brachioradialis dirseği de büker.',
      'Kavrama ve tutma gücünü üretir.',
      'Ön kolu içe çevirir (pronator kaslar).'
    ],
    weak: [
      'Zayıf tutuş: kavanoz açma, ağır poşet taşıma zorluğu.',
      'Tenisçi ve golfçü dirseği gibi aşırı kullanım sorunlarına yatkınlık.',
      'Bilek ağrıları.'
    ],
    strong: [
      'Güçlü kavrama; araştırmalarda kavrama gücü genel sağlıkla ilişkili bir gösterge olarak kullanılır.',
      'Taşıma ve asılma hareketlerinde dayanıklılık.',
      'Bilek ve dirsek eklemlerinin korunması.'
    ],
    ex: ['farmer']
  },
  rectus: {
    latin: 'Musculus rectus abdominis', tr: 'Düz karın kası', side: 'Ön', region: 'Karın',
    func: [
      'Gövdeyi öne büker.',
      'Karın içi basıncı artırarak omurgayı destekler.',
      'Zorlu nefes vermeye yardım eder.'
    ],
    weak: [
      'Bel çukurunun artması ve postür bozukluğu.',
      'Bel ağrısına yatkınlık.',
      'Yük kaldırırken gövde kontrolünün azalması.'
    ],
    strong: [
      'Güçlü gövde stabilitesi ve daha iyi denge.',
      'Kaldırma ve taşıma sırasında belin korunması.',
      'Koşu ve sıçramada kuvvet aktarımının iyileşmesi.'
    ],
    ex: ['crunch', 'plank']
  },
  obliques: {
    latin: 'Musculus obliquus externus abdominis', tr: 'Dış yan karın kası', side: 'Ön', region: 'Karın yanı',
    func: [
      'Gövdeyi döndürür ve yana büker.',
      'Gövdenin istemsiz dönmesine karşı direnir.',
      'Karın duvarını sıkılaştırarak iç organları destekler.'
    ],
    weak: [
      'Dönme gerektiren hareketlerde güçsüzlük.',
      'Tek elle yük taşırken gövdenin yana kayması.',
      'Bel stabilitesinin azalması.'
    ],
    strong: [
      'Tenis, golf, futbol gibi dönüşlü sporlarda güç.',
      'Belin dönme kaynaklı zorlanmalardan korunması.',
      'Daha dengeli ve kontrollü gövde.'
    ],
    ex: ['sideplank', 'pallof']
  },
  quadriceps: {
    latin: 'Musculus quadriceps femoris', tr: 'Dört başlı uyluk kası', side: 'Ön', region: 'Uyluk',
    func: [
      'Dizi düzeltir; ayağa kalkma ve merdiven çıkmanın ana kasıdır.',
      'Diz kapağının doğru hizada kaymasını sağlar.',
      'Kalçayı bükmeye yardım eder (rectus femoris başı).'
    ],
    weak: [
      'Oturup kalkma ve merdivende zorlanma.',
      'Diz önü ağrısı ve diz kapağı sorunlarına yatkınlık.',
      'İleri yaşta düşme riskinin artması.'
    ],
    strong: [
      'Diz eklemini koruyan güçlü bir destek.',
      'Koşu, sıçrama ve bisiklette performans.',
      'İleri yaşta bağımsız hareket edebilme.'
    ],
    ex: ['squat', 'goblet', 'lunge']
  },
  tibialis: {
    latin: 'Musculus tibialis anterior', tr: 'Ön kaval kası', side: 'Ön', region: 'Alt bacak',
    func: [
      'Ayak ucunu yukarı kaldırır.',
      'Yürürken ayak ucunun yere sürtmesini önler.',
      'Ayak kemerini ve bileği destekler.'
    ],
    weak: [
      'Ayak ucuna takılma ve düşme riski.',
      'Kaval kemiği boyunca ağrı (shin splints).',
      'Ayak bileği burkulmalarına yatkınlık.'
    ],
    strong: [
      'Kontrollü ve güvenli adım.',
      'Koşuda iniş darbesinin daha iyi sönümlenmesi.',
      'Bilek stabilitesi.'
    ],
    ex: ['heelwalk']
  },
  trapezius: {
    latin: 'Musculus trapezius', tr: 'Kukuleta kası', side: 'Arka', region: 'Boyun ve üst sırt',
    func: [
      'Omuzları yukarı kaldırır.',
      'Kürek kemiklerini geriye çeker ve döndürür.',
      'Baş ve boynu destekler.'
    ],
    weak: [
      'Omuzların öne yuvarlanması, kambur duruş.',
      'Boyun ve sırt üstü ağrıları.',
      'Masa başı çalışmada çabuk yorulma.'
    ],
    strong: [
      'Dik ve dengeli postür.',
      'Ağır yük taşırken omuzların korunması.',
      'Baş üstü hareketlerde kürek kemiği kontrolü.'
    ],
    ex: ['shrug', 'farmer']
  },
  latissimus: {
    latin: 'Musculus latissimus dorsi', tr: 'Geniş sırt kası', side: 'Arka', region: 'Sırt',
    func: [
      'Kolu aşağı ve geriye çeker, içe döndürür.',
      'Çekme, tırmanma ve kürek hareketlerinin ana kasıdır.',
      'Bel bölgesindeki fasya yoluyla gövdeyi sabitler.'
    ],
    weak: [
      'Çekme gücünde azalma.',
      'Omuz ve bel dengesizliği, postür bozukluğu.',
      'Yüzme ve tırmanmada çabuk yorulma.'
    ],
    strong: [
      'Barfiks, kürek ve yüzmede güç.',
      'Beli destekleyen güçlü bir gövde.',
      'Omuzların daha dengeli konumlanması.'
    ],
    ex: ['bandrow', 'superman']
  },
  gluteus: {
    latin: 'Musculus gluteus maximus', tr: 'Büyük kalça kası', side: 'Arka', region: 'Kalça',
    func: [
      'Kalçayı açar: ayağa kalkma, merdiven çıkma, sıçrama.',
      'Leğen kemiğini dengeler.',
      'Dizin içe çökmesini önlemeye yardım eder.'
    ],
    weak: [
      'Bel ağrısına yatkınlık (yük bele biner).',
      'Dizlerin içe çökmesi ve diz ağrısı.',
      'Uzun oturmaya bağlı kalçanın devreye girmemesi.'
    ],
    strong: [
      'Güçlü sıçrama ve sprint.',
      'Belin korunması, kaldırmada güvenli teknik.',
      'Kalça, diz ve ayak bileği hizasının korunması.'
    ],
    ex: ['bridge', 'kbdeadlift', 'lunge']
  },
  hamstrings: {
    latin: 'Musculi ischiocrurales', tr: 'Arka uyluk kasları', side: 'Arka', region: 'Uyluk arkası',
    func: [
      'Dizi büker.',
      'Kalçayı açmaya yardım eder.',
      'Koşuda bacağın yavaşlatılmasını ve kontrolünü sağlar.'
    ],
    weak: [
      'Arka uyluk çekme ve yırtılmalarına yatkınlık.',
      'Diz bağlarında (ön çapraz bağ) yaralanma riskinde artış.',
      'Bel ağrısı ve esneklik kaybı.'
    ],
    strong: [
      'Hızlı koşu ve ani duruşlarda güvenlik.',
      'Diz ekleminin arkadan desteklenmesi.',
      'Kalça hareketlerinde güç.'
    ],
    ex: ['ballcurl', 'kbdeadlift']
  },
  gastrocnemius: {
    latin: 'Musculus gastrocnemius', tr: 'Baldır kası', side: 'Arka', region: 'Alt bacak',
    func: [
      'Parmak ucuna yükselmeyi sağlar.',
      'Yürüyüş ve koşuda itiş gücü üretir.',
      'Dizin bükülmesine yardım eder.'
    ],
    weak: [
      'Yürüyüşte itiş kaybı, çabuk yorulma.',
      'Aşil tendonu sorunlarına yatkınlık.',
      'Denge kaybı.'
    ],
    strong: [
      'Sıçrama ve koşuda verim.',
      'Ayak bileği stabilitesi.',
      'Bacaktan kalbe kan dönüşüne pompa etkisiyle destek.'
    ],
    ex: ['calf', 'calf1']
  },
  brachialis: {
    latin: 'Musculus brachialis', tr: 'Kol kası', side: 'Ön', region: 'Üst kol',
    func: ['Dirseği bükmenin en güçlü kasıdır; avuç hangi yöne bakarsa baksın çalışır.', 'Pazı kasının altında yer alır ve kola dolgunluk verir.', 'Dirseğin kontrollü açılmasını sağlar.'],
    weak: ['Yük taşırken dirsekte çabuk yorulma.', 'Dirsek ön tarafında zorlanma ve ağrı.', 'Çekme hareketlerinde güç kaybı.'],
    strong: ['Her tutuş şeklinde güçlü dirsek bükme.', 'Dirsek ekleminin daha iyi korunması.', 'Kolun daha kalın ve güçlü görünmesi.'],
    ex: ['hammer', 'curl']
  },
  extensors: {
    latin: 'Musculi extensores antebrachii', tr: 'Ön kol açıcı kasları', side: 'Arka', region: 'Ön kol',
    func: ['Bileği ve parmakları geriye doğru açar.', 'Kavrama sırasında bileği sabit tutar.', 'Ön kolu dışa çevirir (supinator).'],
    weak: ['Tenisçi dirseği (dirsek dışı ağrısı) riskinde artış.', 'Klavye ve fare kullanımında bilek yorgunluğu.', 'Tutuş gücünde dengesizlik.'],
    strong: ['Bilek ekleminin dengeli çalışması.', 'Raket ve alet kullanımında dayanıklılık.', 'Dirsek dışı ağrılarına karşı koruma.'],
    ex: ['revcurl', 'farmer']
  },
  serratus: {
    latin: 'Musculus serratus anterior', tr: 'Ön dişli kas', side: 'Ön', region: 'Göğüs yanı',
    func: ['Kürek kemiğini göğüs kafesine bastırır ve öne taşır.', 'Kolu baş üstüne kaldırırken kürek kemiğini döndürür.', 'Yumruk ve itme hareketlerinde kürek kemiğini sabitler.'],
    weak: ['Kürek kemiğinin kanat gibi dışarı çıkması.', 'Omuz sıkışması ve baş üstü harekette ağrı.', 'İtme gücünde azalma.'],
    strong: ['Sağlıklı kürek kemiği hareketi ve omuz koruması.', 'Güçlü yumruk ve itme.', 'Baş üstü hareketlerde rahatlık.'],
    ex: ['pushplus', 'pushup']
  },
  sartorius: {
    latin: 'Musculus sartorius', tr: 'Terzi kası', side: 'Ön', region: 'Uyluk',
    func: ['Vücudun en uzun kasıdır; kalçayı büker ve dışa döndürür.', 'Dizi bükmeye yardım eder.', 'Bağdaş kurma hareketini sağlar.'],
    weak: ['Diz iç tarafında dengesizlik ve ağrı.', 'Kalça bükme ve dönme hareketlerinde güçsüzlük.', 'Koşuda bacak kontrolünün azalması.'],
    strong: ['Diz iç tarafının desteklenmesi.', 'Çok yönlü bacak hareketlerinde kontrol.', 'Dans, futbol ve dövüş sporlarında esneklik ve güç.'],
    ex: ['lunge', 'squat']
  },
  adductors: {
    latin: 'Musculi adductores femoris', tr: 'Uyluk yaklaştırıcı kasları', side: 'Ön', region: 'İç uyluk',
    func: ['Bacakları birbirine yaklaştırır.', 'Yürürken ve koşarken leğen kemiğini dengeler.', 'Yön değiştirme hareketlerinde bacağı kontrol eder.'],
    weak: ['Kasık çekmesi ve kasık ağrısı.', 'Diz ve kalçada dengesizlik.', 'Yan adım ve yön değiştirmede güç kaybı.'],
    strong: ['Kasık sakatlıklarına karşı koruma.', 'Futbol, kayak, binicilikte güç ve denge.', 'Squat ve lunge hareketlerinde daha stabil dizler.'],
    ex: ['ballsqueeze', 'sumo']
  },
  fibularis: {
    latin: 'Musculi fibulares', tr: 'Kamış kemiği kasları', side: 'Yan', region: 'Alt bacak dışı',
    func: ['Ayak tabanını dışa çevirir.', 'Ayak bileğini dış taraftan destekler.', 'Ayak ucunu aşağı bastırmaya yardım eder.'],
    weak: ['Ayak bileği burkulmalarına yatkınlık.', 'Engebeli zeminde dengesizlik.', 'Ayak dışında ağrı.'],
    strong: ['Burkulmalara karşı güçlü koruma.', 'Koşu ve sıçramada sağlam iniş.', 'Daha iyi denge.'],
    ex: ['balance', 'calf']
  },
  sternocleido: {
    latin: 'Musculus sternocleidomastoideus', tr: 'Göğüs-köprücük-meme kası', side: 'Ön', region: 'Boyun',
    func: ['Başı karşı tarafa döndürür ve yana eğer.', 'İki taraf birlikte çalışınca başı öne büker.', 'Derin nefes alırken göğüs kafesini kaldırmaya yardım eder.'],
    weak: ['Başın öne kayması (öne eğik baş duruşu).', 'Boyun ağrısı ve gerilim baş ağrısı.', 'Ani hareketlerde boyunda zorlanma.'],
    strong: ['Dik baş duruşu.', 'Darbelerde ve ani hareketlerde boynun korunması.', 'Boyun ağrılarının azalması.'],
    ex: ['headlift']
  },
  rhomboid: {
    latin: 'Musculi rhomboidei', tr: 'Eşkenar dörtgen kaslar', side: 'Arka', deep: true, region: 'Üst sırt (derin)',
    func: ['Kürek kemiklerini omurgaya doğru çeker.', 'Kürek kemiğini sabitler.', 'Levator scapulae ile birlikte kürek kemiğini yukarı kaldırır.'],
    weak: ['Omuzların öne yuvarlanması.', 'Kürek kemikleri arasında ağrı.', 'Masa başı postür bozukluğu.'],
    strong: ['Dik ve açık göğüslü duruş.', 'Kürek çekme ve çekme hareketlerinde güç.', 'Omuz sağlığının korunması.'],
    ex: ['bandrow', 'superman']
  },
  infraspinatus: {
    latin: 'Musculus infraspinatus', tr: 'Diken altı kası', side: 'Arka', region: 'Kürek kemiği',
    func: ['Kolu dışa döndürür.', 'Supraspinatus ve teres minor ile birlikte rotator manşetin parçasıdır.', 'Omuz başını eklem yuvasında tutar.'],
    weak: ['Rotator manşet zorlanması ve yırtılmasına yatkınlık.', 'Omuz sıkışması ve gece ağrısı.', 'Atma hareketlerinde ağrı.'],
    strong: ['Omuz ekleminin sağlam ve dengeli çalışması.', 'Atma ve raket sporlarında güvenlik.', 'Baş üstü hareketlerde rahatlık.'],
    ex: ['extrot']
  },
  teres: {
    latin: 'Musculus teres major', tr: 'Büyük yuvarlak kas', side: 'Arka', region: 'Koltuk altı arkası',
    func: ['Kolu aşağı ve geriye çeker.', 'Kolu içe döndürür.', 'Geniş sırt kasına yardımcı olur.'],
    weak: ['Çekme hareketlerinde güç kaybı.', 'Omuz arkasında gerginlik.', 'Kürek kemiği kontrolünün azalması.'],
    strong: ['Çekme ve kürek hareketlerinde güç.', 'Omuz arkasının desteklenmesi.', 'Yüzme ve tırmanmada performans.'],
    ex: ['bandrow', 'superman']
  },
  erector: {
    latin: 'Musculus erector spinae', tr: 'Omurga dikleştirici kas', side: 'Arka', deep: true, region: 'Bel ve sırt (derin)',
    func: ['Omurgayı dikleştirir ve geriye büker.', 'Öne eğilmeyi kontrollü şekilde frenler.', 'Duruşu gün boyu korur.'],
    weak: ['Bel ağrısı ve çabuk yorulma.', 'Kambur duruş.', 'Yük kaldırırken bel sakatlığı riski.'],
    strong: ['Güçlü ve dayanıklı bel.', 'Kaldırma sırasında omurganın korunması.', 'Dik duruş.'],
    ex: ['superman', 'kbdeadlift']
  },
  gmedius: {
    latin: 'Musculus gluteus medius', tr: 'Orta kalça kası', side: 'Arka', region: 'Kalça yanı',
    func: ['Bacağı yana açar.', 'Tek ayak üzerindeyken leğen kemiğini dengeler.', 'Yürürken kalçanın yana düşmesini önler.'],
    weak: ['Yürürken kalçanın yana düşmesi (Trendelenburg).', 'Diz içe çökmesi ve diz ağrısı.', 'Bel ve kalça yan ağrısı.'],
    strong: ['Koşu ve yürüyüşte dengeli kalça.', 'Diz sakatlıklarına karşı koruma.', 'Tek bacak hareketlerinde denge.'],
    ex: ['sideleg', 'bridge']
  },
  tfl: {
    latin: 'Musculus tensor fasciae latae', tr: 'Geniş fasya gerici kas', side: 'Yan', region: 'Kalça yanı',
    func: ['Kalçayı büker ve bacağı yana açar.', 'İliotibial bandı gererek dizin dış tarafını destekler.', 'Yürürken leğen kemiğini dengeler.'],
    weak: ['Kalça ve diz dışında dengesizlik.', 'Koşucularda diz dışı ağrısı (IT bant sendromu) riski.', 'Kalça stabilitesinde azalma.'],
    strong: ['Diz dış tarafının desteklenmesi.', 'Koşuda dengeli kalça.', 'Yan hareketlerde güç.'],
    ex: ['sideleg', 'lunge']
  },
  soleus: {
    latin: 'Musculus soleus', tr: 'Pisi balığı kası', side: 'Arka', region: 'Alt bacak (derin)',
    func: ['Diz bükülüyken parmak ucuna yükselmeyi sağlar.', 'Ayakta dururken vücudun öne düşmesini önler.', 'Bacaktaki kanı kalbe pompalar.'],
    weak: ['Aşil tendonu ve baldır ağrıları.', 'Uzun süre ayakta kalmada yorgunluk.', 'Bacaklarda şişlik ve dolaşım zayıflığı.'],
    strong: ['Koşu ve yürüyüşte dayanıklılık.', 'Aşil tendonunun korunması.', 'Daha iyi kan dolaşımı.'],
    ex: ['bentcalf', 'calf']
  },
  face: {
    latin: 'Musculi faciei', tr: 'Yüz (mimik) kasları', side: 'Ön', region: 'Yüz', deep: false,
    func: ['Yüz ifadelerini oluşturur: gülümseme, kaş çatma, şaşırma.', 'Göz kapaklarını ve dudakları kapatır (orbicularis kasları).', 'Konuşma, yemek yeme ve göz koruma hareketlerine yardım eder.'],
    weak: ['Yüz ifadelerinde azalma.', 'Göz veya dudak kapamada güçlük (ör. yüz felci sonrası).', 'Konuşma ve yemek yemede zorlanma.'],
    strong: ['Canlı ve kontrollü yüz ifadeleri.', 'Dudak ve göz kapağı kontrolü.', 'Yüz felci sonrası iyileşmede yardımcı (uzman eşliğinde).'],
    ex: ['faceex']
  },
  jaw: {
    latin: 'Musculi masticatorii', tr: 'Çiğneme kasları', side: 'Yan', region: 'Çene ve şakak',
    func: ['Çeneyi kapatır ve öğütme hareketi yapar (masseter, temporalis).', 'Çeneyi öne ve yana hareket ettirir (pterygoid kaslar).', 'Konuşma ve yutkunmaya yardım eder.'],
    weak: ['Çiğnemede çabuk yorulma.', 'Çene ekleminde dengesizlik ve tıklama.', 'Ağız açma-kapamada kontrol kaybı.'],
    strong: ['Rahat çiğneme.', 'Çene ekleminin dengeli çalışması.', 'Not: Aşırı gerginlik diş sıkmaya yol açabilir; amaç güç değil denge.'],
    ex: ['jawex']
  },
  hyoid: {
    latin: 'Musculi suprahyoidei et infrahyoidei', tr: 'Dil kemiği kasları', side: 'Ön', region: 'Boyun önü',
    func: ['Yutkunurken dil kemiğini ve gırtlağı yukarı-aşağı hareket ettirir.', 'Ağzı açmaya yardım eder.', 'Konuşma ve ses çıkarmada gırtlağı sabitler.'],
    weak: ['Yutma güçlüğü (ileri yaşta sık).', 'Çene altında sarkma hissi.', 'Ses ve yutkunma kontrolünde azalma.'],
    strong: ['Güvenli yutkunma.', 'Daha iyi boyun ön kontrolü.', 'Konuşma ve şarkı söylemede destek.'],
    ex: ['chintuck', 'headlift']
  },
  neckdeep: {
    latin: 'Musculi colli profundi', tr: 'Derin boyun kasları', side: 'Arka', region: 'Boyun (derin)', deep: true,
    func: ['Başı ve boyun omurlarını her yönde dengeler.', 'Başı döndürür ve geriye büker (splenius, kafa altı kasları).', 'Scalene kasları nefes alırken üst kaburgaları kaldırır.'],
    weak: ['Boyun ağrısı ve gerilim baş ağrısı.', 'Öne eğik baş duruşu.', 'Kol ve elde uyuşmaya katkı (scalene sıkışması).'],
    strong: ['Dengeli ve rahat boyun.', 'Masa başı çalışmada daha az ağrı.', 'Darbelere karşı boyun koruması.'],
    ex: ['chintuck', 'headlift']
  },
  intercostal: {
    latin: 'Musculi intercostales', tr: 'Kaburgalar arası kaslar', side: 'Ön', region: 'Göğüs kafesi (derin)', deep: true,
    func: ['Kaburgaları kaldırıp indirerek nefes almaya ve vermeye yardım eder.', 'Göğüs kafesi duvarını sağlamlaştırır.', 'Gövde dönmesine küçük katkı sağlar.'],
    weak: ['Nefes darlığı hissi ve çabuk yorulma.', 'Göğüs kafesinde sertlik.', 'Öksürme gücünde azalma.'],
    strong: ['Daha verimli nefes ve dayanıklılık.', 'Göğüs kafesinin esnekliği.', 'Güçlü öksürük ve ses.'],
    ex: ['breath', 'plank']
  },
  pecminor: {
    latin: 'Musculus pectoralis minor', tr: 'Küçük göğüs kası', side: 'Ön', region: 'Göğüs (derin)', deep: true,
    func: ['Kürek kemiğini öne ve aşağı çeker.', 'Zorlu nefeste kaburgaları kaldırır.', 'Kürek kemiğini göğüs kafesine sabitler.'],
    weak: ['Kürek kemiği kontrolünde azalma.', 'Kısa ve gergin olduğunda omuzların öne yuvarlanması.', 'Kol sinirlerinde sıkışmaya katkı.'],
    strong: ['Dengeli kürek kemiği hareketi.', 'İtme hareketlerinde stabilite.', 'Esnetme ile birlikte daha iyi postür.'],
    ex: ['pushplus', 'bandrow']
  },
  subscap: {
    latin: 'Musculus subscapularis', tr: 'Kürek altı kası', side: 'Ön', region: 'Kürek kemiği ön yüzü (derin)', deep: true,
    func: ['Kolu içe döndürür.', 'Rotator manşetin ön parçasıdır; omuz başını önden destekler.', 'Omzun öne çıkmasını önler.'],
    weak: ['Omuz önünde instabilite ve çıkık riski.', 'İçe döndürmede ağrı.', 'Rotator manşet zorlanmaları.'],
    strong: ['Omuz ekleminin önden korunması.', 'Atma ve itmede güvenlik.', 'Dengeli rotator manşet.'],
    ex: ['introt', 'pushup']
  },
  qlumborum: {
    latin: 'Musculus quadratus lumborum', tr: 'Bel kare kası', side: 'Arka', region: 'Bel (derin)', deep: true,
    func: ['Gövdeyi yana büker.', 'Tek ayak üzerinde dururken leğen kemiğini dengeler.', 'Son kaburgayı sabitleyerek nefese yardım eder.'],
    weak: ['Bel ve yan bel ağrısı.', 'Tek elle taşımada gövdenin yana düşmesi.', 'Leğen kemiği dengesizliği.'],
    strong: ['Dengeli ve güçlü bel.', 'Tek taraflı yük taşımada stabilite.', 'Bel ağrısına karşı koruma.'],
    ex: ['sideplank', 'farmer']
  },
  iliopsoas: {
    latin: 'Musculus iliopsoas', tr: 'Kalça bükücü kas', side: 'Ön', region: 'Kalça önü (derin)', deep: true,
    func: ['Kalçayı büker: dizi göğse doğru kaldırır.', 'Bel omurgasını dengeler.', 'Koşu ve merdiven çıkmada bacağı öne taşır.'],
    weak: ['Merdiven çıkma ve bacak kaldırmada güçsüzlük.', 'Kısa ve gergin olduğunda bel çukurunun artması ve bel ağrısı.', 'Koşu hızında düşüş.'],
    strong: ['Güçlü adım ve sprint.', 'Kalça ve bel dengesi.', 'İleri yaşta güvenli yürüyüş.'],
    ex: ['kneeraise', 'lunge']
  },
  deeprot: {
    latin: 'Musculus piriformis et rotatores profundi', tr: 'Armut biçimli kas ve derin kalça döndürücüleri', side: 'Arka', region: 'Kalça (derin)', deep: true,
    func: ['Uyluğu dışa döndürür.', 'Kalça başını eklem yuvasında tutar.', 'Yürüyüşte kalçayı dengeler.'],
    weak: ['Kalça ve diz hizasında bozulma.', 'Piriformis sendromu: kalçadan bacağa yayılan ağrı.', 'Kalça ekleminde dengesizlik.'],
    strong: ['Sağlıklı kalça eklemi.', 'Dizlerin içe çökmesine karşı koruma.', 'Dönüşlü hareketlerde kontrol.'],
    ex: ['sideleg', 'bridge']
  },
  pelvic: {
    latin: 'Musculi diaphragmatis pelvis', tr: 'Pelvik taban kasları', side: 'Alt', region: 'Leğen tabanı (derin)', deep: true,
    func: ['Leğen boşluğundaki organları aşağıdan destekler.', 'İdrar ve dışkı tutmayı sağlar.', 'Karın kaslarıyla birlikte gövde stabilitesine katılır.'],
    weak: ['İdrar kaçırma (öksürme, zıplama sırasında).', 'Bel ve leğen ağrısı.', 'Gövde stabilitesinde azalma.'],
    strong: ['İdrar ve dışkı kontrolü.', 'Daha iyi gövde stabilitesi.', 'Erkeklerde prostat ameliyatı sonrası iyileşmeye destek.'],
    ex: ['kegel', 'bridge']
  },
  popliteus: {
    latin: 'Musculus popliteus', tr: 'Diz arkası kası', side: 'Arka', region: 'Diz arkası (derin)', deep: true,
    func: ['Düz dizin kilidini açarak bükülmeyi başlatır.', 'Diz eklemini dönmeye karşı dengeler.', 'Menisküsün korunmasına yardım eder.'],
    weak: ['Diz arkasında ağrı.', 'Yokuş aşağı yürürken zorlanma.', 'Diz dönme dengesizliği.'],
    strong: ['Dengeli diz eklemi.', 'Ani dönüşlerde koruma.', 'Rahat diz bükme.'],
    ex: ['ballcurl', 'bentcalf']
  },
  deepcalf: {
    latin: 'Musculus tibialis posterior et flexores profundi', tr: 'Arka kaval kası ve derin baldır kasları', side: 'Arka', region: 'Alt bacak (derin)', deep: true,
    func: ['Ayak kemerini (ark) destekler.', 'Ayak tabanını içe çevirir ve parmakları büker.', 'İtiş sırasında ayak bileğini dengeler.'],
    weak: ['Düz taban gelişimi.', 'İç ayak bileği ve kaval kemiği iç kenarında ağrı.', 'Uzun yürüyüşte ayak yorgunluğu.'],
    strong: ['Sağlam ayak kemeri.', 'Koşuda daha iyi ayak kontrolü.', 'Ayak bileği stabilitesi.'],
    ex: ['calf', 'balance']
  },
  hand: {
    latin: 'Musculi manus', tr: 'El kasları', side: 'Ön', region: 'El',
    func: ['Parmakları açar, kapatır ve birbirine yaklaştırır.', 'Başparmağı diğer parmaklara karşı getirir (kavrama).', 'İnce motor beceriler: yazma, düğme ilikleme.'],
    weak: ['İnce işlerde zorlanma, eşya düşürme.', 'Kıstırma ve tutma gücünde azalma.', 'Karpal tünel sonrası güç kaybı.'],
    strong: ['Hassas ve güçlü kavrama.', 'Müzik aleti çalma, yazma gibi becerilerde rahatlık.', 'El eklemlerinin korunması.'],
    ex: ['handex', 'farmer']
  },
  foot: {
    latin: 'Musculi pedis', tr: 'Ayak kasları', side: 'Alt', region: 'Ayak',
    func: ['Ayak kemerini içeriden destekler.', 'Ayak parmaklarını büker ve açar.', 'Denge ve yere basışı ayarlar.'],
    weak: ['Düz taban ve topuk ağrısı (plantar fasiit).', 'Denge kaybı.', 'Başparmak çıkıntısı (halluks valgus) riskinde artış.'],
    strong: ['Sağlam kemer ve dengeli basış.', 'Koşu ve yürüyüşte verim.', 'Düşme riskinde azalma.'],
    ex: ['footex', 'balance']
  }
};

// Ekipman etiketleri
export const GEAR = {
  body: 'Vücut ağırlığı', db: 'Dambıl', kb: 'Kettlebell', band: 'Pilates bandı', ball: 'Pilates topu', mat: 'Mat'
};

// Egzersizler. A ve B iki ana pozdur; animasyon aralarında gidip gelir.
// Poz alanları (yan görünüm, 200×160 alan, zemin y=151):
// hip: kalça noktası, t: gövde açısı (derece), w/w2: bilek hedefi, a/a2: ayak bileği hedefi,
// eb/kb: dirsek/diz bükülme yönü, ft: ayak açısı, ball/band: ekipman konumu.
const ST = { hip: [100, 100], t: -90, a: [100, 151], kb: -1 };
export const EXERCISES = {
  pushup: {
    n: 'Şınav', g: ['body', 'mat'], set: '3 × 8–15', hl: ['torso', 'ua'],
    s: ['Eller omuz altında, vücut baştan topuğa düz bir çizgi.', 'Göğüs yere yaklaşana kadar dirsekleri bük.', 'Avuçlarla yeri iterek yukarı çık. Zor gelirse dizler yerde yap.'],
    A: { hip: [86, 129], t: -24, a: [40, 143], w: [125, 151], eb: 1, kb: -1, ft: 80 },
    B: { hip: [90, 141], t: -9, a: [40, 143], w: [125, 151], eb: 1, kb: -1, ft: 80 }
  },
  floorpress: {
    n: 'Yerde dambıl press', g: ['db', 'mat'], set: '3 × 10–12', hl: ['torso', 'ua'], hold: 'db',
    s: ['Sırtüstü uzan, dizler bükülü, dambıllar göğüs hizasında.', 'Dambılları göğsün üzerinden yukarı it.', 'Dirsekler yere hafifçe değene kadar kontrollü indir.'],
    A: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [64, 128], eb: 1 },
    B: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [60, 106], eb: 1 }
  },
  press: {
    n: 'Ayakta omuz press', g: ['db'], set: '3 × 8–12', hl: ['ua'], hold: 'db',
    s: ['Ayaklar kalça genişliğinde, dambıllar omuz hizasında.', 'Karnı sıkarak dambılları baş üstüne it.', 'Omuz hizasına kontrollü indir; beli kavisleme.'],
    A: { ...ST, w: [106, 50], eb: 1 },
    B: { ...ST, w: [103, 19], eb: 1 }
  },
  frontraise: {
    n: 'Bantla öne kaldırış', g: ['band'], set: '3 × 12–15', hl: ['ua'], band: true,
    s: ['Bandın ortasına bas, uçlarını iki elinle tut.', 'Kolları dirsek hafif bükülü şekilde omuz hizasına kaldır.', '2 saniyede yavaşça indir.'],
    A: { ...ST, w: [101, 97], eb: -1, band: [100, 151] },
    B: { ...ST, w: [139, 57], eb: -1, band: [100, 151] }
  },
  curl: {
    n: 'Dambıl biceps curl', g: ['db'], set: '3 × 10–12', hl: ['ua'], hold: 'db',
    s: ['Dik dur, dirsekler gövdeye yakın, avuçlar öne baksın.', 'Dirsekleri sabit tutarak dambılları omza doğru kaldır.', 'Yavaşça indir; gövdeyle sallanma.'],
    A: { ...ST, w: [102, 97], eb: 1 },
    B: { ...ST, w: [110, 66], eb: 1 }
  },
  bandcurl: {
    n: 'Bantla biceps curl', g: ['band'], set: '3 × 12–15', hl: ['ua'], band: true,
    s: ['Bandın ortasına iki ayakla bas.', 'Dirsekler sabit, ellerini omza doğru bük.', 'Bandın gerginliğine direnerek yavaşça indir.'],
    A: { ...ST, w: [102, 97], eb: 1, band: [100, 151] },
    B: { ...ST, w: [110, 66], eb: 1, band: [100, 151] }
  },
  overhead: {
    n: 'Baş üstü triceps uzatma', g: ['db'], set: '3 × 10–12', hl: ['ua'], hold: 'db1',
    s: ['Tek dambılı iki elle baş üstünde tut.', 'Dirsekleri kulak yanında sabit tutarak dambılı başının arkasına indir.', 'Kolları düzelterek yukarı it.'],
    A: { ...ST, w: [92, 46], eb: 1 },
    B: { ...ST, w: [101, 18], eb: 1 }
  },
  farmer: {
    n: 'Çiftçi yürüyüşü', g: ['kb', 'db'], set: '3 × 30–40 sn', hl: ['fa'], hold: 'kb',
    s: ['İki eline ağır birer kettlebell veya dambıl al.', 'Omuzlar geride, göğüs açık, yerinde ya da odada yürü.', 'Tutuşu bırakmadan süreyi tamamla.'],
    A: { hip: [100, 103], t: -90, a: [112, 151], a2: [88, 151], kb: -1, w: [101, 100] },
    B: { hip: [100, 101], t: -90, a: [88, 151], a2: [112, 151], kb: -1, w: [101, 98] }
  },
  crunch: {
    n: 'Mekik (crunch)', g: ['body', 'mat'], set: '3 × 12–20', hl: ['torso'],
    s: ['Sırtüstü uzan, dizler bükülü, eller göğüste.', 'Karnı sıkarak omuzları yerden kaldır.', 'Boynu çekmeden yavaşça geri in.'],
    A: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [76, 140], eb: -1 },
    B: { hip: [100, 146], t: 205, a: [125, 151], kb: -1, w: [80, 124], eb: -1 }
  },
  plank: {
    n: 'Plank', g: ['body', 'mat'], set: '3 × 20–45 sn', hl: ['torso'],
    s: ['Ön kollar yerde, dirsekler omuz altında.', 'Karın ve kalçayı sıkarak vücudu düz bir çizgide tut.', 'Kalçayı düşürmeden nefes alıp vermeye devam et.'],
    A: { hip: [90, 138.5], t: -13, a: [40, 143], w: [149, 150], eb: 1, kb: -1, ft: 80 },
    B: { hip: [90, 136], t: -11, a: [40, 143], w: [149, 150], eb: 1, kb: -1, ft: 80 }
  },
  sideplank: {
    n: 'Yan plank', g: ['body', 'mat'], set: '3 × 15–30 sn (her yan)', hl: ['torso'],
    s: ['Yan yat, dirsek omuz altında, ayaklar üst üste.', 'Kalçayı yerden kaldırıp vücudu düz bir çizgiye getir.', 'Üst kol tavana uzanır; kalçayı indir ve tekrar kaldır.'],
    A: { hip: [90, 143], t: -18, a: [40, 150], w: [149, 150], w2: [132, 92], eb: 1, eb2: -1, kb: -1 },
    B: { hip: [90, 137], t: -11, a: [40, 150], w: [149, 150], w2: [132, 90], eb: 1, eb2: -1, kb: -1 }
  },
  pallof: {
    n: 'Bantla Pallof press', g: ['band'], set: '3 × 10 (her yan)', hl: ['torso'], band: true,
    s: ['Bandı yan tarafta göğüs hizasında sabit bir yere bağla.', 'Bandı göğsünden öne doğru it; gövdenin dönmesine izin verme.', '2 saniye tut, sonra göğse geri getir.'],
    A: { ...ST, w: [112, 84], eb: 1, band: [14, 84] },
    B: { ...ST, w: [136, 80], eb: 1, band: [14, 84] }
  },
  squat: {
    n: 'Squat', g: ['body'], set: '3 × 12–15', hl: ['th'],
    s: ['Ayaklar omuz genişliğinde, kollar önde.', 'Kalçayı geriye iterek uyluklar yere paralel olana kadar çök.', 'Topuklardan iterek ayağa kalk; dizler ayak uçlarıyla aynı yöne baksın.'],
    A: { ...ST, w: [138, 62], eb: -1 },
    B: { hip: [80, 124], t: -70, a: [100, 151], kb: -1, w: [133, 88], eb: -1 }
  },
  goblet: {
    n: 'Kettlebell goblet squat', g: ['kb'], set: '3 × 10–12', hl: ['th'], hold: 'kbc',
    s: ['Kettlebell’i göğüs önünde iki elle tut.', 'Göğsü dik tutarak derin çömel.', 'Topuklardan iterek kalk.'],
    A: { ...ST, w: [113, 72], eb: 1 },
    B: { hip: [80, 124], t: -70, a: [100, 151], kb: -1, w: [108, 100], eb: 1 }
  },
  lunge: {
    n: 'Dambıl lunge', g: ['db', 'body'], set: '3 × 10 (her bacak)', hl: ['th'], hold: 'db',
    s: ['Bir adım öne at, dambıllar yanlarda.', 'Arka diz yere yaklaşana kadar dik inerek çök.', 'Ön topuktan iterek yukarı çık.'],
    A: { hip: [98, 105], t: -90, a: [120, 151], a2: [76, 151], kb: -1, ft2: 30, w: [99, 102] },
    B: { hip: [96, 126], t: -90, a: [120, 151], a2: [76, 151], kb: -1, ft2: 30, w: [97, 123] }
  },
  bridge: {
    n: 'Kalça köprüsü', g: ['body', 'mat'], set: '3 × 12–15', hl: ['hip'],
    s: ['Sırtüstü uzan, dizler bükülü, ayaklar kalça genişliğinde.', 'Topuklardan iterek kalçayı omuz-diz hizasına kaldır.', 'Üstte kalçayı 1 saniye sık, yavaşça indir.'],
    A: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [97, 149], eb: -1 },
    B: { hip: [98, 122], t: 151, a: [125, 151], kb: -1, w: [100, 149], eb: -1 }
  },
  kbdeadlift: {
    n: 'Kettlebell deadlift', g: ['kb'], set: '3 × 10–12', hl: ['hip', 'th'], hold: 'kb',
    s: ['Kettlebell ayakların arasında, sırt düz.', 'Kalçayı geriye iterek eğil, dizler hafif bükülü.', 'Kalçayı öne iterek dik konuma gel.'],
    A: { ...ST, w: [102, 98], eb: 1 },
    B: { hip: [86, 104], t: -20, a: [100, 151], kb: -1, w: [119, 127], eb: 1 }
  },
  ballcurl: {
    n: 'Pilates topuyla bacak bükme', g: ['ball', 'mat'], set: '3 × 8–12', hl: ['th'],
    s: ['Sırtüstü uzan, topuklar topun üstünde, kalça havada.', 'Topuklarla topu kalçaya doğru yuvarla.', 'Kalçayı düşürmeden topu geri it.'],
    A: { hip: [96, 131], t: 158, a: [146, 128], kb: -1, w: [95, 149], eb: -1, ball: [150, 139, 12] },
    B: { hip: [100, 123], t: 150, a: [124, 128], kb: -1, w: [102, 149], eb: -1, ball: [128, 139, 12] }
  },
  shrug: {
    n: 'Dambıl omuz silkme', g: ['db'], set: '3 × 12–15', hl: ['torso'], hold: 'db',
    s: ['Dambıllar yanlarda, kollar düz.', 'Omuzları kulaklara doğru kaldır.', '1 saniye tut ve yavaşça indir.'],
    A: { ...ST, w: [101, 99], eb: 1 },
    B: { ...ST, tl: 1.12, w: [101, 94], eb: 1 }
  },
  bandrow: {
    n: 'Bantla oturarak kürek', g: ['band', 'mat'], set: '3 × 12–15', hl: ['ua', 'torso'], band: true,
    s: ['Yerde bacaklar önde otur, bandı ayak tabanına geçir.', 'Dirsekleri geriye çekerek kürek kemiklerini birleştir.', 'Kolları kontrollü şekilde öne uzat.'],
    A: { hip: [78, 140], t: -90, a: [130, 146], kb: -1, w: [117, 105], eb: 1, band: [132, 144] },
    B: { hip: [78, 140], t: -96, a: [130, 146], kb: -1, w: [84, 108], eb: 1, band: [132, 144] }
  },
  superman: {
    n: 'Superman', g: ['body', 'mat'], set: '3 × 10–12', hl: ['torso'],
    s: ['Yüzüstü uzan, kollar önde.', 'Kolları, göğsü ve bacakları aynı anda yerden kaldır.', '2 saniye tut, yavaşça indir.'],
    A: { hip: [90, 146], t: 0, a: [39, 148], w: [170, 146], eb: -1, kb: 1, ft: 180 },
    B: { hip: [90, 145], t: -12, a: [42, 136], w: [168, 124], eb: -1, kb: 1, ft: 170 }
  },
  calf: {
    n: 'Dambıl parmak ucu yükselme', g: ['db', 'body'], set: '3 × 15–20', hl: ['sh'], hold: 'db',
    s: ['Dambıllar yanlarda, ayaklar kalça genişliğinde.', 'Topukları kaldırarak parmak uçlarına yüksel.', 'Üstte 1 saniye bekle, yavaşça indir.'],
    A: { ...ST, w: [101, 97], eb: 1, ft: 0 },
    B: { hip: [100, 92], t: -90, a: [100, 143], kb: -1, ft: 50, w: [101, 89], eb: 1 }
  },
  calf1: {
    n: 'Tek bacak parmak ucu yükselme', g: ['body'], set: '3 × 10–15 (her bacak)', hl: ['sh'],
    s: ['Dengen için duvara hafifçe tutun, bir ayağı geride kaldır.', 'Tek ayak üzerinde parmak ucuna yüksel.', 'Topuğu yavaşça indir.'],
    A: { ...ST, a2: [86, 126], ft2: 20, w: [128, 76], eb: -1, ft: 0 },
    B: { hip: [100, 92], t: -90, a: [100, 143], a2: [86, 118], ft2: 20, kb: -1, ft: 50, w: [128, 68], eb: -1 }
  },
  heelwalk: {
    n: 'Topuk yürüyüşü', g: ['body'], set: '3 × 30 sn', hl: ['sh'],
    s: ['Ayak uçlarını yukarı kaldır, sadece topuklar yerde.', 'Küçük adımlarla topuklar üzerinde yürü.', 'Gövdeyi dik tut, ayak uçlarını indirmeden süreyi tamamla.'],
    A: { hip: [100, 101], t: -90, a: [108, 150], a2: [92, 150], ft: -35, ft2: -35, kb: -1, w: [101, 98] },
    B: { hip: [100, 101], t: -90, a: [92, 150], a2: [108, 150], ft: -35, ft2: -35, kb: -1, w: [101, 98] }
  },
  hammer: {
    n: 'Çekiç curl', g: ['db'], set: '3 × 10–12', hl: ['ua'], hold: 'db',
    s: ['Dambılları avuçlar birbirine bakacak şekilde tut.', 'Dirsekler sabit, dambılları omza doğru kaldır.', 'Yavaşça indir.'],
    A: { ...ST, w: [102, 97], eb: 1 },
    B: { ...ST, w: [110, 66], eb: 1 }
  },
  revcurl: {
    n: 'Ters tutuş curl', g: ['db', 'band'], set: '3 × 12–15', hl: ['fa'], hold: 'db',
    s: ['Dambılları avuçlar yere bakacak şekilde tut.', 'Bilekleri düz tutarak dirsekleri bük.', 'Yavaşça indir.'],
    A: { ...ST, w: [102, 97], eb: 1 },
    B: { ...ST, w: [112, 68], eb: 1 }
  },
  pushplus: {
    n: 'Şınav artı', g: ['body', 'mat'], set: '3 × 10–12', hl: ['torso', 'ua'],
    s: ['Kollar düz şınav pozisyonunda başla.', 'Dirsekleri bükmeden göğsü yere doğru bırak; kürek kemikleri birleşsin.', 'Avuçlarla yeri iterek üst sırtı yukarı yuvarla.'],
    A: { hip: [87, 131], t: -22, a: [40, 143], w: [125, 151], eb: 1, kb: -1, ft: 80 },
    B: { hip: [86, 127], t: -27, a: [40, 143], w: [125, 151], eb: 1, kb: -1, ft: 80 }
  },
  headlift: {
    n: 'Sırtüstü baş kaldırma', g: ['body', 'mat'], set: '3 × 10–15', hl: ['torso'],
    s: ['Sırtüstü uzan, dizler bükülü.', 'Çeneyi hafifçe göğse yaklaştırarak başı yerden 2–3 cm kaldır.', '3 saniye tut ve yavaşça indir.'],
    A: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [76, 140], eb: -1, ho: 0 },
    B: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [76, 140], eb: -1, ho: 55 }
  },
  sideleg: {
    n: 'Yan yatarak bacak kaldırma', g: ['body', 'mat', 'band'], set: '3 × 12–15 (her yan)', hl: ['hip', 'th'],
    s: ['Yan yat, alttaki kolla başını destekle.', 'Üstteki bacağı düz tutarak yukarı kaldır.', 'Yavaşça indir; istersen dizlerin üstüne bant tak.'],
    A: { hip: [100, 140], t: 180, a: [151, 141], a2: [151, 146], kb: 1, kb2: 1, w: [19, 141], eb: 1, ft: -80, ft2: -80 },
    B: { hip: [100, 140], t: 180, a: [146, 114], a2: [151, 146], kb: 1, kb2: 1, w: [19, 141], eb: 1, ft: -60, ft2: -80 }
  },
  ballsqueeze: {
    n: 'Topu dizlerle sıkıştırma', g: ['ball', 'mat'], set: '3 × 10 (5 sn tut)', hl: ['th'],
    s: ['Sırtüstü uzan, küçük bir topu dizlerinin arasına yerleştir.', 'İç uyluklarla topu sıkıştır ve 5 saniye tut.', 'Yavaşça gevşe.'],
    A: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [97, 149], eb: -1, ball: [118, 124, 9] },
    B: { hip: [100, 146], t: 180, a: [125, 151], kb: -1, w: [97, 149], eb: -1, ball: [118, 125, 6.5] }
  },
  sumo: {
    n: 'Kettlebell sumo squat', g: ['kb'], set: '3 × 10–12', hl: ['th'], hold: 'kbc',
    s: ['Ayakları omuzdan geniş aç, ayak uçları dışa baksın.', 'Kettlebell göğüs önünde, dizler ayak uçları yönünde çökerken açılsın.', 'Topuklardan iterek kalk.'],
    A: { ...ST, w: [113, 72], eb: 1 },
    B: { hip: [86, 126], t: -78, a: [100, 151], kb: -1, w: [104, 102], eb: 1 }
  },
  extrot: {
    n: 'Bantla dış rotasyon', g: ['band'], set: '3 × 12–15 (her kol)', hl: ['ua'], band: true,
    s: ['Dirseğini gövdene yapıştır, 90° bük.', 'Bandı çekerek ön kolu dışa doğru döndür.', 'Dirsek gövdeden ayrılmadan yavaşça geri dön.'],
    A: { ...ST, w: [119, 79], eb: 1, band: [178, 80] },
    B: { ...ST, w: [108, 84], eb: 1, band: [178, 80] }
  },
  bentcalf: {
    n: 'Diz bükük parmak ucu yükselme', g: ['body', 'db'], set: '3 × 15–20', hl: ['sh'], hold: 'db',
    s: ['Dizler hafif bükülü, dambıllar dizlerin üstünde.', 'Diz açısını değiştirmeden topukları kaldır.', 'Yavaşça indir.'],
    A: { hip: [92, 114], t: -84, a: [100, 151], kb: -1, w: [110, 110], eb: 1, ft: 0 },
    B: { hip: [92, 106], t: -84, a: [100, 143], kb: -1, w: [110, 102], eb: 1, ft: 50 }
  },
  balance: {
    n: 'Tek ayak denge duruşu', g: ['body'], set: '3 × 30 sn (her ayak)', hl: ['sh'],
    s: ['Tek ayak üzerinde dur, diğer ayağı geride tut.', 'Gövde dik, gözler karşıda; dengeni koru.', 'Zorlaştırmak için gözlerini kapat ya da yastık üzerinde dur.'],
    A: { ...ST, a2: [86, 126], ft2: 20, w: [126, 92], eb: -1 },
    B: { hip: [102, 100], t: -92, a: [100, 151], kb: -1, a2: [88, 124], ft2: 20, w: [128, 90], eb: -1 }
  },
  faceex: {
    n: 'Yüz ifadesi egzersizleri', g: ['body'], set: 'Her hareket 10 tekrar', txt: true,
    s: ['Ayna karşısında kaşlarını kaldır, 3 saniye tut, bırak.', 'Gözlerini sıkıca kapat, sonra iyice aç.', 'Dişlerini göstererek geniş gülümse, ardından dudakları öne büzerek "u" de.']
  },
  jawex: {
    n: 'Çene kontrol ve direnç egzersizi', g: ['body'], set: '2 × 10', txt: true,
    s: ['Dil ucunu damağa koy, ağzını dil yerinden ayrılmadan yavaşça aç ve kapat.', 'Yumruğunu çenenin altına koy ve hafif dirence karşı ağzını aç.', 'Ağrı veya tıklama artarsa dur; diş sıkma şikâyetinde gevşemeye odaklan.']
  },
  chintuck: {
    n: 'Çene içe çekme (chin tuck)', g: ['body'], set: '3 × 10 (5 sn tut)', txt: true,
    s: ['Dik otur veya sırtını duvara yasla.', 'Başını eğmeden çeneni geriye doğru kaydır, ensende uzama hisset.', '5 saniye tut ve bırak.']
  },
  breath: {
    n: 'Kaburga ve diyafram nefesi', g: ['body', 'band'], set: '5 dakika', txt: true,
    s: ['Ellerini ya da bir bandı alt kaburgalarının etrafına sar.', 'Burnundan derin nefes al; kaburgaların yanlara doğru açıldığını hisset.', 'Ağzından yavaşça, nefes alıştan iki kat uzun sürede ver.']
  },
  introt: {
    n: 'Bantla iç rotasyon', g: ['band'], set: '3 × 12–15 (her kol)', hl: ['ua'], band: true,
    s: ['Dirseğini gövdene yapıştır, 90° bük; bant dış tarafta bağlı.', 'Ön kolu karnına doğru içe döndür.', 'Dirsek gövdeden ayrılmadan yavaşça geri dön.'],
    A: { ...ST, w: [108, 84], eb: 1, band: [20, 84] },
    B: { ...ST, w: [119, 79], eb: 1, band: [20, 84] }
  },
  kneeraise: {
    n: 'Ayakta diz çekme', g: ['body', 'band'], set: '3 × 12 (her bacak)', hl: ['th'],
    s: ['Dik dur, gerekirse bir yere tutun.', 'Dizini kalça hizasının üstüne kadar kaldır.', 'Yavaşça indir; zorlaştırmak için ayak bileklerine bant tak.'],
    A: { ...ST, w: [101, 98], eb: 1 },
    B: { ...ST, a2: [100, 151], a: [126, 126], w: [101, 98], eb: 1 }
  },
  kegel: {
    n: 'Kegel (pelvik taban sıkıştırma)', g: ['body'], set: '3 × 10 (5 sn tut, 5 sn gevşe)', txt: true,
    s: ['Rahat bir şekilde uzan ya da otur; karın, kalça ve bacakları gevşek bırak.', 'İdrarı tutuyormuş gibi leğen tabanını içe ve yukarı çek.', '5 saniye tut, 5 saniye tamamen gevşe. Nefesini tutma.']
  },
  handex: {
    n: 'Top sıkma ve parmak açma', g: ['ball', 'band'], set: '3 × 15', txt: true,
    s: ['Avucundaki küçük bir topu 3 saniye sıkıp bırak.', 'Parmaklarına lastik bant geçir ve parmakları dirence karşı aç.', 'Başparmak ucuyla sırayla her parmak ucuna dokun.']
  },
  footex: {
    n: 'Havlu toplama ve kısa ayak', g: ['body'], set: '3 × 10', txt: true,
    s: ['Yere bir havlu ser, ayak parmaklarınla havluyu kendine doğru topla.', 'Parmakları bükmeden ayak kemerini yukarı kaldır (kısa ayak), 5 saniye tut.', 'Parmakları geniş açıp kapat.']
  }
};
