# The mushaf · Mushaf

**The mushaf belongs to GOD.** No one owns it and no license covers it. Everyone may read it, copy it, print it, share it and use it as they wish. No permission is needed and nothing is asked in return.

**Mushaf TANRI'ya aittir.** Kimsenin malı değildir, hiçbir lisans kapsamında değildir. Dileyen okur, kopyalar, basar, paylaşır, dilediği gibi kullanır. İzin istemek gerekmez, karşılığında bir şey beklenmez.

## Download · İndir

| File · Dosya | For · Ne için |
|---|---|
| [quran.pdf](quran.pdf) | Reading and printing, with diacritics · Okumak ve basmak için, harekeli |
| [quran-colored.pdf](quran-colored.pdf) | Every letter in its own color, color key on the last page · Her harf kendi renginde, renkler son sayfada |
| [quran.epub](quran.epub) | Reading on a phone, with diacritics · Telefonda okumak için, harekeli |
| [quran.xlsx](quran.xlsx) | Excel, both texts side by side · Excel, iki metin yan yana |
| [quran.sqlite](quran.sqlite) | Database, both texts · Veritabanı, iki metin |
| quran-diacritics [.json](quran-diacritics.json) [.csv](quran-diacritics.csv) [.txt](quran-diacritics.txt) [.xml](quran-diacritics.xml) | With diacritics · Harekeli |
| quran-plain [.json](quran-plain.json) [.csv](quran-plain.csv) [.txt](quran-plain.txt) [.xml](quran-plain.xml) | Without diacritics · Harekesiz |
| [differences.csv](differences.csv) | Every word that is written or read differently from the source text · Kaynak metinden farklı yazılan ya da okunan bütün kelimeler |
| [joined-words.csv](joined-words.csv) | The 1,861 phrases with ما that are written as one word · Bitişik yazılan 1861 ما sözü |
| [SHA256SUMS](SHA256SUMS) | To check that a download is intact · İnen dosya bozulmamış mı diye bakmak için |

All files hold the same 114 suras and 6,234 verses. Both texts have the same letters and the same words. Sura 9 has 127 verses: 9:128 and 9:129, which stand in the Tanzil text, are not verses and are not here ([why](../docs/MUSHAF.md#sura-9-has-127-verses)).

Bütün dosyalarda aynı 114 sure ve 6234 ayet var. İki metin aynı harfleri ve aynı kelimeleri taşır. 9. sure 127 ayettir: Tanzil metninde duran 9:128 ve 9:129 ayet değildir, burada yoktur ([neden](../docs/MUSHAF.tr.md#9-sure-127-ayettir)).

## What changed · Neler değişti

**27 December 2026.** If your copy is older than this, **please replace it: words had lost vowel signs in it.** No printed count is affected.

- **Vowel signs, in 652 words.** When the uncounted hamzas were taken out on 26 December, vowel signs went with them. لَيَـُٔوسٌ‎ (11:9) stood as لَيُوسٌ, and يُؤْمِنُونَ as يُومِنُونَ. The vowel signs of the source are back in their places: لَيَـُوسٌ‎, يُوْمِنُونَ. A script now compares every word but five, typed by hand, with the source, sound by sound.
- **Letters, in 66 verses.** Most of these words are now spelled as old manuscripts spell them; in 7:204, 10:28, 13:41, 21:44 and 84:21 it is the printed number that asks for the letter. All of them are read as before. The counted hamza of وَلَئِن, for example, is written with an alif and a ya: وَلَاِين. Where the numbers show one spelling of a word, its other forms are now spelled the same, also in suras without an alif count: لَيَـُوسٌ‎, يَـُوسًا‎, فَيَـُوسٌ. Three places keep the letters of the source: 6:22, 33:14, 81:8. The verses: 2:108, 2:145, 3:49, 3:69, 3:120, 3:121, 3:157, 3:158, 3:187, 6:113, 6:143, 7:90, 7:95, 7:97, 7:101, 7:129, 7:131, 7:134, 7:149, 7:196, 7:204, 9:102, 10:28, 11:53, 11:107, 12:11, 12:87, 12:101, 13:14, 13:31, 13:41, 15:68, 17:38, 21:44, 23:112, 23:114, 25:49, 27:36, 27:67, 29:10, 29:23, 29:61, 29:63, 30:58, 31:32, 33:20, 35:43, 37:36, 38:25, 38:40, 38:49, 38:55, 41:38, 41:49, 43:45, 46:26, 46:33, 60:13, 68:19, 69:37, 72:9, 75:40, 78:22, 78:39, 84:21, 104:7.
- **21:112** reads قُل, "say". It was marked قَٰلَ, "he said"; the letters are the same.
- **Phrases with ما** are one word, as they are counted. 1,833 gaps closed in 1,401 verses; the letters are the same.
- The headings of suras **9** and **17** carry the names براءة and بنى اسرءيل.

The evidence, with pictures of the manuscripts: [docs/evidence.md](../docs/evidence.md). Step by step: [docs/STEPS-v2.md](../docs/STEPS-v2.md).

**27 Aralık 2026.** Elinizdeki kopya bundan eskiyse **lütfen yenisiyle değiştirin: o kopyada kelimelerin harekeleri eksikti.** Basılı sayımların hiçbiri değişmedi.

- **652 kelimede hareke.** 26 Aralık'ta sayılmayan hemzeler kalkarken harekeler de düşmüştü. لَيَـُٔوسٌ‎ (11:9) kelimesi لَيُوسٌ‎, يُؤْمِنُونَ kelimesi يُومِنُونَ diye duruyordu. Kaynağın harekeleri yerlerine kondu: لَيَـُوسٌ‎, يُوْمِنُونَ. Artık bir betik, elle yazılan beş kelime dışında, her kelimeyi kaynağıyla ses ses karşılaştırıyor.
- **66 ayette harf.** Bu kelimelerin çoğu artık eski nüshaların yazdığı gibi yazılır; 7:204, 10:28, 13:41, 21:44 ve 84:21'de harfi basılı sayı ister. Hepsinin okunuşu aynıdır. Örneğin وَلَئِن kelimesinin sayılan hemzesi elif ve ye iledir: وَلَاِين. Sayılar bir kelimenin tek yazımını gösteriyorsa öteki çekimleri de artık öyle yazılır, elifi sayılmayan surelerde de: لَيَـُوسٌ‎, يَـُوسًا‎, فَيَـُوسٌ. Üç yerde kaynağın harfleri kaldı: 6:22, 33:14, 81:8. Ayetleri yukarıda sıralıdır.
- **‎21:112** قُل, "de ki" okunur. Önceden قَٰلَ, "dedi" diye harekeliydi; harfleri aynıdır.
- **‎ما ile kurulan sözler** sayıldığı gibi bitişik yazılır. 1401 ayette 1833 boşluk kalktı, harfler aynıdır.
- **9.** ve **17.** surelerin başlığında براءة ve بنى اسرءيل yazar.

Kanıtlar, nüsha resimleriyle: [docs/kanitlar.tr.md](../docs/kanitlar.tr.md).

## Counting letters · Harfleri saymak

Every letter on the line is counted, and nothing else looks like a letter. The hamza on the line (ء) counts as an alif, ى as a ya, ة as a ha. The letter of a hamza that is not counted is not written; its vowel stays in its place, on the connecting line: لَيَـُوسٌ. The vocalised files have only harakat: fatha, kasra, damma, sukun, shadda, tanwin and the small upper alif (ٰ) that marks a long a. The small alif and the connecting line (ـ) are not counted.

Satırdaki her harf sayılır, başka hiçbir şey harf gibi görünmez. Satırdaki hemze (ء) elif, ى ye, ة he sayılır. Sayılmayan hemzenin harfi yazılmaz, harekesi yerinde, bağ çizgisinde durur: لَيَـُوسٌ. Harekeli dosyalarda yalnız hareke vardır: üstün, esre, ötre, cezm, şedde, tenvin ve uzun a'yı gösteren çeker (küçük üst elif, ٰ). Çeker de bağ çizgisi (ـ) de sayılmaz.

How this text was reached, with evidence: [docs/MUSHAF.md](../docs/MUSHAF.md). Bu metne nasıl ulaştık, kanıtlarıyla: [docs/MUSHAF.tr.md](../docs/MUSHAF.tr.md).

## Source and notices · Kaynak ve bildirimler

We started from the Uthmani text of the [Tanzil Project](https://tanzil.net) and are grateful to them. **This is not the Tanzil text:** it differs in the words listed in `differences.csv`, it does not have 9:128 and 9:129, and the vocalised files keep only the harakat. Tanzil shares its text under Creative Commons Attribution 3.0, allows verbatim copies only, and asks that files derived from it name and link the source. If you want the Tanzil text itself, please take it from [tanzil.net](https://tanzil.net).

Çıkış metnimiz [Tanzil Projesi](https://tanzil.net)'nin Uthmani metnidir, kendilerine teşekkür ederiz. **Bu, Tanzil'in metni değildir:** `differences.csv` içindeki kelimelerde ondan ayrılır, 9:128 ve 9:129 yoktur, harekeli dosyalarda da yalnız harekeler kalmıştır. Tanzil metnini Creative Commons Attribution 3.0 ile paylaşır, yalnız değiştirilmemiş kopyalara izin verir ve türetilen dosyalarda kaynağın bağlantısıyla belirtilmesini ister. Tanzil'in kendi metnini isterseniz lütfen [tanzil.net](https://tanzil.net) adresinden alın.

The PDF and EPUB use the KFGQPC Hafs font of the King Fahd Glorious Quran Printing Complex. The font may be used, copied and distributed free of charge, but not sold or modified.

PDF ve EPUB, Kral Fahd Kur'an Basım Kurumu'nun KFGQPC Hafs yazı tipini kullanır. Yazı tipi ücretsiz kullanılabilir, kopyalanabilir ve dağıtılabilir, ama satılamaz ve değiştirilemez.

We add no conditions of our own. The Tanzil text itself and the font stay under the terms of their owners.

Biz kendi adımıza hiçbir koşul eklemiyoruz. Tanzil'in kendi metni ve yazı tipi, sahiplerinin koşullarıyla kalır.
