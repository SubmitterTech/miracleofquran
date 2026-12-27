# PURPOSE
**In the name of GOD, Most Gracious, Most Merciful.**

An attempt to visualize the miracle of quran CODE 19. I hope GOD is with us.

# THE MUSHAF
**The mushaf belongs to GOD. No license covers it. Everyone may use it as they wish.**

The alif count is settled. In all 13 suras where the book counts the alifs, every one of the 1,422 verses matches the printed number. All 7,740 printed letter counts of the 29 initialed suras hold. The text is written so that it can be both read and counted: a letter that is counted stands on the line, and what is not counted is not written. The spelling of a word may differ in one place, but no alif correction changes how it is read or what it means; a script checks this word by word. Two corrections of the lam, in 11:70 and 30:21, do change the word: they rest on the printed numbers ([their reasons](docs/MUSHAF.md#two-corrections-of-the-lam)).

- [Download the mushaf](mushaf/README.md), with and without diacritics: PDF, EPUB, Excel, JSON, CSV, TXT, XML, SQLite · Mushafı indirin, harekeli ve harekesiz
- [How we reached this mushaf](docs/MUSHAF.md) · [Bu mushafa nasıl ulaştık](docs/MUSHAF.tr.md)
- [The evidence in pictures](docs/evidence.md) · [Kanıt resimleri](docs/kanitlar.tr.md)
- [The 81 verses settled one by one](docs/alif-81.md) · [Tek tek çözülen 81 ayet](docs/elif-81.tr.md)

## The chain of evidence

Every correction that rests on manuscripts goes the same way, and every step can be checked by anyone:

1. **The place.** A number that does not match, or a word the counts never reach, points to a verse.
2. **The manuscript.** We open that verse in the oldest manuscripts at [Corpus Coranicum](https://corpuscoranicum.org/en) and look at the letters, not at the signs added later.
3. **The picture.** The word is framed, cropped and kept in [`src/assets/evidence`](src/assets/evidence), with the library, the shelfmark, the folio, the date and a link to the source.
4. **The text.** Only that word is written with the letters the manuscripts show.
5. **The counts and the reading.** All 7,740 printed numbers are checked again, and every word but five, which were typed by hand, is compared with its source, sound by sound. If a single one fails, no file is written.

Of the 81 verses that had to be settled one by one, 77 can be shown in an old manuscript with the letters of this mushaf, eight of them in another verse with the same word. Here are a few of them, together with the four places of "qul" and "qāla" and the word written with a Sin (7:69); [the complete table and all the pictures are on the evidence page](docs/evidence.md). A verse opens its pictures, a manuscript opens its page at Corpus Coranicum:

<!-- zincir -->
| Verse | Source text | This mushaf | Manuscripts, folio, date |
|---|---|---|---|
| [2:31](docs/evidence.md#r2-31) | أَنۢبِـُٔونِى | اَنبِـُونِى | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/4v) 4v, 700–800 ✓ |
| [2:108](docs/evidence.md#r2-108) | كَمَا سُئِلَ | كَمَاسُايِلَ | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/18r) 18r, 700–800 ✓ |
| [3:49](docs/evidence.md#r3-49) | إِسْرَٰٓءِيلَ<br>جِئْتُكُم | اِسْرَاءِيلَ<br>جِايْتُكُم | جايتكم: [Tashkent, 11604](https://corpuscoranicum.org/en/manuscripts/547/page/1v) 1v, 660–800 ✓<br>اسراءيل: [Paris, Arabe 337 (b)](https://corpuscoranicum.org/en/manuscripts/559/page/9r) 9r, 700–850<br>اسراءيل: [Paris, Arabe 339](https://corpuscoranicum.org/en/manuscripts/41/page/14v) 14v, 700–900<br>اسراءيل: [Doha, HC.MS.03184](https://corpuscoranicum.org/en/manuscripts/1334/page/1r) 1r, 750–900 ✓ |
| [3:66](docs/evidence.md#r3-66) | حَٰجَجْتُمْ | حَاجَجْتُمْ | [Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/32v) 32v, 700–800<br>[Dublin, Is 1431](https://corpuscoranicum.org/en/manuscripts/152/page/35r) 35r, 1000–1001 |
| [3:87](docs/evidence.md#r3-87) | وَٱلْمَلَٰٓئِكَةِ | وَالْمَلَايِكَةِ | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/57r) 57r, 700–800 ✓ |
| [3:157, 3:158](docs/evidence.md#r3-157) | وَلَئِن | وَلَاِين | [St Petersburg, Marcel 17](https://corpuscoranicum.org/en/manuscripts/333/page/9r) 9r, 660–700 ✓ |
| [6:38](docs/evidence.md#r6-38) | طَٰٓئِرٍ | طَايِرٍ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/23v) 23v, 640–680 ✓ |
| [7:69](docs/evidence.md#r7-69) | بَصْۜطَةً | بَسْطَةً | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/181r) 181r, 700–800 |
| [7:95](docs/evidence.md#r7-95) | ٱلسَّيِّئَةِ | السَّيِّاَةِ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/34v) 34v, 640–680<br>[London, Or. 2165](https://corpuscoranicum.org/en/manuscripts/12/page/3r) 3r, 640–680 |
| [7:101](docs/evidence.md#r7-101) | بِٱلْبَيِّنَٰتِ | بِالْبَيِّنَاتِ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/59v) 59v, 660–710<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/85v) 85v, 700–800 |
| [7:196](docs/evidence.md#r7-196) | وَلِـِّۧىَ | وَلِيِّىَ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/39v) 39v, 640–680 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/64v) 64v, 660–710 ✓ |
| [11:9](docs/evidence.md#r11-9) | لَيَـُٔوسٌ | لَيَـُوسٌ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/83r) 83r, 660–710 ✓ |
| [12:101](docs/evidence.md#r12-101) | وَلِىِّۦ | وَلِيِّى | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/49v) 49v, 640–680 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/93v) 93v, 660–710 |
| [21:112](docs/evidence.md#r21-112) | قَٰلَ | قُل | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/24r) 24r, 650–700 ✓<br>[Cairo, large codex](https://corpuscoranicum.org/en/manuscripts/170/page/569r) 569r, 700–800<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/151r) 151r, 700–800<br>[Paris, Arabe 6140 (g)](https://corpuscoranicum.org/en/manuscripts/780/page/27v) 27v, 700–900 ✓ |
| [23:112, 23:114](docs/evidence.md#r23-112) | قَٰلَ | قَالَ | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/32v) 32v, 650–700 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/132v) 132v, 660–710<br>[Paris, Arabe 6140 (g)](https://corpuscoranicum.org/en/manuscripts/780/page/36r) 36r, 700–900 ✓<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/160r) 160r, 700–800<br>[Paris, Arabe 399](https://corpuscoranicum.org/en/manuscripts/337/page/206r) 206r, 750–900 |
| [29:10](docs/evidence.md#r29-10) | وَلَئِن | وَلَاِين | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/55r) 55r, 650–700 ✓<br>[St Petersburg, E-20](https://corpuscoranicum.org/en/manuscripts/165/page/42v) 42v, 660–800 ✓ |
| [30:58](docs/evidence.md#r30-58) | وَلَئِن | وَلَاِين | [Dublin, Is 1615 I](https://corpuscoranicum.org/en/manuscripts/377/page/6r) 6r, 640–700 ✓<br>[Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/61v) 61v, 650–700 ✓ |
| [43:24](docs/evidence.md#r43-24) | قَٰلَ | قَٰلَ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/169r) 169r, 660–710<br>[Cairo, large codex](https://corpuscoranicum.org/en/manuscripts/170/page/869v) 869v, 700–800<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/229r) 229r, 700–800 |
<!-- /zincir -->

✓ Corpus Coranicum has also published a letter-by-letter transcription of that folio, and the word stands there with the same letters. Where a manuscript differs in a letter, the caption of its picture says so.

Two corrections show how it works.

**A hamza that is counted.** In وَلَئِن ("and if") today's printings put the hamza on the ya, where it has no letter of its own, but in ten verses the printed number asks for it. Three manuscripts dated to the seventh century write the word with an alif and a ya, ولاين, and so does this mushaf in all ten ([more](docs/MUSHAF.md#the-letter-of-the-counted-hamza)):

<!-- r29-10 -->
![29:10](src/assets/evidence/29-10-ma-vi-165.jpg)

*29:10. Both the alif and the ya are written: ولاين. Corpus Coranicum transcribes the letters as ولاٮں. Tübingen University Library, Ma VI 165, folio 55r, 650–700. Picture: Universitätsbibliothek Tübingen. [Source](https://corpuscoranicum.org/en/manuscripts/107/page/55r)*
<!-- /r29-10 -->

**A word the counts never reach.** Without diacritics "say" (قل) and "he said" (قال) differ by one alif, and the source text had the same قَٰلَ in 21:112 and in 23:112. Arabe 6140 (g) in Paris (700–900) tells them apart: it has no alif in 21:112 and writes one in 23:112 and 23:114:

<!-- r21-112 -->
![21:112](src/assets/evidence/21-112-arabe-6140g.jpg)

*21:112. No alif. The same manuscript writes “qāla” with an alif in 23:112 and 23:114. Corpus Coranicum transcribes the letters as قل. Bibliothèque nationale de France, Paris, Arabe 6140 (g), folio 27v, 700–900. Picture: gallica.bnf.fr / Bibliothèque nationale de France. [Source](https://corpuscoranicum.org/en/manuscripts/780/page/27v)*
<!-- /r21-112 -->

<!-- r23-112 -->
![23:112 and 23:114](src/assets/evidence/23-112-arabe-6140g.jpg)

*23:112 and 23:114. “Qāla” (he said) with its alif in both verses. Corpus Coranicum transcribes the letters as قال. Bibliothèque nationale de France, Paris, Arabe 6140 (g), folio 36r, 700–900. Picture: gallica.bnf.fr / Bibliothèque nationale de France. [Source](https://corpuscoranicum.org/en/manuscripts/780/page/36r)*
<!-- /r23-112 -->

So 21:112 now reads قُل, and 23:112 and 23:114 are written قَالَ. "Say" then occurs 332 times in the Quran, as often as "they said" (قالوا). [All the pictures of these verses](docs/evidence.md#qul-and-qāla).

# IN SEARCH OF THE CORRECT MUSHAF
By seeking refuge in GOD, we are striving to obtain a verifiable and accessible mushaf by examining all the mushafs on earth that we can access, using all the counts and evidence of GOD's Messenger of the Covenant. This effort is being advanced by updating verses with the unvowelled Arabic text obtained from an uthmani mushaf, utilizing the counting methodology hints found in the footnote of Quran The Final Testament 41:53 and in the Y.S. (YASEEN) paragraph in Appendix 1. May GOD be our helper; if GOD wills, our sole purpose is to serve GOD.

## METHODOLOGY

Appendix 1 of the book begins with "the unique spelling of certain words". A word may be spelled differently in one place; its reading and its meaning do not change, and the harakat are there to prove it ([the method, step by step](docs/MUSHAF.md#the-method-the-spelling-may-differ-the-reading-and-the-meaning-never)). Only 21:112 and [two corrections of the lam](docs/MUSHAF.md#two-corrections-of-the-lam) stand outside this rule.

![mothod.png](pictures/mothod.png)

## PATH

We are going to follow the book QURAN: VISUAL PRESENTATION OF THE MIRACLE (Islamic Productions, 1982) in an order from start to end.

## STEPS

you can find the link to [STEPS](docs/STEPS.md) we have done so far

# AWARENESS
```
In the name of God, Most Gracious, Most Merciful

[43:1] H.M.

[43:2] And the enlightening scripture.

[43:3] We  have  rendered  it  an  Arabic  Quran, that you may understand.

[43:4] It  is  preserved  with  us  in  the  original master,  honorable  and  full  of  wisdom.
```
```
[13:39] GOD  erases  whatever  He  wills,  and fixes.  With  Him  is  the  original  Master Record.
```

```
A Great Prophecy*
[41:53] We  will  show  them  our  proofs  in  the horizons,  and  within  themselves, until  they  realize  that  this  is  the truth.*  Is  your  Lord  not  sufficient, as a witness of all things?

*41:53 The letters that compose this verse are 19, and their gematrical values add up to 1387, 19x73. This great prophecy, together with 9:33, 48:28, 61:9 & 110:2 inform us that the  whole  world  is  destined  to  accept  the  Quran  as  God’s  unaltered  message  (See Appendix 38).
```

### Y.S. (Ya Seen)
#### These two letters prefix Sura 36. The letter “Y” occurs in this sura 237 times, while the letter “S” (Seen) occurs 48 times. The total of both letters is 285, 19x15.

#### It is noteworthy that the letter “Y” is written in the Quran in two forms; one is obvious and the other is subtle. The subtle form of the letter may be confusing to those who are not thoroughly familiar with the Arabic language. A good example is the word “Araany ارينى ” which is mentioned twice in 12:36. The letter “Y” is used twice in this word, the first “Y” is subtle and the second is obvious. Sura 36 does not contain a single “Y” of the subtle type. This is a remarkable phenomenon, and one that does not normally occur in a long sura like Sura 36. In my book QURAN: VISUAL PRESENTATION OF THE MIRACLE (Islamic Productions, 1982) every “Y” and “S” in Sura 36 is marked with a star.

# LICENSE
The project is free for everyone, may not be used to make money, and may not be changed: [CC BY-NC-ND 4.0](LICENSE.md). The mushaf is outside this license. It belongs to GOD, and everyone may do with it as they wish.

Proje herkese ücretsizdir, para kazanmak için kullanılamaz ve değiştirilemez: [CC BY-NC-ND 4.0](LICENSE.md). Mushaf bu lisansın dışındadır. TANRI'ya aittir, dileyen dilediğini yapabilir.
