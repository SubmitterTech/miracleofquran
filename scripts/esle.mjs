// Kaynak metnin kelimelerini bizim metnin kelimeleriyle eşler, harekeleri bizim harflerimize taşır.
//
// Yazım kuralı: sayılan harf satırda durur, sayılmayan hiçbir şey harf gibi görünmez.
//   Sayılan hemze satırda ء olur. Sayılmayan hemzenin işareti yazılmaz: ئ düz ye, ؤ düz vav, أ إ آ ٱ düz elif olur.
//   ئ ve ؤ harfindeki hemze sayılıyorsa yerine ء yazılır: قُرِءَ. Eski nüshalar o kelimede elif yazıyorsa elif yazılır: وَلَاِين, سَيِّاَةٌ.
// Okunuş kuralı: kaynağın hiçbir harekesi düşmez, yer değiştirmez, başka bir harekeyle birleşmez.
//   İşaret olarak yalnız harekeler kalır: üstün, esre, ötre, cezm, şedde, tenvin ve çeker (küçük üst elif).
//   Harfi yazılmayan hemzenin harekesi, kaynaktaki gibi bağ çizgisinde durur: لَيَـُٔوسٌ → لَيَـُوسٌ, iki yazım da "leyeûsun". Çizgi yalnız bunun içindir.
//   Kendi başına ses olan küçük ye, eski nüshalardaki gibi harf olarak yazılır: وَلِـِّۧىَ → وَلِيِّىَ.
//   Bunu koru.mjs, buradan bağımsız olarak, kelime kelime denetler.
import { CLASS_OF } from '../src/utils/letters.js';

const USTUN = '\u064E', OTRE = '\u064F', ESRE = '\u0650', SEDDE = '\u0651', CEZM = '\u0652', CEKER = '\u0670';
const SESLI = `${USTUN}${OTRE}${ESRE}\u064B\u064C\u064D`;
export const HAREKELER = `${SESLI}${SEDDE}${CEZM}${CEKER}`;

const HEMZE = '\u0654', UZATMA = '\u0640', OKUNMAZ = '\u06DF', KUCUK_HARF = /[\u06E5-\u06E8]/; // küçük vav, ye, üst ye, nun
const DUZ = { [HEMZE]: 'ء', 'ئ': 'ي', 'ؤ': 'و', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا' };

// Kaynağın harflerinden türetilemeyen kelimeler: [yazılışı, kaynaktan aldığı kelime sayısı, ne olduğu]
// 21:112'nin ilk kelimesi "Kul"dur (de ki); kaynak metin aynı harfleri Hafs gibi "Kale" (dedi) diye harekeler. Dayanağı docs/kanitlar.tr.md'de.
const ELLE = { '68:1 نون': ['نُون', 1], '11:70 فمارءا': ['فَمَارَءَا', 2, ['bitisik', 'elle']], '12:101 وليى': ['وَلِيِّى', 1, 'kucuk-ye-harf'], '27:36 فماءاتنى': ['فَمَاءَاتَٰنِىَ', 2, ['bitisik', 'kucuk-ye-harf']], '30:21 خلقكم': ['خَلَقَكُم', 2], '21:112 قل': ['قُل', 1, 'okunus'], '21:112 رب': ['رَّبِّ', 1] };

const at = (m, x) => m.split(x).join('');
/**
 * Harekeleri ve onları taşıyan bağ çizgisi silinen metin: geriye yalnız harfler kalır, harekesiz mushafla harfi harfine aynıdır.
 * Çizginin önünde ortada kalan ye (شَيْـٍ), çizgi silinince kelimenin sonundadır; metnin her yerinde olduğu gibi noktasız yazılır (شى).
 */
export const harekeSil = (t) => [...t].filter((c) => !HAREKELER.includes(c) && c !== UZATMA).join('').replace(/ي(?= |$)/g, 'ى');
/** Kaynaktaki bir kelimenin satırda duran harfleri; elifin üstündeki ve altındaki işaret harf değildir. */
export const harfleri = (t) => [...t.normalize('NFC')].filter((c) => CLASS_OF[c]).map((c) => ('أإآٱ'.includes(c) ? 'ا' : c)).join('');

/** Bir harfin üstündeki işaretlerden harekeleri seçer. */
function harekesi(m) {
    // imale (11:41) ve yumuşatma (41:44) işaretinin altında üstün vardır; küçük harften sonraki hareke küçük harfindir
    const [once] = m.replace(/[\u06EA\u06EC]/g, USTUN).split(KUCUK_HARF);
    return [...once].filter((c) => HAREKELER.includes(c)).join('');
}

/**
 * Kelimeyi harf ve üzerindeki işaretler olarak böler: [{ c, m }]
 * Yüzen hemze kendi başına bir birimdir. Kendi harekesi olan küçük ye'nin (لِّنُحْـِۧىَ) birimi c: '' olur.
 */
function birimler(w) {
    const o = [];
    for (let i = 0; i < w.length;) {
        const c = w[i];
        if (c === UZATMA) {
            let j = i + 1, m = '', h = false;
            for (; j < w.length && !CLASS_OF[w[j]] && w[j] !== UZATMA; j++) if (w[j] === HEMZE) h = true; else m += w[j];
            const sesli = [...m].some((x) => HAREKELER.includes(x));
            if (h) o.push({ c: HEMZE, m }); else if (KUCUK_HARF.test(m)) { if (sesli) o.push({ c: '', m: m.replace(KUCUK_HARF, '') }); } else if (o.length) o.at(-1).m += m;
            i = j;
            continue;
        }
        if (c === HEMZE && o.length) o.at(-1).m = at(o.at(-1).m, CEKER); // 2:72 فَٱدَّٰرَْٰٔتُمْ: küçük elif uzun a değil, üstündeki hemzenin yeridir
        if (c === HEMZE || CLASS_OF[c]) o.push({ c, m: '' });
        else if (o.length) o.at(-1).m += c;
        i++;
    }
    return o;
}

/** Bir birimin olası yazımları: [kaç birim harcar, yazılan birimler, bedeli, yapılan işlem] */
function yazimlar(us, i) {
    const u = us[i], n = us[i + 1], hemze = u.c === HEMZE || u.c === 'ء', koltuk = u.c === 'ئ' || u.c === 'ؤ';
    if (!u.c) return [[1, [{ c: 'ي', m: u.m }], 0, 'kucuk-ye-harf']];
    const duz = u.c === 'ئ' && !n ? 'ى' : DUZ[u.c] ?? u.c; // sondaki ye noktasız yazılır, metnin her yerinde olduğu gibi
    const o = [[1, [{ c: duz, m: u.m, koltuk }], 0, u.c === HEMZE ? 'yuzen-sayildi' : koltuk ? 'koltuk-duz' : '']];
    if (hemze) {
        o.push([1, [{ c: '', m: u.m }], 1, 'hemze-yazilmadi']);
        if (n?.c === 'ا' && u.m.includes(USTUN)) o.push([2, [{ c: 'ا', m: CEKER }], 0.9, 'medli-elif']); // hemze ile uzun a: tek elif
    }
    if (u.c === 'ء') o.push([1, [{ c: 'ي', m: u.m }], 1.1, 'hemze-ye']);
    if (u.c === 'ئ') {
        // Eklenen elif ses çıkarmaz, hareke ye'de kalır: جِايْتُكُم (89:23 وَجِا۟ىٓءَ gibi). Üstünden sonra elif uzun okunacağı için harekeyi o taşır: وَلَاِين (3:144 أَفَإِي۟ن gibi)
        const ustunden = us[i - 1]?.m.includes(USTUN);
        o.push([1, ustunden ? [{ c: 'ا', m: u.m }, { c: duz, m: '' }] : [{ c: 'ا', m: '' }, { c: duz, m: u.m }], 1.1, 'elif-ve-ye'], [1, [{ c: 'ا', m: u.m }], 1.1, 'ye-yerine-elif']);
    }
    if (koltuk) o.push([1, [{ c: 'ء', m: u.m }], 1.1, 'koltuk-yerine']); // قُرِئَ → قُرِءَ, وَشُرَكَآؤُكُمْ → وَشُرَكَاءُكُمْ
    if (u.c === 'أ' && u.m.includes(CEZM)) o.push([1, [{ c: 'ا', m: u.m }, { c: 'ا', m: '' }], 1.4, 'okunmayan-elif-eklendi']); // 27:21 لَأَا۟ذْبَحَنَّهُ gibi
    if (u.m.includes(CEKER)) o.push([1, [{ c: duz, m: at(u.m, CEKER) }, { c: 'ا', m: '' }], 1, 'uzun-elif-yazildi']);
    if (u.c === 'ى' && u.m.includes(CEKER)) o.push([1, [{ c: 'ا', m: at(u.m, CEKER) }], 1, 'uzun-elif-yazildi']);
    if (u.c === 'ا' && !u.m.includes(OKUNMAZ)) o.push([1, [{ c: '', m: CEKER }], 1, 'uzun-elif-kucuk']);
    if (u.c === 'ص') o.push([1, [{ c: 'س', m: u.m }], 1, 'sin-ile']);
    return o;
}

const BAGLANMAZ = 'اءدذرزوةى';

/** Harfi yazılmayan bir sesin harekesini kaynaktaki yerinde bırakır; hiçbir harekeyi atmaz, birleştirmez. */
function yerinde(o, m) {
    const once = o.at(-1);
    if (!m || !once) return;
    if (m === CEKER) { once.m += CEKER; return; }
    if (once.c === 'ا' && !once.m) { // uzun a'dan sonraki hemze: elif hemzenin harekesini taşır, uzunluğu çeker gösterir: دُعَآءُ → دُعَٰاُ
        const uzun = o.at(-2);
        if (uzun?.m.includes(USTUN) && !uzun.m.includes(CEKER)) uzun.m += CEKER;
        once.m = m;
        return;
    }
    if (once.c === 'ى' && !once.m.includes(CEKER)) once.c = 'ي'; // çizgi gelince ye ortada kalır: شَىْءٍ → شَيْـٍ
    if (BAGLANMAZ.includes(once.c)) throw new Error(`${once.c} harfinden sonra bağ çizgisi olmaz`);
    o.push({ c: UZATMA, m });
}

function yazdir(birim) {
    const l = birim.map((x) => ({ ...x, m: harekesi(x.m) })), o = [];
    l.forEach((x) => { if (x.c) o.push(x); else yerinde(o, x.m); });
    return o.map(({ c, m }) => c + m).join('').normalize('NFC');
}

/** Kaynaktaki kelimeyi istenen harflere en az değişiklikle çevirir: { yazi, islem }; olmuyorsa null. */
function yerlestir(kelime, istenen) {
    const us = birimler(kelime), bellek = new Map();
    const git = (i, kalan) => {
        const a = `${i}|${kalan}`;
        if (bellek.has(a)) return bellek.get(a);
        let en = null;
        if (i === us.length) en = kalan ? null : { bedel: 0, birim: [], islem: [] };
        else for (const [adet, birim, bedel, ad] of yazimlar(us, i)) {
            const harf = birim.map((x) => x.c).join(''), r = kalan.startsWith(harf) ? git(i + adet, kalan.slice(harf.length)) : null;
            if (r && (!en || r.bedel + bedel < en.bedel)) en = { bedel: r.bedel + bedel, birim: [...birim, ...r.birim], islem: ad ? [ad, ...r.islem] : r.islem };
        }
        bellek.set(a, en);
        return en;
    };
    const r = git(0, istenen);
    return r && { yazi: yazdir(r.birim), islem: r.islem };
}

/**
 * Bir ayeti kaynakla kelime kelime eşler.
 * Döner: { satirlar: [{ no, kaynak, bizim, yazi, islem }], takilan: [...] }
 */
export function esle(yer, kaynakAyet, bizimAyet) {
    const K = kaynakAyet.split(' '), satirlar = [], takilan = [];
    let i = 0;
    bizimAyet.split(' ').forEach((bizim, no) => {
        const elle = ELLE[`${yer} ${bizim}`];
        let r = elle ? { yazi: elle[0].normalize('NFC'), islem: [elle[2] ?? 'elle'].flat() } : yerlestir(K[i], bizim), adet = elle?.[1] ?? 1;
        // مالم gibi bitişik yazılan kelimeler kaynakta iki kelimedir
        if (!r && i + 1 < K.length) {
            r = yerlestir(K[i] + K[i + 1], bizim);
            if (r) { r = { yazi: r.yazi, islem: ['bitisik', ...r.islem] }; adet = 2; }
        }
        if (!r) takilan.push(`${yer} ${K[i]} → ${bizim}`);
        satirlar.push({ no: no + 1, kaynak: K.slice(i, i + adet).join(' '), bizim, yazi: r?.yazi ?? K[i], islem: r?.islem ?? [] });
        i += adet;
    });
    if (i !== K.length) takilan.push(`${yer} kelime sayısı ${i}/${K.length}`);
    return { satirlar, takilan };
}
