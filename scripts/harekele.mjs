// Harekeli mushafı üretir: kaynak metnin harekelerini bizim metnin harflerine taşır.
// Bir kelime yerleşmezse, bir sayım tutmazsa ya da bir kelimenin okunuşu değişirse (okunus.mjs) dosya yazılmaz.
//   npm run harekele
import fs from 'node:fs';
import { CLASS_OF, countOf } from '../src/utils/letters.js';
import { esle, harekeSil } from './esle.mjs';
import { ayetler, harekesiz, kaynakMetin, okuJson, yol } from './kaynak.mjs';
import { okunusAyni } from './okunus.mjs';

const { metin: kaynak } = kaynakMetin(), cikti = {}, takilan = [];
for (const [s, v, bizim] of ayetler(harekesiz())) {
    const r = esle(`${s}:${v}`, kaynak[s][v], bizim);
    takilan.push(...r.takilan);
    (cikti[s] ??= {})[v] = r.satirlar.map((x) => x.yazi).join(' ');
    if (harekeSil(cikti[s][v]) !== bizim) takilan.push(`${s}:${v} harfler farklı`);
    for (const x of r.satirlar) if (!x.islem.includes('elle') && !okunusAyni(x.kaynak.replaceAll(' ', ''), x.yazi)) takilan.push(`${s}:${v} ${x.bizim}: okunuşu kaynaktan ayrı (${x.kaynak} → ${x.yazi})`);
}
for (const grup of Object.values(okuJson('src/assets/counts.json'))) for (const s in grup) for (const h in grup[s]) for (const v in grup[s][h]) {
    if (v !== '0' && countOf(cikti[s][v], CLASS_OF[h]) !== grup[s][h][v]) takilan.push(`${s}:${v} ${h} sayımı tutmuyor`);
}
if (takilan.length) {
    console.error(`Yazılmadı, ${takilan.length} sorun var:\n${takilan.join('\n')}`);
    process.exit(1);
}
fs.writeFileSync(yol('src/assets/quranwithdiacritics.json'), JSON.stringify(cikti, null, 2));
console.log(`Harekeli mushaf yazıldı: ${[...ayetler(cikti)].length} ayet`);
