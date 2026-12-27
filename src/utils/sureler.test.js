import { SURE_ADLARI, SURE_ANLAMLARI, YAYGIN_ADLARI } from './sureler';

test('114 surenin adı çevirinin içindekiler listesindeki gibidir', () => {
    expect([SURE_ADLARI, SURE_ANLAMLARI].map((l) => new Set(l).size)).toEqual([114, 114]);
    const ad = (...l) => l.map((s) => SURE_ADLARI[s - 1]);
    // yaygın baskılardan ayrılanlar
    expect(ad(9, 17, 40, 76, 94, 111)).toEqual(['Berã’eh', 'Benî İsrail', 'Ğãfir', 'El-İnsan', 'El-Şarh', 'El-Mesed']);
    expect(SURE_ADLARI.filter((x) => /^Al-/.test(x))).toEqual([]);
    Object.values(YAYGIN_ADLARI).forEach((x) => expect(SURE_ADLARI).not.toContain(x));
});
