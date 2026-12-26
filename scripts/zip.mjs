// Bağımlılıksız küçük ZIP yazıcı (Excel ve EPUB birer ZIP dosyasıdır).
// Tarih sabittir: aynı içerik her zaman aynı dosyayı, aynı özeti verir.
import zlib from 'node:zlib';

const SAAT = 0, GUN = ((2026 - 1980) << 9) | (12 << 5) | 26;

/** dosyalar: [ad, içerik, sıkıştırılsın mı] */
export function zip(dosyalar) {
    const govde = [], dizin = [];
    let konum = 0;
    for (const [ad, icerik, sikistir = true] of dosyalar) {
        const isim = Buffer.from(ad), ham = Buffer.isBuffer(icerik) ? icerik : Buffer.from(icerik);
        const veri = sikistir ? zlib.deflateRawSync(ham, { level: 9 }) : ham;
        const ortak = Buffer.alloc(26);
        [[20, 0], [0x0800, 2], [sikistir ? 8 : 0, 4], [SAAT, 6], [GUN, 8]].forEach(([x, i]) => ortak.writeUInt16LE(x, i));
        ortak.writeUInt32LE(zlib.crc32(ham), 10);
        ortak.writeUInt32LE(veri.length, 14);
        ortak.writeUInt32LE(ham.length, 18);
        ortak.writeUInt16LE(isim.length, 22);
        const yerel = Buffer.concat([Buffer.from([0x50, 0x4b, 3, 4]), ortak, isim, veri]);
        const kuyruk = Buffer.alloc(14);
        kuyruk.writeUInt32LE(konum, 10);
        dizin.push(Buffer.concat([Buffer.from([0x50, 0x4b, 1, 2, 20, 0]), ortak, kuyruk, isim]));
        govde.push(yerel);
        konum += yerel.length;
    }
    const d = Buffer.concat(dizin), son = Buffer.alloc(22);
    son.writeUInt32LE(0x06054b50, 0);
    son.writeUInt16LE(dosyalar.length, 8);
    son.writeUInt16LE(dosyalar.length, 10);
    son.writeUInt32LE(d.length, 12);
    son.writeUInt32LE(konum, 16);
    return Buffer.concat([...govde, d, son]);
}
