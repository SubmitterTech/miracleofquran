// docs/ içindeki elif tablolarını veriden üretir; tablo elle yazılmaz, sayı tutmazsa durur.
//   npm run belge               tabloları yazar
//   npm run belge -- --denetle yazmadan, belgenin veriyle aynı olduğunu denetler
import fs from 'node:fs';
import { countOf, toPlain, valueOf } from '../src/utils/letters.js';
import { SURE_ADLARI } from '../src/utils/sureler.js';
import { esle, harfleri } from './esle.mjs';
import { ayetler, harekeli, harekesiz, kaynakMetin, kitapElif, kitapYe, okuJson, yol } from './kaynak.mjs';

const { metin: kaynak } = kaynakMetin(), bizim = harekesiz(), kitap = kitapElif();
const yuzen = (t) => (t.match(/\u0654/g) || []).length;
const EN = { 2: 'The Heifer', 3: 'The Amramites', 7: 'The Purgatory', 10: 'Jonah', 11: 'Hûd', 12: 'Joseph', 13: 'Thunder', 14: 'Abraham', 15: 'Al-Hijr Valley', 29: 'The Spider', 30: 'Romans', 31: 'Luqmãn', 32: 'Prostration' };

// Kitabın tablolarındaki sayfalar: o sayfadaki son ayet, sayfa numarası (Türkçe baskı)
const SAYFA = {
    2: [[45, 198], [91, 199], [137, 200], [183, 201], [229, 202], [275, 203], [286, 204]], 3: [[45, 206], [91, 207], [137, 208], [183, 209], [200, 210]],
    7: [[45, 238], [91, 239], [137, 240], [183, 241], [206, 242]], 10: [[45, 220], [91, 221], [109, 222]], 11: [[45, 224], [91, 225], [123, 226]],
    12: [[45, 228], [91, 229], [111, 230]], 13: [[43, 236]], 14: [[52, 232]], 15: [[49, 234], [99, 235]], 29: [[45, 212], [69, 213]], 30: [[45, 215], [60, 216]], 31: [[34, 217]], 32: [[30, 218]],
};
const sayfa = (s, v) => SAYFA[s].find(([son]) => v <= son)[1];

const ISLEM = {
    'hemze-yazilmadi': ['hemze yazılmıyor', 'the hamza is not written'],
    'hemze-ye': ['hemzenin yerinde düz ye var', 'a plain ya stands in place of the hamza'],
    'medli-elif': ['hemze ile elif tek harf', 'hamza and alif as one letter'],
    'koltuk-yanina': ['hemze, üstünde durduğu harfin yanında sayılıyor', 'the hamza is counted next to the letter that carried it'],
    'uzun-elif-yazildi': ['uzun elif harf olarak yazılı', 'long alif written as a letter'],
    'uzun-elif-kucuk': ['uzun elif küçük yazılı', 'long alif written small'],
    'okunmayan-elif': ['okunmayan elif yazılmıyor', 'silent alif not written'],
    elle: ['hemze yazılmıyor, vav duruyor', 'the hamza is not written, the waw stays'],
};
// Elif sayısını değiştirmeyen genel yazım kuralları
const GENEL = ['yuzen-sayildi', 'koltuk-duz'];
const foto = (ad) => [`[sayımımız bir mushaf sayfasının üstünde](../pictures/uthmani-mushaf-changes/${ad}.png)`, `[our count on a mushaf page](../pictures/uthmani-mushaf-changes/${ad}.png)`];
const nusha = (yer, tr, en) => {
    const [s, v] = yer.split(':'), l = `https://corpuscoranicum.org/en/verse-navigator/sura/${s}/verse/${v}/manuscripts`;
    return [`${tr} ([nüshalar](${l}))`, `${en} ([manuscripts](${l}))`];
};
const okuyus = (yer, tr, en, yazi) => {
    const [s, v] = yer.split(':'), l = `https://corpuscoranicum.org/en/verse-navigator/sura/${s}/verse/${v}/variants`;
    return [`${tr} aynen böyle okur: ${yazi} ([kıraatler](${l}))`, `read exactly so by ${en}: ${yazi} ([readings](${l}))`];
};
const LEIN = nusha('29:63', '29:63 ile aynı kelime; orada diş nüshalarda görünüyor, elifin eklendiğini elhamdülillah tablosu da gösteriyor', 'same word as in 29:63, where manuscripts show the tooth and the Alhamdulillah table shows an added alif');
// Kendiliğinden bulunamayan dayanaklar
const NOT = {
    '2:31': foto('2-31'), '2:108': foto('2-108'), '2:282': foto('2-282'), '3:121': foto('3-121'),
    '2:62': okuyus('2:62', 'Nâfi‘', 'Nāfiʿ', 'وَالصَّٰبِينَ'),
    '7:165': okuyus('7:165', 'Nâfi‘', 'Nāfiʿ', 'بِيسٍ'),
    '12:82': okuyus('12:82', 'İbn Kesir ve Kisâî', 'Ibn Kathīr and al-Kisāʾī', 'وَسَلِ'),
    '3:66': ['[eski nüshada uzun elif açıkça yazılı](../pictures/uthmani-mushaf-changes/3-66.png)', '[an old manuscript writes the long alif in full](../pictures/uthmani-mushaf-changes/3-66.png)'],
    '29:63': nusha('29:63', 'W.554 ve Topkapı H.S. 44/32 dişi yazıyor; elifin eklendiğini elhamdülillah tablosu gösteriyor', 'W.554 and Topkapı H.S. 44/32 write the tooth; the Alhamdulillah table shows an added alif'),
    '29:10': LEIN, '29:61': LEIN, '2:145': LEIN, '3:157': LEIN, '3:158': LEIN, '7:90': LEIN, '7:134': LEIN, '7:149': LEIN,
    '3:69': nusha('3:69', 'elif üstünde olmayan tek hemze; Semerkant nüshası dişi yazıyor', 'the only hamza that is not on an alif; the Samarkand codex writes the tooth'),
    '3:87': nusha('3:87', 'Semerkant nüshası bu ayette uzun elifi yazıyor', 'the Samarkand codex writes the long alif in this verse'),
    '7:127': ['kitabın kendi mushaf baskısı, s. 106', 'the book’s own mushaf print, p. 106'],
    '7:129': ['elif üstünde olmayan tek hemze; aynı kelime 11:53’te de bir fazla istiyor', 'the only hamza that is not on an alif; the same word also needs one more in 11:53'],
    '11:53': ['aynı kelime 7:129’da da bir fazla istiyor', 'the same word also needs one more in 7:129'],
    '30:58': ['7:129 ve 11:53 ile aynı kök', 'same root as in 7:129 and 11:53'],
    '13:14': ['kaynak metin aynı kelimeyi 40:50’de vavla yazıyor', 'the source text writes the same word with a waw in 40:50'],
    '13:41': ['**en zayıf yer:** ayette ayrı yazılan hemze yok, baktığımız nüshalarda fazladan elif görmedik', '**the weakest case:** the verse has no hamza of its own and we saw no extra alif in the manuscripts we checked'],
    '14:21': ['14. surede bu kelimenin geçtiği üç ayetin üçü de bir eksik istiyor', 'all three verses of sura 14 with this word need one less'],
    '14:38': ['14:21 ile aynı kelime', 'same word as in 14:21'],
    '32:10': ['kaynak metin bu iki kelimeyi ye ile de yazıyor: أئذا 56:47, أئنا 27:67 ve 37:36', 'the source text also writes these two words with a ya: أئذا in 56:47, أئنا in 27:67 and 37:36'],
};
// Bunların notu da sonunda sayıya dayanıyor: kendi işaretimiz ya da başka bir ayetin sayısı
const SAYISAL = '2:108 2:282 3:121 7:129 11:53 13:41 14:21 14:38 30:58'.split(' ');
// quran.com'dan alınan ilk metin (921fb90) bu ayetlerde değişen kelimeyi harfi harfine böyle yazıyor
const BUGUNKU = '2:81 3:66 7:127 11:62 12:39 12:105 12:109 13:29 13:36 30:53 31:12 31:21 32:13'.split(' ');
// Aynı metin bu kelimelerde aynı sayıda elif yazıyor, ama hemzeye bir harf veriyor
const SAYISI = '2:31 2:123 3:87 7:165 10:18 10:27 11:9 12:29 12:87 13:31 13:33 14:37 31:33 32:9'.split(' ');
// Aynı metinde kelimenin uzun elifi farklı, ama hemze orada da ayrı bir elif değil
const HEMZESI = '2:62 2:65 12:91 12:97 31:31 32:15 32:22'.split(' ');
const ILK = 'https://github.com/SubmitterTech/miracleofquran/commit/921fb90';
const YALNIZ = ['yalnız sayıma uyuyor', 'fits the count only'];

// Aynı kelimenin kaynak metinde başka bir ayette de böyle geçtiği yerler (harekeleri bizimki gibi sadeleşince)
const kelime = (t) => t.replace(/[\u06DF\u06E3\u06EA\u06EB]/g, '');
const gecer = {};
for (const [s, v, t] of ayetler(bizim)) for (const x of esle(`${s}:${v}`, kaynak[s][v], t).satirlar) if (x.islem.every((i) => i === 'koltuk-duz')) (gecer[x.yazi] ??= []).push(`${s}:${v}`);

const olcum = {}, satirlar = [];
for (const s of Object.keys(kitap)) {
    const o = olcum[s] = { ayet: 0, oldugu: 0, kural: 0 };
    for (const v of Object.keys(kitap[s])) {
        const k = kitap[s][v], once = countOf(kaynak[s][v], 'ا'), kural = once + yuzen(kaynak[s][v]);
        if (countOf(bizim[s][v], 'ا') !== k) throw new Error(`${s}:${v} kitapla tutmuyor`);
        o.ayet++;
        if (once === k) o.oldugu++;
        if (kural === k) { o.kural++; continue; }
        const e = esle(`${s}:${v}`, kaynak[s][v], bizim[s][v]).satirlar.map((x) => ({ ...x, islem: x.islem.filter((i) => !GENEL.includes(i)) })).filter((x) => x.islem.length && x.islem[0] !== 'bitisik');
        const fark = e.reduce((t, x) => t + countOf(x.bizim, 'ا') - countOf(x.kaynak, 'ا') - yuzen(x.kaynak), 0);
        if (fark !== k - kural) throw new Error(`${s}:${v} fark açıklanmadı: ${fark} / ${k - kural}`);
        satirlar.push({ yer: `${s}:${v}`, sayfa: sayfa(s, Number(v)), k, fark, e });
    }
}
const topla = (a) => Object.values(olcum).reduce((t, o) => t + o[a], 0), T = { ayet: topla('ayet'), oldugu: topla('oldugu'), kural: topla('kural') };
const yuzde = (a, d) => (d ? `${(100 * a / T.ayet).toFixed(1)}%` : `%${(100 * a / T.ayet).toFixed(1).replace('.', ',')}`);

const bugunku = (r) => (BUGUNKU.includes(r.yer) ? [`[bugünkü yazım](${ILK}) da böyle`, `[today’s common spelling](${ILK})`]
    : SAYISI.includes(r.yer) ? [`[bugünkü yazım](${ILK}) aynı elif sayısını veriyor`, `[today’s spelling](${ILK}) gives the same number of alifs`]
    : HEMZESI.includes(r.yer) ? [`hemze [bugünkü yazımda](${ILK}) da ayrı bir elif değil`, `in [today’s spelling](${ILK}) the hamza is not a separate alif either`] : null);
const dayanak = (r, d) => {
    if (NOT[r.yer]) return [SAYISAL.includes(r.yer) && YALNIZ[d], NOT[r.yer][d], bugunku(r)?.[d]].filter(Boolean).join('; ');
    if (bugunku(r)) return bugunku(r)[d];
    const ornek = [...new Set(r.e.flatMap((x) => (gecer[x.yazi] || []).filter((y) => y !== r.yer)))];
    if (!ornek.length || r.e.some((x) => !(gecer[x.yazi] || []).some((y) => y !== r.yer))) return YALNIZ[d];
    return (d ? 'the source text writes it this way elsewhere: ' : 'kaynak metin başka yerde böyle yazıyor: ') + ornek.slice(0, 3).join(', ') + (ornek.length > 3 ? ` (+${ornek.length - 3})` : '');
};
const tablo81 = (d) => [
    d ? '| Verse | Book: page, alifs | Source → ours | Alif | What it is | Support |' : '| Ayet | Kitap: sayfa, elif | Kaynak → bizim | Elif | Ne oldu | Dayanak |', '|---|---|---|---|---|---|',
    ...satirlar.map((r) => `| ${r.yer} | ${d ? 'p.' : 's.'} ${r.sayfa}: ${r.k} | ${r.e.map((x) => `${kelime(x.kaynak)} → ${kelime(x.yazi)}`).join('<br>')} | ${r.fark > 0 ? '+' : '−'}${Math.abs(r.fark)} | ${[...new Set(r.e.flatMap((x) => x.islem))].map((i) => ISLEM[i][d]).join('; ')} | ${dayanak(r, d)} |`),
].join('\n');
const tabloSure = (d) => [
    d ? '| Sura | Verses | Match as it stands | Match with the hamza rule | Settled one by one |' : '| Sure | Ayet | Olduğu gibi tutan | Hemze kuralıyla tutan | Tek tek çözülen |', '|---|--:|--:|--:|--:|',
    ...Object.entries(olcum).map(([s, o]) => `| ${s}. ${d ? EN[s] : SURE_ADLARI[s - 1]} | ${o.ayet} | ${o.oldugu} | ${o.kural} | ${o.ayet - o.kural} |`),
    `| **${d ? 'Total' : 'Toplam'}** | **${T.ayet}** | **${T.oldugu}** (${yuzde(T.oldugu, d)}) | **${T.kural}** (${yuzde(T.kural, d)}) | **${T.ayet - T.kural}** |`,
].join('\n');

// Elhamdülillah tablosu: الحمد لله geçen ayetler
const hamd = [...ayetler(bizim)].filter(([, , t]) => /(^| )و?الحمد لله( |$)/.test(t)), harf = (t) => t.replace(/ /g, '').length;
const H = hamd.reduce(([a, b], [, , t]) => [a + harf(t), b + valueOf(t)], [0, 0]);
if (hamd.length !== 23 || H[0] % 19 || H[1] % 19) throw new Error(`elhamdülillah tablosu tutmuyor: ${hamd.length} ${H}`);
const tabloHamd = (d) => [
    d ? '| Verse | Letters | Numerical value |' : '| Ayet | Harf | Ebced değeri |', '|---|--:|--:|',
    ...hamd.map(([s, v, t]) => `| ${s}:${v} | ${harf(t)} | ${valueOf(t)} |`),
    `| **${d ? '23 verses' : '23 ayet'}** | **${H[0]} = 19 × ${H[0] / 19}** | **${H[1]} = 19 × ${H[1] / 19}** |`,
].join('\n');

// Kalan ayetlerin dört türü
const TUR = [
    [['koltuk-yanina'], ['Bir harfin üstündeki hemze de sayılıyor', 'A hamza sitting on a letter is counted too'], '3:121'],
    [['hemze-yazilmadi', 'medli-elif', 'hemze-ye', 'elle'], ['Hemze sayılmıyor', 'The hamza is not counted'], '2:123'],
    [['uzun-elif-yazildi'], ['Uzun elif küçük işaretle değil, harf olarak yazılı', 'The long alif is written as a letter, not as a small sign'], '3:66'],
    [['uzun-elif-kucuk', 'okunmayan-elif'], ['Uzun ya da okunmayan elif harf olarak yazılmıyor', 'A long or silent alif is not written as a letter'], '13:38'],
];
const turu = (r, l) => r.e.some((x) => x.islem.some((i) => l.includes(i)));
const tabloTur = (d) => [
    d ? '| What happens | Verses | Example |' : '| Ne oluyor | Ayet | Örnek |', '|---|--:|---|',
    ...TUR.map(([l, ad, yer]) => {
        const x = satirlar.find((r) => r.yer === yer).e[0];
        return `| ${ad[d]} | ${satirlar.filter((r) => turu(r, l)).length} | ${yer}: ${kelime(x.kaynak)} → ${kelime(x.yazi)} |`;
    }),
].join('\n');

const sayim = {};
for (const r of satirlar) for (const i of new Set(r.e.flatMap((x) => x.islem))) sayim[i] = (sayim[i] || 0) + 1;
const yalniz = satirlar.filter((r) => dayanak(r, 0).startsWith(YALNIZ[0])).map((r) => r.yer);
// yalnız bugünkü yazıma dayananlar (2:31'deki sayfa bizim işaretimiz)
const bugune = satirlar.filter((r) => bugunku(r) && !yalniz.includes(r.yer) && (!NOT[r.yer] || r.yer === '2:31'));
if (process.argv.includes('--ozet')) { console.log(T, 'kalan', T.ayet - T.kural, sayim, 'yalnız sayım', yalniz.length, yalniz.join(' '), 'yalnız bugünkü yazım', bugune.length, H); }

// ---- Belgenin cümlelerinde geçen sayılar da veriyle aynı olmalı ----

// Kaynaktan harfi ayrılan kelimeler
let ayet = 0, kelimeSay = 0, yuzenSay = 0, duzSay = 0;
for (const [s, v, t] of ayetler(bizim)) {
    const l = esle(`${s}:${v}`, kaynak[s][v], t).satirlar, f = l.filter((x) => harfleri(x.kaynak) !== x.bizim);
    if (f.length) ayet++;
    kelimeSay += f.length;
    duzSay += f.filter((x) => x.islem.includes('koltuk-duz')).length;
    yuzenSay += l.reduce((n, x) => n + x.islem.filter((i) => i === 'yuzen-sayildi').length, 0);
}
// Kuralın tek tek ayetlerdeki etkisi, aynı kelimenin iki türlü yazıldığı yerler
const yuzenli = [], lein = [], yazilis = new Map(), yalin = (x) => toPlain(x.kaynak.replace(/\u0640?\u0654/g, 'ء'));
for (const s of Object.keys(kitap)) for (const v of Object.keys(kitap[s])) {
    const y = yuzen(kaynak[s][v]), once = countOf(kaynak[s][v], 'ا');
    if (y) yuzenli.push([once + y === kitap[s][v], once === kitap[s][v]]);
    for (const x of esle(`${s}:${v}`, kaynak[s][v], bizim[s][v]).satirlar) {
        if (/^[وف]?لئن$/.test(toPlain(x.kaynak))) lein.push(countOf(x.bizim, 'ا'));
        yazilis.set(yalin(x), (yazilis.get(yalin(x)) || new Set()).add(x.bizim));
    }
}
const ikiTurlu = satirlar.filter((r) => r.e.some((x) => yazilis.get(yalin(x)).size > 1)).length;
// Kitap ye'yi 19. ve 36. surelerde sayıyor: ئ harfini ye sayıyor mu, harfi olmayan yüzen hemzeyi sayıyor mu
const ye = { harf: [0, 0], yuzen: [0, 0] };
for (const [s, sayim] of Object.entries(kitapYe())) for (const [v, n] of Object.entries(sayim)) {
    const t = kaynak[s][v], duz = countOf(t, 'ي'); // ئ de içinde
    if (t.includes('ئ')) { ye.harf[1]++; if (n === duz) ye.harf[0]++; }
    if (yuzen(t)) { ye.yuzen[1]++; if (n === duz) ye.yuzen[0]++; }
}
if (ye.harf[0] !== ye.harf[1] || ye.yuzen[0] !== ye.yuzen[1]) throw new Error('kitabın ye sayımı kuralla tutmuyor');
// Çeker (küçük üst elif) de kalksaydı Kur'an'daki başka bir kelimeyle aynı yazılacak olanlar; sondaki ىٰ okunuşu değiştirmez
const cekersiz = new Map(), sonsuz = (w) => w.replace(/ى\u0670/g, 'ى');
for (const [, , t] of ayetler(harekeli())) for (const x of t.split(' ')) {
    const w = sonsuz(x.replace(/^(.)([\u064B-\u0650]*)\u0651/, '$1$2')), a = w.replace(/\u0670/g, ''); // kelime başındaki şedde önceki kelimedendir
    if (!cekersiz.has(a)) cekersiz.set(a, new Map());
    cekersiz.get(a).set(w, (cekersiz.get(a).get(w) || 0) + 1);
}
const karisan = [...cekersiz].filter(([, m]) => m.size > 1), karisanYer = karisan.reduce((n, [a, m]) => n + [...m].filter(([w]) => w !== a).reduce((q, [, k]) => q + k, 0), 0);
// Kaynakta küçük bir harfin, yazıda olmayan bir harfi gösterdiği kelimeler (zamirlerin uzatması dışında)
const eksikHarf = [...ayetler(kaynak)].reduce((n, [, , t]) => n + t.normalize('NFC').split(' ').filter((w) => /[\u06E5-\u06E8]/.test(w) && !/ه[\u064F\u0650][\u06E5\u06E6]\u0653?$/.test(w)).length, 0);
const kalan = T.ayet - T.kural, var48 = kalan - yalniz.length, tutan = yuzenli.filter((x) => x[0]).length, bozulan = yuzenli.filter((x) => x[1]).length, sayilan = lein.filter(Boolean).length;
const turToplam = TUR.reduce((n, [l]) => n + satirlar.filter((r) => turu(r, l)).length, 0);
const basili = Object.values(okuJson('src/assets/counts.json')).flatMap((g) => Object.values(g)).flatMap((h) => Object.values(h)).reduce((n, v) => n + Object.keys(v).filter((x) => x !== '0').length, 0);
const bin = (n) => n.toLocaleString('en-US');
// Sayı geçen her cümle parçası belgede aynen bulunmalı
const CUMLE = [[
    `13 surede ${T.ayet} ayet var. Bu mushafta **${T.ayet} ayetin hepsi`, `- ${T.oldugu} ayet (${yuzde(T.oldugu, 0)}) kaynak metinde`, `tutan ayet sayısı ${T.kural}'e (${yuzde(T.kural, 0)}) çıkıyor`, `- Kalan ${kalan} ayet tek tek`,
    `## Tek kural ayetlerin ${yuzde(T.kural, 0)}'ünü`, `Yüzen hemze ${yuzenli.length} ayette geçiyor. Kural bunların ${tutan}'inde sayıyı tutturuyor. ${bozulan}'unda ise`, `aşağıdaki ${kalan}'in içinde`, `## Kalan ${kalan} ayet dört türde`, `toplam ${turToplam} çıkıyor`,
    `Bu ayetlerin ${var48}'inde`, `${yalniz.length} ayette ise yalnız sayılar var`, `${var48} ayetin ${bugune.length}'u yalnız bugünkü yaygın yazıma`, `sayısını ${T.ayet} ayetin yalnız`,
    `ئ geçen ${ye.harf[1]} ayetin ${ye.harf[0]}'unda da`, `hemze geçen ${ye.yuzen[1]} ayetin ${ye.yuzen[0]}'sinde de`, `Böylece ${duzSay} kelimede ye ya da vav düz yazıldı. Basılı ${basili} sayımın`,
    `kalksaydı ${karisan.length} kelime, ${karisanYer} yerde`, `Kaynakta ${eksikHarf} kelimede küçük bir harf`, `kuralın ${yuzenli.length} ayetin ${tutan}'inde birden`,
    `13 surede ${lein.length} yerde geçiyor. Basılı sayı istediği için ${sayilan} yerde hemzesi sayılıyor (لىءن), ${lein.length - sayilan} yerde sayılmıyor (لين). ${kalan} ayetin ${ikiTurlu}'unda`,
    `${ayet} ayette ${kelimeSay} kelimenin harfleri farklı. ${duzSay} kelimede ye ya da vav düz yazıldı, yüzen ${yuzenSay} hemze`,
], [
    `alifs in ${bin(T.ayet)} verses, across 13 suras. In this mushaf **all ${bin(T.ayet)} verses`, `- ${bin(T.oldugu)} verses (${yuzde(T.oldugu, 1)}) already matched`, `counted as a letter, ${bin(T.kural)} verses (${yuzde(T.kural, 1)}) match`, `- The remaining ${kalan} verses`,
    `## One rule explains ${yuzde(T.kural, 1)} of the verses`, `A floating hamza occurs in ${yuzenli.length} verses. The rule makes ${tutan} of them match. In ${bozulan} others`, `among the ${kalan} below`, `## The remaining ${kalan} verses fall into four kinds`, `adds up to ${turToplam}`,
    `In ${var48} of these verses`, `In ${yalniz.length} verses there are only the numbers`, `${bugune.length} of the ${var48} verses rest on today's common spelling alone`, `of the ${bin(T.ayet)} verses`,
    `In all ${ye.harf[1]} verses there that contain ئ`, `In all ${ye.yuzen[1]} verses of the same suras`, `became plain in ${bin(duzSay)} words. None of the ${bin(basili)} printed counts`,
    `Without it ${karisan.length} words, in ${karisanYer} places`, `In ${eksikHarf} words of the source a small letter`, `fits ${tutan} of ${yuzenli.length} verses at once`,
    `occurs ${lein.length} times in these 13 suras. Its hamza is counted in ${sayilan} places (لىءن), because the printed number asks for it, and not in the other ${lein.length - sayilan} (لين). This is so in ${ikiTurlu} of the ${kalan} verses`,
    `${bin(kelimeSay)} words in ${bin(ayet)} verses have different letters. In ${bin(duzSay)} words the ya or the waw became plain, ${yuzenSay} floating hamzas`,
]];
if (process.argv.includes('--ozet')) console.log({ ayet, kelimeSay, yuzenSay, duzSay, ikiTurlu, ye, karisan: karisan.length, karisanYer, eksikHarf, lein: [lein.length, lein.filter(Boolean).length], yuzenli: yuzenli.length });

for (const [dosya, d, parcalar] of [['docs/MUSHAF.tr.md', 0, { sure: tabloSure, tur: tabloTur, hamd: tabloHamd }], ['docs/MUSHAF.md', 1, { sure: tabloSure, tur: tabloTur, hamd: tabloHamd }], ['docs/elif-81.tr.md', 0, { 81: tablo81 }], ['docs/alif-81.md', 1, { 81: tablo81 }]]) {
    const eski = fs.readFileSync(yol(dosya), 'utf8');
    let t = eski;
    for (const [ad, uret] of Object.entries(parcalar)) {
        const bas = `<!-- ${ad} -->\n`, son = `<!-- /${ad} -->`, i = t.indexOf(bas), j = t.indexOf(son);
        if (i < 0 || j < 0) throw new Error(`${dosya}: ${ad} tablosunun yeri yok`);
        t = `${t.slice(0, i + bas.length)}${uret(d)}\n${t.slice(j)}`;
    }
    if (parcalar.sure) for (const c of CUMLE[d]) if (!t.includes(c)) throw new Error(`${dosya}: şu cümle belgede yok ya da sayısı farklı:\n${c}`);
    if (process.argv.includes('--denetle')) {
        if (t !== eski) throw new Error(`${dosya} veriyle aynı değil, npm run belge çalıştırın`);
        continue;
    }
    fs.writeFileSync(yol(dosya), t);
    console.log('yazıldı', dosya);
}
