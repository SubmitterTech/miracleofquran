// docs/ içindeki elif tablolarını veriden üretir; tablo elle yazılmaz, sayı tutmazsa durur.
//   npm run belge               tabloları yazar
//   npm run belge -- --denetle yazmadan, belgenin veriyle aynı olduğunu denetler
import fs from 'node:fs';
import { countOf, toPlain, valueOf } from '../src/utils/letters.js';
import { SURE_ADLARI } from '../src/utils/sureler.js';
import { esle, harfleri } from './esle.mjs';
import { ayetler, harekeli, harekesiz, kaynakMetin, kitapElif, kitapYe, okuJson, yol } from './kaynak.mjs';
import { CEKIMLER, denetle, kendiHarfleri } from './koru.mjs';

const LRM = '\u200E'; // görünmez yön işareti: ardından gelen söz soldan sağa sürer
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
    'hemze-yazilmadi': ['hemzenin harfi yok, harekesi yerinde', 'the hamza has no letter, its vowel stays'],
    'hemze-ye': ['hemzenin yerinde düz ye var', 'a plain ya stands in place of the hamza'],
    'medli-elif': ['hemze ile elif tek harf', 'hamza and alif as one letter'],
    'elif-ve-ye': ['hemze elif ve ye ile yazılı', 'the hamza is written with an alif and a ya'],
    'ye-yerine-elif': ['hemze ye değil, elif olarak yazılı', 'the hamza is written as an alif, not as a ya'],
    'koltuk-yerine': ['hemze, onu taşıyan harfin yerine satırda', 'the hamza stands on the line in place of the letter that carried it'],
    'okunmayan-elif-eklendi': ['hemzenin yanında okunmayan bir elif', 'a silent alif next to the hamza'],
    'uzun-elif-yazildi': ['uzun elif harf olarak yazılı', 'long alif written as a letter'],
    'uzun-elif-kucuk': ['uzun elif küçük yazılı', 'long alif written small'],
};
// Elif sayısını değiştirmeyen genel yazım kuralları
const GENEL = ['yuzen-sayildi', 'koltuk-duz'];

// ---- Kanıt resimleri: künyeleri src/assets/evidence/evidence.json'da, yerleri kanitlar.tr.md ve evidence.md ----

const KANIT = okuJson('src/assets/evidence/evidence.json'), capa = (yer) => `r${yer.replace(':', '-')}`;
const dili = (d) => (d ? 'en' : 'tr'), ilkYil = (x) => Number(x.tarih?.en.match(/\d+/)[0] ?? 9999);
/** Nüsha, yaprak ve tarih; adı Corpus Coranicum'daki sayfasını açar */
const nusha = (x, d) => `[${x.kisa[dili(d)]}](${x.kaynak}) ${x.yaprak}${x.tarih ? `, ${x.tarih[dili(d)]}` : ''}`;
/** Kelimenin bu yazımla göründüğü nüsha resimleri: yan olanlar yalnız ek bilgidir, karsi olanlar karşılaştırma içindir */
const nushalari = (yer) => KANIT.filter((x) => x.kurum && !x.yan && !x.karsi && x.yer.includes(yer)), ayniKelime = (yer) => KANIT.filter((x) => x.kurum && !x.yan && x.ayrica?.includes(yer));
/** Nüshadaki kelime bizim harflerimizle mi yazılı; benzer olanlarda bir harf ayrıdır, resmin altında yazar */
const tam = (x, yer) => x.benzer !== true && !x.benzer?.includes(yer);
/** Ayetin iki kelimesi değiştiyse nüshanın hangisini gösterdiği */
const hangisi = (x, yer, l) => { const n = x.kelime[yer]; return l.length > 1 && n.length < l.length ? `${LRM}${n.map((i) => l.find((k) => k.no - 1 === i)?.bizim).filter(Boolean).join('، ')}: ` : ''; };
// Resmin yanına gereken sözler
const OKUYAN = {
    '3:49': [`${LRM}اسراءيل: Dânî’ye göre mushafların çoğunda bu elifle`, `${LRM}اسراءيل: with this alif in most codices according to ad-Dānī`],
};
const NOT = {
    '2:65': ['kaynak metnin harfleri zaten böyle: خسين; hemzesi harf değil, araya konan küçük bir işaret', 'the letters of the source text are already خسين; its hamza is a small sign in between, not a letter'],
    '7:204': ['basılı mushafta hemze ye’nin başında değil, uzayan kuyruğunun üstünde ([resim](kanitlar.tr.md#r7-204)); satıra indiren sayıdır', 'in the printed mushaf the hamza is not on the head of the ya but above its long tail ([picture](evidence.md#r7-204)); it is the number that brings it down to the line'],
    '32:10': ['hemzenin esresini ye taşır; kaynağın kendisi de bu iki kelimeyi 56:47’de أَئِذَا, 27:67 ile 37:36’da أَئِنَّا diye yazar', 'the ya carries the kasra of the hamza; the source itself writes these two words as أَئِذَا in 56:47 and as أَئِنَّا in 27:67 and 37:36'],
    '10:28': ['hemzeyi satıra koyan sayımdır', 'it is the count that puts the hamza on the line'],
    '13:41': ['okunmayan ikinci elif, kaynağın 27:21’deki لَأَا۟ذْبَحَنَّهُ yazımı gibi; bunu isteyen sayıdır', 'a silent second alif, as the source itself has in 27:21, لَأَا۟ذْبَحَنَّهُ; it is the number that asks for it'],
};
const sirala = (l) => [...l].sort((a, b) => a.split(':')[0] - b.split(':')[0] || a.split(':')[1] - b.split(':')[1]);

const olcum = {}, satirlar = [];
for (const s of Object.keys(kitap)) {
    const o = olcum[s] = { ayet: 0, oldugu: 0, kural: 0 };
    for (const v of Object.keys(kitap[s])) {
        const k = kitap[s][v], once = countOf(kaynak[s][v], 'ا'), kural = once + yuzen(kaynak[s][v]);
        if (countOf(bizim[s][v], 'ا') !== k) throw new Error(`${s}:${v} kitapla tutmuyor`);
        o.ayet++;
        if (once === k) o.oldugu++;
        if (kural === k) { o.kural++; continue; }
        const e = esle(`${s}:${v}`, kaynak[s][v], bizim[s][v]).satirlar.map((x) => ({ ...x, islem: x.islem.filter((i) => !GENEL.includes(i) && i !== 'bitisik') })).filter((x) => x.islem.length);
        const fark = e.reduce((t, x) => t + countOf(x.bizim, 'ا') - countOf(x.kaynak, 'ا') - yuzen(x.kaynak), 0);
        if (fark !== k - kural) throw new Error(`${s}:${v} fark açıklanmadı: ${fark} / ${k - kural}`);
        satirlar.push({ yer: `${s}:${v}`, sayfa: sayfa(s, Number(v)), k, fark, e });
    }
}
const topla = (a) => Object.values(olcum).reduce((t, o) => t + o[a], 0), T = { ayet: topla('ayet'), oldugu: topla('oldugu'), kural: topla('kural') };
const yuzde = (a, d) => (d ? `${(100 * a / T.ayet).toFixed(1)}%` : `%${(100 * a / T.ayet).toFixed(1).replace('.', ',')}`);

/** Neden bu kelime: nüshaları, okuyuşu, aynı kelimenin resmi; hiçbiri yoksa yalnız sayım */
const dayanak = (r, d) => {
    const belge = d ? 'evidence.md' : 'kanitlar.tr.md', bag = (yer, n) => `([${d ? (n > 1 ? 'pictures' : 'picture') : n > 1 ? 'resimler' : 'resim'}](${belge}#${capa(yer)}))`;
    const l = nushalari(r.yer).sort((a, b) => ilkYil(a) - ilkYil(b)), adlari = (q) => [...new Set(q.map((x) => `${hangisi(x, r.yer, r.e)}${nusha(x, d)}`))], ayri = adlari(l.filter((x) => !tam(x, r.yer)));
    const kendi = [...adlari(l.filter((x) => tam(x, r.yer))), OKUYAN[r.yer]?.[d], ayri.length && `${d ? 'one letter differs' : 'bir harfi ayrı'}: ${ayri.join('; ')}`].filter(Boolean);
    const ayni = sirala([...new Set(ayniKelime(r.yer).map((x) => x.yer[0]))]).map((y) => `[${y}](${belge}#${capa(y)})`).join(', ');
    return [kendi.length && `${kendi.join('; ')} ${bag(r.yer, l.length)}`, ayni && (d ? `the same word: ${ayni}` : `aynı kelime: ${ayni}`), NOT[r.yer]?.[d]].filter(Boolean).join('; ');
};
const tablo81 = (d) => [
    d ? '| Verse | Book: page, alifs | Source → ours | Alif | What it is | Support |' : '| Ayet | Kitap: sayfa, elif | Kaynak → bizim | Elif | Ne oldu | Dayanak |', '|---|---|---|---|---|---|',
    ...satirlar.map((r) => `| ${r.yer} | ${d ? 'p.' : 's.'} ${r.sayfa}: ${r.k} | ${r.e.map((x) => `${x.kaynak} → ${x.yazi}`).join('<br>')} | ${r.fark > 0 ? '+' : '−'}${Math.abs(r.fark)} | ${[...new Set(r.e.flatMap((x) => x.islem))].map((i) => ISLEM[i][d]).join('; ')} | ${dayanak(r, d)} |`),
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
    [['elif-ve-ye', 'ye-yerine-elif', 'koltuk-yerine', 'okunmayan-elif-eklendi'], ['Bir harfin üstündeki hemze de sayılıyor', 'A hamza sitting on a letter is counted too'], '29:10'],
    [['hemze-yazilmadi', 'medli-elif', 'hemze-ye'], ['Hemze sayılmıyor', 'The hamza is not counted'], '2:123'],
    [['uzun-elif-yazildi'], ['Uzun elif küçük işaretle değil, harf olarak yazılı', 'The long alif is written as a letter, not as a small sign'], '3:66'],
    [['uzun-elif-kucuk'], ['Uzun elif harf olarak yazılmıyor', 'The long alif is not written as a letter'], '13:38'],
];
const turu = (r, l) => r.e.some((x) => x.islem.some((i) => l.includes(i)));
const tabloTur = (d) => [
    d ? '| What happens | Verses | Example |' : '| Ne oluyor | Ayet | Örnek |', '|---|--:|---|',
    ...TUR.map(([l, ad, yer]) => {
        const x = satirlar.find((r) => r.yer === yer).e[0];
        return `| ${ad[d]} | ${satirlar.filter((r) => turu(r, l)).length} | ${yer}: ${x.kaynak} → ${x.yazi} |`;
    }),
].join('\n');

// ---- 81 ayetin kelime grupları: aynı kelime ya da çekimi, kaynağın kendi harfleriyle aranır ----

const GRUP = [
    ['لئن', 'eğer', 'if', /^[وف]?لين$/], ['شىء', 'şey', 'thing', /^(شىء|شيءا)$/], ['ءاية', 'âyet, kanıt', 'sign', /^[بل]?ءاي(ة|ت|ته|تنا)$/], ['يئس', 'ümit kesmek', 'to despair', /يءوس|يءس/],
    ['جاء', 'gelmek', 'to come', /^(جيت(كم|نا)|وجاءته)$/], ['سيئة', 'kötülük', 'evil', /سيية|سيءات/], ['خاطئ', 'hata eden', 'one who errs', /خا?طءين/], ['نبأ', 'haber vermek', 'to inform', /نبءون/],
    ['أتى', 'gelmek, vermek', 'to come, to give', /^(ناتى|ل?ءاتينا)$/], ['كتاب', 'kitap', 'book', /^(ال)?(كتب|كتاب)$/], ['سأل', 'sormak', 'to ask', /^(سيل|وسءل)$/], ['برىء', 'uzak', 'free of', /^(بريءون|برىء)$/],
    ['مءاب', 'dönülecek yer', 'return', /^مءاب$/], ['أفئدة', 'gönüller', 'hearts', /افءدة$/], ['أب', 'baba', 'father', /^(يابانا|ءاباءنا)$/],
].map(([ad, tr, en, r]) => {
    const l = satirlar.flatMap((x) => x.e.filter((k) => r.test(kendiHarfleri(k.kaynak.split(' ').at(-1)))).map((k) => [x.yer, k.yazi]));
    return { ad, anlam: [tr, en], yer: [...new Set(l.map(([y]) => y))], yazi: [...new Set(l.map(([, w]) => w))] };
}).sort((a, b) => b.yer.length - a.yer.length);
if (GRUP.some((g) => g.yer.length < 2)) throw new Error('tek ayetlik kelime grubu');
const grupta = new Set(GRUP.flatMap((g) => g.yer)).size;
const tabloGrup = (d) => [d ? '| Word | Written here | Verses |' : '| Kelime | Burada yazımı | Ayetler |', '|---|---|---|', ...GRUP.map((g) => `| ${g.ad}, “${g.anlam[d]}” | ${g.yazi.join('، ')} | ${g.yer.join(', ')} |`)].join('\n');

// ---- Bitişik yazılan sözler ----

// ما ve ön ekleri, ardından gelen fiil, لم ya da şahıs zamiriyle tek kelimedir. onek -> [yer, ilk örnek, ayeti]
const bitisikler = {};
let bitisen = 0;
for (const [s, v, t] of ayetler(bizim)) for (const x of esle(`${s}:${v}`, kaynak[s][v], t).satirlar) if (x.islem[0] === 'bitisik') {
    const on = toPlain(x.kaynak.split(' ')[0]), o = bitisikler[x.bizim.startsWith(on) ? on : x.bizim.match(/^(?:[وف]?(?:[بكل]?ما|مما|عما|فيما)|اف?ما)/)[0]] ??= { yer: 0, ornek: x.yazi, ayet: `${s}:${v}` };
    o.yer++; bitisen++;
}
const tabloMa = (d) => [
    d ? '| Beginning | Places | Example |' : '| Başı | Yer | Örnek |', '|---|--:|---|',
    ...Object.entries(bitisikler).sort((a, b) => b[1].yer - a[1].yer).map(([on, o]) => `| ${on} | ${d ? bin(o.yer) : o.yer} | ${o.ayet}: ${o.ornek} |`),
    `| **${d ? 'Total' : 'Toplam'}** | **${d ? bin(bitisen) : bitisen}** | |`,
].join('\n');

// ---- Aynı kelime, aynı yazım ----

const sayili = (yer) => { const [s, v] = yer.split(':'); return kitap[s]?.[v] !== undefined; }, sonSoz = (t) => t.split(' ').at(-1);
/** Sayının bir ayette gösterdiği yazım, elif sayımı olmayan ayetlerde: { yazi, sayan: ayetler, es: ayetler } */
const esler = (() => {
    const g = new Map(), ic = (w) => w.normalize('NFC').replace(/[\u0653\u06D6-\u06ED]/g, '').replace(/[\u064B-\u0652]+$/, '');
    for (const [s, v, t] of ayetler(bizim)) for (const x of esle(`${s}:${v}`, kaynak[s][v], t).satirlar) {
        const k = ic(sonSoz(x.kaynak)), o = g.get(k) ?? g.set(k, []).get(k);
        o.push({ yer: `${s}:${v}`, ayri: x.kaynak.split(' ').map(kendiHarfleri).join('') !== x.bizim, yazi: x.yazi });
    }
    const l = [...g.values()].map((o) => ({ sayan: o.filter((x) => sayili(x.yer)), es: o.filter((x) => !sayili(x.yer)) })).filter((o) => o.sayan.length && o.es.length && o.sayan.every((x) => x.ayri) && o.es.every((x) => x.ayri)).map((o) => ({ yazi: o.sayan[0].yazi, sayan: o.sayan.map((x) => x.yer), es: o.es.map((x) => x.yer) }));
    for (const [k, c] of Object.entries(CEKIMLER)) {
        const yer = k.split(' ')[0], es = c.map((x) => x.split(' ')[0]), o = l.find((x) => x.sayan.includes(yer)), [s, v] = yer.split(':');
        if (o) o.es.push(...es); else l.push({ yazi: esle(yer, kaynak[s][v], bizim[s][v]).satirlar.find((x) => x.bizim === k.split(' ')[1]).yazi, sayan: [yer], es });
    }
    return l.map((o) => ({ ...o, es: sirala(o.es) })).sort((a, b) => sirala([a.sayan[0], b.sayan[0]])[0] === a.sayan[0] ? -1 : 1);
})();
const tabloEs = (d) => [d ? '| Verse with the count | Spelling | The same word elsewhere |' : '| Sayının gösterdiği ayet | Yazımı | Aynı kelimenin öteki ayetleri |', '|---|---|---|', ...esler.map((o) => `| ${o.sayan.join(', ')} | ${o.yazi} | ${o.es.join(', ')} |`)].join('\n');

// ---- Okunuşun denetimi ----

const DENETIM = denetle(kaynak, bizim, okuJson('src/assets/counts.json'));
if (DENETIM.sorun.length) throw new Error(DENETIM.sorun.join('\n'));
const kelimeSayisi = [...ayetler(bizim)].reduce((n, [, , t]) => n + t.split(' ').length, 0);
const FARK = {
    'işareti yazılmayan hemze, harfi duruyor': ['Ye ya da vav üstündeki hemzenin işareti yok, harfi ve harekesi duruyor', 'A hamza above a ya or a waw loses its sign; the letter and its vowel stay'],
    'hemze satırda': ['Sayılan hemze satırda, harf olarak', 'A counted hamza stands on the line, as a letter'],
    'uzun elif harf': ['Uzun a, harf olarak elif', 'A long a written with the letter alif'],
    'uzun elif küçük': ['Uzun a, küçük elif', 'A long a written with the small alif'],
    'sayılmayan hemze, harekesi yerinde': ['Harfi yazılmayan hemze, harekesi yerinde', 'A hamza without a letter; its vowel stays in its place'],
    'sayılmayan hemze, harekesi elifte': ['Harfi yazılmayan hemze, harekesi önündeki uzun elifte', 'A hamza without a letter; its vowel stands on the long alif before it'],
    'hemze ile uzun a tek elif': ['Hemze ile uzun a, tek elif', 'A hamza and a long a, one alif'],
    'hemze elif, ye okunmuyor': ['Hemze elif, ardındaki ye okunmaz', 'The hamza is an alif, the ya after it is silent'],
    'ye önünde okunmayan elif': ['Hemzenin ye’si önünde okunmayan bir elif', 'A silent alif before the ya of the hamza'],
    'hemzeden sonra okunmayan elif': ['Hemzenin elifi yanında okunmayan bir elif', 'A silent alif beside the alif of the hamza'],
    'hemze ye değil, elif': ['Hemze ye değil, elif', 'The hamza is an alif, not a ya'],
    'hemze ye': ['Hemze ye olarak', 'The hamza is written as a ya'],
    'küçük ye, harf olarak': ['Kaynakta küçük harf olan ye, harf olarak', 'A ya that is a small letter in the source, written as a letter'],
    'sin ile': ['Sad değil, sin; kaynağın küçük harfi de sin der', 'Written with a Sin, not a Saad; the small letter of the source says Sin too'],
};
/** Kaynaktan farklı yazılıp aynı okunan kelimeler, yazım farkına göre */
const tabloOkunus = (d) => {
    const satir = Object.entries(DENETIM.farklar).filter(([ad]) => !ad.endsWith('yazılmamış')).sort((a, b) => b[1].length - a[1].length).map(([ad, l]) => { const [yer, x] = l[0]; return `| ${FARK[ad][d]} | ${d ? bin(l.length) : l.length} | ${yer} | ${x.kaynak} → ${x.yazi} |`; });
    return [d ? '| What differs in the spelling | Places | First verse | Source → ours |' : '| Yazımda ne farklı | Yer | İlk ayet | Kaynak → bizim |', '|---|--:|---|---|', ...satir].join('\n');
};

/** Bir harfin üstünde olup sayılan hemzenin yazılışı: aynı kelimeler bir satırda */
const tabloHemze = (d) => {
    const g = new Map(), sonu = (t) => t.split(' ').at(-1);
    for (const r of satirlar) for (const x of r.e) if (x.islem.some((i) => TUR[0][0].includes(i))) {
        const k = sonu(x.kaynak), bitisik_ = x.kaynak.includes(' '), y = bitisik_ ? x.yazi.replace(/^[وف]?[\u064B-\u0652]*[كب]?[\u064B-\u0652]*مَّ?ا/, '') : x.yazi, ad = toPlain(k).replace(/^و/, '').replace(/^ال/, '').replace(/^جئت.*/, 'جئت');
        const o = g.get(ad) ?? g.set(ad, { k, y, yer: [] }).get(ad);
        o.yer.push(r.yer);
    }
    return [d ? '| Source text | This mushaf | Verses |' : '| Kaynak metin | Bu mushaf | Ayetler |', '|---|---|---|', ...[...g.values()].sort((a, b) => b.yer.length - a.yer.length).map((o) => `| ${o.k} | ${o.y} | ${o.yer.join(', ')} |`)].join('\n');
};

// ---- Resimlerin sözü, künyesi ve yeri ----

const kunye = (x, d) => {
    const dil = dili(d);
    if (x.kurum) return `${[x.kurum[dil], x.no[dil], `${d ? 'folio' : 'yaprak'} ${x.yaprak}`, x.tarih?.[dil]].filter(Boolean).join(', ')}. ${x.tur === 'ceviri' ? (d ? 'Transcription: Corpus Coranicum' : 'Çevriyazı: Corpus Coranicum') : `${d ? 'Picture' : 'Görüntü'}: ${x.hak}`}`;
    if (x.eser) return x.eser[dil];
    if (x.tur === 'sayim') return d ? `*Quran: Visual Presentation of the Miracle*, 1982, letter counts verse by verse (Turkish edition, p. ${x.sayfa})` : `*Quran: Visual Presentation of the Miracle*, 1982, ayet ayet harf sayıları (Türkçe baskı, s. ${x.sayfa})`;
    return d ? `*Quran: Visual Presentation of the Miracle*, 1982, numbered word list (Turkish edition, p. ${x.sayfa})` : `*Quran: Visual Presentation of the Miracle*, 1982, numaralı kelime listesi (Türkçe baskı, s. ${x.sayfa})`;
};
/** Resmin sözü; site o yaprağın harf harf çevriyazısını yayımladıysa kelimenin oradaki yazılışı */
const sozu = (x, d) => {
    const c = x.tur === 'yazma' && !x.eksik && x.ceviriyazi && [...new Set(Object.values(x.ceviriyazi).flat())].join('، ');
    return `${x.soz[dili(d)]}${c ? (d ? ` Corpus Coranicum transcribes the letters as ${c}.` : ` Corpus Coranicum’un çevriyazısı: ${c}.`) : ''}`;
};
const yerAdi = (l, d) => l.join(d ? ' and ' : ' ve ');
const resim = (x, d) => `![${yerAdi(x.yer, d)}: ${kunye(x, d).replace(/\*/g, '')}](../src/assets/evidence/${x.dosya})\n\n${sozu(x, d)}<br><sub>${kunye(x, d)}.${x.kaynak ? ` [${d ? 'Source' : 'Kaynak'}](${x.kaynak})` : ''}</sub>`;
const yeri = (x) => x.karsi ?? x.yer[0], ilkYer = new Set(KANIT.map(yeri)), harekeliMetin = harekeli(); // karşılaştırma resmi, karşılaştırıldığı ayetin altındadır
/** Ayetin başka bir ayetin altında duran resimleri */
const baska = (yer) => KANIT.filter((x) => yeri(x) !== yer && x.yer.includes(yer));
/** Bir ayetin iki kelimesi iki ayrı bölümde duruyorsa ikincisinin yeri bölümün adını da taşır */
const konular = (yer) => [...new Set(KANIT.filter((x) => yeri(x) === yer).map((x) => x.konu))], yerCapa = (yer, konu) => (konular(yer).indexOf(konu) > 0 ? `${capa(yer)}-${konu}` : capa(yer));
/** Kanıt belgesinin bir bölümü: her ayetin başlığı ve bütün resimleri. baslik: ayet adları yazılsın mı */
const bolum = (konu, baslik = true) => (d) => {
    const l = KANIT.filter((x) => x.konu === konu);
    if (!l.length) throw new Error(`${konu} için resim yok`);
    return [...new Set(l.map(yeri))].map((yer) => {
        const g = l.filter((x) => yeri(x) === yer), yerler = [...new Set(g.filter((x) => !x.karsi).flatMap((x) => x.yer))].filter((y) => y === yer || !ilkYer.has(y));
        const kelimeler = [...new Set(yerler.flatMap((y) => { const [s, v] = y.split(':'), w = harekeliMetin[s][v].split(' '); return [...new Set(g.filter((x) => !x.karsi).flatMap((x) => x.kelime?.[y] ?? []))].sort((a, b) => a - b).map((n) => w[n]); }))];
        const oteki = konular(yer)[0] === konu ? konular(yer).slice(1).map((k) => { const [s, v] = yer.split(':'), n = KANIT.find((x) => x.konu === k && yeri(x) === yer).kelime[yer][0]; return `\n\n${d ? 'The other word of the verse' : 'Ayetin öteki kelimesi'}: [${harekeliMetin[s][v].split(' ')[n]}](#${yerCapa(yer, k)}).`; }).join('') : '';
        return `${yerler.map((y) => `<a id="${y === yer ? yerCapa(y, konu) : capa(y)}"></a>`).join('')}\n\n${baslik ? `### ${yerAdi(yerler, d)}, ${kelimeler.join('، ')}\n\n` : ''}${g.map((x) => resim(x, d)).join('\n\n')}${baska(yer).map((x) => `\n\n${d ? `Its manuscript is in the picture of [${yeri(x)}](#${capa(yeri(x))}).` : `Nüshası [${yeri(x)}](#${capa(yeri(x))}) resmindedir.`}`).join('')}${oteki}`;
    }).join('\n\n');
};
/** Resmin altına tek satır: MUSHAF belgelerinde ve README'de örnek olarak duranlar */
const tekResim = (dosya) => (d) => { const x = KANIT.find((k) => k.dosya === `${dosya}.jpg`), y = yerAdi(x.yer, d); return `![${y}](../src/assets/evidence/${x.dosya})\n\n*${y}. ${sozu(x, d)} ${kunye(x, d).replace(/\*/g, '')}.${x.kaynak ? ` [${d ? 'Source' : 'Kaynak'}](${x.kaynak})` : ''}*`; };
/** Kanıt zinciri: yazımı nüshaya dayanan kelimeler, nüshaları ve sayfaları. kanit: resimlerin durduğu belge, secilen: yalnız bu ayetler */
const zincir = (kanit, secilen) => (d) => {
    const l = KANIT.filter((x) => x.kurum && !x.yan && !x.karsi).sort((a, b) => ilkYil(a) - ilkYil(b)), sira = (y) => y.split(':').reduce((n, x) => n * 1000 + Number(x), 0);
    const satir = [...new Set(l.map((x) => x.yer[0]))].filter((y) => !secilen || secilen.includes(y)).sort((a, b) => sira(a) - sira(b)).map((yer) => {
        const x = l.filter((k) => k.yer[0] === yer), [s, v] = yer.split(':'), e = esle(yer, kaynak[s][v], bizim[s][v]).satirlar, w = [...new Set(x.flatMap((k) => k.kelime[yer]))].sort((a, b) => a - b).map((n) => e[n]);
        return `| [${[...new Set(x.flatMap((k) => k.yer.filter((y) => y === yer || tam(k, y))))].filter((y) => y === yer || !ilkYer.has(y)).join(', ')}](${kanit}#${capa(yer)}) | ${w.map((k) => k.kaynak).join('<br>')} | ${w.map((k) => k.yazi).join('<br>')} | ${[...new Set(x.map((k) => `${hangisi(k, yer, w)}${nusha(k, d)}${k.ceviriyazi && !k.eksik && tam(k, yer) ? ' ✓' : ''}`))].join('<br>')} |`;
    });
    if (secilen && satir.length !== secilen.length) throw new Error('zincirde olmayan ayet seçildi');
    return [d ? '| Verse | Source text | This mushaf | Manuscripts, folio, date |' : '| Ayet | Kaynak metin | Bu mushaf | Nüshalar, yaprak, tarih |', '|---|---|---|---|', ...satir].join('\n');
};
/** README'de ve MUSHAF belgesinde duran kısa zincir; tamamı kanıt belgesinin başındadır */
const SECILEN = ['2:31', '2:108', '3:49', '3:66', '3:87', '3:157', '6:38', '7:69', '7:95', '7:101', '7:196', '11:9', '12:101', '21:112', '23:112', '29:10', '30:58', '43:24'];
/** Kanıt klasörünün kendi listesi: dosya, ayet, nereden, kaynağı */
const liste = () => ['| File | Verse | From | Source |', '|---|---|---|---|', ...KANIT.map((x) => {
    if (!x.kaynak && !x.sayfa) throw new Error(`${x.dosya} kaynaksız`);
    return `| [${x.dosya}](${x.dosya}) | ${x.yer.join(', ')} | ${kunye(x, 1)} | ${x.kaynak ? `[page](${x.kaynak})` : ''} |`;
})].join('\n');
/** Belgelerdeki resim yolu docs/ içindendir; README projenin kökündedir */
const kokten = (f) => (d) => f(d).replaceAll('](../src/', '](src/');
// İki lam düzeltmesi: lamı kaynaktakinden ayrılan bütün ayetler, basılı lam sayıları, toplamlar
const lam = (() => {
    const sayimlar = okuJson('src/assets/counts.json'), n = (t, h = 'ل') => countOf(t, h), hepsi = [...ayetler(bizim)], yer = hepsi.filter(([s, v, t]) => n(t) !== n(kaynak[s][v])).map(([s, v]) => `${s}:${v}`);
    if (yer.join(' ') !== '11:70 30:21') throw new Error(`lamı değişen ayetler: ${yer}`);
    let basili = 0, kaynakta = 0;
    for (const g of Object.values(sayimlar)) for (const s in g) for (const [v, k] of Object.entries(g[s]['ل'] ?? {})) if (v !== '0') { basili++; if (n(kaynak[s][v]) === k) kaynakta++; if (n(bizim[s][v]) !== k) throw new Error(`${s}:${v} lam sayısı tutmuyor`); }
    const BESMELE = bizim[1][1], sure = (s, harfler) => [...harfler].reduce((t, h) => t + n(BESMELE, h) + Object.values(bizim[s]).reduce((a, x) => a + n(x, h), 0), 0);
    const kelimeler = hepsi.flatMap(([, , t]) => t.split(' ')), o = { basili, kaynakta, hud: sure(11, 'الر'), rum: sure(30, 'الم'), butun: hepsi.reduce((a, [, , t]) => a + n(t), 112 * n(BESMELE)), halaka: kelimeler.filter((w) => w === 'خلقكم').length, fema: hepsi.filter(([, , t]) => t.includes('فما')).length };
    // 30:21'in son sözü: "ان فى ذلك" sözünden sonra ve "ayet" kelimesinin ardındaki "kavim"in önünde hep lam vardır
    const say = (kural) => hepsi.reduce((a, [, , t]) => a + (t.match(kural) ?? []).length, 0);
    Object.assign(o, { zalik: say(/(?<!\S)ان فى ذلك ل/g), kavim: say(/(?<!\S)(?:ال|ل)?ءاي[تة] لقوم(?!\S)/g) });
    if (say(/(?<!\S)ان فى ذلك(?!\S)/g) !== o.zalik || say(/(?<!\S)(?:ال|ل)?ءاي[تة] قوم(?!\S)/g)) throw new Error('30:21\'in son sözü bir yerde lamsız geçiyor');
    for (const ad of ['hud', 'rum', 'butun', 'halaka', 'fema']) if (o[ad] % 19) throw new Error(`${ad} = ${o[ad]}, 19'un katı değil`);
    return o;
})();
const kaleler = [...ayetler(bizim)].reduce((n, [, , t]) => n + t.split(' ').filter((k) => /^[وف]?(ما|كما|مما)?قال$/.test(k)).length, 0);

const sayim = {};
for (const r of satirlar) for (const i of new Set(r.e.flatMap((x) => x.islem))) sayim[i] = (sayim[i] || 0) + 1;
// Kelimesi bir resimde görülen ayetler; en eski nüshası 900'den sonra yazılmış olanlar
const resimleri = (yer) => [...nushalari(yer).filter((x) => tam(x, yer)), ...ayniKelime(yer)];
/** Değişen kelimelerin hepsi ayetin kendi resimlerinde mi, yoksa biri aynı kelimenin başka bir ayetteki resminde mi */
const kendinde = (r) => { const n = new Set(nushalari(r.yer).filter((x) => tam(x, r.yer)).flatMap((x) => x.kelime[r.yer])); return r.e.every((x) => n.has(x.no - 1)); };
const kendi = satirlar.filter(kendinde), baskada = satirlar.filter((r) => !kendinde(r) && ayniKelime(r.yer).length), gorulen = [...kendi, ...baskada], gec = gorulen.filter((r) => { const l = resimleri(r.yer).filter((x) => x.tarih).map(ilkYil); return l.length && Math.min(...l) >= 900; });
if (process.argv.includes('--ozet')) console.log(T, 'kalan', T.ayet - T.kural, sayim, 'nüshada görülen', gorulen.length, 'kendi ayetinde', kendi.length, 'başka ayette', baskada.map((r) => r.yer).join(' '), 'görülmeyen', satirlar.filter((r) => !gorulen.includes(r)).map((r) => r.yer).join(' '), 'geç nüsha', gec.length, gec.map((r) => r.yer).join(' '), H, 'bitişik', bitisen);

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
const yuzenli = [], lein = [], yazilis = new Map(), yalin = (x) => toPlain(x.kaynak.split(' ').at(-1).replace(/\u0640?\u0654/g, 'ء')); // ma ile bitişik olanın ikinci kelimesi
for (const s of Object.keys(kitap)) for (const v of Object.keys(kitap[s])) {
    const y = yuzen(kaynak[s][v]), once = countOf(kaynak[s][v], 'ا');
    if (y) yuzenli.push([once + y === kitap[s][v], once === kitap[s][v]]);
    for (const x of esle(`${s}:${v}`, kaynak[s][v], bizim[s][v]).satirlar) {
        if (/^[وف]?لئن$/.test(toPlain(x.kaynak))) lein.push(countOf(x.bizim, 'ا'));
        yazilis.set(yalin(x), (yazilis.get(yalin(x)) || new Set()).add(x.islem[0] === 'bitisik' ? x.bizim.replace(/^(?:[وف]?(?:[بكل]?ما|مما|عما|فيما)|اف?ما)/, '') : x.bizim));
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
// Zamirin küçük vavı ya da ye'si kalkan kelimeler; okunmayan harfi şimdi uzun sesli gibi görünen kelimeler
const zamir = [...ayetler(kaynak)].reduce((n, [, , t]) => n + t.normalize('NFC').split(' ').filter((w) => /ه[\u064F\u0650][\u06E5\u06E6]\u0653?$/.test(w)).length, 0);
const halka = [...ayetler(kaynak)].filter(([s, v]) => bizim[s][v]).flatMap(([s, v, t]) => t.normalize('NFC').split(' ').filter((w) => /\u064E\u0651?ا\u06DF|\u0650\u0651?[ىي]\u06DF/.test(w)).map(() => `${s}:${v}`));
// Kaynakta küçük bir harfin, yazıda olmayan bir harfi gösterdiği kelimeler (zamirlerin uzatması dışında)
const eksikHarf = [...ayetler(kaynak)].reduce((n, [, , t]) => n + t.normalize('NFC').split(' ').filter((w) => /[\u06E5-\u06E8]/.test(w) && !/ه[\u064F\u0650][\u06E5\u06E6]\u0653?$/.test(w)).length, 0);
const kalan = T.ayet - T.kural, tutan = yuzenli.filter((x) => x[0]).length, bozulan = yuzenli.filter((x) => x[1]).length, sayilan = lein.filter(Boolean).length;
const turToplam = TUR.reduce((n, [l]) => n + satirlar.filter((r) => turu(r, l)).length, 0);
const basili = Object.values(okuJson('src/assets/counts.json')).flatMap((g) => Object.values(g)).flatMap((h) => Object.values(h)).reduce((n, v) => n + Object.keys(v).filter((x) => x !== '0').length, 0);
const bin = (n) => n.toLocaleString('en-US');
const sayi = (n) => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'][n] ?? bin(n);
/** Sayıya gelen "-inde" eki: 77'sinde, 69'unda */
const inde = (n) => `${n}'${n % 10 ? ['', 'inde', 'sinde', 'ünde', 'ünde', 'inde', 'sında', 'sinde', 'inde', 'unda'][n % 10] : ['', 'unda', 'sinde', 'unda', 'ında', 'sinde', 'ında', 'inde', 'inde', 'ında'][n / 10 % 10]}`;
const tekElif = DENETIM.farklar['hemze ile uzun a tek elif'].length, kucukHarf = eksikHarf - DENETIM.farklar['küçük ye, harf olarak'].length - 1; // 21:88'inki nun
const SAYISI = ['', 'biri', 'ikisi', 'üçü', 'dördü', 'beşi', 'altısı', 'yedisi', 'sekizi', 'dokuzu', 'onu'];
// Sayı geçen her cümle parçası belgede aynen bulunmalı
const CUMLE = [[
    `13 surede ${T.ayet} ayet var. Bu mushafta **${T.ayet} ayetin hepsi`, `- ${T.oldugu} ayet (${yuzde(T.oldugu, 0)}) kaynak metinde`, `tutan ayet sayısı ${T.kural}'e (${yuzde(T.kural, 0)}) çıkıyor`, `- Kalan ${kalan} ayet tek tek`, `Bu ${kalan} ayetin ${inde(gorulen.length)} kelimeyi eski bir nüshada bu harflerle gösterebiliyoruz: ${inde(kendi.length)} ayetin kendisinde, ${inde(baskada.length)} aynı kelimenin geçtiği başka bir ayette`, `Yalnız hemze ile uzun a'nın tek elif olduğu ${tekElif} kelimede`, `${zamir} yerde zamirin küçük vavı ya da ye'si de kalktı`, `${halka.length} yerde ise altındaki harf`, [...new Set(halka)].join(', '), `Kalan ${kucukHarf} kelimede küçük harf yalnız uzunluk gösterir`,
    `## Tek kural ayetlerin ${yuzde(T.kural, 0)}'ünü`, `Yüzen hemze ${yuzenli.length} ayette geçiyor. Kural bunların ${tutan}'inde sayıyı tutturuyor. ${bozulan}'unda ise`, `aşağıdaki ${kalan}'in içinde`, `## Kalan ${kalan} ayet dört türde`, `toplam ${turToplam} çıkıyor`,
    `${gorulen.length} ayette kelimenin bu yazımını`, `${gec.length} ayette gösterebildiğimiz en eski tarihli nüsha 900–1001`, `${kalan} ayetin ${grupta}'si şu grupların`,
    `${kelimeSayisi} kelimenin ${kelimeSayisi - DENETIM.elle.length} tanesi bu denetimden geçiyor. Kalan ${SAYISI[DENETIM.elle.length]} elle yazıldı`,
    `ئ geçen ${ye.harf[1]} ayetin ${ye.harf[0]}'unda da`, `hemze geçen ${ye.yuzen[1]} ayetin ${ye.yuzen[0]}'sinde de`, `Böylece ${duzSay} kelimede ye ya da vav düz yazıldı. Basılı ${basili} sayımın`,
    `kalksaydı ${karisan.length} kelime, ${karisanYer} yerde`, `Kaynakta ${eksikHarf} kelimede küçük bir harf`, `kuralın ${yuzenli.length} ayetin ${tutan}'inde birden`,
    `13 surede ${lein.length} yerde geçiyor. Basılı sayı istediği için ${sayilan} yerde hemzesi sayılıyor (لاين), ${lein.length - sayilan} yerde sayılmıyor (لين). ${kalan} ayetin ${ikiTurlu}'`,
    `saydığı ${lam.basili} ayetin lamını da sayar. Bu sayıların ${lam.kaynakta}'si`, `${lam.hud} = 19 x ${lam.hud / 19}`, `${lam.rum} = 19 x ${lam.rum / 19}`, `${lam.butun} = 19 x ${lam.butun / 19}`, `bütün metinde ${lam.halaka} yerde geçer`, `Kur'an'da ${lam.zalik} yerde geçer, ardından hep lam gelir`, `لقوم da ${lam.kavim} yerin hepsinde lamlıdır`, `${lam.fema} = 19 x ${lam.fema / 19} ayette geçer`,
    `**${bitisen} yerde** tek kelime`, `"Kale" böylece ${kaleler} yerde elifle yazılıdır`,
    `${ayet} ayette ${kelimeSay} kelimenin harfleri farklı;`, `${duzSay} kelimede ye ya da vav düz yazıldı, yüzen ${yuzenSay} hemze`,
], [
    `alifs in ${bin(T.ayet)} verses, across 13 suras. In this mushaf **all ${bin(T.ayet)} verses`, `- ${bin(T.oldugu)} verses (${yuzde(T.oldugu, 1)}) already matched`, `counted as a letter, ${bin(T.kural)} verses (${yuzde(T.kural, 1)}) match`, `- The remaining ${kalan} verses`, `In ${gorulen.length} of these ${kalan} verses we can show the word with these letters in an old manuscript: in ${kendi.length} of them in the verse itself, in ${baskada.length} in another verse with the same word`, `Only in the ${tekElif} words where a hamza and a long a become one alif`, `in ${bin(zamir)} places the small waw or ya of a pronoun`, `In ${halka.length} places, however, the letter under it`, [...new Set(halka)].join(', '), `In the other ${kucukHarf} words the small letter only marks length`,
    `## One rule explains ${yuzde(T.kural, 1)} of the verses`, `A floating hamza occurs in ${yuzenli.length} verses. The rule makes ${tutan} of them match. In ${bozulan} others`, `among the ${kalan} below`, `## The remaining ${kalan} verses fall into four kinds`, `adds up to ${turToplam}`,
    `In ${gorulen.length} verses we have seen the word`, `In ${gec.length} verses the oldest dated manuscript we can show is from 900–1001`, `${grupta} of the ${kalan} verses belong to one of these groups`,
    `${bin(kelimeSayisi - DENETIM.elle.length)} of the ${bin(kelimeSayisi)} words pass this check. The other ${sayi(DENETIM.elle.length)} were typed by hand`,
    `In all ${ye.harf[1]} verses there that contain ئ`, `In all ${ye.yuzen[1]} verses of the same suras`, `became plain in ${bin(duzSay)} words. None of the ${bin(basili)} printed counts`,
    `Without it ${karisan.length} words, in ${karisanYer} places`, `In ${eksikHarf} words of the source a small letter`, `fits ${tutan} of ${yuzenli.length} verses at once`,
    `occurs ${lein.length} times in these 13 suras. Its hamza is counted in ${sayilan} places (لاين), because the printed number asks for it, and not in the other ${lein.length - sayilan} (لين). This is so in ${ikiTurlu} of the ${kalan} verses`,
    `In the ${bin(lam.basili)} verses where the book counts the alifs it counts the lams as well. ${bin(lam.kaynakta)} of these numbers`, `${lam.hud} = 19 x ${lam.hud / 19}`, `${lam.rum} = 19 x ${lam.rum / 19}`, `${lam.butun} = 19 x ${lam.butun / 19}`, `in ${lam.halaka} places in the whole text`, `occurs in ${lam.zalik} places in the Quran, and a lam always follows`, `has its lam in all ${lam.kavim} places`, `in ${lam.fema} = 19 x ${lam.fema / 19} verses`,
    `one word in **${bin(bitisen)} places**`, `"Qāla" is then written with an alif in ${kaleler} places`,
    `${bin(kelimeSay)} words in ${bin(ayet)} verses have different letters;`, `In ${bin(duzSay)} words the ya or the waw became plain, ${yuzenSay} floating hamzas`,
]];
if (process.argv.includes('--ozet')) console.log({ ayet, kelimeSay, yuzenSay, duzSay, ikiTurlu, ye, karisan: karisan.length, karisanYer, eksikHarf, lein: [lein.length, lein.filter(Boolean).length], yuzenli: yuzenli.length });

/**
 * Arapça kelimenin ardından sayı ya da ok gelirse yanlarındakilerle yer değiştirirler: "A → B" ekranda "B → A" görünür.
 * Kelimenin sonuna konan görünmez işaret (LRM) sırayı yazıldığı gibi tutar.
 */
const sirali = (t) => t.replaceAll(LRM, '').split('\n').map((s) => s
    .replace(/([\u0600-\u06FF](?:[\u0600-\u06FF ]*[\u0600-\u06FF])?)(?=[^\p{L}|<\n]*[\d→])/gu, `$1${LRM}`)
    .replace(/([\u0621-\u06DF])(?=[.,;:]\*{0,2} [\u0600-\u06FF])/g, `$1${LRM}`)
    // Arapça bir kelimeyle başlayan satırı GitHub sağdan sola dizer; baştaki işaret satırı soldan başlatır. Tablo satırlarının yönü bellidir
    .replace(/^((?:[-*] |\d+\. |#+ )?\*{0,2})(?=[^\p{L}|<]*[\u0621-\u06DF])/u, (a) => (a.startsWith('#') || /[A-Za-z]/.test(s) ? `${a}${LRM}` : a))).join('\n');
const ANA = (kanit) => ({ zincir: zincir(kanit, SECILEN), sure: tabloSure, tur: tabloTur, hemze: tabloHemze, grup: tabloGrup, es: tabloEs, okunus: tabloOkunus, hamd: tabloHamd, ma: tabloMa, ...Object.fromEntries([['r29-10', '29-10-ma-vi-165'], ['r3-66', '3-66-arabe-5122'], ['r29-61', '29-61-e-20'], ['r41-49', '41-49-is-1615'], ['r7-196', '7-196-we-ii-1913'], ['r21-112', '21-112-arabe-6140g'], ['r23-112', '23-112-arabe-6140g'], ['r11-70', '11-70-sayim'], ['r30-21', '30-21-sayim']].map(([ad, dosya]) => [ad, tekResim(dosya)])) });
// Kanıt belgesinin bölümleri: işaretin adı, resimlerin konusu
const BOLUM = Object.fromEntries([['r21-112', 'kul', false], ['r23-112', 'kale', false], ['r43-24', 'zuhruf', false], ['hemze-elif', 'hemze-elif'], ['uzun-elif', 'uzun-elif'], ['kucuk-ye', 'kucuk-ye'], ['hemzesiz', 'hemzesiz'], ['elifsiz', 'elifsiz'], ['cekim', 'cekim'], ['sin', 'sin'], ['nun', 'nun'], ['lam', 'lam']].map(([ad, konu, baslik]) => [ad, bolum(konu, baslik)]));
if (new Set(KANIT.map((x) => x.konu)).size !== Object.keys(BOLUM).length) throw new Error('belgede bölümü olmayan resim var');
for (const [dosya, d, parcalar] of [['docs/MUSHAF.tr.md', 0, ANA('kanitlar.tr.md')], ['docs/MUSHAF.md', 1, ANA('evidence.md')], ['docs/elif-81.tr.md', 0, { 81: tablo81 }], ['docs/alif-81.md', 1, { 81: tablo81 }], ['docs/kanitlar.tr.md', 0, { zincir: zincir(''), ...BOLUM }], ['docs/evidence.md', 1, { zincir: zincir(''), ...BOLUM }], ['README.md', 1, { zincir: zincir('docs/evidence.md', SECILEN), 'r29-10': kokten(tekResim('29-10-ma-vi-165')), 'r21-112': kokten(tekResim('21-112-arabe-6140g')), 'r23-112': kokten(tekResim('23-112-arabe-6140g')) }], ['src/assets/evidence/README.md', 1, { liste }], ['docs/STEPS-v2.md', 1, {}], ['mushaf/README.md', 1, {}]]) {
    const eski = fs.readFileSync(yol(dosya), 'utf8');
    let t = eski;
    for (const [ad, uret] of Object.entries(parcalar)) {
        const bas = `<!-- ${ad} -->\n`, son = `<!-- /${ad} -->`, i = t.indexOf(bas), j = t.indexOf(son);
        if (i < 0 || j < 0) throw new Error(`${dosya}: ${ad} tablosunun yeri yok`);
        t = `${t.slice(0, i + bas.length)}${uret(d)}\n${t.slice(j)}`;
    }
    t = sirali(t);
    const yalin_ = t.replaceAll(LRM, '');
    for (const c of parcalar.sure ? CUMLE[d] : dosya === 'README.md' ? [`Of the ${kalan} verses that had to be settled one by one, ${gorulen.length} can be shown`, `in ${sayi(sayilan)} verses the printed number asks for it`] : []) if (!yalin_.includes(c)) throw new Error(`${dosya}: şu cümle belgede yok ya da sayısı farklı:\n${c}`);
    if (process.argv.includes('--denetle')) {
        if (t !== eski) throw new Error(`${dosya} veriyle aynı değil, npm run belge çalıştırın`);
        continue;
    }
    fs.writeFileSync(yol(dosya), t);
    console.log('yazıldı', dosya);
}
