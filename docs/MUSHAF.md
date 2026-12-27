# How we reached this mushaf

[Türkçe](MUSHAF.tr.md) · [The evidence in pictures](evidence.md)

Vowel signs, the hamza, small letters and pause marks were added to the script later. They made reading easier, but they made it harder to count the letters underneath. Our aim was a text that can again be both read and counted.

The book counts the alifs in 1,422 verses, across 13 suras. In this mushaf **all 1,422 verses match the printed number exactly.** No alif correction changed how a word is read or what it means.

- 1,172 verses (82.4%) already matched in the source text, as it stands.
- When the hamza that floats above the line is counted as a letter, 1,341 verses (94.3%) match.
- The remaining 81 verses were settled one by one. [All of them, with reasons](alif-81.md).
- In 77 of these 81 verses we can show the word with these letters in an old manuscript: in 69 of them in the verse itself, in 8 in another verse with the same word ([pictures](evidence.md)).
- A script checks [word by word](#the-reading-does-not-change) that the reading is still in place.
- A table we did not use for the count, the Alhamdulillah table, separately supported the last word we corrected.
- Once the counts were settled we simplified the text: [what is counted is written, what is not counted is not](#what-is-counted-is-written-what-is-not-counted-is-not).

You can [download the mushaf](../mushaf/README.md). It belongs to GOD, and everyone may use it as they wish.

## The method: the spelling may differ, the reading and the meaning never

In its very first paragraph, Appendix 1 of the book says that the numerical order reaches down to the spelling of words: "the unique spelling of certain words" and the absence or deliberate change of certain letters inside them. So a word may be spelled in one verse differently from other places. Among the book's examples are Becca in 3:96 and Mecca in 48:24, and بَسْطَةً in 7:69, written with a Sin.

The corrections rest on this and go the same way; only [two corrections of the lam](#two-corrections-of-the-lam) stand apart. The diagram has been in the README since December 2024:

![The method as a diagram](../pictures/mothod.png)

1. In a verse that does not match the printed number, look at the word that explains the difference.
2. Look for a mushaf that spells the word so. If there is one, take its spelling. If the word occurs in two spellings, look at its places one by one; the printed number says which one stands where.
3. If there is no example, look at the hamza and write what the number asks for: ا‎, ء or ي.
4. Write the word so wherever it occurs in the mushaf. With another prefix, case ending or inflection it is still the same word. Where another number shows the other spelling, that place stays apart; in [three places](#the-same-word-the-same-spelling) we left the letters of the source.

The harakat prove the result: whatever happens to a letter, they show that the word is still the same word. A script looks at three rules in every word but the [five typed by hand](#the-reading-does-not-change). If a single one is broken, it writes no mushaf.

- **The reading does not change.** The vowel signs of the source stay in their places. Only in the 20 words where a hamza and a long a become one alif does the small upper alif stand for both: ءَا‎ → اٰ. An alif is added or left out only where it has no sound of its own: a hamza, a long a or a silent letter. Outside this rule stand 21:112 and [two corrections of the lam](#two-corrections-of-the-lam).
- **No letter changes without a reason.** Either a printed number asks for it, or its support is listed by name.
- **The same word is spelled the same.** A spelling that the number shows in one verse is also used in verses the numbers never reach, and in the other forms of the word.

Every change has its step in [STEPS-v2.md](STEPS-v2.md), with its words and verses; the long lists are in [`differences.csv`](../mushaf/differences.csv) and [`joined-words.csv`](../mushaf/joined-words.csv). A test checks that no word that differs from the source is missing there.

## The alif dispute was mostly a hamza dispute

An alif is a long stroke standing on the line, and everyone counts it. The hamza (ء) is a sign added to the script later; the oldest manuscripts do not show it. Today's mushafs write it in three ways:

| Where the hamza is | Example |
|---|---|
| On the line, by itself | ءَامَنُوا |
| Floating above the line, with no place of its own | ٱلْـَٔاخِرَةِ |
| Above or below another letter | أَنزَلَ، إِنَّ، سُئِلَ |

A hamza above or below an alif causes no dispute, the two together count as one alif. But printings can write the other hamzas in different ways. So two people counting from two printings found different numbers of alifs in the same verse.

## The measure is the book's printed tables

Rashad Khalifa's *Quran: Visual Presentation of the Miracle* (Islamic Productions, 1982) prints the number of alifs in every verse of these 13 suras. In the Turkish edition the tables are on pages 198-242. The numbers are in [`counts.json`](../src/assets/counts.json).

We checked the file against the book in two ways. We read the numbers of the last 48 verses from their own lines in the book. We also recomputed the running totals of every page from the text and compared them with the printed ones. For alif only one place differed: on the first page of sura 30 the subtotal is printed as 410, while the lines above it add up to 400. The sura's total confirms 400, so this is a misprint.

## The path

1. **September 2024.** We started from the text on quran.com and corrected words by comparing them with the pages of the printed mushaf ([steps, with pictures](STEPS.md)).
2. **8 May 2025.** We restarted from the Tanzil text, which keeps the Uthmani spelling ([steps](STEPS-v2.md)). It is the source of today's mushaf. Corrections made by hand brought the number of verses that missed one of the book's letter counts down to 76, and then to 48. [Two corrections of the lam](#two-corrections-of-the-lam) are among them.
3. **26 December 2026.** We settled the last 48 verses that did not match. We also replaced six older edits that fitted the count but strained the meaning (2:123, 2:145, 12:80, 12:109, 31:20, 65:9) with spellings that keep the meaning.
4. **The same day.** Once the counts were settled we simplified the text: the uncounted hamzas went, and only the harakat stayed in the vocalised text. None of the printed counts changed.
5. **27 December 2026.** We went through the 81 verses again, this time by groups of words, and wrote the words with the letters old manuscripts show. The day before, while the text was simplified, 652 words had lost or misplaced a vowel sign, most of them a sukun: لَيَـُٔوسٌ‎ (11:9) had become لَيُوسٌ. We put all of them back and wrote a [check of the reading](#the-reading-does-not-change) so that it cannot happen again. We looked up the four places of ["qul" and "qāla"](#qul-or-qāla), and three verses were corrected. We joined [the phrases with ما](#phrases-written-as-one-word). The pictures are collected [with their sources](evidence.md). We also wrote down the reasons for the [two corrections of the lam](#two-corrections-of-the-lam) and the [steps](STEPS-v2.md) that had been missing.

Every step is in the project's git history.

## One rule explains 94.3% of the verses

On the line, ا أ إ آ ٱ and ء count as alif. The rule adds one thing to that: **a hamza floating above the line is also an alif.** Applying only this to the source text, and touching nothing else, gives:

<!-- sure -->
| Sura | Verses | Match as it stands | Match with the hamza rule | Settled one by one |
|---|--:|--:|--:|--:|
| 2. The Heifer | 286 | 236 | 278 | 8 |
| 3. The Amramites | 200 | 160 | 191 | 9 |
| 7. The Purgatory | 206 | 159 | 195 | 11 |
| 10. Jonah | 109 | 89 | 104 | 5 |
| 11. Hûd | 123 | 104 | 116 | 7 |
| 12. Joseph | 111 | 97 | 101 | 10 |
| 13. Thunder | 43 | 35 | 36 | 7 |
| 14. Abraham | 52 | 45 | 48 | 4 |
| 15. Al-Hijr Valley | 99 | 91 | 97 | 2 |
| 29. The Spider | 69 | 52 | 64 | 5 |
| 30. Romans | 60 | 48 | 58 | 2 |
| 31. Luqmãn | 34 | 30 | 29 | 5 |
| 32. Prostration | 30 | 26 | 24 | 6 |
| **Total** | **1422** | **1172** (82.4%) | **1341** (94.3%) | **81** |
<!-- /sure -->

A floating hamza occurs in 238 verses. The rule makes 198 of them match. In 29 others the number matched without the rule; those verses are among the 81 below.

## The remaining 81 verses fall into four kinds

<!-- tur -->
| What happens | Verses | Example |
|---|--:|---|
| A hamza sitting on a letter is counted too | 20 | 29:10: وَلَئِن‎ → وَلَاِين |
| The hamza is not counted | 43 | 2:123: شَيْـًٔا‎ → شَيْـًا |
| The long alif is written as a letter, not as a small sign | 15 | 3:66: حَٰجَجْتُمْ‎ → حَاجَجْتُمْ |
| The long alif is not written as a letter | 5 | 13:38: كِتَابٌ‎ → كِتَٰبٌ |
<!-- /tur -->

Verses 3:49 and 7:131 belong to two kinds, so the column adds up to 83.

In 77 verses we have seen the word spelled this way in an old manuscript, and we show it [in pictures](evidence.md). The other four, 7:204, 10:28, 13:41 and 32:10, are [explained separately](#the-letter-of-the-counted-hamza). The [list](alif-81.md) gives the support for each verse.

The support is not equally old everywhere. Most of the pictures are from manuscripts dated between 640 and 710. In 3 verses the oldest dated manuscript we can show is from 900–1001; in all of these a long alif is written as a letter.

<!-- r3-66 -->
![3:66](../src/assets/evidence/3-66-arabe-5122.jpg)

*3:66. Here too the alif is written. Bibliothèque nationale de France, Paris, Arabe 5122, folio 32v, 700–800. Picture: gallica.bnf.fr / Bibliothèque nationale de France. [Source](https://corpuscoranicum.org/en/manuscripts/755/page/32v)*
<!-- /r3-66 -->

### One word, several verses

We did not settle these verses one at a time but by groups of words. When the same word, or a form of it, misses the number in the same direction in several verses, it is corrected in the same way in all of them. The number can also ask for opposite spellings: الْكِتَابِ in 3:69, كِتَٰبٌ in 13:38. 57 of the 81 verses belong to one of these groups:

<!-- grup -->
| Word | Written here | Verses |
|---|---|---|
| لئن, “if” | وَلَاِينْ، وَلَاِين، لَاِينِ، لَاِين | 2:145, 3:157, 3:158, 7:90, 7:134, 7:149, 29:10, 29:61, 29:63, 30:58 |
| شىء, “thing” | شَيْـًا، شَيْـٍ | 2:123, 14:21, 14:38, 15:19, 29:20, 31:33, 32:7 |
| ءاية, “sign” | اٰيَةٍ، بِءَايَاتِ، اٰيَٰتِهِ، لَاٰيَٰتٍ، بِاٰيَٰتِنَا، بِاٰيَٰتِ | 12:105, 29:23, 31:31, 31:32, 32:15, 32:22 |
| يئس, “to despair” | لَيَـُوسٌ، اسْتَيْـَسُوا، تَايْـَسُوا، يَايْـَسُ، يَايْـَسِ | 11:9, 12:80, 12:87, 13:31 |
| جاء, “to come” | جِايْتُكُم، مَاجِايْتَنَا، وَجَٰاَتْهُ | 3:49, 7:129, 11:53, 11:74 |
| سيئة, “evil” | سَيِّاَةٌ، السَّيِّاَةِ، السَّيِّاٰتِ | 3:120, 7:95, 7:131, 10:27 |
| خاطئ, “one who errs” | الْخَاطِـِينَ، لَخَٰطِـِينَ، خَٰطِـِينَ | 12:29, 12:91, 12:97 |
| نبأ, “to inform” | اَنبِـُونِى، اَتُنَبِّـُونَ، تُنَبِّـُونَهُ | 2:31, 10:18, 13:33 |
| أتى, “to come, to give” | نَاْاتِى، اٰتَيْنَا، لَاٰتَيْنَا | 13:41, 31:12, 32:13 |
| كتاب, “book” | الْكِتَابِ، الْكِتَابَ، كِتَٰبٌ | 3:69, 3:187, 13:38 |
| سأل, “to ask” | كَمَاسُايِلَ، وَسْـَلِ | 2:108, 12:82 |
| برىء, “free of” | بَرِيـُونَ، بَرِيـٌ | 10:41, 11:35 |
| مءاب, “return” | مَاٰبٍ، مَاٰبِ | 13:29, 13:36 |
| أفئدة, “hearts” | اَفْـِدَةً، وَالْاَفْـِدَةَ | 14:37, 32:9 |
| أب, “father” | يَٰاَبَٰنَا، اٰبَاءَنَا | 12:11, 31:21 |
<!-- /grup -->

In some verses two words could make the number right. We chose the one that an old manuscript writes so in that very verse (for example 2:81, 3:66, 10:28, 11:29, 13:38, 14:18) or that other numbers show as well (7:134, 12:97, 13:36, 29:20, 30:58). In 30:58 the manuscripts we show write both words with an extra alif, ولاين جايتهم; the number has room for one, and nine other verses ask for it in لئن. In 2:145 لئن occurs twice, and we took the first. In 2:282, 10:49, 13:14 and 30:53 the choice is ours too; the manuscripts only show that the spelling was in use.

A group goes on in the suras the numbers never reach. لَيَـُوسٌ in 11:9, يَـُوسًا in 17:83 and فَيَـُوسٌ in 41:49 are one word. Only 11:9 has a printed count of alifs, but for each of the three we can show an old manuscript that writes it so ([11:9](evidence.md#r11-9), [17:83](evidence.md#r17-83), [41:49](evidence.md#r41-49)):

<!-- r41-49 -->
![41:49](../src/assets/evidence/41-49-is-1615.jpg)

*41:49. No hamza is written: فيوس. Corpus Coranicum transcribes the letters as ڡٮوس. Chester Beatty Library, Dublin, Is 1615 I, folio 24r, 640–700. Picture: © The Trustees of the Chester Beatty Library, Dublin. [Source](https://corpuscoranicum.org/en/manuscripts/377/page/24r)*
<!-- /r41-49 -->

## The letter of the counted hamza

In some verses the number also asks for a hamza that sits on another letter. In today's printings such a hamza has no letter of its own: in وَلَئِن it sits on the ya. Old manuscripts, however, can write this word with an alif and a ya, both as letters: ولاين. So do manuscripts dated to the seventh century in Tübingen, Dublin and St Petersburg. Ten of the verses that ask for one more alif contain this word, and we write it so in all ten.

<!-- r29-10 -->
![29:10](../src/assets/evidence/29-10-ma-vi-165.jpg)

*29:10. Both the alif and the ya are written: ولاين. Corpus Coranicum transcribes the letters as ولاٮں. Tübingen University Library, Ma VI 165, folio 55r, 650–700. Picture: Universitätsbibliothek Tübingen. [Source](https://corpuscoranicum.org/en/manuscripts/107/page/55r)*
<!-- /r29-10 -->

The hamza of other words, where the number asks for it, is written like this:

<!-- hemze -->
| Source text | This mushaf | Verses |
|---|---|---|
| وَلَئِنْ | وَلَاِينْ | 2:145, 3:157, 3:158, 7:90, 7:134, 7:149, 29:10, 29:61, 29:63, 30:58 |
| جِئْتُكُم | جِايْتُكُم | 3:49, 7:129, 11:53 |
| سَيِّئَةٌ | سَيِّاَةٌ | 3:120, 7:95, 7:131 |
| سُئِلَ | سُايِلَ | 2:108 |
| قُرِئَ | قُرِءَ | 7:204 |
| وَشُرَكَآؤُكُمْ | وَشُرَكَاءُكُمْ | 10:28 |
| نَأْتِى | نَاْاتِى | 13:41 |
<!-- /hemze -->

In three of these words one of the two letters, the alif or the ya, is silent: the ya of وَلَاِين, the alif of جِايْتُكُم and of سُايِلَ, like the waw of اُولَٰيِكَ‎. وَلَاِين is still read "walaʾin", with a short i. Today's printings have this in a few places as well: أَفَإِي۟ن‎ (3:144, 21:34), وَجِا۟ىٓءَ‎ (39:69, 89:23), لِشَا۟ىْءٍ‎ (18:23).

In four verses it is not a manuscript that shows the letter:

- **‎7:204, قُرِءَ.** The printed mushaf does not put this hamza on the head of the ya. It floats to the left, above the long tail of the ya ([picture](evidence.md#r7-204)). It is the number that brings it down to the line. With the ya the word would be read long here, like سِىءَ in 11:77.
- **‎10:28, وَشُرَكَاءُكُمْ.** The number asks for the hamza. The manuscripts only show that the waw was not always written ([pictures](evidence.md#r10-28)).
- **‎13:41, نَاْاتِى.** The number asks for one more alif. A silent alif was placed next to the hamza, as the source itself has it in لَأَا۟ذْبَحَنَّهُ‎ (27:21).
- **‎32:10, اَيِذَا and اَيِنَّا.** The number does not ask for the hamza of these two words, and a ya carries its kasra. The manuscripts we looked at do not have this ya. The source itself, however, writes the same words as أَئِذَا in 56:47 and as أَئِنَّا in 27:67 and 37:36.

## The Alhamdulillah table supported the last word

"Alhamdulillah" (ٱلْحَمْدُ لِلَّهِ) occurs in 23 verses. Both the number of letters and the numerical value of these 23 verses are multiples of 19:

<!-- hamd -->
| Verse | Letters | Numerical value |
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
| **23 verses** | **1482 = 19 × 78** | **99769 = 19 × 5251** |
<!-- /hamd -->

The table reached this state last. With the hamza rule alone, the total of letters and the total of values were both exactly one short. The letter that completes both must have the value 1, so one alif was missing. The book gives an alif count for five of these 23 verses. In only one of the five, 29:63, does the printed number ask for one more alif.

The table also showed how to write the word: in ولئن the counted hamza does not replace the ya, it stands next to it. Manuscripts have it so too, ولاين. In the codex E-20 in St Petersburg, 29:63 begins with these letters:

<!-- r29-61 -->
![29:61 and 29:63](../src/assets/evidence/29-61-e-20.jpg)

*29:61 and 29:63. Both the alif and the ya are written in both verses: ولاين. Institute of Oriental Manuscripts, St Petersburg, E-20, folio 44v, 660–800. Transcription: Corpus Coranicum. [Source](https://corpuscoranicum.org/en/manuscripts/165/page/44v)*
<!-- /r29-61 -->

## What is counted is written, what is not counted is not

Once the counts were settled one question remained: how can someone looking at the text tell which hamza was counted? In some places the hamza stood on the line, in others above a ya, a waw or an alif. Some were counted and some were not. We wrote the answer into the text itself: **if you see ء on the line, it is counted. The letter of a hamza that is not counted is not written.**

| In the source | In this mushaf | Why |
|---|---|---|
| A counted floating hamza: ٱلْـَٔاخِرَةِ | On the line: الْءَاخِرَةِ | A counted letter is visible. |
| An uncounted hamza above a ya or a waw: ٱلْمَلَٰٓئِكَةِ، يُؤْمِنُونَ | A plain ya, a plain waw: الْمَلَٰيِكَةِ، يُوْمِنُونَ | The book counts the ya in suras 19 and 36. In all 9 verses there that contain ئ, it counted this letter as a ya. |
| An uncounted hamza with no letter under it: شَيْـًٔا‎ (2:123) | No letter, the vowel stays in its place: شَيْـًا | In all 12 verses of the same suras that contain such a hamza, the book counted no ya for it. |
| On another letter, counted: وَلَئِن‎ (29:10) | It becomes an alif, the ya stays: وَلَاِين | [Old manuscripts write it so.](#the-letter-of-the-counted-hamza) |

In this way the ya or the waw became plain in 1,599 words. None of the 7,740 printed counts changed.

The letter of a hamza may not be written, but its vowel stays:

- **On the line.** The vowel stays on the connecting line (ـ) between the letters, as in the source: لَيَـُٔوسٌ‎ → لَيَـُوسٌ‎, شَىْءٍ‎ → شَيْـٍ. The line is not a letter and is not counted. It only says "here is a hamza without a letter". (In print يَٰءَادَمُ has a short line as well, only so that the small alif can be seen.)
- **On the alif.** An alif does not join the next letter. It carries the vowel of a hamza that follows it, and the small alif shows the length: دُعَآءُ‎ → دُعَٰاُ‎ (13:14).
- **The sukun.** A ya or a waw that became plain keeps its sukun: يُؤْمِنُونَ‎ → يُوْمِنُونَ. The sukun shows that this letter is not a long vowel but the seat of a hamza.

### The vocalised text has harakat only

We kept the harakat so that the text can be read: fatha, kasra, damma, sukun, shadda and tanwin. The rest went: the small waw, ya, nun, mim and sin, the madda signs, the small circles over silent letters, the hamza above and below the alif, and the wasla sign. If you delete the harakat and the connecting line, the letters of the text without diacritics come back.

One sign stayed next to the harakat: the small upper alif (ٰ). It marks a long a and is not counted as a letter. Without it 15 words, in 49 places, would turn into a different word of the Quran:

| With the small alif | Without it |
|---|---|
| مَٰلِكِ, Master (1:4) | مَلِكِ, King (114:2) |
| قَٰتَلَ, fought (3:146) | قَتَلَ, killed (4:92) |
| عَٰلِمَ, Knower (39:46) | عَلِمَ, knew (2:60) |

Simplicity has a price. In 90 words of the source a small letter stood for a letter that is missing from the writing. In five of them it is a ya with a vowel of its own, in 12:101 it is the ya that means "my". Without it these words would be cut short. Old manuscripts can write it as a letter, and so do we: وَلِـِّۧىَ‎ (7:196) → وَلِيِّىَ. It is the same in 12:101, 25:49, 27:36 and 46:33 ([pictures](evidence.md#the-ya-that-is-a-small-letter-in-the-source)); the word in 75:40 is the word of 46:33. In one, 21:88, it is a nun, explained [below](#the-reading-does-not-change). In the other 83 words the small letter only marks length: إِبْرَٰهِـۧمَ‎ (2:124), يُحْىِۦ‎ (2:258). Ours says اِبْرَٰهِمَ and يُحْىِ, and the reader supplies the length. In the same way, in 2,163 places the small waw or ya of a pronoun is gone: لَهُۥ‎ → لَهُ. As a rule this pronoun is read long between two vowelled letters.

<!-- r7-196 -->
![7:196](../src/assets/evidence/7-196-we-ii-1913.jpg)

*7:196. The ya is written as a letter: وليى. Corpus Coranicum transcribes the letters as ولٮے. Berlin State Library, Wetzstein II 1913, folio 64v, 660–710. Picture: Staatsbibliothek zu Berlin. [Source](https://corpuscoranicum.org/en/manuscripts/163/page/64v)*
<!-- /r7-196 -->

The small circle that says "this letter is not read" is gone too. In most places the reading is still clear: the last alif of قَالُوا and the waw of اُولَٰيِكَ are silent. In 28 places, however, the letter under it now looks like a long vowel: ثَمُودَا in 11:68 is read "thamūda", its last alif is silent. These are the verses, with two such words in 12:87: 2:237, 3:144, 6:34, 7:103, 10:75, 10:83, 11:68, 11:97, 12:87, 13:30, 13:31, 18:14, 18:23, 21:34, 23:46, 25:38, 27:21, 27:92, 28:32, 29:38, 30:39, 43:46, 47:4, 47:31, 53:51, 76:4, 76:16. The ya of the ten وَلَاِين is of the same kind. And when a ya or a waw that lost its hamza sign has a vowel of its own, no separate sign shows the hamza: مُوَذِّنٌ‎ (7:44) is read "muʾadhdhin". In 66 more places, 61 of them اَنَا, a small oval (۠) marked an alif that is read only when one stops at the word; it is gone too. These words are read as before, but the harakat alone do not show it.

## The reading does not change

The vocalised mushaf was not typed by hand. A script ([`esle.mjs`](../scripts/esle.mjs)) moves the harakat of the source text onto our letters. A second script ([`okunus.mjs`](../scripts/okunus.mjs)), which takes nothing from the first, compares every word with its source: the same sounds must stand in the same order with the same vowel signs. 75,537 of the 75,542 words pass this check. The other five were typed by hand: two are the first words of [21:112](#qul-or-qāla), two are the [corrections of the lam](#two-corrections-of-the-lam), and one is نون in 68:1. There the name of the letter is spelled out with three letters, and so the Nuns of the sura come out right ([picture](evidence.md#r68-1)).

These are the words that are spelled differently from the source and read the same:

<!-- okunus -->
| What differs in the spelling | Places | First verse | Source → ours |
|---|--:|---|---|
| A hamza above a ya or a waw loses its sign; the letter and its vowel stay | 1,606 | 2:3 | يُؤْمِنُونَ‎ → يُوْمِنُونَ |
| A counted hamza stands on the line, as a letter | 723 | 2:4 | وَبِٱلْـَٔاخِرَةِ‎ → وَبِالْءَاخِرَةِ |
| A hamza without a letter; its vowel stays in its place | 45 | 2:31 | أَنۢبِـُٔونِى‎ → اَنبِـُونِى |
| A long a written with the letter alif | 30 | 2:81 | وَأَحَٰطَتْ‎ → وَاَحَاطَتْ |
| A hamza and a long a, one alif | 20 | 7:127 | وَءَالِهَتَكَ‎ → وَاٰلِهَتَكَ |
| The hamza is an alif, the ya after it is silent | 10 | 2:145 | وَلَئِنْ‎ → وَلَاِينْ |
| A long a written with the small alif | 7 | 11:29 | بِطَارِدِ‎ → بِطَٰرِدِ |
| A ya that is a small letter in the source, written as a letter | 6 | 7:196 | وَلِـِّۧىَ‎ → وَلِيِّىَ |
| A silent alif before the ya of the hamza | 4 | 2:108 | كَمَا سُئِلَ‎ → كَمَاسُايِلَ |
| The hamza is an alif, not a ya | 3 | 3:120 | سَيِّئَةٌ‎ → سَيِّاَةٌ |
| Written with a Sin, not a Saad; the small letter of the source says Sin too | 2 | 2:245 | وَيَبْصُۜطُ‎ → وَيَبْسُطُ |
| A hamza without a letter; its vowel stands on the long alif before it | 2 | 11:74 | وَجَآءَتْهُ‎ → وَجَٰاَتْهُ |
| A silent alif beside the alif of the hamza | 2 | 13:41 | نَأْتِى‎ → نَاْاتِى |
| The hamza is written as a ya | 2 | 32:10 | أَءِذَا‎ → اَيِذَا |
<!-- /okunus -->

In four places the source describes with a small sign a reading that harakat cannot write. Those signs are not in this text:

- **‎11:41** مَجْرَىٰهَا: with an inclined vowel, "majrēhā".
- **‎12:11** تَاْمَنَّا: the lips are rounded as for a damma.
- **‎41:44** ءَاَعْجَمِىٌّ: the second hamza is read softened.
- **‎21:88** نُجِى: "nunjī". The two old manuscripts we looked at write a single nun as well.

## The same word, the same spelling

The book counts the alif in 13 suras. When a number there has shown the spelling of a word, the same word is spelled so in the other suras too:

<!-- es -->
| Verse with the count | Spelling | The same word elsewhere |
|---|---|---|
| 2:62 | وَالصَّٰبِـِينَ | 5:69, 22:17 |
| 2:282 | تَسْـَمُوا | 41:38, 41:49 |
| 3:121 | مَقَاعِدَ | 72:9 |
| 7:131 | طَايِرُهُمْ | 6:38, 17:13, 27:47, 36:19 |
| 7:204 | قُرِءَ | 84:21 |
| 11:9 | لَيَـُوسٌ | 17:83, 41:49 |
| 11:29 | بِطَٰرِدِ | 26:114 |
| 12:82 | وَسْـَلِ | 43:45 |
| 12:97 | خَٰطِـِينَ | 28:8, 69:37 |
| 13:29, 13:36 | مَاٰبٍ | 38:25, 38:40, 38:49, 38:55, 78:22, 78:39 |
| 13:33 | تُنَبِّـُونَهُ | 6:143 |
| 13:41 | نَاْاتِى | 21:44 |
| 14:37 | اَفْـِدَةً | 6:113, 46:26 |
| 30:53 | ضَلَالَتِهِمْ | 27:81 |
| 32:9 | وَالْاَفْـِدَةَ | 16:78, 23:78, 67:23, 104:7 |
<!-- /es -->

Words that the numbers want in two spellings, لئن for example, follow the general rule in the other suras: لَيِن.

Where the numbers show one form of a word one way and another form the other way, the nearest form decides. In 46:26 وَاَفْـِدَةً follows 14:37 and اَفْءِدَتُهُم follows 14:43; so does 6:110. مَاٰبًا in 78:22 and 78:39 follows 13:29, not الْمَءَابِ in 3:14.

In three places we left the other form of the word untouched, with the letters of the source: شُرَكَاوُكُمُ in 6:22, سُيِلُوا in 33:14 and سُيِلَتْ in 81:8. The old manuscripts we looked at write them so, too ([pictures](evidence.md#forms-that-stay-apart)). In 17:13, 21:44, 27:47 and 27:81 the oldest manuscripts we can check do not write an extra alif either; there we followed the spelling the number shows.

In seven places that were corrected by hand a long alif is written as a letter as well, with the same reading: وَاحِدٌ‎ (4:171, 18:110, 22:34), وَاَمْدَدْنَاكُم‎ (17:6), الْاَوْثَانِ‎ (22:30), بِالْغَمَامِ‎ ([25:25](evidence.md#r2-210)), ءَايَاتِ‎ (45:8).

## The chain of evidence

Every correction that rests on manuscripts goes the same way:

1. **The place.** A number that does not match, or a word the counts never reach, points to a verse.
2. **The manuscript.** We open that verse in the oldest manuscripts at [Corpus Coranicum](https://corpuscoranicum.org/en) and look at the letters, not at the signs added later.
3. **The picture.** The word is framed, cropped and kept in this project, with the library, the shelfmark, the folio, the date and a link to the source.
4. **The text.** Only that word is written with the letters the manuscripts show.
5. **The counts.** All 7,740 printed numbers are checked again. If a single one fails, no file is written.

Here are a few of the words whose spelling rests on manuscripts; [all of them are at the head of the evidence page](evidence.md). A verse opens its pictures, a manuscript opens its page at Corpus Coranicum:

<!-- zincir -->
| Verse | Source text | This mushaf | Manuscripts, folio, date |
|---|---|---|---|
| [2:31](evidence.md#r2-31) | أَنۢبِـُٔونِى | اَنبِـُونِى | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/4v) 4v, 700–800 ✓ |
| [2:108](evidence.md#r2-108) | كَمَا سُئِلَ | كَمَاسُايِلَ | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/18r) 18r, 700–800 ✓ |
| [3:49](evidence.md#r3-49) | إِسْرَٰٓءِيلَ<br>جِئْتُكُم | اِسْرَاءِيلَ<br>جِايْتُكُم | جايتكم: [Tashkent, 11604](https://corpuscoranicum.org/en/manuscripts/547/page/1v) 1v, 660–800 ✓<br>اسراءيل: [Paris, Arabe 337 (b)](https://corpuscoranicum.org/en/manuscripts/559/page/9r) 9r, 700–850<br>اسراءيل: [Paris, Arabe 339](https://corpuscoranicum.org/en/manuscripts/41/page/14v) 14v, 700–900<br>اسراءيل: [Doha, HC.MS.03184](https://corpuscoranicum.org/en/manuscripts/1334/page/1r) 1r, 750–900 ✓ |
| [3:66](evidence.md#r3-66) | حَٰجَجْتُمْ | حَاجَجْتُمْ | [Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/32v) 32v, 700–800<br>[Dublin, Is 1431](https://corpuscoranicum.org/en/manuscripts/152/page/35r) 35r, 1000–1001 |
| [3:87](evidence.md#r3-87) | وَٱلْمَلَٰٓئِكَةِ | وَالْمَلَايِكَةِ | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/57r) 57r, 700–800 ✓ |
| [3:157, 3:158](evidence.md#r3-157) | وَلَئِن | وَلَاِين | [St Petersburg, Marcel 17](https://corpuscoranicum.org/en/manuscripts/333/page/9r) 9r, 660–700 ✓ |
| [6:38](evidence.md#r6-38) | طَٰٓئِرٍ | طَايِرٍ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/23v) 23v, 640–680 ✓ |
| [7:69](evidence.md#r7-69) | بَصْۜطَةً | بَسْطَةً | [Samarkand codex](https://corpuscoranicum.org/en/manuscripts/141/page/181r) 181r, 700–800 |
| [7:95](evidence.md#r7-95) | ٱلسَّيِّئَةِ | السَّيِّاَةِ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/34v) 34v, 640–680<br>[London, Or. 2165](https://corpuscoranicum.org/en/manuscripts/12/page/3r) 3r, 640–680 |
| [7:101](evidence.md#r7-101) | بِٱلْبَيِّنَٰتِ | بِالْبَيِّنَاتِ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/59v) 59v, 660–710<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/85v) 85v, 700–800 |
| [7:196](evidence.md#r7-196) | وَلِـِّۧىَ | وَلِيِّىَ | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/39v) 39v, 640–680 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/64v) 64v, 660–710 ✓ |
| [11:9](evidence.md#r11-9) | لَيَـُٔوسٌ | لَيَـُوسٌ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/83r) 83r, 660–710 ✓ |
| [12:101](evidence.md#r12-101) | وَلِىِّۦ | وَلِيِّى | [Paris, Arabe 328 (a)](https://corpuscoranicum.org/en/manuscripts/13/page/49v) 49v, 640–680 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/93v) 93v, 660–710 |
| [21:112](evidence.md#r21-112) | قَٰلَ | قُل | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/24r) 24r, 650–700 ✓<br>[Cairo, large codex](https://corpuscoranicum.org/en/manuscripts/170/page/569r) 569r, 700–800<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/151r) 151r, 700–800<br>[Paris, Arabe 6140 (g)](https://corpuscoranicum.org/en/manuscripts/780/page/27v) 27v, 700–900 ✓ |
| [23:112, 23:114](evidence.md#r23-112) | قَٰلَ | قَالَ | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/32v) 32v, 650–700 ✓<br>[Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/132v) 132v, 660–710<br>[Paris, Arabe 6140 (g)](https://corpuscoranicum.org/en/manuscripts/780/page/36r) 36r, 700–900 ✓<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/160r) 160r, 700–800<br>[Paris, Arabe 399](https://corpuscoranicum.org/en/manuscripts/337/page/206r) 206r, 750–900 |
| [29:10](evidence.md#r29-10) | وَلَئِن | وَلَاِين | [Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/55r) 55r, 650–700 ✓<br>[St Petersburg, E-20](https://corpuscoranicum.org/en/manuscripts/165/page/42v) 42v, 660–800 ✓ |
| [30:58](evidence.md#r30-58) | وَلَئِن | وَلَاِين | [Dublin, Is 1615 I](https://corpuscoranicum.org/en/manuscripts/377/page/6r) 6r, 640–700 ✓<br>[Tübingen, Ma VI 165](https://corpuscoranicum.org/en/manuscripts/107/page/61v) 61v, 650–700 ✓ |
| [43:24](evidence.md#r43-24) | قَٰلَ | قَٰلَ | [Berlin, Wetzstein II 1913](https://corpuscoranicum.org/en/manuscripts/163/page/169r) 169r, 660–710<br>[Cairo, large codex](https://corpuscoranicum.org/en/manuscripts/170/page/869v) 869v, 700–800<br>[Paris, Arabe 5122](https://corpuscoranicum.org/en/manuscripts/755/page/229r) 229r, 700–800 |
<!-- /zincir -->

✓ Corpus Coranicum has also published a letter-by-letter transcription of that folio, and the word stands there with the same letters. Where a manuscript differs in a letter, the caption of its picture says so.

The chain does not end with one verse: the word in 2:145 is the word of 29:10, and the word in 11:53 is the word of 7:129. There, too, the number asks for one more alif, and we carried the same spelling over.

Old manuscripts write the long alif less often than today's print, and they can spell one word in two ways. The pictures show that the spelling we chose was in use; they do not show that every manuscript has it in that verse. The clearest examples are those where one manuscript spells a word in two ways in two verses:

- **"Evil".** Arabe 328 (a) in Paris (640–680) writes this word with an extra alif in [7:95](evidence.md#r7-95) and without it in 13:6.
- **"And of the angels".** The Samarkand codex (700–800) writes the same phrase with an alif in [3:87](evidence.md#r3-87) and without one in 2:161.

They show that both spellings were in use. Which one stands in which verse is said by the printed number, not by the manuscript.

## "Qul" or "qāla"?

"Qāla" (he said) is written with an alif: قال. "Qul" (say) is written without one: قل. In four places the source text shows the alif with a small sign: قَٰلَ. The book does not count the alif in the suras of these four verses, so the counts never reach them, and our first published text kept the spelling of the source. We looked up all four in old manuscripts:

| Verse | In the source | In this mushaf | Support |
|---|---|---|---|
| 21:112 | قَٰلَ | قُل, say | Four old manuscripts write it without an alif. One of them, Arabe 6140 (g) (700–900), tells the two words apart in writing: "qāla" has its alif in 17 of the 18 places we can check, "qul" has none in any of 23. The oldest, Ma VI 165 (650–700), mostly leaves out the alif of "qāla" as well, so it does not decide by itself. Nine of the ten reading masters read "qul". "Qul" then occurs 332 times, as often as "qālū" (they said). |
| 23:112, 23:114 | قَٰلَ | قَالَ, he said | Five old manuscripts write it with an alif, the oldest dated 650–700. |
| 43:24 | قَٰلَ | قَٰلَ, he would say | Three old manuscripts write it without an alif, while on the same page they write "qāla" with one in 43:23 or 43:26. Its letters did not change. If it were counted as "qul", the balance would be 333 to 332. |

"Qāla" is then written with an alif in 526 places.

<!-- r21-112 -->
![21:112](../src/assets/evidence/21-112-arabe-6140g.jpg)

*21:112. No alif. The same manuscript writes “qāla” with an alif in 23:112 and 23:114. Corpus Coranicum transcribes the letters as قل. Bibliothèque nationale de France, Paris, Arabe 6140 (g), folio 27v, 700–900. Picture: gallica.bnf.fr / Bibliothèque nationale de France. [Source](https://corpuscoranicum.org/en/manuscripts/780/page/27v)*
<!-- /r21-112 -->

<!-- r23-112 -->
![23:112 and 23:114](../src/assets/evidence/23-112-arabe-6140g.jpg)

*23:112 and 23:114. “Qāla” (he said) with its alif in both verses. Corpus Coranicum transcribes the letters as قال. Bibliothèque nationale de France, Paris, Arabe 6140 (g), folio 36r, 700–900. Picture: gallica.bnf.fr / Bibliothèque nationale de France. [Source](https://corpuscoranicum.org/en/manuscripts/780/page/36r)*
<!-- /r23-112 -->

[All pictures of the four places](evidence.md#qul-and-qāla)

## Two corrections of the lam

In the 1,422 verses where the book counts the alifs it counts the lams as well. 1,420 of these numbers already matched the source text. In the other two verses the source had one lam more than the printed number. We corrected both by hand:

| Verse | In the source | In this mushaf | Lams in the source | Lams printed |
|---|---|---|--:|--:|
| 11:70 | فَلَمَّا رَءَآ, "falammā raʾā" | فَمَارَءَا, "famā raʾā" | 9 | 8 |
| 30:21 | خَلَقَ لَكُم, "khalaqa lakum" | خَلَقَكُم, "khalaqakum" | 8 | 7 |

<!-- r11-70 -->
![11:70](../src/assets/evidence/11-70-sayim.jpg)

*11:70. In this verse 8 lams were counted. Today’s print has 9. Quran: Visual Presentation of the Miracle, 1982, letter counts verse by verse (Turkish edition, p. 225).*
<!-- /r11-70 -->

<!-- r30-21 -->
![30:21](../src/assets/evidence/30-21-sayim.jpg)

*30:21. In this verse 7 lams were counted. Today’s print has 8. Quran: Visual Presentation of the Miracle, 1982, letter counts verse by verse (Turkish edition, p. 215).*
<!-- /r30-21 -->

In 11:70 فما is [joined](#phrases-written-as-one-word) to the verb after it, like the other phrases with ما.

**Which lam?** The number does not say in which word the extra lam stands. So we took the lams of the two verses out one at a time:

- **11:70.** Only three of the nine lams leave a word that occurs in the Quran: فما‎, اى and ايه‎. اى, "which", and ايه, "O", do not fit the sentence. The letters فما stand in the verse before as well: فَمَالَبِثَ, "he did not delay" (11:69).
- **30:21.** Here four of the lams do, and leave كم‎, ايها‎, ءايت and قوم‎. ايها, "O", does not fit the sentence. The closing words always keep their lams: "ان فى ذلك" occurs in 50 places in the Quran, and a lam always follows. لقوم after the word "sign" has its lam in all 35 places, too. That leaves the lam of لكم. By itself كم means "how many"; joined to خلق it is "you": خلقكم, "created you". So the verse opens with the words of the verse before, 30:20: وَمِنْ ءَايَٰتِهِ اَنْ خَلَقَكُم مِّن.

Other counts come out with these two spellings as well. The sura totals are printed in the book, the rest are our own counts:

- **The totals of the suras.** With the Basmalah, the alif, lam and ra of sura 11 are 2489 = 19 x 131, the alif, lam and mim of sura 30 are 1254 = 19 x 66 (Turkish edition, pp. 226 and 216). These are the sums of the verse numbers, so the 8 and the 7 are not misprints. With the two lams the totals would be 2490 and 1255.
- **The lams of the whole text.** With the 112 unnumbered Basmalahs they are 38532 = 19 x 2028. If even one of the two corrections were left out, the total would not be a multiple of 19.
- **‎خلقكم.** Without a prefix this spelling stands in 19 places in the whole text; before the correction it was 18. In 17 of them it means "created you", in 31:28 and 45:4 "your creation".
- **‎فما.** These three letters stand side by side in 95 = 19 x 5 verses; before the correction it was 94. The number of places, however, goes from 95 to 96, so this is only a weak sign.

These two places differ from the other corrections: the lam that is left out has a sound of its own, so the word itself changes. We found no old manuscript that writes them so. The only example we have for 30:21 is a late copy, and there the lam was added afterwards ([picture](evidence.md#r30-21)). What we rest on here are the counts. A count is weaker evidence than an old manuscript.

## Phrases written as one word

The book counts words by their meaning. In its numbered word lists ما takes a single number together with the word after it: مالم‎ (96:5), ومايسطرون‎ (68:1), ماانت‎ (68:2), مايقولون‎ (73:10). The 342 words between the two Basmalahs of sura 27 (27:1-29 in the book's tables) also come out only when بمالم‎ (27:22), ماتخفون and وماتعلنون‎ (27:25) are counted as one word each.

The mushaf does the same. ما, with its prefixes, is joined to the verb, the لم or the personal pronoun after it, and becomes one word in **1,861 places**. No letter changes here, only the gap closes. It is a decision about spelling, not something manuscripts could prove.

<!-- ma -->
| Beginning | Places | Example |
|---|--:|---|
| ما | 759 | 2:27: مَااَمَرَ |
| وما | 485 | 2:4: وَمَااُنزِلَ |
| بما | 280 | 2:4: بِمَااُنزِلَ |
| مما | 106 | 2:23: مِّمَّانَزَّلْنَا |
| فما | 59 | 2:16: فَمَارَبِحَت |
| كما | 58 | 2:13: كَمَاءَامَنَ |
| عما | 46 | 2:74: عَمَّاتَعْمَلُونَ |
| لما | 23 | 2:74: لَمَايَتَفَجَّرُ |
| فيما | 21 | 2:113: فِيمَاكَانُوا |
| ومما | 10 | 2:3: وَمِمَّارَزَقْنَٰهُمْ |
| وبما | 6 | 3:79: وَبِمَاكُنتُمْ |
| اما | 3 | 6:143: اَمَّااشْتَمَلَتْ |
| فبما | 3 | 7:16: فَبِمَااَغْوَيْتَنِى |
| ولما | 1 | 21:67: وَلِمَاتَعْبُدُونَ |
| افما | 1 | 37:58: اَفَمَانَحْنُ |
| **Total** | **1,861** | |
<!-- /ma -->

All of them, with their verses, are in [`joined-words.csv`](../mushaf/joined-words.csv). The gap stays in two cases:

- when ما stands before a noun, a demonstrative or a particle: ما الله، ما هذا، ما فى، ما لا، ما قد. In 27:20 ما لى is two words as well.
- when ما belongs to the word before it: اين ما، حيث ما، اذا ما، كل ما، ايا ما، وان ما.

## Sura 9 has 127 verses

9:128 and 9:129 of the common printing are not verses. They were added to the end of sura 9 later. The counts in Appendix 24 of the book leave both of them out. We counted all of these again in this text:

| Count | In this mushaf | With the two added |
|---|--:|--:|
| The word "God" (Allah) | 2698 = 19 x 142 | 2699 |
| "God", up to the end of sura 9 | 1273 = 19 x 67 | 1274 |
| The word "god" (ilāh) | 95 = 19 x 5 | 96 |
| The word "Raheem" | 114 = 19 x 6 | 115 |
| Verses, with the 112 unnumbered Basmalahs | 6346 = 19 x 334 | 6348 |
| Sum of sura numbers, verse counts and verse numbers | 346199 = 19 x 19 x 959 | 346458 |

"Ilāh" is counted by itself and with its prefixes; the forms with a pronoun and the dual (الهكم، الهين) are not part of this count. None of the numbers on the right is a multiple of 19. The two sentences stand in the Tanzil file, because that file may only be passed on unchanged; we leave them out when we read it.

## What we do not claim

- **The book's numbers were our target.** So the fact that the text matches them is not independent proof by itself. One verse can be made to match by choosing a word. A single rule that fits 198 of 238 verses at once cannot be had by choosing words.
- **The Alhamdulillah table is not in the book.** It is one of many tables made during the work, and most of those are not multiples of 19. A total also cannot say in which verse something is missing. The table showed that exactly one alif was missing; the book's number showed the verse.
- **One word may be spelled in two ways.** The لئن of the source occurs 25 times in these 13 suras. Its hamza is counted in 10 places (لاين), because the printed number asks for it, and not in the other 15 (لين). This is so in 47 of the 81 verses: the word we changed is spelled differently somewhere else.
- **In three verses only the number asks for the letter: 7:204, 10:28 and 13:41.** In 7:204 the manuscripts do not show the hamza, in 10:28 they only show that the waw was not written. 13:41 has no hamza that is not on an alif, and we saw no extra alif in the 37 manuscripts we checked. The two ya's of 32:10 are the source's own spelling; we have not seen them in a manuscript.
- **A manuscript without a hamza does not prove that the hamza is not counted.** The oldest manuscripts do not write it, not even in verses where it is counted. The pictures of those verses show that the remaining letters are the old spelling. That the hamza is not counted there is what the number says.
- **We do not claim that this mushaf is one hundred percent right.** Where we cannot show an old manuscript we rest on the counts, and that is weaker evidence. The [two corrections of the lam](#two-corrections-of-the-lam) are of this kind.
- **Manuscripts were corrected too.** Where a letter was erased, added or corrected later, we say so under the picture.
- **We read the manuscript photographs ourselves.** Where the chain has a ✓ our reading agrees with the published transcription; no specialist has looked at the others. If you see a mistake, please write to us.
- **This is not the Tanzil text.** 2,392 words in 1,767 verses have different letters; in the first word of 21:112 only the reading differs. In 1,599 words the ya or the waw became plain, 720 floating hamzas moved onto the line, and the rest are words settled one by one. The full list: [`differences.csv`](../mushaf/differences.csv). The vocalised text also lacks the signs named above.

## Check it yourself

With Node 22.7 or later:

```bash
npm install
```

```bash
npm run denetle
```

The tests compare every printed number with the text, check the reading of every word against its source, and make sure that nothing but letters, harakat and the connecting line is left in it. To rebuild the files from the source, use `npm run harekele`, `npm run mushaf` and `npm run belge`.
