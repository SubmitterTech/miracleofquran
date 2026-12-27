// Betiklerin ortak kapısı: kaynak metin, bizim metin, kitabın sayımları.
// Node 22.7 ya da daha yenisi gerekir.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const KOK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const yol = (...p) => path.join(KOK, ...p);
export const oku = (p) => fs.readFileSync(yol(p), 'utf8');
export const okuJson = (p) => JSON.parse(oku(p));

/**
 * 9:128 ve 9:129 ayet değildir, metne sonradan eklenmiştir. Tanzil'in dosyası yalnız olduğu gibi dağıtılabildiği için
 * orada dururlar; burada okunurken atılırlar.
 */
export const EKLEME = ['9:128', '9:129'];

/**
 * Kaynak dosya bu iki sureyi التوبة ve الإسراء diye adlandırır. Doğru adları Berâeh ve Benî İsrail'dir (src/utils/sureler.js);
 * ikisi de surenin kendi sözüdür (9:1, 17:2) ve metindeki gibi yazılır.
 */
const DOGRU_AD = { 9: 'براءة', 17: 'بنى اسرءيل' };

/** Çıkış metni: Tanzil Uthmani, iki ekleme olmadan. Döner: { metin: {sure: {ayet: metin}}, adlar: {sure: ad} } */
export function kaynakMetin() {
    const metin = {}, adlar = {};
    let s = 0;
    for (const m of oku('src/assets/quran-uthmani.xml').matchAll(/<sura index="(\d+)" name="([^"]*)"|<aya index="(\d+)" text="([^"]*)"/g)) {
        if (m[1]) { s = m[1]; adlar[s] = DOGRU_AD[s] ?? m[2]; metin[s] = {}; } else if (!EKLEME.includes(`${s}:${m[3]}`)) metin[s][m[3]] = m[4];
    }
    return { metin, adlar };
}

export const harekesiz = () => okuJson('src/assets/quran.json');
export const harekeli = () => okuJson('src/assets/quranwithdiacritics.json');

/** Kitabın bir harf için sayımı: { sure: { ayet: sayı } }, yalnız o harfin sayıldığı sureler. */
function kitapSayimi(...yazimlar) {
    const o = {};
    for (const grup of Object.values(okuJson('src/assets/counts.json'))) for (const s in grup) for (const h of yazimlar) if (grup[s][h]) o[s] = { ...grup[s][h] };
    for (const s in o) delete o[s]['0'];
    return o;
}
export const kitapElif = () => kitapSayimi('ا'); // 13 sure
export const kitapYe = () => kitapSayimi('ي', 'ى'); // 19. ve 36. sure

/** Bütün ayetleri mushaf sırasıyla gezer. */
export function* ayetler(m) {
    for (const s of Object.keys(m).map(Number).sort((a, b) => a - b)) for (const v of Object.keys(m[s]).map(Number).sort((a, b) => a - b)) yield [s, v, m[s][v]];
}
