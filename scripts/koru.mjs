// Mushafın kapısı. Metin yazılmadan önce her kelime kaynağıyla karşılaştırılır; üç kuraldan biri bile bozulursa dosya yazılmaz.
//
//   1. Okunuş değişmez. Kaynağın her sesi aynı sırada, aynı harekeyle yerindedir (okunus.mjs).
//   2. Harf boşuna değişmez. Ya basılı sayım ister, ya aynı kelime başka bir ayette sayımla öyle kanıtlanmıştır, ya da aşağıda adıyla yazılıdır.
//   3. Aynı kelime aynı yazılır. Bir ayette sayımla kanıtlanan yazım, elif sayımı olmayan ayetlerde de kullanılır; ön eki, hâl eki ya da
//      çekimi değişse de kelime aynı kelimedir (cekim.mjs).
//
// Yöntem README'deki şemadır. Dayanağı kitabın birinci ekinin ilk paragrafı: "belirli kelimelerin eşsiz yazımı, belirli kelimelerin
// içindeki belirli harflerin yokluğu veya kasıtlı değiştirilmesi". Kelime bir yerde farklı yazılabilir, ama hep aynı okunur.
import { CLASS_OF, countOf, toPlain } from '../src/utils/letters.js';
import { ayriCekimler } from './cekim.mjs';
import { esle } from './esle.mjs';
import { okunusAyni } from './okunus.mjs';

/** Sayımla kanıtlanan kelimenin başka çekimleri: sayımın gösterdiği ayet, sonra aynı yazılan yerler */
export const CEKIMLER = {
    '2:62 والصبين': ['5:69 والصبون'], // Sâbiîn; Sâbiûn
    '2:282 تسموا': ['41:38 يسمون', '41:49 يسم'], // tes'emû; yes'emûne, yes'emu
    '7:131 طايرهم': ['6:38 طاير', '17:13 طايره', '27:47 طايركم', '36:19 طايركم'], // tâiruhum; tâir, tâirahu, tâirukum
    '11:9 ليوس': ['17:83 يوسا', '41:49 فيوس'], // leyeûsun; yeûsen, feyeûsun
    '12:97 خطين': ['69:37 الخطون'], // hâtıîn; el-hâtıûn
    '13:29 ماب': ['78:22 مابا', '78:39 مابا'], // meâb; meâben
    '13:33 تنبونه': ['6:143 نبونى'], // tunebbiûnehu; nebbiûnî
    '14:37 افدة': ['46:26 وافدة'], // ef'ideten; ve ef'ideten
    '32:9 والافدة': ['104:7 الافدة'], // ve'l-ef'idete; el-ef'ideti
};
/** Harfini basılı bir sayımın istemediği kelimeler ve dayanakları */
export const SAYIMSIZ = {
    '2:245 ويبسط': 'kaynak sad harfinin üstüne küçük bir sin koyar, okunuşu sin',
    '4:171 واحد': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '7:196 وليى': 'kaynakta küçük harf olan ye, nüshalarda harf',
    '12:101 وليى': 'kaynakta küçük harf olan ye, nüshalarda harf',
    '17:6 وامددناكم': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '18:110 واحد': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '22:30 الاوثان': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '22:34 واحد': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '23:112 قال': 'nüshalarda elifle, okunuşu aynı',
    '23:114 قال': 'nüshalarda elifle, okunuşu aynı',
    '25:25 بالغمام': 'kaynağın kendisi 2:57 ile 2:210’da elifle yazar, okunuşu aynı',
    '25:49 لنحيى': 'kaynakta küçük harf olan ye, nüshalarda harf',
    '27:36 فماءاتنى': 'kaynakta küçük harf olan ye, nüshada harf',
    '45:8 ءايات': 'uzun elif harf olarak yazılı, okunuşu aynı',
    '46:33 يحيى': 'kaynakta küçük harf olan ye, nüshalarda harf',
    '75:40 يحيى': 'kaynakta küçük harf olan ye, 46:33 ile aynı kelime',
};
/** Sayının gösterdiği kelimenin çekimi olduğu hâlde kaynağın harfleriyle bırakılan üç yer; baktığımız eski nüshalar da böyle yazar */
export const AYRI = {
    '6:22 شركاوكم': '10:28’de hemzeyi sayı ister; nüsha burada vavı yazar',
    '33:14 سيلوا': '2:108’de elifi sayı ister; nüshalar burada elifsiz yazar',
    '81:8 سيلت': '2:108’de elifi sayı ister; nüshalar burada elifsiz yazar',
};
/** Kaynağın küçük bir işaretle anlattığı, harekeyle yazılamayan dört okuyuş: genizden nun, imale, yumuşak hemze, dudak işareti */
export const ISARETLI = ['21:88 نجى', '11:41 مجرىها', '41:44 ءاعجمى', '12:11 تامنا'];

/** Sayılan hemzeyi taşıyan ye'nin ya da vavın yazılmadığı kelimeler. Dayanakları docs/kanitlar.tr.md'de */
export const HARFSIZ = ['3:120 سياة', '7:95 السياة', '7:131 سياة', '7:204 قرء', '84:21 قرء', '10:28 وشركاءكم'];
/** Hemzesi elif ve ye ile yazılan kelimeler: "lein", "ci'te", "suile"; eski nüshalarda böyledir */
const ELIF_YE = /^(و?لاين|(ما)?جايت(كم|نا)|(كما)?سايل)$/;
/** Yalnız ما ve ön ekleri ardından gelen kelimeye bitişir */
const MA = /^[وف]?(ما|بما|كما|لما|مما|عما|فيما)$|^اف?ما$/;

const HEMZE = '\u0654', DUZ = { 'أ': 'ا', 'إ': 'ا', 'آ': 'ا', 'ٱ': 'ا', 'ؤ': 'و', 'ئ': 'ي' };
/** Kaynağın kendi harfleri, yalnız yazım kuralıyla: yüzen hemze satırda, bir harfin üstündeki hemze o harfin düz hâlinde */
export function kendiHarfleri(w) {
    const h = [...w.normalize('NFC')].filter((c) => c === HEMZE || CLASS_OF[c]);
    return h.map((c, i) => (c === HEMZE ? 'ء' : c === 'ئ' && i === h.length - 1 ? 'ى' : DUZ[c] ?? c)).join('');
}
/** Aynı kelime mi: harfleri ve içindeki seslileri aynı olmalı; son hareke cümledeki yerine göre değişir, baştaki şedde önceki kelimedendir */
const kimligi = (w) => w.normalize('NFC').replace(/[\u0653\u06D6-\u06ED]/g, '').replace(/[\u064B-\u0652]+$/, '').replace(/^(.)([\u064B-\u0650]*)\u0651/, '$1$2');

/** Üç kurala uymayan yerler; mushaf doğruysa boş liste döner. farklar: hangi yazım farkı kaç kelimede, elle: elle yazılan kelimeler; belgeler için */
export function denetle(kaynak, bizim, sayimlar) {
    const say = {}, sorun = [], farklar = {}, elle = [], hepsi = [], kelimeler = new Map(), kalan = new Set([...Object.keys(SAYIMSIZ), ...Object.entries(CEKIMLER).flat(2), ...ISARETLI]), harfsiz = new Set(HARFSIZ);
    for (const grup of Object.values(sayimlar)) for (const s in grup) for (const h in grup[s]) for (const v in grup[s][h]) if (v !== '0') (say[`${s}:${v}`] ??= []).push([CLASS_OF[h], grup[s][h][v]]);
    const elif = (yer) => (say[yer] ?? []).some(([h]) => h === 'ا');
    for (const s in bizim) for (const v in bizim[s]) {
        const yer = `${s}:${v}`, l = bizim[s][v].split(' '), degisen = [];
        for (const x of esle(yer, kaynak[s][v], bizim[s][v]).satirlar) {
            const ad = `${yer} ${x.bizim}`, parca = x.kaynak.split(' '), kendi = parca.map(kendiHarfleri), asil = kendi.join('');
            if (x.islem.some((i) => i === 'elle' || i === 'okunus')) elle.push(`${ad} ${x.yazi}`);
            else {
                const r = okunusAyni(x.kaynak.replaceAll(' ', ''), x.yazi);
                if (!r) sorun.push(`${ad}: okunuşu kaynaktan ayrı (${x.kaynak} → ${x.yazi})`);
                else for (const f of r) {
                    (farklar[f] ??= []).push([yer, x]);
                    if (f.endsWith('yazılmamış') && !kalan.delete(ad)) sorun.push(`${ad}: ${f} (${x.kaynak} → ${x.yazi})`);
                }
            }
            const son = x.bizim.startsWith(kendi.slice(0, -1).join('')) ? x.bizim.slice(kendi.slice(0, -1).join('').length) : x.bizim, k = kimligi(parca.at(-1));
            const o = kelimeler.get(k) ?? kelimeler.set(k, { asil: kendi.at(-1), sayili: new Set(), sayimsiz: [] }).get(k);
            if (elif(yer)) o.sayili.add(son); else o.sayimsiz.push([yer, son]);
            hepsi.push({ ad, kaynak: parca.at(-1), bizim: son, sayili: elif(yer), ayri: asil !== x.bizim });
            if (x.islem.includes('bitisik') && !MA.test(toPlain(parca[0]))) sorun.push(`${ad}: ما sözü olmadan bitişik yazılmış (${x.kaynak})`);
            if (x.islem.some((i) => i === 'ye-yerine-elif' || i === 'koltuk-yerine') && !harfsiz.delete(ad)) sorun.push(`${ad}: hemzeyi taşıyan harf yazılmamış, dayanağı yazılı değil (${x.kaynak})`);
            if (x.islem.includes('elif-ve-ye') && !ELIF_YE.test(x.bizim)) sorun.push(`${ad}: elif ve ye ile yazılmış, dayanağı yazılı değil (${x.kaynak})`);
            if (asil === x.bizim || kalan.delete(ad)) continue;
            if (elif(yer)) degisen.push([x.no - 1, asil, ad]);
            else if ((say[yer] ?? []).every(([h, n]) => countOf(l.map((w, i) => (i === x.no - 1 ? asil : w)).join(' '), h) === n)) o.bekleyen = [...(o.bekleyen ?? []), [yer, son, ad, x.kaynak]];
        }
        // Elif sayımı olan ayette her değişiklik gereklidir: hiçbiri, tek başına ya da ötekilerle birlikte, sayımı bozmadan geri alınamaz
        for (let k = 1; k < 2 ** degisen.length; k++) {
            const geri = degisen.filter((_, i) => k & (2 ** i)), t = [...l];
            for (const [i, asil] of geri) t[i] = asil;
            if (say[yer].every(([h, n]) => countOf(t.join(' '), h) === n)) sorun.push(`${geri.map(([, , ad]) => ad).join(', ')}: harfi kaynaktan ayrı, sayım istemiyor`);
        }
    }
    for (const o of kelimeler.values()) {
        const kanit = o.sayili.size === 1 && !o.sayili.has(o.asil) ? [...o.sayili][0] : null;
        for (const [, son, ad, k] of o.bekleyen ?? []) if (son !== kanit) sorun.push(`${ad}: harfi kaynaktan ayrı (${k}), dayanağı yazılı değil`);
        if (kanit) for (const [yer, son] of o.sayimsiz) if (son !== kanit) sorun.push(`${yer} ${son}: aynı kelime sayımla ${kanit} diye kanıtlı`);
    }
    const ayri = new Set(Object.keys(AYRI));
    for (const [k, es] of ayriCekimler(hepsi)) if (!ayri.delete(k.ad)) sorun.push(`${k.ad}: ${es.ad} ile aynı kelimenin çekimi, yazımı ayrı`);
    for (const ad of [...kalan, ...harfsiz, ...ayri]) sorun.push(`${ad}: listede duruyor ama metinde yok ya da gerekmiyor`);
    return { sorun, farklar, elle };
}
