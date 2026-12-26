// Her harfe kendi rengi. Birlikte sayılan yazımlar (letters.js: CLASS_OF) aynı rengi alır.
// Renkler, mushafta sık yan yana gelen ve sık geçen harfler birbirinden en uzak rengi alacak
// şekilde seçildi; hepsinin beyaz üzerindeki kontrastı en az 3:1. Siyah yalnız elifin.
import { CLASS_OF, letters } from '../src/utils/letters.js';

export const HARF_RENGI = {
    'ا': '#111111', 'ب': '#4b0f96', 'ت': '#c38700', 'ث': '#7800e1', 'ج': '#8769c3', 'ح': '#ff00ff', 'خ': '#e15af0',
    'د': '#006900', 'ذ': '#5a96e1', 'ر': '#00a500', 'ز': '#78873c', 'س': '#b400a5', 'ش': '#d21e78', 'ص': '#968796',
    'ض': '#785a3c', 'ط': '#d26969', 'ظ': '#1e5ad2', 'ع': '#ff00c3', 'غ': '#964b87', 'ف': '#006996', 'ق': '#a578ff',
    'ك': '#c378b4', 'ل': '#ff0000', 'م': '#0087ff', 'ن': '#960000', 'ه': '#b400ff', 'و': '#00a5a5', 'ي': '#0000ff',
};
const HARFLER = Object.keys(HARF_RENGI);

// Lam-elif tek şekildir (لا), iki harf ayrı çizilirse U gibi olur. Şekil iki kez çizilir: biri lam'ın, biri elifin
// koluna kırpılır. Sınırlar em biriminde: [sağdan uzaklık, üstten uzaklık]. bas: kelime ya da parça başında, orta:
// bağlanan harften sonra. 0: elifin işareti üstte, 1: esresi altta, 2: elif işaretsiz, üstteki işaretler lam'ın.
const ELIF_KOLU = {
    bas: [[.28, -.4], [.28, .45], [.24, .47], [.14, .945], [.05, .99], [.05, 1.12], [.112, 1.12], [.155, .988], [.22, .96], [.5, .92]],
    orta: [[.4, -.4], [.4, .42], [.32, .5], [.26, .65], [.245, .85], [.255, .95], [.29, 1.01], [.35, .95], [.62, .87]],
};
const YALIN_KOL = { bas: [[.5, .51], [.45, .55], [.35, .66], [.25, .78]], orta: [[.56, .51], [.5, .53], [.4, .62], [.33, .72], [.27, .83]] };
const ALTTAKI_ESRE = { bas: [[.5, 1.255], [.295, 1.255], [.295, 1.9]], orta: [[.62, 1.275], [.36, 1.275], [.36, 1.9]] };
const nokta = ([sag, ust]) => `calc(100% - ${sag}em) ${ust}em`;
const lamElifStili = ['bas0', 'bas1', 'bas2', 'orta0', 'orta1', 'orta2'].map((ad) => {
    const b = ad.slice(0, -1), tur = Number(ad.at(-1));
    const ust = tur ? [...YALIN_KOL[b], ...ELIF_KOLU[b].slice(b === 'bas' ? 3 : 5)] : ELIF_KOLU[b];
    const kol = [...ust, ...(tur === 1 ? [...ALTTAKI_ESRE[b], [.9, 1.9]] : [[.9, ust.at(-1)[1]]]), [.9, tur ? .51 : -.4]];
    const cerceve = [[-.3, -.4], [1.2, -.4], [1.2, 2], [-.3, 2], [-.3, -.4]];
    return `.${ad} u{clip-path:polygon(evenodd,${[...cerceve, ...kol, kol[0], cerceve[0]].map(nokta).join()})}.${ad} b{clip-path:polygon(${kol.map(nokta).join()})}`;
}).join('');

// Yazı tipinin liga özelliği iki harfi tek şekilde birleştirir (الله, على, لح...); kapanınca her harf ayrı
// boyanabilir. calt ise küçük üst elife yer açar, açık kalmalı; yalnız harf birleştirdiği parçalarda (k) kapanır.
// Ayet gülünü de liga çizer, o yüzden yalnız harflerde kapalı. Kelime arası, metin 607. sayfada
// bitsin, renk seti 608. sayfaya gelsin diye.
export const RENK_STILI = `p{word-spacing:-.21pt}i{font-style:normal;font-feature-settings:"liga" 0}.k{font-feature-settings:"liga" 0,"calt" 0}.w{white-space:nowrap}.l{position:relative}.l i,.l b{font-weight:400;font-feature-settings:"liga" 1}.l u{text-decoration:none}.l b{position:absolute;top:0;right:0;line-height:normal}${lamElifStili}h2,.n{color:#6b7280;border-color:#9ca3af}
.r{break-before:page;display:grid;grid-template-columns:repeat(4,1fr);text-align:center;line-height:1.5}.r div{height:25mm;font-size:30pt}.r small{display:block;font-size:15pt;line-height:1.2;word-spacing:3pt}\n${HARFLER.map((h, i) => `.h${i}{color:${HARF_RENGI[h]}}`).join('')}`;

const AYRIK = 'اءدذرزوةى'; // kendinden sonraki harfe bağlanmaz

/** calt'ın birleştirdiği parçalar. Hepsi bağlanmayan bir harften sonra başlar, yani bölmek bitişmeyi bozmaz. */
const birlesir = (once, parca) => (/[ورز]/.test(once) && /^[بتفقكلن]ى/.test(parca)) || (/[ور]/.test(once) && /^ك[ال]/.test(parca)) || /^ف?لله$/.test(parca);

function kelimeBoya(kelime) {
    const h = letters(kelime);
    let out = kelime.slice(0, h[0]?.start), lamElif = false;
    for (let i = 0, j; i < h.length; i = j) {
        for (j = i + 1; j < h.length && !AYRIK.includes(h[j - 1].ch);) j++;
        const k = birlesir(h[i - 1]?.ch || '', h.slice(i, j).map((x) => x.ch).join('')) ? ' k' : '';
        // كل / كا: yalnız kef ayrılır, ardından gelen harfler üst elife yer açabilsin (وَكَلِمَٰتِهِ)
        h.slice(i, j).forEach((x, n) => {
            const yazi = kelime.slice(x.start, x.end), sonraki = h[i + n + 1];
            if (n && h[i + n - 1].ch === 'ل' && x.ch === 'ا') return; // lam ile birlikte yazıldı
            if (x.ch === 'ل' && sonraki?.ch === 'ا') {
                const elif = kelime.slice(sonraki.start, sonraki.end), [L, E] = [x, sonraki].map((y) => `h${HARFLER.indexOf(y.cls)}`);
                // ilk ikisi lam renginde ve lam koluna kırpılı, b elif renginde ve elif koluna; \u200D orta biçimi verir
                out += `<span class="l ${n ? 'orta' : 'bas'}${/[\u0650\u064D]/.test(elif) ? 1 : elif.length === 1 ? 2 : 0}"><u class="${L}"><i class="${L}">${yazi}</i><i class="${E}">${elif}</i></u><b class="${E}">${n ? '\u200D' : ''}${yazi}${elif}</b></span>`;
                lamElif = true;
                return;
            }
            const ek = n && h[i].ch === 'ك' && h[i + 1].ch !== 'ى' ? '' : k;
            out += `<i class="h${HARFLER.indexOf(x.cls)}${ek}">${yazi}</i>`;
        });
    }
    return lamElif ? `<span class="w">${out}</span>` : out;
}

/** Metindeki her harfi, üzerindeki işaretlerle birlikte, kendi renginin sınıfına sarar. */
export const boya = (metin) => metin.normalize('NFC').split(' ').map(kelimeBoya).join(' ');

/** Son sayfa: 28 harfin rengi, altında onunla birlikte sayılan ve metinde geçen öbür yazımlar.
 *  Yazı tipi tek duran ي'yi noktasız, ى gibi çizer; aynı şekil iki kez görünmesin diye noktalısı uzatmayla yazılır. */
export const renkSeti = (metin) => `<section class="r">${HARFLER.map((h) => `<div>${boya(h)}<small>${boya(Object.keys(CLASS_OF).filter((c) => CLASS_OF[c] === h && c !== h && metin.includes(c)).join(' ').replace('ى', 'يـ'))}</small></div>`).join('')}</section>`;
