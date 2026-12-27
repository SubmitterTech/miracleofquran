// Bir kelimenin çekimleri: ön ek, tanımlık, hâl, çoğul, zamir ve fiil ekleri dışında aynı kelime.
// Basılı sayı bir kelimenin yazımını gösterdiyse, sayının ulaşmadığı ayetlerdeki en yakın çekimi de öyle yazılır.

const KAT = [
    [['', 'و', 'ف'], ['']],
    [['ل', 'ب', 'ك', 'ال', 'لل'], []],
    [[], ['ون', 'ين', 'ان', 'ات', 'ة', 'ت']],
    [[], ['ه', 'ها', 'هم', 'هما', 'هن', 'ك', 'كم', 'كما', 'كن', 'ي', 'نا', 'ته', 'تهم', 'تكم', 'تنا']],
    [['ي', 'ت', 'ن', 'أ', 'لي', 'لت', 'لن', 'سي', 'ست', 'أي', 'أت'], ['وا', 'تم', 'ني', 'ونه', 'وني', 'ونك', 'ونهم', 'وه', 'وهم']],
];
const ONEK = KAT.flatMap(([o], k) => o.flatMap((p) => (k ? ['', 'و', 'ف'].map((b) => [b + p, k]) : [[p, k]]))), SONEK = KAT.flatMap(([, s], k) => s.map((e) => [e, k]));

/** Kaynak kelimenin harfleri: yüzen hemze ء, küçük uzun a ا; bir harfin üstündeki hemze o harfle kalır */
const sesleri = (w) => w.normalize('NFC').replace(/\u0654/g, 'ء').replace(/إ/g, 'أ').replace(/آ/g, 'ءا').replace(/ى/g, 'ي').replace(/[ٱ\u0670]/g, 'ا').replace(/\u06E7/g, 'ي').replace(/[^\u0621-\u063A\u0641-\u064A]/g, '');
/** Kelimenin olası gövdeleri: gövde -> { kat: ne kadar ek atıldı, yazi: bizim yazdığımız gövde } */
function govdeler(kaynak, bizim_) {
    const h = sesleri(kaynak), bizim = bizim_.replace(/ى/g, 'ي'), o = new Map(), son = [...SONEK, ...(/\u064B/.test(kaynak) && h.endsWith('ا') ? [['ا', 0]] : [])];
    for (const [p, a] of ONEK) if (h.startsWith(p) && bizim.startsWith(p.replace('أ', 'ا'))) for (const [s, b] of son) {
        const g = h.slice(p.length, h.length - s.length), kat = Math.max(a, b);
        if (g.length >= 3 && h.endsWith(s) && bizim.endsWith(s) && !(o.get(g)?.kat <= kat)) o.set(g, { kat, yazi: bizim.slice(p.length, bizim.length - s.length) });
    }
    return o;
}
/**
 * kelimeler: [{ ad, kaynak, bizim, sayili, ayri }] (sayili: ayette elif sayımı var, ayri: harfi kaynaktan ayrı).
 * Sayımsız ayetlerde, en yakın çekiminin sayıyla gösterilen yazımından ayrı kalan kelimeler döner.
 */
export function ayriCekimler(kelimeler) {
    const kok = new Set();
    for (const k of kelimeler) if (k.sayili && k.ayri) for (const g of govdeler(k.kaynak, k.bizim).keys()) kok.add(g);
    const l = [...kok], dizin = new Map(), aday = [];
    for (const k of kelimeler) {
        const h = sesleri(k.kaynak);
        if (!l.some((g) => h.includes(g))) continue;
        const g = govdeler(k.kaynak, k.bizim);
        if (!k.sayili) { aday.push([k, g]); continue; }
        for (const [x, y] of g) if (kok.has(x)) (dizin.get(x) ?? dizin.set(x, []).get(x)).push({ ...y, k });
    }
    const o = [];
    for (const [k, g] of aday) {
        const es = [...g].flatMap(([x, y]) => (dizin.get(x) ?? []).map((e) => ({ kat: Math.max(e.kat, y.kat), ayni: e.yazi === y.yazi, k: e.k }))), en = Math.min(...es.map((e) => e.kat)), yakin = es.filter((e) => e.kat === en);
        if (yakin.length && yakin.every((e) => e.k.ayri && !e.ayni)) o.push([k, yakin[0].k]);
    }
    return o;
}
