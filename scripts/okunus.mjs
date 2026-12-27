// Okunuşun değişmediğini kelime kelime kanıtlar. esle.mjs'nin yazdığını, ondan hiçbir şey kullanmadan kaynakla karşılaştırır.
//
// Kaynağın her sesi (harf ve harekesi) bizim kelimemizde aynı sırada ve aynı harekeyle durmalıdır. Yalnız yazım değişebilir;
// izin verilen yazım farklarının hepsi aşağıdadır. Bunların dışındaki her fark, bir hareke bile olsa, okunuş farkıdır.
const HAREKE = /[\u064B-\u0652]/, CEKER = '\u0670', USTUN = '\u064E', CEZM = '\u0652', TENVIN = /[\u064B-\u064D]/, HEMZE = '\u0654', CIZGI = '\u0640';
const HARF = /[\u0621-\u063A\u0641-\u064A\u0671]/, DUZ = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا' };
const KUCUK_YE = /[\u06E6\u06E7]/, KUCUK_NUN = '\u06E8', KUCUK = /[\u06E5-\u06E8]/, SIN = '\u06DC', OKUNMAZ = /[\u06DF\u06E0]/;
const IMALE = '\u06EA', YUMUSAK = '\u06EC', ISMAM = '\u06EB', BAGLANMAZ = 'اءدذرزوةى';
const sirala = (m) => [...m].sort().join('');

/** Kaynaktaki kelime, sesleriyle: { c: harf, h: hemze mi, m: harekeleri, ye: küçük ye mi } ve işaretle anlatılan okuyuş özellikleri */
function sesleri(w) {
    const o = [], isaret = [];
    for (const c of w) { // sıra bozulmasın diye metin olduğu gibi okunur
        const son = o.at(-1);
        if (HARF.test(c)) o.push({ c: c === 'آ' ? 'ا' : c, h: 'أإؤئء'.includes(c), m: '' });
        else if (c === CIZGI) o.push({ c: '', m: '' });
        else if (!son) continue;
        else if (c === HEMZE) {
            if (son.c === '') { son.h = true; continue; }
            son.m = son.m.replace(CEKER, ''); // 2:72: küçük elif uzun a değil, üstündeki hemzenin yeridir
            o.push({ c: '', h: true, m: '' });
        } else if (KUCUK.test(c)) {
            if (c === KUCUK_NUN) isaret.push('küçük nun yazılmamış');
            son.ye = KUCUK_YE.test(c);
        } else if (HAREKE.test(c) || c === CEKER) {
            if (son.ye && son.c) o.push({ c: '', ye: true, m: c }); else son.m += c; // 27:36: küçük ye'nin kendi harekesi var
        } else if (c === SIN) son.sin = true;
        else if (OKUNMAZ.test(c)) son.sessiz = true;
        else if (c === IMALE || c === YUMUSAK) { son.m += USTUN; isaret.push(c === IMALE ? 'imale işareti yazılmamış' : 'yumuşatma işareti yazılmamış'); }
        else if (c === ISMAM) isaret.push('işmam işareti yazılmamış');
    }
    return { sesler: o.filter((x) => x.c || x.h || x.m).map((x) => ({ ...x, m: sirala(x.m) })), isaret };
}
/** Bizim kelime: { c: harf ya da bağ çizgisi, m: harekeleri }. Harf, hareke ve çizgi dışında bir şey varsa null */
function harfleri(w) {
    const o = [];
    for (const c of w.normalize('NFC')) {
        if (HARF.test(c) || c === CIZGI) o.push({ c, m: '' });
        else if (o.length && (HAREKE.test(c) || c === CEKER)) o.at(-1).m += c;
        else return null;
    }
    return o.map((x) => ({ ...x, m: sirala(x.m) }));
}
const eksi = (m) => m.replace(CEKER, ''), arti = (m) => sirala(m + CEKER);

/** Eşleşiyorsa kullanılan yazım farklarını, eşleşmiyorsa null döner. */
export function okunusAyni(kaynak, bizim) {
    const { sesler: K, isaret } = sesleri(kaynak), B = harfleri(bizim), bellek = new Map();
    if (!B) return null;
    const git = (i, j) => {
        const a = `${i}|${j}`;
        if (bellek.has(a)) return bellek.get(a);
        bellek.set(a, null);
        const k = K[i], once = K[i - 1], k1 = K[i + 1], k2 = K[i + 2], b = B[j], b1 = B[j + 1];
        const dene = (kos, di, dj, ad) => { if (!kos) return null; const r = git(i + di, j + dj); return r && (ad ? [ad, ...r] : r); };
        let r = null;
        if (!k) r = b ? null : [];
        else if (!b) r = null;
        else {
            const ayni = k.m === b.m, harf = (DUZ[k.c] ?? k.c) === b.c, ustunden = once?.m.includes(USTUN), kisa = ustunden && !once.m.includes(CEKER), cizgi = b.c === CIZGI && j > 0 && !BAGLANMAZ.includes(B[j - 1].c);
            const uzun = k1?.c === 'ا' && !k1.h && !k1.m && !k1.sessiz && k.m.includes(USTUN) && !TENVIN.test(k.m); // ardından harf olarak yazılmış uzun a
            const sonHemze = k1?.c === 'ء' && k1.m && !k2;
            r = dene(!k.h && k.c && harf && ayni, 1, 1)
                // hemze: satırda, kendi harfinin düz hâlinde ya da elif olarak
                ?? dene(k.h && b.c === 'ء' && ayni && ['', 'ء', 'ؤ', 'ئ'].includes(k.c), 1, 1, k.c === 'ء' ? '' : 'hemze satırda')
                ?? dene('ئؤأ'.includes(k.c || '-') && b.c === { 'ئ': 'ى', 'ؤ': 'و', 'أ': 'ا' }[k.c] && !b.m && b1?.c === 'ء' && k.m === b1.m, 1, 2, 'hemze satırda, harfinin yanında')
                ?? dene(k.h && 'أإ'.includes(k.c || '-') && b.c === 'ا' && ayni, 1, 1)
                ?? dene(k.h && ayni && ((k.c === 'ؤ' && b.c === 'و') || (k.c === 'ئ' && b.c === (k1 ? 'ي' : 'ى'))), 1, 1, 'işareti yazılmayan hemze, harfi duruyor')
                // eklenen elif okunmaz: üstünden sonra gelmiyorsa zaten uzun okunamaz, hareke ye'de kalır; üstünden sonra geliyorsa hemzenin harekesini kendi taşır
                ?? dene(k.c === 'ئ' && b.c === 'ا' && !b.m && once && !ustunden && b1?.c === (k1 ? 'ي' : 'ى') && k.m === b1.m, 1, 2, 'ye önünde okunmayan elif')
                ?? dene(k.c === 'ئ' && b.c === 'ا' && ayni && kisa && b1?.c === 'ي' && !b1.m, 1, 2, 'hemze elif, ye okunmuyor')
                ?? dene(k.c === 'أ' && k.m === CEZM && b.c === 'ا' && ayni && b1?.c === 'ا' && !b1.m, 1, 2, 'hemzeden sonra okunmayan elif')
                ?? dene(k.c === 'ئ' && b.c === 'ا' && ayni && !ustunden, 1, 1, 'hemze ye değil, elif')
                ?? dene(k.c === 'ء' && once?.c === 'أ' && k.m.includes('\u0650') && b.c === 'ي' && ayni, 1, 1, 'hemze ye')
                ?? dene(k.h && ['', 'ء'].includes(k.c) && uzun && k.m === USTUN && b.c === 'ا' && b.m === CEKER, 2, 1, 'hemze ile uzun a tek elif')
                // harfi yazılmayan hemze: harekesi çizgide, uzun a'dan sonra elifte
                ?? dene(k.h && ['', 'ء', 'أ'].includes(k.c) && k.m && cizgi && ayni, 1, 1, 'sayılmayan hemze, harekesi yerinde')
                ?? dene(k.sessiz && !k.m, 1, 0, 'okunmayan harf yazılmamış')
                ?? dene(sonHemze && k.c === 'ى' && !k.m.includes(CEKER) && b.c === 'ي' && ayni && b1?.c === CIZGI && k1.m === b1.m, 2, 2, 'sayılmayan hemze, harekesi yerinde')
                ?? dene(!k.h && uzun && harf && arti(k.m) === b.m && k2?.c === 'ء' && k2.m && b1?.c === 'ا' && k2.m === b1.m, 3, 2, 'sayılmayan hemze, harekesi elifte')
                // küçük ye, harf olarak
                ?? dene(k.ye && !k.c && k.m && b.c === (k1 ? 'ي' : 'ى') && ayni, 1, 1, 'küçük ye, harf olarak')
                ?? dene(k.ye && k.c === 'ى' && !k1 && b.c === 'ي' && ayni && b1?.c === 'ى' && !b1.m, 1, 2, 'küçük ye, harf olarak')
                // uzun a: harf ya da çeker
                ?? dene(!k.h && k.m.includes(CEKER) && k.m.includes(USTUN) && harf && eksi(k.m) === b.m && b1?.c === 'ا' && !b1.m, 1, 2, 'uzun elif harf')
                ?? dene(k.c === 'ى' && k.m === CEKER && b.c === 'ا' && !b.m, 1, 1, 'uzun elif harf')
                ?? dene(k1?.c === 'ى' && k1.m === CEKER && !k.h && k.m === USTUN && harf && arti(k.m) === b.m, 2, 1, 'uzun elif küçük')
                ?? dene(uzun && harf && arti(k.m) === b.m, 2, 1, 'uzun elif küçük')
                ?? dene(k.sin && k.c === 'ص' && b.c === 'س' && ayni, 1, 1, 'sin ile');
        }
        bellek.set(a, r);
        return r;
    };
    const r = git(0, 0);
    return r && [...r.filter(Boolean), ...isaret];
}
