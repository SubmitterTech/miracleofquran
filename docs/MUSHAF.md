# How we reached this mushaf

[Türkçe](MUSHAF.tr.md)

Vowel signs, the hamza, small letters and pause marks were added to the script later. They made reading easier, but they made it harder to count the letters underneath. Our aim was a text that can again be both read and counted.

The book counts the alifs in 1,422 verses, across 13 suras. In this mushaf **all 1,422 verses match the printed number exactly.**

- 1,172 verses (82.4%) already matched in the source text, as it stands.
- When the hamza that floats above the line is counted as a letter, 1,341 verses (94.3%) match.
- The remaining 81 verses were settled one by one. [All of them, with reasons](alif-81.md).
- A table we did not use for the count, the Alhamdulillah table, separately supported the last word we corrected.
- Once the counts were settled we simplified the text: [what is counted is written, what is not counted is not](#what-is-counted-is-written-what-is-not-counted-is-not).

You can [download the mushaf](../mushaf/README.md). It belongs to GOD, and everyone may use it as they wish.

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

1. **September 2024.** We started from the text on quran.com and corrected words by comparing them with mushaf pages ([steps](STEPS.md)).
2. **8 May 2025.** We restarted from the Tanzil text, which keeps the Uthmani spelling ([steps](STEPS-v2.md)). It is the source of today's mushaf. Corrections made by hand brought the number of verses that missed one of the book's letter counts down to 76, and then to 48.
3. **26 December 2026.** We settled the last 48 verses that did not match. We also replaced six older edits that fitted the count but strained the meaning (2:123, 2:145, 12:80, 12:109, 31:20, 65:9) with spellings that keep the meaning.
4. **The same day.** Once the counts were settled we simplified the text: the uncounted hamzas went, and only the harakat stayed in the vocalised text. None of the printed counts changed.

Every step is in the project's git history.

![A mushaf page with its alifs counted, 3:120-121](../pictures/uthmani-mushaf-changes/3-121.png)

*3:121. The red dots are ours and mark the alifs we counted. In the boxed word we counted the hamza above the ya too.*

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
| A hamza sitting on a letter is counted too | 27 | 3:121: تُبَوِّئُ → تُبَوِّىءُ |
| The hamza is not counted | 42 | 2:123: شَيْـًٔا → شَيًا |
| The long alif is written as a letter, not as a small sign | 7 | 3:66: حَٰجَجْتُمْ → حَاجَجْتُمْ |
| A long or silent alif is not written as a letter | 6 | 13:38: كِتَابٌ → كِتَٰبٌ |
<!-- /tur -->

Verse 7:131 belongs to two kinds, so the column adds up to 82.

In 48 of these verses the word we chose has support other than the printed numbers: an old manuscript, a transmitted reading, today's common spelling, or the same word spelled that way elsewhere in the source text. In 33 verses there are only the numbers. The [list](alif-81.md) gives the support for each verse.

This support is not equally strong everywhere. 29 of the 48 verses rest on today's common spelling alone, and taken as a whole, the text in that spelling matches the book in only 480 of the 1,422 verses.

![Verse 3:66 in an old manuscript](../pictures/uthmani-mushaf-changes/3-66.png)

*3:66. This old manuscript writes the boxed word with a long alif, حاججتم. The book's number asks for the same alif. The red dots are ours here too.*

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

The table also showed how to write the word. In ولئن the counted hamza does not replace the ya, it stands next to it: ولىءن. Two old manuscripts, W.554 in Baltimore and H.S. 44/32 in Topkapı, clearly show the tooth of the ya in this verse ([manuscripts](https://corpuscoranicum.org/en/verse-navigator/sura/29/verse/63/manuscripts)).

## What is counted is written, what is not counted is not

Once the counts were settled one question remained: how can someone looking at the text tell which hamza was counted? In some places the hamza stood on the line, in others above a ya, a waw or an alif. Some were counted and some were not. We wrote the answer into the text itself: **if you see ء on the line, it is counted. A hamza that is not counted is not written at all.**

| In the source | In this mushaf | Why |
|---|---|---|
| A counted floating hamza: ٱلْـَٔاخِرَةِ | On the line: الْءَاخِرَةِ | A counted letter is visible. |
| An uncounted hamza above a ya or a waw: ٱلْمَلَٰٓئِكَةِ، يُؤْمِنُونَ | A plain ya, a plain waw: الْمَلَٰيِكَةِ، يُومِنُونَ | The book counts the ya in suras 19 and 36. In all 9 verses there that contain ئ, it counted this letter as a ya. |
| An uncounted hamza with no letter under it: شَيْـًٔا (2:123) | Not written: شَيًا | In all 12 verses of the same suras that contain such a hamza, the book counted no ya for it. |
| A counted hamza above a letter: وَلَئِن (29:63) | The letter stays, the hamza stands next to it: وَلَىءِن | The Alhamdulillah table, and the tooth of the ya in two old manuscripts. |

In this way the ya or the waw became plain in 1,582 words. None of the 7,740 printed counts changed.

### The vocalised text has harakat only

We kept the harakat so that the text can be read: fatha, kasra, damma, sukun, shadda and tanwin. The rest went: the small waw, ya, nun and mim, the madda signs, the one pause mark left in the source (68:1), the zeros, the hamza above and below the alif, and the wasla sign. If you delete the harakat, the text without diacritics comes back letter for letter.

One sign stayed next to the harakat: the small upper alif (ٰ). It marks a long a and is not counted as a letter. Without it 16 words, in 50 places, would turn into a different word of the Quran:

| With the small alif | Without it |
|---|---|
| مَٰلِكِ, Master (1:4) | مَلِكِ, King (114:2) |
| قَٰتَلَ, fought (3:146) | قَتَلَ, killed (4:92) |
| عَٰلِمَ, Knower (39:46) | عَلِمَ, knew (2:60) |

Simplicity has a price. In 90 words of the source a small letter stood for a letter that is missing from the writing: إِبْرَٰهِـۧمَ (2:124). Ours says اِبْرَٰهِمَ, and the reader supplies the missing sound.

## The alif corrections do not change the word

Except for four words, the vocalised mushaf was not typed by hand. A script moves the harakat of the source text onto our letters. If a single word does not fit, or a single number does not match, it writes no file.

In the alif corrections no word was replaced by another word; only the spelling of a hamza or a long alif changed. Where an uncounted hamza is not written, the word is read without it: يُومِنُونَ, "yūminūn". Reading without the hamza is not new. According to reading manuals about a thousand years old, Nāfiʿ reads وَالصَّٰبِينَ in 2:62 ([source](https://corpuscoranicum.org/en/verse-navigator/sura/2/verse/62/variants)) and بِيسٍ in 7:165 ([source](https://corpuscoranicum.org/en/verse-navigator/sura/7/verse/165/variants)), and Ibn Kathīr and al-Kisāʾī read وَسَلِ in 12:82 ([source](https://corpuscoranicum.org/en/verse-navigator/sura/12/verse/82/variants)). In these three places the spelling of this mushaf is the same as theirs, letter for letter.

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

None of the numbers on the right is a multiple of 19. The two sentences stand in the Tanzil file, because that file may only be passed on unchanged; we leave them out when we read it.

## What we do not claim

- **The book's numbers were our target.** So the fact that the text matches them is not independent proof by itself. One verse can be made to match by choosing a word. A single rule that fits 198 of 238 verses at once cannot be had by choosing words.
- **The Alhamdulillah table is not in the book.** It is one of many tables made during the work, and most of those are not multiples of 19. A total also cannot say in which verse something is missing. The table showed that exactly one alif was missing; the book's number showed the verse.
- **One word may be spelled in two ways.** The لئن of the source occurs 25 times in these 13 suras. Its hamza is counted in 9 places (لىءن), because the printed number asks for it, and not in the other 16 (لين). This is so in 39 of the 81 verses: the word we changed is spelled differently somewhere else.
- **The weakest case is 13:41.** The verse has no separate hamza to count, and we saw no extra alif in the manuscripts we checked.
- **No specialist has read the manuscript photographs.** If you see a mistake, please write to us.
- **This is not the Tanzil text.** 2,395 words in 1,775 verses have different letters. In 1,582 words the ya or the waw became plain, 738 floating hamzas moved onto the line, and the rest are words settled one by one. The full list: [`differences.csv`](../mushaf/differences.csv). The vocalised text also lacks the signs named above.

## Check it yourself

With Node 22.7 or later:

```bash
npm install
```

```bash
npm run denetle
```

The tests compare every printed number with the text and check that nothing but letters and harakat is left in it. To rebuild the files from the source, use `npm run harekele`, `npm run mushaf` and `npm run belge`.
