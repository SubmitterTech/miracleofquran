// Kaynak metnin kelimelerini bizim metnin kelimeleriyle eşler, harekeleri bizim harflerimize taşır.
//
// Yazım kuralı: sayılan harf satırda durur, sayılmayan hiçbir şey harf gibi görünmez.
//   Sayılan hemze satırda ء olur. Sayılmayan hemze yazılmaz: ئ düz ye, ؤ düz vav, أ إ آ ٱ düz elif olur.
//   İşaret olarak yalnız harekeler kalır: üstün, esre, ötre, cezm, şedde, tenvin ve çeker (küçük üst elif).
import { CLASS_OF } from '../src/utils/letters.js';

const USTUN = '\u064E', OTRE = '\u064F', ESRE = '\u0650', SEDDE = '\u0651', CEZM = '\u0652', CEKER = '\u0670';
const SESLI = `${USTUN}${OTRE}${ESRE}\u064B\u064C\u064D`;
export const HAREKELER = `${SESLI}${SEDDE}${CEZM}${CEKER}`;

const HEMZE = '\u0654', UZATMA = '\u0640', OKUNMAZ = '\u06DF', KUCUK_HARF = /[\u06E5-\u06E8]/; // küçük vav, ye, üst ye, nun
const DUZ = { [HEMZE]: 'ء', 'ئ': 'ي', 'ؤ': 'و', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا' };

// Kaynağın harflerinden türetilemeyen dört kelime: [yazılışı, kaynaktan aldığı kelime sayısı]
const ELLE = { '13:14 دعوا': ['دُعَٰوُا', 1], '68:1 نون': ['نُون', 1], '11:70 فما': ['فَمَا', 1], '30:21 خلقكم': ['خَلَقَكُم', 2] };

const at = (m, x) => m.split(x).join('');
/** Harekeleri silinen metin: geriye yalnız harfler kalır, harekesiz mushafla harfi harfine aynıdır. */
export const harekeSil = (t) => [...t].filter((c) => !HAREKELER.includes(c)).join('');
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
 * Yüzen hemze kendi başına bir birimdir. Yazıda olmayıp küçük harfle gösterilen harfin (لِّنُحْـِۧىَ) birimi c: '' olur.
 */
function birimler(w) {
    const o = [];
    for (let i = 0; i < w.length;) {
        const c = w[i];
        if (c === UZATMA) {
            let j = i + 1, m = '', h = false;
            for (; j < w.length && !CLASS_OF[w[j]] && w[j] !== UZATMA; j++) if (w[j] === HEMZE) h = true; else m += w[j];
            const eksik = KUCUK_HARF.test(m);
            if (h) o.push({ c: HEMZE, m }); else if (eksik) o.push({ c: '', m: m.replace(KUCUK_HARF, '') }); else if (o.length) o.at(-1).m += m;
            i = j;
            continue;
        }
        if (c === HEMZE || CLASS_OF[c]) o.push({ c, m: '' });
        else if (o.length) o.at(-1).m += c;
        i++;
    }
    return o;
}

/** Bir birimin olası yazımları: [kaç birim harcar, yazılan birimler, bedeli, yapılan işlem] */
function yazimlar(us, i) {
    const u = us[i], n = us[i + 1], hemze = u.c === HEMZE || u.c === 'ء', koltuk = u.c === 'ئ' || u.c === 'ؤ';
    const duz = u.c === 'ئ' && !n ? 'ى' : DUZ[u.c] ?? u.c; // sondaki ye noktasız yazılır, metnin her yerinde olduğu gibi
    const o = [[1, [{ c: duz, m: u.m, koltuk }], 0, u.c === HEMZE ? 'yuzen-sayildi' : koltuk ? 'koltuk-duz' : '']];
    if (hemze) {
        o.push([1, [{ c: '', m: u.m, hemze }], 1, 'hemze-yazilmadi']);
        if (n?.c === 'ا' && u.m.includes(USTUN)) o.push([2, [{ c: 'ا', m: CEKER }], 0.9, 'medli-elif']); // hemze ile uzun a: tek elif
    }
    if (u.c === 'ء') o.push([1, [{ c: 'ي', m: u.m }], 1.1, 'hemze-ye']);
    if (koltuk) o.push([1, [{ c: u.c === 'ئ' ? 'ى' : 'و', m: '' }, { c: 'ء', m: u.m }], 1, 'koltuk-yanina']);
    if (u.c === 'أ') o.push([1, [{ c: '', m: u.m, hemze: true }], 1.3, 'hemze-yazilmadi'], [1, [{ c: 'ا', m: '' }, { c: 'ء', m: u.m }], 1.4, 'koltuk-yanina']);
    if (u.m.includes(CEKER)) o.push([1, [{ c: duz, m: at(u.m, CEKER) }, { c: 'ا', m: '' }], 1, 'uzun-elif-yazildi']);
    if (u.c === 'ى' && u.m.includes(CEKER)) o.push([1, [{ c: 'ا', m: at(u.m, CEKER) }], 1, 'uzun-elif-yazildi']);
    if (u.c === 'ا') o.push(u.m.includes(OKUNMAZ) ? [1, [], 1, 'okunmayan-elif'] : [1, [{ c: '', m: CEKER }], 1, 'uzun-elif-kucuk']);
    if (u.c === 'ص') o.push([1, [{ c: 'س', m: u.m }], 1, 'sin-ile']);
    return o;
}

/** Yazılmayan bir hemzenin ya da eksik harfin harekesi önceki harfe geçer. */
function gecir(once, m, sonraki, eksik) {
    if (m === CEKER) { once.m += CEKER; return; }
    const sesli = [...m].find((c) => SESLI.includes(c));
    if (m.includes(CEZM) && once.m.includes(USTUN)) once.m += CEKER; // ye'temennâ değil, uzun a: تَٰمَنَّا
    else if (sesli && once.c !== 'ا' && (!eksik || once.m.includes(CEZM))) once.m = [...once.m].filter((c) => c === SEDDE).join('') + sesli;
    if (eksik && m.includes(SEDDE) && sonraki) sonraki.m = SEDDE + sonraki.m; // وَلِىَّ
}

function yazdir(birim) {
    const l = birim.map((x) => ({ ...x, m: harekesi(x.m) })), o = [];
    l.forEach((x, i) => {
        const once = o.at(-1);
        if (!x.c) { if (once) gecir(once, x.m, l[i + 1], !x.hemze); return; }
        // uzun sese dönen hemze cezm taşımaz: بِيسَ, يُومِنُونَ
        if (x.koltuk && x.m.includes(CEZM) && once?.m.includes(x.c === 'و' ? OTRE : ESRE)) x.m = at(x.m, CEZM);
        o.push(x);
    });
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
        let r = elle ? { yazi: elle[0].normalize('NFC'), islem: ['elle'] } : yerlestir(K[i], bizim), adet = elle?.[1] ?? 1;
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
