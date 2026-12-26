// Yazı tipinin üst üste bindirdiği ya da birbirine değdirdiği harekeleri, basılmış PDF'te birbirinden ayırır.
// Şekillerin gerçek çizgilerine bakar, yakın düşen işareti en küçük kaydırmayla açar. Metin ve satırlar değişmez.
import zlib from 'node:zlib';

const ARALIK = .02; // iki işaret arasında bırakılan en küçük boşluk, em
const HARFTEN = .004; // işaretle harf arasında
const EN_COK = .3; // bir işaret en çok bu kadar kayar
const KAYDIRMALAR = [];
for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) if (Math.hypot(x, y) <= EN_COK * 100) KAYDIRMALAR.push([x / 100, y / 100]);
KAYDIRMALAR.sort((a, b) => Math.hypot(...a) - Math.hypot(...b));

/** TrueType yazı tipinin glif çizgileri: numara -> { c: çokgenler, kutu: [sol, alt, sağ, üst] }, em biriminde. */
function cizgiOkuyucu(b) {
    const T = {}, bellek = new Map();
    for (let i = 0; i < b.readUInt16BE(4); i++) T[b.toString('latin1', 12 + 16 * i, 16 + 16 * i)] = b.readUInt32BE(20 + 16 * i);
    const em = b.readUInt16BE(T.head + 18), uzun = b.readInt16BE(T.head + 50);
    const yer = (g) => T.glyf + (uzun ? b.readUInt32BE(T.loca + 4 * g) : 2 * b.readUInt16BE(T.loca + 2 * g));
    const oku = (g) => {
        if (bellek.has(g)) return bellek.get(g);
        const c = [];
        let p = yer(g);
        if (yer(g + 1) > p) {
            const adet = b.readInt16BE(p);
            p += 10;
            if (adet >= 0) {
                const sonlar = Array.from({ length: adet }, (_, i) => b.readUInt16BE(p + 2 * i)), n = sonlar.at(-1) + 1, bayrak = [];
                p += 2 * adet;
                p += 2 + b.readUInt16BE(p);
                while (bayrak.length < n) { const f = b[p++]; bayrak.push(f); if (f & 8) for (let k = b[p++]; k > 0; k--) bayrak.push(f); }
                const eksen = (kisa, ayni) => { let v = 0; return bayrak.map((f) => { if (f & kisa) v += f & ayni ? b[p++] : -b[p++]; else if (!(f & ayni)) { v += b.readInt16BE(p); p += 2; } return v / em; }); };
                const X = eksen(2, 16), Y = eksen(4, 32);
                let bas = 0;
                for (const son of sonlar) {
                    const q = [];
                    for (let i = bas; i <= son; i++) {
                        const j = i === son ? bas : i + 1;
                        q.push([X[i], Y[i], bayrak[i] & 1]);
                        if (!(bayrak[i] & 1) && !(bayrak[j] & 1)) q.push([(X[i] + X[j]) / 2, (Y[i] + Y[j]) / 2, 1]);
                    }
                    bas = son + 1;
                    if (q.length < 3) continue;
                    while (!q[0][2]) q.push(q.shift());
                    c.push(q.flatMap((a, i) => {
                        if (a[2]) return [[a[0], a[1]]];
                        const o = q[i - 1], s = q[(i + 1) % q.length];
                        return [.25, .5, .75].map((t) => [0, 1].map((k) => (1 - t) ** 2 * o[k] + 2 * t * (1 - t) * a[k] + t * t * s[k]));
                    }));
                }
            } else {
                for (let f = 32; f & 32;) {
                    f = b.readUInt16BE(p);
                    const alt = b.readUInt16BE(p + 2), [dx, dy] = f & 1 ? [b.readInt16BE(p + 4), b.readInt16BE(p + 6)] : [b.readInt8(p + 4), b.readInt8(p + 5)];
                    p += f & 1 ? 8 : 6;
                    const s = Array.from({ length: f & 8 ? 1 : f & 64 ? 2 : f & 128 ? 4 : 0 }, () => { p += 2; return b.readInt16BE(p - 2) / 16384; });
                    const m = s.length === 4 ? s : s.length === 2 ? [s[0], 0, 0, s[1]] : [s[0] ?? 1, 0, 0, s[0] ?? 1];
                    for (const k of oku(alt).c) c.push(k.map(([x, y]) => [m[0] * x + m[2] * y + dx / em, m[1] * x + m[3] * y + dy / em]));
                }
            }
        }
        const n = c.flat(), kutu = n.length ? [0, 1].map((k) => Math.min(...n.map((q) => q[k]))).concat([0, 1].map((k) => Math.max(...n.map((q) => q[k])))) : null;
        bellek.set(g, { c, kutu });
        return bellek.get(g);
    };
    return oku;
}

const icinde = (c, x, y) => {
    let w = 0;
    for (const k of c) for (let i = 0, j = k.length - 1; i < k.length; j = i++) {
        const [ax, ay] = k[j], [bx, by] = k[i];
        if ((ay <= y) !== (by <= y) && ax + ((y - ay) / (by - ay)) * (bx - ax) > x) w += by > ay ? 1 : -1;
    }
    return w !== 0;
};

/** b şekli a'ya göre (dx, dy) uzaktayken aralarındaki boşluk; iç içelerse 0, sinirdan uzaksa Infinity. */
function boslukOlcer(cizgi) {
    const bellek = new Map();
    return (a, b, dx, dy, sinir) => {
        const A = cizgi(a), B = cizgi(b);
        if (!A.kutu || !B.kutu || A.kutu[0] - sinir > B.kutu[2] + dx || B.kutu[0] + dx - sinir > A.kutu[2] || A.kutu[1] - sinir > B.kutu[3] + dy || B.kutu[1] + dy - sinir > A.kutu[3]) return Infinity;
        const ad = `${a},${b},${Math.round(dx * 500)},${Math.round(dy * 500)}`;
        if (bellek.has(ad)) return bellek.get(ad);
        const C = B.c.map((k) => k.map(([x, y]) => [x + dx, y + dy]));
        let en = A.c.some((k) => k.some(([x, y]) => icinde(C, x, y))) || C.some((k) => k.some(([x, y]) => icinde(A.c, x, y))) ? 0 : Infinity;
        const olc = (P, Q) => {
            for (const k of P) for (const [x, y] of k) for (const q of Q) for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
                const [ax, ay] = q[j], ux = q[i][0] - ax, uy = q[i][1] - ay, boy = ux * ux + uy * uy;
                const t = boy ? Math.max(0, Math.min(1, ((x - ax) * ux + (y - ay) * uy) / boy)) : 0;
                en = Math.min(en, Math.hypot(x - ax - t * ux, y - ay - t * uy));
            }
        };
        if (en) { olc(A.c, C); olc(C, A.c); }
        bellek.set(ad, en);
        return en;
    };
}

const carp = (m, n) => [m[0] * n[0] + m[1] * n[2], m[0] * n[1] + m[1] * n[3], m[2] * n[0] + m[3] * n[2], m[2] * n[1] + m[3] * n[3], m[4] * n[0] + m[5] * n[2] + n[4], m[4] * n[1] + m[5] * n[3] + n[5]];

/** Yazı tipinin PDF'teki glif genişlikleri, em biriminde. */
function genislikler(sozluk) {
    const g = {};
    for (const m of (/\/W \[([\s\S]*)\]/.exec(sozluk)?.[1] || '').matchAll(/(\d+) \[([^\]]*)\]|(\d+) (\d+) ([\d.]+)/g)) {
        if (m[1]) m[2].trim().split(/\s+/).forEach((v, i) => { g[Number(m[1]) + i] = v / 1000; });
        else for (let i = Number(m[3]); i <= Number(m[4]); i++) g[i] = m[5] / 1000;
    }
    return g;
}

/** Sayfanın çizim komutlarındaki Hafs glifleri: numara, yer, boy ve komutun metindeki aralığı. hafs: yazı tipi adı -> genişlikler */
function glifler(akis, hafs) {
    const out = [], yigin = [];
    let ctm = [1, 0, 0, 1, 0, 0], satir = ctm, ilerleme = 0, font = '', boy = 0, sayi = [];
    for (const m of akis.matchAll(/\/Span<<[^>]*>|\/[A-Za-z0-9]+|<([0-9A-Fa-f]+)> Tj|-?[\d.]+|[A-Za-z*]+/g)) {
        const t = m[0];
        if (m[1]) {
            // Yeri verilmeyen glif, öncekinin genişliği kadar ilerideki yere çizilir
            for (let i = 0; hafs.has(font) && i < m[1].length; i += 4) {
                const g = parseInt(m[1].slice(i, i + 4), 16), k = carp(carp([1, 0, 0, 1, ilerleme, 0], satir), ctm), en = hafs.get(font)[g] || 0;
                out.push({ g, x: k[4], y: k[5], em: Math.hypot(k[0], k[1]) * boy, boy, isaret: !en && m[1].length === 4, bas: m.index, son: m.index + t.length, komut: t });
                ilerleme += en * boy;
            }
        } else if (/^-?[\d.]/.test(t)) { sayi.push(Number(t)); continue; } else if (t[0] === '/') { if (t.startsWith('/F')) font = t.slice(1); continue; }
        else if (t === 'q') yigin.push(ctm); else if (t === 'Q') ctm = yigin.pop(); else if (t === 'cm') ctm = carp(sayi.slice(-6), ctm);
        else if (t === 'Tf') boy = sayi.at(-1); else if (t === 'BT' || t === 'Tm' || t === 'Td') { satir = t === 'BT' ? [1, 0, 0, 1, 0, 0] : t === 'Tm' ? sayi.slice(-6) : carp([1, 0, 0, 1, ...sayi.slice(-2)], satir); ilerleme = 0; }
        sayi = [];
    }
    return out;
}

function akisiAyir(akis, hafs, bosluk) {
    // aynı yere iki kez çizilen şekil (iki renkli lam-elif) tek sayılır
    const tek = new Map();
    for (const a of glifler(akis, hafs)) {
        const ad = `${a.g},${a.x.toFixed(1)},${a.y.toFixed(1)}`;
        if (tek.has(ad)) tek.get(ad).kopya.push(a); else tek.set(ad, { ...a, kopya: [a], dx: 0, dy: 0 });
    }
    const l = [...tek.values()];
    const yakin = (a) => l.filter((b) => b !== a && Math.abs(b.x - a.x) < 1.6 * a.em && Math.abs(b.y - a.y) < 1.6 * a.em);
    const ara = (a, b, dx, dy) => bosluk(a.g, b.g, (b.x - a.x) / a.em + b.dx - dx, (b.y - a.y) / a.em + b.dy - dy, ARALIK);
    const siniri = (b) => (b.isaret ? ARALIK : HARFTEN) - 1e-6;
    // önce boşluğu yetmeyen işaretler; her turda yeri değişenin komşuları yeniden ölçülür
    for (let tur = 0; tur < 4; tur++) {
        let degisti = false;
        for (const a of l) {
            if (!a.isaret) continue;
            const k = yakin(a), dar = k.filter((b) => ara(a, b, a.dx, a.dy) < siniri(b));
            if (!dar.length) continue;
            const bul = (z, c) => KAYDIRMALAR.find(([x, y]) => c.every((b) => ara(z, b, x, y) >= siniri(b)));
            // değen iki işaretten az kayması yeten kayar
            const adaylar = [a, ...dar.filter((b) => b.isaret)].map((z) => [z, bul(z, z === a ? k : yakin(z))]).filter(([, v]) => v);
            if (!adaylar.length) continue;
            const [z, v] = adaylar.sort((p, q) => Math.hypot(...p[1]) - Math.hypot(...q[1]))[0];
            [z.dx, z.dy] = v;
            degisti = true;
        }
        if (!degisti) break;
    }
    const kayan = l.filter((a) => a.dx || a.dy), komutlar = kayan.flatMap((a) => a.kopya.map((c) => [c, a])).sort((p, q) => p[0].bas - q[0].bas);
    let out = '', son = 0;
    for (const [c, a] of komutlar) {
        // TJ ve Ts yalnız bu glifi kaydırır, sonrakilerin yeri değişmez
        const x = Math.round(a.dx * 1000);
        out += `${akis.slice(son, c.bas)}${(a.dy * c.boy).toFixed(4)} Ts [${-x} ${c.komut.slice(0, -3)} ${x}] TJ 0 Ts`;
        son = c.son;
    }
    return { akis: out + akis.slice(son), n: kayan.length };
}

/** PDF'i (Chrome'un yazdığı düzende) okur, işaretleri ayırır, yeni PDF'i ve kaydırılan işaret sayısını döner. */
export function isaretleriAyir(pdf, yaziTipi) {
    const bosluk = boslukOlcer(cizgiOkuyucu(yaziTipi));
    const s = pdf.toString('latin1'), ref = s.lastIndexOf('\nxref'), parcalar = [], yerler = [];
    const nesneler = [...s.slice(0, ref).matchAll(/(?:^|\n)(\d+) 0 obj\n/g)].map((m) => [Number(m[1]), m.index + (m[0][0] === '\n' ? 1 : 0)]);
    const govde = new Map(nesneler.map(([no, bas], i) => [no, [bas, i + 1 < nesneler.length ? nesneler[i + 1][1] : ref + 1]]));
    const metin = (no) => s.slice(...govde.get(no));
    const yeni = new Map();
    let toplam = 0;
    for (const [no] of nesneler) {
        const d = metin(no);
        if (!/^\d+ 0 obj\n<<\/Type \/Page\n/.test(d)) continue;
        const hafs = new Map([...(/\/Font ?<<([^>]*)>>/.exec(d)?.[1] || '').matchAll(/\/(F\d+) (\d+) 0 R/g)].filter((m) => /Hafs/.test(metin(Number(m[2])))).map((m) => [m[1], genislikler(metin(Number(/\/DescendantFonts \[(\d+)/.exec(metin(Number(m[2])))[1])))]));
        const c = Number(/\/Contents (\d+)/.exec(d)[1]), [bas] = govde.get(c), t = metin(c), uz = Number(/\/Length (\d+)/.exec(t)[1]), yer = bas + t.indexOf('stream\n') + 7;
        const { akis, n } = akisiAyir(zlib.inflateSync(pdf.subarray(yer, yer + uz)).toString('latin1'), hafs, bosluk);
        if (!n) continue;
        toplam += n;
        const z = zlib.deflateSync(Buffer.from(akis, 'latin1'), { level: 9 });
        yeni.set(c, Buffer.concat([Buffer.from(t.slice(0, t.indexOf('stream\n') + 7).replace(/\/Length \d+/, `/Length ${z.length}`), 'latin1'), z, Buffer.from('\nendstream\nendobj\n', 'latin1')]));
    }
    let boy = nesneler[0][1];
    parcalar.push(pdf.subarray(0, boy));
    for (const [no] of nesneler) { const b = yeni.get(no) || pdf.subarray(...govde.get(no)); yerler[no] = boy; boy += b.length; parcalar.push(b); }
    const kuyruk = s.slice(s.indexOf('trailer', ref)).replace(/startxref\n\d+/, `startxref\n${boy}`);
    parcalar.push(Buffer.from(`xref\n0 ${yerler.length}\n0000000000 65535 f \n${Array.from({ length: yerler.length - 1 }, (_, i) => `${String(yerler[i + 1]).padStart(10, '0')} 00000 n \n`).join('')}${kuyruk}`, 'latin1'));
    return { pdf: Buffer.concat(parcalar), n: toplam };
}
