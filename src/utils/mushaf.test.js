import { execFileSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import harekeli from '../assets/quranwithdiacritics.json';
import harekesiz from '../assets/quran.json';
import counts from '../assets/counts.json';
import { countOf, toPlain, valueOf } from './letters';
import { esle } from '../../scripts/esle.mjs';
import { denetle } from '../../scripts/koru.mjs';
import { okunusAyni } from '../../scripts/okunus.mjs';

const yol = (...p) => path.join(process.cwd(), ...p);
const oku = (ad) => fs.readFileSync(yol('mushaf', ad), 'utf8');
const duz = (m) => Object.keys(m).map(Number).sort((a, b) => a - b)
    .flatMap((s) => Object.keys(m[s]).map(Number).sort((a, b) => a - b).map((v) => `${s}|${v}|${m[s][v]}`));

const kaynak = {};
let sure = 0;
for (const m of fs.readFileSync(yol('src', 'assets', 'quran-uthmani.xml'), 'utf8').matchAll(/<sura index="(\d+)"|<aya index="(\d+)" text="([^"]*)"/g)) if (m[1]) { sure = m[1]; kaynak[sure] = {}; } else kaynak[sure][m[2]] = m[3];

test('Tanzil dosyası yayınlandığı gibi durur; 9:128 ve 9:129 ayet değildir, mushafta yoktur', () => {
    const xml = fs.readFileSync(yol('src', 'assets', 'quran-uthmani.xml'));
    expect(crypto.createHash('sha256').update(xml).digest('hex')).toBe('44d5b8e272680ed29444fae1f3387a6ccaebc490c35d43147cf98b94a788059a'); // Uthmani, sürüm 1.1; telif bloğuyla
    expect(Object.keys(kaynak[9]).slice(-2)).toEqual(['128', '129']);
    [harekesiz, harekeli].forEach((m) => {
        const fazla = Object.keys(kaynak).flatMap((s) => Object.keys(kaynak[s]).filter((v) => !m[s][v]).map((v) => `${s}:${v}`));
        expect(fazla).toEqual(['9:128', '9:129']);
    });
});

test('mushaf tamdır: 114 sure, 6234 ayet, boşluklar düzgün', () => {
    [harekesiz, harekeli].forEach((m) => {
        const l = duz(m);
        expect(Object.keys(m)).toHaveLength(114);
        expect(l).toHaveLength(6234);
        expect(l.filter((x) => /\|\s|\s$| {2}|\|$/.test(x))).toEqual([]);
    });
});

test('okunuş hiçbir kelimede değişmez, harf boşuna değişmez, aynı kelime aynı yazılır', () => {
    const { sorun, elle } = denetle(kaynak, harekesiz, counts);
    expect(sorun).toEqual([]);
    // denetimin dışındaki beş kelime elle yazıldı
    expect(elle).toEqual(['11:70 فمارءا فَمَارَءَا', '21:112 قل قُل', '21:112 رب رَّبِّ', '30:21 خلقكم خَلَقَكُم', '68:1 نون نُون'].map((x) => x.normalize('NFC')));
});

test('okunuş denetçisi harekesi eksilen ya da kayan kelimeyi geçirmez', () => {
    [['لَيَـُٔوسٌ', 'لَيَـُوسٌ'], ['يُؤْمِنُونَ', 'يُوْمِنُونَ'], ['شَىْءٍ', 'شَيْـٍ'], ['بَرِىٓءٌ', 'بَرِيـٌ'], ['دُعَآءُ', 'دُعَٰاُ'], ['وَلَئِن', 'وَلَاِين'], ['جِئْتُكُم', 'جِايْتُكُم'], ['سُئِلَ', 'سُايِلَ'], ['قُرِئَ', 'قُرِءَ'], ['نَأْتِى', 'نَاْاتِى'], ['وَلِـِّۧىَ', 'وَلِيِّىَ']]
        .forEach(([k, b]) => expect([k, b, !!okunusAyni(k, b.normalize('NFC'))]).toEqual([k, b, true]));
    [
        // 26 Aralık 2026'da mushafa giren hatalar
        ['لَيَـُٔوسٌ', 'لَيُوسٌ'], ['يُؤْمِنُونَ', 'يُومِنُونَ'], ['أَنۢبِـُٔونِى', 'اَنبُونِى'], ['شَىْءٍ', 'شَىٍ'], ['بَرِىٓءٌ', 'بَرِىٌ'], ['دُعَآءُ', 'دُعَا'], ['دُعَآءُ', 'دُعَاُ'], ['وَجَآءَتْهُ', 'وَجَاتْهُ'], ['وَلِـِّۧىَ', 'وَلِىَّ'],
        // uzayan ya da kısalan ses
        ['سُئِلَ', 'سُاِيلَ'], ['قُرِئَ', 'قُرِىءَ'], ['نَأْتِى', 'نَاءْتِى'], ['شَىْءٍ', 'شَىٍْ'], ['جَآءَ', 'جَاَ'], ['سُوٓءَ', 'سُوَ'], ['قُرُوٓءٍ', 'قُرُوٍ'], ['كَفَرُوا۟', 'كَفَرُوٰ'], ['ثَمُودَا۟', 'ثَمُودَٰ'], ['كِتَٰبًا', 'كِتَٰبًٰ'], ['مِا۟ئَةَ', 'مِٰيَةَ'],
        // başka bir harf, başka bir hareke, fazladan bir işaret
        ['ءَامَنُوا۟', 'يَامَنُوا'], ['ٱلْقُرْءَانُ', 'الْقُرْيَانُ'], ['لَهُۥ', 'لَـُ'], ['بِهِۦ', 'بِـِ'], ['دَاوُۥدَ', 'دَاـُدَ'], ['يُحْـِۧىَ', 'يُحْـِىَ'], ['كَفَرُوا۟', 'كَفِرُوا'], ['ٱلْحَمْدُ', 'الْحَمَدُ'], ['ٱلصَّلَوٰةَ', 'الصَّلَواةَ'], ['هَدَىٰهُمْ', 'هَدَىاهُمْ'], ['أُو۟لَٰٓئِكَ', 'اُولَٰاِيكَ'], ['دُعَآءُ', 'دُعَٰاَ'], ['لَهُۥ', 'لَهُۥ'], ['شَىْءٍ', 'شَىْءٍۛ'], ['مُوسَىٰ', 'مُوسَيٰ'],
    ].forEach(([k, b]) => expect([k, b, okunusAyni(k, b.normalize('NFC'))]).toEqual([k, b, null]));
});

test('kapı, dayanaksız değişen harfi ve iki türlü yazılan kelimeyi geri çevirir', () => {
    const boz = (yer, eski, yeni) => { const [s, v] = yer.split(':'), m = JSON.parse(JSON.stringify(harekesiz)), w = m[s][v].split(' '); expect(w).toContain(eski); m[s][v] = w.map((x) => (x === eski ? yeni : x)).join(' '); return denetle(kaynak, m, counts).sorun; };
    // sayım 3:121'de مقاعد der; 72:9 başka türlü yazılamaz
    expect(boz('72:9', 'مقاعد', 'مقعد').join()).toContain('72:9 مقعد');
    // "yeûs" ailesi: 11:9'un yazımı 17:83 ve 41:49'da da kalır
    expect(boz('17:83', 'يوسا', 'يءوسا').join()).toContain('17:83 يوسا');
    expect(boz('41:49', 'فيوس', 'فيءوس').join()).toContain('41:49 فيوس');
    // ön eki, hâl eki ya da çekimi başka olan yerler listede olmasa da görülür
    [['46:26', 'وافدة', 'وافءدة'], ['104:7', 'الافدة', 'الافءدة'], ['69:37', 'الخطون', 'الخطءون'], ['78:39', 'مابا', 'مءابا'], ['6:143', 'نبونى', 'نبءونى'], ['41:38', 'يسمون', 'يسءمون'], ['27:47', 'طايركم', 'طيركم']]
        .forEach(([yer, w, kaynakla]) => expect(boz(yer, w, kaynakla).filter((x) => x.includes('aynı kelimenin çekimi, yazımı ayrı')).map((x) => x.split(':').slice(0, 2).join(':'))).toEqual([`${yer} ${kaynakla}`]));
    // üç yerde kaynağın harfleri durur; onlar da rastgele değişemez
    expect(boz('33:14', 'سيلوا', 'سايلوا').join()).toContain('33:14 سايلوا');
    // sayımı olmayan bir yerde gerekçesiz elif, sayımı olan bir yerde sayımın istemediği ye
    expect(boz('4:1', 'رجالا', 'رجلا').join()).toContain('4:1 رجلا');
    expect(boz('2:2', 'الكتب', 'الكتاب').join()).not.toBe('');
    // sayımda birbirini götüren iki değişiklik
    expect(boz('2:13', 'ولكن', 'ولاكن').join()).not.toBe('');
});

test('indirilen dosyalar mushafla aynı metni taşır', () => {
    [['plain', harekesiz], ['diacritics', harekeli]].forEach(([ad, m]) => {
        const l = duz(m);
        expect(JSON.parse(oku(`quran-${ad}.json`))).toEqual(m);
        expect(oku(`quran-${ad}.txt`).trimEnd().split('\n')).toEqual(l);
        expect(oku(`quran-${ad}.csv`).trimEnd().split('\n').slice(1).map((x) => x.replace(/^(\d+),(\d+),/, '$1|$2|'))).toEqual(l);
        const xml = [];
        let s = 0;
        for (const x of oku(`quran-${ad}.xml`).matchAll(/<sura index="(\d+)"|<aya index="(\d+)" text="([^"]*)"/g)) if (x[1]) s = x[1]; else xml.push(`${s}|${x[2]}|${x[3]}`);
        expect(xml).toEqual(l);
    });
});

test('özetler dosyalarla tutar', () => {
    const satir = oku('SHA256SUMS').trim().split('\n').map((x) => x.split('  '));
    expect(satir.map(([, ad]) => ad)).toEqual(fs.readdirSync(yol('mushaf')).filter((f) => !['README.md', 'SHA256SUMS'].includes(f) && !f.startsWith('.')).sort());
    satir.forEach(([ozet, ad]) => expect(crypto.createHash('sha256').update(fs.readFileSync(yol('mushaf', ad))).digest('hex')).toBe(ozet));
});

test('kitap ئ harfini ye sayar, altında harf olmayan yüzen hemzeyi saymaz', () => {
    const harf = [], yuzen = [];
    Object.values(counts).forEach((grup) => Object.entries(grup).forEach(([s, harfler]) => Object.entries(harfler).forEach(([h, ayetler]) => {
        if (h !== 'ي' && h !== 'ى') return;
        Object.entries(ayetler).forEach(([v, sayi]) => {
            if (v === '0') return;
            const t = kaynak[s][v], tutuyor = countOf(t, 'ي') === sayi; // countOf ئ harfini de ye sayar
            if (t.includes('ئ')) harf.push(tutuyor);
            if (t.includes('\u0654')) yuzen.push(tutuyor);
        });
    })));
    expect(harf).toEqual(Array(9).fill(true));
    expect(yuzen).toEqual(Array(12).fill(true));
});

test('sadeleşen yazımda farklı okunan iki kelime birbirine karışmaz', () => {
    // okuyuşu değiştirmeyen işaretler ve önceki kelimeden gelen baş şeddesi sayılmaz
    const ses = (w) => w.normalize('NFD').replace(/[\u06D6-\u06ED\u0640\u0653]/g, '').normalize('NFC').replace(/^(.)([\u064B-\u0650]*)\u0651/, '$1$2').replace(/ٱ/g, 'ا');
    const TEK_TEK = ['elle', 'okunus', 'bitisik', 'sin-ile', 'hemze-ye', 'elif-ve-ye', 'ye-yerine-elif', 'koltuk-yerine', 'okunmayan-elif-eklendi', 'kucuk-ye-harf', 'uzun-elif-yazildi', 'uzun-elif-kucuk']; // tek tek seçilen yazımlar
    const okunus = new Map();
    Object.entries(harekesiz).forEach(([s, ayetler]) => Object.entries(ayetler).forEach(([v, t]) => {
        const { satirlar, takilan } = esle(`${s}:${v}`, kaynak[s][v], t);
        expect(takilan).toEqual([]);
        expect(satirlar.map((x) => x.yazi).join(' ')).toBe(harekeli[s][v]);
        satirlar.filter((x) => !x.islem.some((i) => TEK_TEK.includes(i))).forEach((x) => {
            const yazi = x.yazi.replace(/^(.)([\u064B-\u0650]*)\u0651/, '$1$2');
            okunus.set(yazi, (okunus.get(yazi) || new Set()).add(ses(x.kaynak)));
        });
    }));
    expect(okunus.size).toBeGreaterThan(15000);
    expect([...okunus].filter(([, l]) => l.size > 1).map(([w, l]) => [w, ...l])).toEqual([]);
});

test('elhamdülillah geçen 23 ayetin harf sayısı da ebced değeri de 19’un katıdır', () => {
    const l = duz(harekesiz).map((x) => x.split('|')[2]).filter((t) => /(^| )و?الحمد لله( |$)/.test(t));
    expect(l).toHaveLength(23);
    expect(l.reduce((n, t) => n + t.replace(/ /g, '').length, 0)).toBe(19 * 78);
    expect(l.reduce((n, t) => n + valueOf(t), 0)).toBe(19 * 5251);
});

test('“Kul” (de ki) ile “Kalu” (dediler) eşit sayıda geçer; “Kale” 43:24 dışında hep elifle yazılır', () => {
    const kelimeler = (m) => duz(m).flatMap((x) => { const [s, v, t] = x.split('|'); return t.split(' ').map((k) => [`${s}:${v}`, k]); });
    expect(kelimeler(harekeli).filter(([, k]) => /^(وَ|فَ)?قُل[ْ]?ِ?$/.test(k))).toHaveLength(332);
    // ما ile bitişik yazılan "dediler" de sayılır: ماقالوا، مماقالوا
    expect(kelimeler(harekesiz).filter(([, k]) => /^([وفل]?|[وف]?[بكل]?ما|[وف]?(مما|عما|فيما))قالوا$/.test(k))).toHaveLength(332);
    expect(kelimeler(harekeli).filter(([, k]) => /^(وَ|فَ)?قَٰلَ$/.test(k))).toEqual([['43:24', 'قَٰلَ']]);
    expect(kelimeler(harekesiz).filter(([, k]) => /^([وف]?|[وف]?[بكل]?ما|[وف]?(مما|عما|فيما))قال$/.test(k))).toHaveLength(526);
});

test('kelimeler yazıldıkları gibi sayılınca basılı kelime sayıları çıkar', () => {
    const say = (s, bas, son) => Object.keys(harekesiz[s]).filter((v) => v >= bas && v <= son).reduce((n, v) => n + harekesiz[s][v].split(' ').length, 0);
    // ilk, ikinci, üçüncü ve son vahiy; 27. surenin iki Besmelesi arası
    expect([say(96, 1, 5), say(68, 1, 9), say(73, 1, 10), say(110, 1, 3), say(27, 1, 29)]).toEqual([19, 38, 57, 19, 19 * 18]);
});

test('ما fiille, لم ile ve şahıs zamiriyle her yerde bitişiktir; ayrı kaldığı yerde ardından isim ya da edat gelir', () => {
    const liste = oku('joined-words.csv').trimEnd().split('\n').slice(1).map((x) => x.split(','));
    expect(liste).toHaveLength(1861);
    liste.forEach(([s, v, no, eski, bizim, sesli]) => {
        expect([s, v, harekesiz[s][v].split(' ')[no - 1], harekeli[s][v].split(' ')[no - 1]]).toEqual([s, v, bizim, sesli]);
        expect(eski.split(' ')).toHaveLength(2);
    });
    // harekeli metinde aranır: لَمَّا (olunca) başka bir kelimedir. ONCEKI: ما kendinden önceki söze ait
    const MA = /^(وَ|فَ|اَفَ)?(مَّ?ا|بِمَا|كَمَا|لِّ?مَا|لَمَا|مِّ?مَّا|عَمَّا|فِيمَا)$/, ONCEKI = /^(اَيْنَ|وَ?حَيْثُ|[وف]?َ?اِذَا|اَءِذَا|كُلَّ|اَيًّا|وَاِن)$/, ayri = {};
    duz(harekeli).forEach((x) => { const [s, v, t] = x.normalize('NFC').split('|'), w = t.split(' '); w.forEach((k, i) => { if (MA.test(k) && !ONCEKI.test(w[i - 1])) (ayri[harekesiz[s][v].split(' ')[i + 1]] ??= []).push(`${s}:${v}`); }); });
    const fiil = /^(ي|ت|ن|س)?(كان|كون|قول|قال|جاء|شاء|علم|عمل|فعل|كسب|انزل|اوح|رزق|ترك|خلق|جعل|انفق|ارسل)/, zamir = ['لم', 'انا', 'انت', 'انتم', 'هو', 'هى', 'هيه', 'هم', 'هن', 'نحن', 'ليس'];
    expect(Object.keys(ayri).filter((k) => zamir.includes(k) || (fiil.test(k) && !['علمى', 'خلقكم'].includes(k)))).toEqual([]);
    expect(Object.values(ayri).flat()).toHaveLength(467);
});

test('her kanıt resminin dosyası, künyesi ve kaynağı vardır; gösterdiği harfler mushaftakilerdir', () => {
    const klasor = yol('src', 'assets', 'evidence'), l = JSON.parse(fs.readFileSync(path.join(klasor, 'evidence.json'), 'utf8'));
    expect(l.map((x) => x.dosya).sort()).toEqual(fs.readdirSync(klasor).filter((d) => d.endsWith('.jpg')).sort());
    // nüshada hemze ve nokta yoktur; satırdaki hemzemiz düşünce harfler aynı olmalı. ma sözünün başı ayrıca bakılmaz
    const harf = (t) => t.replace(/ة/g, 'ه').replace(/ء/g, ''), ayni = (kelime, gorulen) => harf(kelime) === harf(gorulen) || (/^([وف]?[بكل]?ما)/.test(kelime) && harf(kelime).endsWith(harf(gorulen)));
    const noktasiz = (t) => harf(t).replace(/[قڨڧ]/g, 'ٯ').replace(/[فڢ]/g, 'ڡ').replace(/ک/g, 'ك').replace(/[يىےنںبتث]/g, 'ٮ').replace(/[جخ]/g, 'ح').replace(/ش/g, 'س').replace(/ض/g, 'ص').replace(/ظ/g, 'ط').replace(/ذ/g, 'د').replace(/ز/g, 'ر').replace(/غ/g, 'ع');
    l.forEach((x) => {
        expect([x.dosya, x.soz.tr && x.soz.en ? 'tam' : 'eksik']).toEqual([x.dosya, 'tam']);
        x.yer.forEach((y) => { const [s, v] = y.split(':'); expect([x.dosya, y, x.kelime[y].every((n) => harekesiz[s][v].split(' ')[n])]).toEqual([x.dosya, y, true]); });
        if (x.tur === 'yazma' || x.tur === 'ceviri') expect(x).toMatchObject({ kurum: { en: expect.any(String) }, no: { en: expect.any(String) }, yaprak: expect.any(String), kaynak: expect.stringMatching(/^https:\/\/(corpuscoranicum\.org\/en\/manuscripts\/\d+\/page\/\d+[rv]|archive\.org\/details\/\w+\/page\/n\d+\/mode\/1up)$/) });
        if (x.tur === 'yazma') expect([x.dosya, typeof x.hak]).toEqual([x.dosya, 'string']);
        if (x.tur === 'ceviri') expect([x.dosya, !!x.ceviriyazi]).toEqual([x.dosya, true]);
        // yayımlanmış çevriyazıdaki harfler, noktaları kalkınca bizim okuduğumuzdur
        if (x.ceviriyazi) expect([x.dosya, Object.values(x.ceviriyazi).flat().map(noktasiz)]).toEqual([x.dosya, Object.values(x.yazi).flat().map(noktasiz)]);
        // benzer: harfleri mushaftakinden ayrılan, farkı altında söylenen resimler
        if (x.yazi) x.yer.filter((y) => x.benzer !== true && !x.benzer?.includes(y)).forEach((y) => { const [s, v] = y.split(':'), w = harekesiz[s][v].split(' '); expect([x.dosya, y, x.yazi[y].filter((g, i) => !ayni(w[x.kelime[y][i]], g))]).toEqual([x.dosya, y, []]); });
    });
    expect(l.filter((x) => x.benzer).map((x) => x.dosya.replace('.jpg', ''))).toEqual(['7-95-arabe-328', '7-95-or-2165', '7-204-or-2165', '10-28-we-ii-1913', '10-28-e-20', '31-32-is-1615', '32-9-ma-vi-165', '32-15-ma-vi-165', '32-22-ma-vi-165']);
});

test('lam yalnız 11:70 ve 30:21’de kaynaktan bir eksiktir, ikisini de basılı sayı ister', () => {
    const lam = (t) => countOf(t, 'ل'), farkli = duz(harekesiz).map((x) => x.split('|')).filter(([s, v, t]) => lam(t) !== lam(kaynak[s][v])).map(([s, v, t]) => [`${s}:${v}`, lam(kaynak[s][v]), lam(t)]);
    expect(farkli).toEqual([['11:70', 9, 8], ['30:21', 8, 7]]);
    const basili = (s, v) => Object.values(counts).find((g) => g[s]?.['ل'])[s]['ل'][v];
    expect([basili('11', '70'), basili('30', '21')]).toEqual([8, 7]);
    const besmele = harekesiz[1][1], sure = (s, harfler) => [...harfler].reduce((n, h) => n + countOf(besmele, h) + Object.values(harekesiz[s]).reduce((a, t) => a + countOf(t, h), 0), 0);
    expect([sure(11, 'الر'), sure(30, 'الم')]).toEqual([19 * 131, 19 * 66]);
    expect(duz(harekesiz).reduce((n, x) => n + lam(x), 112 * lam(besmele))).toBe(19 * 2028); // numarasız Besmelelerle bütün metin
    const kelimeler = duz(harekesiz).flatMap((x) => x.split('|')[2].split(' ')), var_ = new Set(kelimeler);
    expect(kelimeler.filter((w) => w === 'خلقكم')).toHaveLength(19);
    // lamlar tek tek çıkınca geriye Kuran'da geçen hangi kelimeler kalıyor
    const kalan = (metin) => metin.split(' ').flatMap((w) => [...w].flatMap((h, i) => (h === 'ل' ? [w.slice(0, i) + w.slice(i + 1)] : []))).filter((w) => var_.has(w));
    expect(kalan(harekesiz[11][70].replace('فمارءا', 'فلما رءا'))).toEqual(['فما', 'ايه', 'اى']);
    expect(kalan(harekesiz[30][21].replace('خلقكم', 'خلق لكم'))).toEqual(['كم', 'ايها', 'ءايت', 'قوم']);
});

test('kaynaktan farklı yazılan her kelimenin ve harfi yazılmayan her hemzenin docs/STEPS-v2.md’de bir adımı vardır', () => {
    const adimlar = fs.readFileSync(yol('docs', 'STEPS-v2.md'), 'utf8').replaceAll('\u200E', '').split(/^(?=\d+\. )/m).slice(1).map((p) => p.split(/^---$/m)[0]).map((p) => ({
        no: Number(p.match(/^\d+/)[0]),
        yazilan: [...p.matchAll(/-> (.+)/g)].flatMap((m) => m[1].split(/[،\s]+/)).map(toPlain).filter((w) => w.length > 1),
        yerler: new Set(p.split('\n').filter((l) => l.startsWith('* ')).flatMap((l) => l.match(/\d+:\d+/g) ?? [])),
        metin: p,
    }));
    expect(adimlar.map((a) => a.no)).toEqual(adimlar.map((_, i) => i)); // 0'dan başlar, sıra atlamaz
    // 13. adım yalnız harekeleri yerine koyar, harf değişikliğinin adımı sayılmaz
    const adimsiz = (l) => l.filter(([yer, kelime]) => !adimlar.some((a) => a.no !== 13 && a.yerler.has(yer) && a.yazilan.some((w) => toPlain(kelime).includes(w)))).map((x) => x.join(' '));
    const satirlar = oku('differences.csv').trim().split('\n').slice(1).map((x) => x.split(',')).map(([s, v, , , bizde, , , , ne]) => [`${s}:${v}`, bizde, ne.trim().split(' ')]);
    // iki genel kuralın dışında kalan her kelime tek tek
    expect(adimsiz(satirlar.filter(([, , ne]) => ne.some((n) => !['koltuk-duz', 'yuzen-sayildi', 'bitisik'].includes(n))))).toEqual([]);
    // harfi yazılmayan hemze (harekesi çizginin ya da uzun elifin üstünde) ve uzun elifle tek harf olan hemze
    const harfsiz = duz(harekeli).map((x) => x.normalize('NFC').split('|')).flatMap(([s, v, t]) => t.split(' ').filter((w) => w.includes('\u0640') || w.includes('\u0627\u0670') || /(?<!^[يه])\u0670\u0627[\u064B-\u0650]/.test(w.replace(/^([يه])\u064E/, '$1'))).map((w) => [`${s}:${v}`, w]));
    expect(harfsiz.length).toBeGreaterThan(60);
    expect(adimsiz(harfsiz)).toEqual([]);
    // genel kuralların ve bitişik sözlerin sayısı
    const say = (tur) => satirlar.filter(([, , ne]) => ne.includes(tur)).length.toLocaleString('en');
    expect(adimlar[32].metin).toContain(`* ${say('yuzen-sayildi')} words in all`);
    expect(adimlar[33].metin).toContain(`* ${say('koltuk-duz')} words in all`);
    expect(adimlar[29].metin).toContain(`* ${(oku('joined-words.csv').trim().split('\n').length - 1).toLocaleString('en')} places in all`);
});

test('belgedeki sayılar ve tablolar veriyle aynıdır', () => {
    expect(() => execFileSync('node', ['--no-warnings', yol('scripts', 'elif-belgesi.mjs'), '--denetle'], { stdio: 'pipe' })).not.toThrow();
});
