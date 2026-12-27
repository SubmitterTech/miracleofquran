import { execFileSync } from 'child_process';
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import harekeli from '../assets/quranwithdiacritics.json';
import harekesiz from '../assets/quran.json';
import counts from '../assets/counts.json';
import { countOf, valueOf } from './letters';
import { ELLE, esle } from '../../scripts/esle.mjs';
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

test('dokuzu dışında her kelime kaynağındaki gibi okunur', () => {
    const ayri = Object.entries(harekesiz).flatMap(([s, ayetler]) => Object.entries(ayetler).flatMap(([v, t]) => esle(`${s}:${v}`, kaynak[s][v], t).satirlar.filter((x) => !okunusAyni(x.kaynak.replace(/ /g, ''), x.yazi)).map((x) => `${s}:${v} ${x.bizim}`)));
    expect(ayri.filter((x) => !ELLE[x])).toEqual([]);
    expect(Object.keys(ELLE)).toHaveLength(9);
});

test('okunuş denetçisi harekesi eksilen ya da kayan kelimeyi geçirmez', () => {
    [['لَيَـُٔوسٌ', 'لَيَـُوسٌ'], ['يُؤْمِنُونَ', 'يُوْمِنُونَ'], ['شَىْءٍ', 'شَيْـٍ'], ['بَرِىٓءٌ', 'بَرِيـٌ'], ['دُعَآءُ', 'دُعَٰاُ'], ['وَلَئِن', 'وَلَاِين'], ['جِئْتُكُم', 'جِايْتُكُم'], ['سُئِلَ', 'سُايِلَ']]
        .forEach(([k, b]) => expect([k, b, !!okunusAyni(k, b.normalize('NFC'))]).toEqual([k, b, true]));
    [
        // 26 Aralık 2026'da mushafa giren hatalar
        ['لَيَـُٔوسٌ', 'لَيُوسٌ'], ['يُؤْمِنُونَ', 'يُومِنُونَ'], ['أَنۢبِـُٔونِى', 'اَنبُونِى'], ['شَىْءٍ', 'شَىٍ'], ['بَرِىٓءٌ', 'بَرِىٌ'], ['دُعَآءُ', 'دُعَا'], ['دُعَآءُ', 'دُعَاُ'], ['وَجَآءَتْهُ', 'وَجَاتْهُ'], ['وَلِـِّۧىَ', 'وَلِىَّ'],
        // uzayan ya da kısalan ses
        ['سُئِلَ', 'سُاِيلَ'], ['شَىْءٍ', 'شَىٍْ'], ['جَآءَ', 'جَاَ'], ['سُوٓءَ', 'سُوَ'], ['قُرُوٓءٍ', 'قُرُوٍ'], ['كَفَرُوا۟', 'كَفَرُوٰ'], ['ثَمُودَا۟', 'ثَمُودَٰ'], ['كِتَٰبًا', 'كِتَٰبًٰ'], ['مِا۟ئَةَ', 'مِٰيَةَ'],
        // başka bir harf, başka bir hareke, fazladan bir işaret
        ['ءَامَنُوا۟', 'يَامَنُوا'], ['ٱلْقُرْءَانُ', 'الْقُرْيَانُ'], ['لَهُۥ', 'لَـُ'], ['بِهِۦ', 'بِـِ'], ['دَاوُۥدَ', 'دَاـُدَ'], ['يُحْـِۧىَ', 'يُحْـِىَ'], ['كَفَرُوا۟', 'كَفِرُوا'], ['ٱلْحَمْدُ', 'الْحَمَدُ'], ['ٱلصَّلَوٰةَ', 'الصَّلَواةَ'], ['هَدَىٰهُمْ', 'هَدَىاهُمْ'], ['أُو۟لَٰٓئِكَ', 'اُولَٰاِيكَ'], ['دُعَآءُ', 'دُعَٰاَ'], ['لَهُۥ', 'لَهُۥ'], ['شَىْءٍ', 'شَىْءٍۛ'], ['مُوسَىٰ', 'مُوسَيٰ'],
    ].forEach(([k, b]) => expect([k, b, okunusAyni(k, b.normalize('NFC'))]).toEqual([k, b, null]));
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
    const TEK_TEK = ['elle', 'bitisik', 'sin-ile', 'hemze-ye', 'uzun-elif-yazildi', 'uzun-elif-kucuk']; // sayım için tek tek seçilen yazımlar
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

test('belgedeki sayılar ve tablolar veriyle aynıdır', () => {
    expect(() => execFileSync('node', ['--no-warnings', yol('scripts', 'elif-belgesi.mjs'), '--denetle'], { stdio: 'pipe' })).not.toThrow();
});
