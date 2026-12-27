// Tek sayım çekirdeği: sayma, arama ve boyama hep buradan geçer.
// Kural: büyük yazılan harf sayılır, küçük işaret (hareke, şedde, üst elif, küçük hemze...) sayılmaz.

const SINGLE = 'بتثجحخدذرزسشصضطظعغفقكلمن';

// yazım -> sayıldığı harf
export const CLASS_OF = {
    'ا': 'ا', 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ء': 'ا',
    'و': 'و', 'ؤ': 'و',
    'ه': 'ه', 'ة': 'ه',
    'ي': 'ي', 'ى': 'ي', 'ئ': 'ي',
};
for (const c of SINGLE) CLASS_OF[c] = c;

const PLAIN = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا' };

export const VALUE = {
    'ا': 1, 'ب': 2, 'ج': 3, 'د': 4, 'ه': 5, 'و': 6, 'ز': 7, 'ح': 8, 'ط': 9, 'ي': 10,
    'ك': 20, 'ل': 30, 'م': 40, 'ن': 50, 'س': 60, 'ع': 70, 'ف': 80, 'ص': 90, 'ق': 100,
    'ر': 200, 'ش': 300, 'ت': 400, 'ث': 500, 'خ': 600, 'ذ': 700, 'ض': 800, 'ظ': 900, 'غ': 1000,
};

// شَيْـٍ: harfi yazılmayan hemzenin bağ çizgisi, kelimenin sonundaki ye'yi ortada gösterir; harf yine sondaki ye'dir (شى)
const SON_YE = /ي(?=[\u064B-\u0652]*\u0640[\u064B-\u0652]*(?:\s|$))/g, sonYe = (t) => t.replace(SON_YE, 'ى');

const isSpace = (c) => c === ' ' || c === '\u00A0' || c === '\n' || c === '\t';

/**
 * Metni harflerine ayırır. Her harf, üzerindeki işaretlerle birlikte bir aralık olur:
 * { ch, plain, cls, start, end }. Aralıklar metni bölmeden boyamaya yarar.
 */
export function letters(text) {
    const src = text.normalize('NFC'), duz = sonYe(src);
    const out = [];
    let last = null;
    for (let i = 0; i < src.length; i++) {
        const c = src[i];
        const cls = CLASS_OF[c];
        if (cls) {
            last = { ch: c, plain: PLAIN[c] || duz[i], cls, start: i, end: i + 1 };
            out.push(last);
        } else if (isSpace(c)) {
            last = null;
        } else if (last) {
            last.end = i + 1;
        }
    }
    return out;
}

/** Metni boyanacak harflerle aralarındaki parçalara böler: { yazi, harf? } */
export function parcala(text, wanted) {
    const src = text.normalize('NFC');
    const out = [];
    let son = 0;
    letters(src).forEach((h) => {
        if (!wanted.includes(h.cls)) return;
        if (h.start > son) out.push({ yazi: src.slice(son, h.start) });
        out.push({ yazi: src.slice(h.start, h.end), harf: h.cls });
        son = h.end;
    });
    if (son < src.length) out.push({ yazi: src.slice(son) });
    return out;
}

/** Harekesiz, yalnız sayılan harflerden oluşan metin (kelime araları korunur). */
export function toPlain(text) {
    let out = '';
    for (const c of sonYe(text.normalize('NFC'))) {
        if (CLASS_OF[c]) out += PLAIN[c] || c;
        else if (isSpace(c) && out && out[out.length - 1] !== ' ') out += ' ';
    }
    return out.trim();
}

export function countOf(text, wanted) {
    let n = 0;
    for (const c of text.normalize('NFC')) {
        const cls = CLASS_OF[c];
        if (cls && wanted.includes(cls)) n++;
    }
    return n;
}

export function valueOf(text) {
    let n = 0;
    for (const c of text.normalize('NFC')) n += VALUE[CLASS_OF[c]] || 0;
    return n;
}
