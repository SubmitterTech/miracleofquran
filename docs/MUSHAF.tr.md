# Bu mushafa nasıl ulaştık

[English](MUSHAF.md)

Harekeler, hemze, küçük harfler ve durak işaretleri yazıya sonradan eklendi. Okumayı kolaylaştırdılar, ama altlarındaki harfleri saymayı zorlaştırdılar. Amacımız, metni yeniden hem okunur hem sayılır hâle getirmekti.

Kitabın elif saydığı 13 surede 1422 ayet var. Bu mushafta **1422 ayetin hepsi basılı sayıyla bire bir tutuyor.**

- 1172 ayet (%82,4) kaynak metinde zaten olduğu gibi tutuyordu.
- Satırın üstünde yüzen hemze harf sayılınca tutan ayet sayısı 1341'e (%94,3) çıkıyor.
- Kalan 81 ayet tek tek çözüldü. [Hepsi, gerekçesiyle burada](elif-81.tr.md).
- Sayımda kullanmadığımız bir tablo, elhamdülillah tablosu, son düzelttiğimiz kelimeyi ayrıca destekledi.
- Okunuşun yerinde durduğunu bir betik [kelime kelime denetliyor](#okunuş-değişmez).
- Sayımlar oturunca metni sadeleştirdik: [sayılan yazılır, sayılmayan yazılmaz](#sayılan-yazılır-sayılmayan-yazılmaz).

Mushafı [indirebilirsiniz](../mushaf/README.md). TANRI'ya aittir, dileyen dilediği gibi kullanır.

## Elif tartışması çoğunlukla hemze tartışmasıydı

Elif satırda duran uzun bir çizgidir, herkes onu sayar. Hemze (ء) ise yazıya sonradan eklenen bir işarettir, en eski nüshalarda görünmez. Bugünkü mushaflarda üç biçimde yazılır:

| Hemze nerede | Örnek |
|---|---|
| Satırda, tek başına | ءَامَنُوا |
| Satırın üstünde yüzüyor, kendi yeri yok | ٱلْـَٔاخِرَةِ |
| Başka bir harfin üstünde ya da altında | أَنزَلَ، إِنَّ، سُئِلَ |

Elifin üstündeki ya da altındaki hemze tartışma çıkarmaz, ikisi birlikte tek elif sayılır. Ama baskılar öteki hemzeleri farklı biçimlerde yazabiliyor. Bu yüzden bir baskıya bakıp sayan ile başka bir baskıya bakıp sayan, aynı ayette farklı elif sayısı buluyordu.

## Ölçü, kitabın basılı tabloları

Reşad Halife'nin *Quran: Visual Presentation of the Miracle* kitabı (Islamic Productions, 1982), 13 surenin her ayetindeki elif sayısını tek tek basar. Türkçe baskısında bu tablolar 198-242. sayfalardadır. Sayılar projede [`counts.json`](../src/assets/counts.json) dosyasında duruyor.

Dosyanın kitapla aynı olduğunu iki yoldan denetledik. Son çözülen 48 ayetin sayısını kitaptaki satırından okuduk. Bütün sayfaların ara toplamlarını da metinden yeniden hesaplayıp kitaptakilerle karşılaştırdık. Elifte yalnız bir yer ayrı çıktı: 30. surenin ilk sayfasında ara toplam 410 basılmış, oysa üstündeki satırların toplamı 400. Surenin toplamı da 400'ü doğruluyor, yani bu bir baskı hatası.

## Yol

1. **Eylül 2024.** quran.com'daki metinle başladık, kelimeleri mushaf sayfalarıyla karşılaştırarak düzelttik ([adımlar](STEPS.md)).
2. **8 Mayıs 2025.** Uthmani yazımını koruyan Tanzil metniyle baştan başladık ([adımlar](STEPS-v2.md)). Bugünkü mushafın kaynağı budur. Elle yapılan düzeltmelerle, kitabın harf sayımlarından en az birini tutmayan ayet sayısı önce 76'ya, sonra 48'e indi.
3. **26 Aralık 2026.** Tutmayan son 48 ayeti tamamladık. Sayımı tutan ama anlamı zorlayan altı eski düzeltmeyi (2:123, 2:145, 12:80, 12:109, 31:20, 65:9) anlamı koruyan yazıma çevirdik.
4. **Aynı gün.** Sayımlar oturunca metni sadeleştirdik: sayılmayan hemzeler kalktı, harekeli metinde yalnız harekeler kaldı. Basılı sayımların hiçbiri değişmedi.
5. **27 Aralık 2026.** Bir gün önceki sadeleştirmede 652 kelimenin harekesi eksilmiş ya da kaymıştı, çoğunda cezm düşmüştü: 11:9'daki لَيَـُٔوسٌ, لَيُوسٌ olmuştu. Hepsini yerine koyduk ve bir daha olmasın diye [okunuş denetimini](#okunuş-değişmez) yazdık.

Her adım projenin git geçmişinde duruyor.

![Üzerinde elifler sayılmış bir mushaf sayfası, 3:120-121](../pictures/uthmani-mushaf-changes/3-121.png)

*3:121. Kırmızı noktaları biz koyduk, saydığımız elifleri gösteriyor. Kutudaki kelimede ye'nin üstündeki hemzeyi de saydık.*

## Tek kural ayetlerin %94,3'ünü açıklıyor

Satırdaki ا أ إ آ ٱ ve ء elif sayılır. Kural buna tek bir şey ekliyor: **satırın üstünde yüzen hemze de bir eliftir.** Kaynak metne yalnız bunu uygulayınca, başka hiçbir şeye dokunmadan şu tablo çıkıyor:

<!-- sure -->
| Sure | Ayet | Olduğu gibi tutan | Hemze kuralıyla tutan | Tek tek çözülen |
|---|--:|--:|--:|--:|
| 2. El-Bakara | 286 | 236 | 278 | 8 |
| 3. Ãli İmran | 200 | 160 | 191 | 9 |
| 7. El-A‘arãf | 206 | 159 | 195 | 11 |
| 10. Yunus | 109 | 89 | 104 | 5 |
| 11. Hûd | 123 | 104 | 116 | 7 |
| 12. Yusuf | 111 | 97 | 101 | 10 |
| 13. El-Ra‘ad | 43 | 35 | 36 | 7 |
| 14. İbrahîm | 52 | 45 | 48 | 4 |
| 15. El-Hicr | 99 | 91 | 97 | 2 |
| 29. El-‘Ankebut | 69 | 52 | 64 | 5 |
| 30. El-Rum | 60 | 48 | 58 | 2 |
| 31. Lokmãn | 34 | 30 | 29 | 5 |
| 32. El-Secdeh | 30 | 26 | 24 | 6 |
| **Toplam** | **1422** | **1172** (%82,4) | **1341** (%94,3) | **81** |
<!-- /sure -->

Yüzen hemze 238 ayette geçiyor. Kural bunların 198'inde sayıyı tutturuyor. 29'unda ise sayı kuralsız tutuyordu; o ayetler aşağıdaki 81'in içinde.

## Kalan 81 ayet dört türde toplanıyor

<!-- tur -->
| Ne oluyor | Ayet | Örnek |
|---|--:|---|
| Bir harfin üstündeki hemze de sayılıyor | 27 | 3:121: تُبَوِّئُ → تُبَوِّىءُ |
| Hemze sayılmıyor | 42 | 2:123: شَيْـًٔا → شَيْـًا |
| Uzun elif küçük işaretle değil, harf olarak yazılı | 7 | 3:66: حَٰجَجْتُمْ → حَاجَجْتُمْ |
| Uzun ya da okunmayan elif harf olarak yazılmıyor | 6 | 13:38: كِتَابٌ → كِتَٰبٌ |
<!-- /tur -->

7:131 iki türe birden giriyor, bu yüzden toplam 82 çıkıyor.

Bu ayetlerin 48'inde seçtiğimiz kelimenin basılı sayılardan başka bir dayanağı da var: eski bir nüsha, nakledilen bir okuyuş, bugünkü yaygın yazım ya da aynı kelimenin kaynak metindeki başka bir yazımı. 33 ayette ise yalnız sayılar var. [Listede](elif-81.tr.md) her ayetin dayanağı yazılı.

Bu dayanakların hepsi aynı güçte değil. 48 ayetin 29'u yalnız bugünkü yaygın yazıma dayanıyor, o yazımdaki metin ise bütün olarak bakıldığında kitabın sayısını 1422 ayetin yalnız 480'inde tutturuyor.

![3:66 ayetinin eski bir nüshadaki yazımı](../pictures/uthmani-mushaf-changes/3-66.png)

*3:66. Bu eski nüsha kutudaki kelimeyi uzun elifle, حاججتم diye yazıyor. Kitabın sayısı da bu elifi istiyor. Kırmızı noktalar burada da bizim.*

## Elhamdülillah tablosu son kelimeyi destekledi

"Elhamdülillah" (ٱلْحَمْدُ لِلَّهِ) 23 ayette geçer. Bu 23 ayetin harf sayısı da ebced değeri de 19'un katıdır:

<!-- hamd -->
| Ayet | Harf | Ebced değeri |
|---|--:|--:|
| 1:2 | 17 | 581 |
| 6:1 | 66 | 7054 |
| 6:45 | 41 | 2998 |
| 7:43 | 149 | 10567 |
| 10:10 | 64 | 3147 |
| 14:39 | 52 | 2271 |
| 16:75 | 101 | 6241 |
| 17:111 | 72 | 5732 |
| 18:1 | 41 | 1925 |
| 23:28 | 61 | 5148 |
| 27:15 | 68 | 4182 |
| 27:59 | 49 | 3092 |
| 27:93 | 50 | 4021 |
| 29:63 | 85 | 4497 |
| 31:25 | 63 | 4632 |
| 34:1 | 66 | 4782 |
| 35:1 | 95 | 6709 |
| 35:34 | 45 | 4104 |
| 37:182 | 18 | 587 |
| 39:29 | 80 | 6326 |
| 39:74 | 72 | 5342 |
| 39:75 | 75 | 3964 |
| 40:65 | 52 | 1867 |
| **23 ayet** | **1482 = 19 × 78** | **99769 = 19 × 5251** |
<!-- /hamd -->

Tablo bu hâline en son geldi. Yalnız hemze kuralıyla harf toplamı da ebced toplamı da tam bir eksik kalıyordu. İkisini birden tamamlayan harfin değeri 1 olmalı, yani bir elif eksikti. Kitap bu 23 ayetin beşi için elif sayısı veriyor. Basılı sayı bu beşten yalnız birinde, 29:63'te, bir fazla elif istiyor.

Tablo kelimenin nasıl yazılacağını da gösterdi. ولئن kelimesinde sayılan hemze, ye'nin yerine geçmiyor, yanına ekleniyor: ولىءن. İki eski nüshada, Baltimore'daki W.554'te ve Topkapı'daki H.S. 44/32'de, bu ayette ye'nin dişi açıkça görülüyor ([nüshalar](https://corpuscoranicum.org/en/verse-navigator/sura/29/verse/63/manuscripts)).

## Sayılan yazılır, sayılmayan yazılmaz

Sayımlar oturunca geriye bir soru kaldı: metne bakan biri, hangi hemzenin sayıldığını nasıl anlayacak? Hemze kimi yerde satırda, kimi yerde ye'nin, vavın ya da elifin üstünde duruyordu. Bazısı sayılmıştı, bazısı sayılmamıştı. Cevabı metnin kendisine yazdık: **satırda ء görüyorsanız sayılmıştır. Sayılmayan hemzenin harfi yazılmaz.**

| Kaynakta | Bu mushafta | Neden |
|---|---|---|
| Sayılan yüzen hemze: ٱلْـَٔاخِرَةِ | Satırda: الْءَاخِرَةِ | Sayılan harf görünür. |
| Ye'nin ya da vavın üstünde, sayılmayan hemze: ٱلْمَلَٰٓئِكَةِ، يُؤْمِنُونَ | Düz ye, düz vav: الْمَلَٰيِكَةِ، يُوْمِنُونَ | Kitap ye'yi 19. ve 36. surelerde sayar. Orada ئ geçen 9 ayetin 9'unda da bu harfi ye saymış. |
| Altında harf olmayan, sayılmayan hemze: شَيْـًٔا (2:123) | Harfi yok, harekesi yerinde: شَيْـًا | Kitap aynı surelerde böyle bir hemze geçen 12 ayetin 12'sinde de ye saymamış. |
| Bir harfin üstünde, sayılan hemze: وَلَئِن (29:63) | Harf kalır, hemze yanına yazılır: وَلَىءِن | Elhamdülillah tablosu ve iki eski nüshadaki ye dişi. |

Böylece 1582 kelimede ye ya da vav düz yazıldı. Basılı 7740 sayımın hiçbiri değişmedi.

Hemzenin harfi yazılmasa da harekesi yerinde durur:

- **Çizgide.** Hareke, kaynaktaki gibi iki harfin arasındaki bağ çizgisinde (ـ) kalır: لَيَـُٔوسٌ → لَيَـُوسٌ, شَىْءٍ → شَيْـٍ. Çizgi harf değildir, sayılmaz. Yalnız "burada harfi olmayan bir hemze var" der.
- **Elifte.** Elif sonraki harfe bağlanmaz. Ondan sonraki hemzenin harekesini elif taşır, uzunluğu çeker gösterir: وَجَآءَتْهُ → وَجَٰاَتْهُ (11:74).
- **Cezm.** Düz yazılan ye'nin ve vavın cezmi de durur: يُؤْمِنُونَ → يُوْمِنُونَ. Cezm, bu harfin uzun okunmadığını, hemzenin yeri olduğunu gösterir.

### Harekeli metinde yalnız hareke var

Okunabilsin diye harekeleri bıraktık: üstün, esre, ötre, cezm, şedde ve tenvin. Gerisini kaldırdık: küçük vav, ye, nun ve mimler, med işaretleri, kaynakta kalmış tek durak işareti (68:1), sıfırlar, elifin üstündeki ve altındaki hemze, vasıl işareti. Harekeleri ve bağ çizgisini silince harekesiz metin harfi harfine geri gelir.

Harekelerin yanında bir tek çeker kaldı, yani küçük üst elif (ٰ). Uzun a'yı gösterir, harf olarak sayılmaz. O da kalksaydı 16 kelime, 50 yerde Kur'an'daki başka bir kelimeye dönüşürdü:

| Çekerle | Çekersiz |
|---|---|
| مَٰلِكِ, sahibi (1:4) | مَلِكِ, kralı (114:2) |
| قَٰتَلَ, savaştı (3:146) | قَتَلَ, öldürdü (4:92) |
| عَٰلِمَ, bilen (39:46) | عَلِمَ, bildi (2:60) |

Sadeliğin bir bedeli var. Kaynakta 90 kelimede küçük bir harf, yazıda olmayan bir harfi gösteriyordu: إِبْرَٰهِـۧمَ (2:124). Bizde اِبْرَٰهِمَ yazar, eksik sesi okuyan tamamlar.

## Okunuş değişmez

Elif düzeltmelerinde hiçbir kelimenin yerine başka bir kelime gelmedi, yalnız hemzenin ya da uzun elifin yazımı değişti. Kelime kaynaktaki gibi okunur.

Bir betik ([`esle.mjs`](../scripts/esle.mjs)) kaynaktaki harekeleri bizim harflerimize taşır. İkinci bir betik ([`okunus.mjs`](../scripts/okunus.mjs)), birinciden hiçbir şey almadan, her kelimeyi kaynağıyla karşılaştırır: aynı sesler, aynı sırada, aynı harekelerle durmalıdır. Yerine oturmayan tek bir kelime ya da tutmayan tek bir sayı kalırsa mushaf yazılmaz.

Dokuz kelime bu denetimin dışındadır. Dördü elle yazıldı. Beşinde (7:196, 25:49, 27:36, 46:33, 75:40) kaynağın küçük harfle gösterdiği bir ye eksik kalıyor.

## 9. sure 127 ayettir

Yaygın baskıdaki 9:128 ve 9:129 ayet değildir, 9. surenin sonuna sonradan eklenmiştir. Kitabın 24. ekindeki sayımlar ikisini de dışarıda bırakır. Hepsini bu metinde yeniden saydık:

| Sayım | Bu mushafta | İkisi de katılsa |
|---|--:|--:|
| "Tanrı" (Allah) kelimesi | 2698 = 19 x 142 | 2699 |
| "Tanrı", 9. surenin sonuna kadar | 1273 = 19 x 67 | 1274 |
| "İlah" kelimesi | 95 = 19 x 5 | 96 |
| "Rahim" kelimesi | 114 = 19 x 6 | 115 |
| Ayetler, 112 numarasız Besmele ile | 6346 = 19 x 334 | 6348 |
| Sure, ayet sayısı ve ayet numaraları toplamı | 346199 = 19 x 19 x 959 | 346458 |

Sağdaki sayıların hiçbiri 19'un katı değildir. İki cümle Tanzil'in dosyasında durur, çünkü o dosya yalnız değiştirilmeden dağıtılabilir; biz okurken atarız.

## Neyi iddia etmiyoruz

- **Hedefimiz kitabın sayılarıydı.** Metnin bu sayılarla tutması bu yüzden tek başına bağımsız bir kanıt değildir. Bir ayet, kelimesi seçilerek tutturulabilir. Tek bir kuralın 238 ayetin 198'inde birden tutması ise kelime seçerek olmaz.
- **Elhamdülillah tablosu kitapta yok.** Çalışma sırasında kurulan çok sayıda tablodan biri ve onların çoğu 19'a bölünmüyor. Bir toplam, eksiğin hangi ayette olduğunu da söylemez. Tablo tam bir elif eksik olduğunu gösterdi, ayeti kitabın sayısı gösterdi.
- **Aynı kelime iki türlü yazılabiliyor.** Kaynaktaki لئن bu 13 surede 25 yerde geçiyor. Basılı sayı istediği için 9 yerde hemzesi sayılıyor (لىءن), 16 yerde sayılmıyor (لين). 81 ayetin 39'unda durum böyle: değişen kelime başka bir yerde başka türlü yazılı.
- **En zayıf yer 13:41.** Ayette sayılabilecek ayrı bir hemze yok, baktığımız nüshalarda da fazladan elif görmedik.
- **Nüsha fotoğraflarını bir uzman okumadı.** Bir yanlış görürseniz bize yazın.
- **Bu metin Tanzil'in metni değildir.** 1775 ayette 2395 kelimenin harfleri farklı. 1582 kelimede ye ya da vav düz yazıldı, yüzen 738 hemze satıra indi, gerisi tek tek çözülen kelimeler. Tam liste: [`differences.csv`](../mushaf/differences.csv). Harekeli metinde ayrıca yukarıda saydığımız işaretler yok.

## Kendiniz denetleyin

Node 22.7 ya da daha yenisiyle:

```bash
npm install
```

```bash
npm run denetle
```

Testler basılı sayıların hepsini metinle karşılaştırır, her kelimenin okunuşunu kaynağıyla sınar, metinde harf, hareke ve bağ çizgisinden başka bir şey kalmadığına da bakar. Dosyaları kaynaktan yeniden üretmek için `npm run harekele`, `npm run mushaf` ve `npm run belge` komutlarını kullanabilirsiniz.
