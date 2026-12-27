import harekeli from '../assets/quranwithdiacritics.json';
import harekesiz from '../assets/quran.json';
import counts from '../assets/counts.json';
import { CLASS_OF, countOf, letters, parcala, toPlain, valueOf } from './letters';
import { harekeSil } from '../../scripts/esle.mjs';

const her = (fn) => Object.entries(harekeli).forEach(([s, ayetler]) => Object.entries(ayetler).forEach(([v, t]) => fn(s, v, t)));
const siniflar = (t) => [...toPlain(t)].map((c) => (c === ' ' ? ' ' : CLASS_OF[c])).join('');
const HAREKE = /[\u064B-\u0652\u0670]/g; // tenvin, üstün, ötre, esre, şedde, cezm, çeker
const CIZGI = 'ـ'; // harfi yazılmayan hemzenin harekesini taşıyan bağ çizgisi

test('harekeli metin counts.json ile tam tutar', () => {
    const tutmayan = [];
    let n = 0;
    Object.values(counts).forEach((grup) => Object.entries(grup).forEach(([s, harfler]) => Object.entries(harfler).forEach(([h, ayetler]) => Object.entries(ayetler).forEach(([v, beklenen]) => {
        if (v === '0') return;
        n++;
        if (countOf(harekeli[s][v], CLASS_OF[h]) !== beklenen) tutmayan.push(`${s}:${v} ${h}`);
    }))));
    expect(n).toBe(7740);
    expect(tutmayan).toEqual([]);
});

test('harekeler ve bağ çizgisi silinince harekesiz metin harfi harfine geri gelir', () => {
    const farkli = [];
    her((s, v, t) => { if (harekeSil(t) !== harekesiz[s][v] || toPlain(t) !== harekesiz[s][v]) farkli.push(`${s}:${v}`); });
    expect(farkli).toEqual([]);
});

test('metinde harf, hareke ve bağ çizgisinden başka bir şey yok', () => {
    // sayılan hemze satırda ء, sayılmayan hemzenin harfi yazılmaz: ئ ؤ أ إ آ ٱ, küçük harf, med ve durak işareti geçmez
    const yabanci = new Set();
    her((s, v, t) => { [...t.replace(HAREKE, '').replaceAll(CIZGI, ''), ...harekesiz[s][v]].forEach((c) => { if (!'ءابةتثجحخدذرزسشصضطظعغفقكلمنهويى '.includes(c)) yabanci.add(c); }); });
    expect([...yabanci]).toEqual([]);
});

test('bağ çizgisi yalnız bir harekeyi taşır, harf arasında boş durmaz', () => {
    const bos = [];
    her((s, v, t) => { if (/(^| )ـ|ـ(?![\u064B-\u0652])/.test(t)) bos.push(`${s}:${v}`); });
    expect(bos).toEqual([]);
});

test('her harfte en çok bir ses vardır, harekeler üst üste binmez', () => {
    // bir ünlü ya da tenvin (şeddeyle birlikte olabilir) ya da cezm; uzun a için ayrıca çeker
    const cakisan = [];
    her((s, v, t) => {
        if (t !== t.normalize('NFC')) cakisan.push(`${s}:${v} NFC değil`);
        t.split(/(?=[^\u064B-\u0652\u0670])/).forEach((x) => { if (!/^.(?:[\u064B-\u0650]?\u0651?|\u0652)\u0670?$/.test(x)) cakisan.push(`${s}:${v} ${x}`); });
    });
    expect(cakisan).toEqual([]);
});

test('sayım harekeden ve kodlama biçiminden etkilenmez', () => {
    const farkli = [];
    her((s, v, t) => {
        const beklenen = siniflar(t);
        const bicimler = [t.normalize('NFD'), t.normalize('NFKC'), t.replace(/[\u064B-\u0652]/g, ''), t.replace(/(?<=\S)(?=\S)/g, '\u200D')];
        if (bicimler.some((b) => siniflar(b) !== beklenen)) farkli.push(`${s}:${v}`);
    });
    expect(farkli).toEqual([]);
});

test('harf aralıkları metni eksiksiz kaplar', () => {
    const t = harekeli['50']['1'];
    expect(letters(t).map((h) => t.normalize('NFC').slice(h.start, h.end)).join('')).toBe(t.normalize('NFC').replace(/ /g, ''));
});

test('boyama metni değiştirmez', () => {
    const farkli = [];
    her((s, v, t) => { if (parcala(t, 'المر').map((x) => x.yazi).join('') !== t.normalize('NFC')) farkli.push(`${s}:${v}`); });
    expect(farkli).toEqual([]);
});

test('değer hesabı', () => {
    expect(valueOf('وَاحِد')).toBe(19);
    expect(valueOf(harekeli['1']['1'])).toBe(786);
});
