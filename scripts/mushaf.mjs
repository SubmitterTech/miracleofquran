// Mushafı herkesin kullanabileceği biçimlerde mushaf/ klasörüne yazar.
//   npm run mushaf          JSON, CSV, TXT, XML, SQLite, Excel, EPUB, fark ve bitişik söz listeleri, özetler
//   npm run mushaf -- --pdf     ayrıca PDF (Chrome gerekir; yolu CHROME değişkeniyle verilebilir)
//   npm run mushaf -- --renkli  ayrıca her harfi kendi renginde PDF
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { pathToFileURL } from 'node:url';
import { countOf } from '../src/utils/letters.js';
import { SURE_ADLARI } from '../src/utils/sureler.js';
import { esle, harfleri } from './esle.mjs';
import { isaretleriAyir } from './isaret.mjs';
import { ayetler, harekeli, harekesiz, kaynakMetin, yol } from './kaynak.mjs';
import { RENK_STILI, boya, renkSeti } from './renk.mjs';
import { zip } from './zip.mjs';

const { metin: kaynak, adlar } = kaynakMetin();
const METIN = { plain: harekesiz(), diacritics: harekeli() };
const BESMELE = METIN.diacritics[1][1];
const yaz = (ad, veri) => fs.writeFileSync(yol('mushaf', ad), veri);
const x = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const csv = (satirlar) => `${satirlar.map((s) => s.map((h) => (/[",\n]/.test(h) ? `"${String(h).replace(/"/g, '""')}"` : h)).join(',')).join('\n')}\n`;
fs.mkdirSync(yol('mushaf'), { recursive: true });

// ---- Her metin için ayrı dosyalar ----

for (const [ad, m] of Object.entries(METIN)) {
    const hepsi = [...ayetler(m)];
    yaz(`quran-${ad}.json`, `${JSON.stringify(m, null, 1)}\n`);
    yaz(`quran-${ad}.csv`, csv([['sura', 'verse', 'text'], ...hepsi]));
    yaz(`quran-${ad}.txt`, `${hepsi.map((a) => a.join('|')).join('\n')}\n`);
    yaz(`quran-${ad}.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<quran>\n${Object.keys(adlar).map((s) => ` <sura index="${s}" name="${x(adlar[s])}">\n${hepsi.filter((a) => a[0] === Number(s)).map(([, v, t]) => `  <aya index="${v}" text="${x(t)}"/>`).join('\n')}\n </sura>`).join('\n')}\n</quran>\n`);
}

// ---- SQLite ----

const db = yol('mushaf', 'quran.sqlite');
fs.rmSync(db, { force: true });
const d = new DatabaseSync(db);
d.exec(`CREATE TABLE sura (no INTEGER PRIMARY KEY, name_ar TEXT NOT NULL, name_tr TEXT NOT NULL, verses INTEGER NOT NULL);
CREATE TABLE verse (sura INTEGER NOT NULL REFERENCES sura(no), verse INTEGER NOT NULL, plain TEXT NOT NULL, diacritics TEXT NOT NULL, PRIMARY KEY (sura, verse)) WITHOUT ROWID;
BEGIN`);
const sureEkle = d.prepare('INSERT INTO sura VALUES (?, ?, ?, ?)'), ayetEkle = d.prepare('INSERT INTO verse VALUES (?, ?, ?, ?)');
for (const s in adlar) sureEkle.run(Number(s), adlar[s], SURE_ADLARI[s - 1], Object.keys(METIN.plain[s]).length);
for (const [s, v, t] of ayetler(METIN.plain)) ayetEkle.run(s, v, t, METIN.diacritics[s][v]);
d.exec('COMMIT; VACUUM');
d.close();

// ---- Excel ----

const hucre = (r, c, t, stil) => (typeof t === 'number' ? `<c r="${c}${r}" s="${stil}"><v>${t}</v></c>` : `<c r="${c}${r}" s="${stil}" t="inlineStr"><is><t xml:space="preserve">${x(t)}</t></is></c>`);
const satirlar = [...ayetler(METIN.plain)].map(([s, v, t], i) => `<row r="${i + 2}">${hucre(i + 2, 'A', s, 0)}${hucre(i + 2, 'B', SURE_ADLARI[s - 1], 0)}${hucre(i + 2, 'C', v, 0)}${hucre(i + 2, 'D', t, 2)}${hucre(i + 2, 'E', METIN.diacritics[s][v], 2)}</row>`);
yaz('quran.xlsx', zip([
    ['[Content_Types].xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>'],
    ['_rels/.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>'],
    ['xl/workbook.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Mushaf" sheetId="1" r:id="rId1"/></sheets></workbook>'],
    ['xl/_rels/workbook.xml.rels', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>'],
    ['xl/styles.xml', '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="12"/><name val="Calibri"/></font><font><b/><sz val="12"/><name val="Calibri"/></font><font><sz val="18"/><name val="Arial"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="3"><xf applyAlignment="1"><alignment vertical="top"/></xf><xf fontId="1" applyFont="1"/><xf fontId="2" applyFont="1" applyAlignment="1"><alignment horizontal="right" vertical="top" wrapText="1" readingOrder="2"/></xf></cellXfs></styleSheet>'],
    ['xl/worksheets/sheet1.xml', `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols><col min="1" max="1" width="8" customWidth="1"/><col min="2" max="2" width="14" customWidth="1"/><col min="3" max="3" width="8" customWidth="1"/><col min="4" max="5" width="70" customWidth="1"/></cols><sheetData><row r="1">${['Sura', 'Name', 'Verse', 'Plain', 'Diacritics'].map((t, i) => hucre(1, 'ABCDE'[i], t, 1)).join('')}</row>${satirlar.join('')}</sheetData></worksheet>`],
]));

// ---- Okumak için: EPUB ve PDF aynı sayfa yapısını kullanır ----

// Hafs yazı tipi bu rakamları ayet gülünün içinde çizer
const rakam = (n) => String(n).replace(/\d/g, (r) => String.fromCharCode(0x660 + Number(r)));
// 2:33 يَٰءَادَمُ: ye tek başına kalınca küçük elif onun çukuruna düşüyor; yalnız baskıda, kısa bir çizginin üstüne yazılır
const basim = (t) => t.replace(/يَٰ(?=ء)/g, 'يَـٰ');
const sureHtml = (s, yazi = (t) => t) => `<section id="s${s}"><h2><span>${rakam(s)}</span> ${x(adlar[s])}</h2>${s !== 1 && s !== 9 ? `<p class="b">${yazi(BESMELE)}</p>` : ''}<p>${Object.entries(METIN.diacritics[s]).map(([v, t]) => `${yazi(basim(t))}\u00A0<span class="n">${rakam(v)}</span>`).join(' ')}</p></section>`;
const STIL = `@font-face{font-family:Hafs;src:url(Hafs.ttf)}
body{margin:0;direction:rtl;font-family:Hafs,serif;color:#111}
h2{margin:1.4em 2px .5em;padding:.25em .6em;border:1.5px solid #1d3f8f;border-radius:.4em;color:#1d3f8f;font-weight:400;text-align:center;break-after:avoid;page-break-after:avoid}
p{margin:0;line-height:2.15;text-align:justify}
.b{text-align:center;break-after:avoid;page-break-after:avoid}.n{color:#1d3f8f;white-space:nowrap}
.on{direction:ltr;text-align:center;font-family:Georgia,serif;line-height:1.6}`;
const ON = '<section class="on"><h1 lang="ar" dir="rtl">الْقُرْءَانُ</h1><p>In the name of GOD, Most Gracious, Most Merciful.</p><p>The mushaf belongs to GOD. No one owns it and no license covers it. Everyone may read, copy, print and use it as they wish.</p><p>Mushaf TANRI&#8217;ya aittir. Kimsenin malı değildir, hiçbir lisans kapsamında değildir. Dileyen okur, kopyalar, basar, dilediği gibi kullanır.</p></section>';
const sureler = Object.keys(adlar).map(Number), font = fs.readFileSync(yol('src/assets/Hafs.ttf'));
const sayfa = (baslik, govde) => `<?xml version="1.0" encoding="UTF-8"?>\n<!DOCTYPE html>\n<html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="ar" xml:lang="ar" dir="rtl"><head><meta charset="utf-8"/><title>${x(baslik)}</title><link rel="stylesheet" href="stil.css"/></head><body>${govde}</body></html>`;
yaz('quran.epub', zip([
    ['mimetype', 'application/epub+zip', false],
    ['META-INF/container.xml', '<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="q/icerik.opf" media-type="application/oebps-package+xml"/></rootfiles></container>'],
    ['q/icerik.opf', `<?xml version="1.0" encoding="UTF-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="id" xml:lang="ar"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="id">urn:sha256:${crypto.createHash('sha256').update(JSON.stringify(METIN.diacritics)).digest('hex')}</dc:identifier><dc:title>الْقُرْءَان</dc:title><dc:language>ar</dc:language><dc:rights>The mushaf belongs to GOD. No license covers it.</dc:rights><meta property="dcterms:modified">2026-12-27T00:00:00Z</meta></metadata><manifest><item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/><item id="on" href="on.xhtml" media-type="application/xhtml+xml"/><item id="stil" href="stil.css" media-type="text/css"/><item id="hafs" href="Hafs.ttf" media-type="font/ttf"/>${sureler.map((s) => `<item id="s${s}" href="s${s}.xhtml" media-type="application/xhtml+xml"/>`).join('')}</manifest><spine page-progression-direction="rtl"><itemref idref="on"/>${sureler.map((s) => `<itemref idref="s${s}"/>`).join('')}</spine></package>`],
    ['q/nav.xhtml', sayfa('الْقُرْءَان', `<nav epub:type="toc"><ol>${sureler.map((s) => `<li><a href="s${s}.xhtml">${x(adlar[s])}</a></li>`).join('')}</ol></nav>`)],
    ['q/on.xhtml', sayfa('الْقُرْءَان', ON)],
    ['q/stil.css', STIL],
    ['q/Hafs.ttf', font],
    ...sureler.map((s) => [`q/s${s}.xhtml`, sayfa(adlar[s], sureHtml(s))]),
]));

// Yazı alanı satırdan 4 mm geniştir: Chrome alanın dışını keser, satır başındaki ve sonundaki işaretler taşabilir
function pdfYaz(ad, { yazi, stil = '', son = '', secenek = [] } = {}) {
    const chrome = process.env.CHROME || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
    const gecici = fs.mkdtempSync(path.join(os.tmpdir(), 'mushaf-'));
    fs.writeFileSync(path.join(gecici, 'Hafs.ttf'), font);
    fs.writeFileSync(path.join(gecici, 'q.html'), `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>الْقُرْءَان</title><style>${STIL}
@page{size:A5;margin:14mm 9mm 16mm;@bottom-center{content:counter(page);font:9pt Georgia,serif;color:#1d3f8f}}
body{font-size:17pt;padding:0 4mm}.on{break-after:page;padding-top:45mm;font-size:12pt}.on h1{font:400 40pt Hafs;color:#1d3f8f;margin:0 0 10mm}.on p{text-align:center;margin:0 4mm 5mm}${stil}</style></head><body>${ON}${sureler.map((s) => sureHtml(s, yazi)).join('')}${son}</body></html>`);
    execFileSync(chrome, ['--headless=new', '--disable-gpu', `--user-data-dir=${path.join(gecici, 'profil')}`, '--no-pdf-header-footer', '--virtual-time-budget=20000', ...secenek, `--print-to-pdf=${yol('mushaf', ad)}`, pathToFileURL(path.join(gecici, 'q.html')).href], { stdio: 'ignore', timeout: 240000 });
    fs.rmSync(gecici, { recursive: true, force: true });
    const { pdf, n } = isaretleriAyir(fs.readFileSync(yol('mushaf', ad)), font);
    yaz(ad, pdf);
    console.log(`${ad}: üst üste binen ${n} işaret ayrıldı`);
}
if (process.argv.includes('--pdf')) pdfYaz('quran.pdf');
// 300 binden fazla renkli parçanın etiket ağacı dosyayı şişirir, o yüzden etiketsiz
if (process.argv.includes('--renkli')) pdfYaz('quran-colored.pdf', { yazi: boya, stil: RENK_STILI, son: renkSeti(JSON.stringify(METIN.diacritics)), secenek: ['--disable-pdf-tagging'] });

// ---- Kaynak metinden farklar ----

const farklar = [['sura', 'verse', 'word', 'source', 'ours', 'ours_with_diacritics', 'alif_source', 'alif_ours', 'change']];
for (const [s, v, t] of ayetler(METIN.plain)) for (const f of esle(`${s}:${v}`, kaynak[s][v], t).satirlar) {
    if (harfleri(f.kaynak) !== f.bizim || f.islem.some((i) => i === 'okunus' || i === 'elle')) farklar.push([s, v, f.no, f.kaynak, f.bizim, f.yazi, countOf(f.kaynak, 'ا'), countOf(f.bizim, 'ا'), f.islem.join(' ')]);
}
yaz('differences.csv', csv(farklar));

// ---- Kaynakta iki, burada tek kelime olan ma sözleri ----

const bitisik = [['sura', 'verse', 'word', 'source', 'ours', 'ours_with_diacritics']];
for (const [s, v, t] of ayetler(METIN.plain)) for (const f of esle(`${s}:${v}`, kaynak[s][v], t).satirlar) if (f.islem[0] === 'bitisik') bitisik.push([s, v, f.no, f.kaynak, f.bizim, f.yazi]);
yaz('joined-words.csv', csv(bitisik));

// ---- Özetler: inen dosyanın bozulmadığını gösterir ----

const dosyalar = fs.readdirSync(yol('mushaf')).filter((f) => !['README.md', 'SHA256SUMS'].includes(f) && !f.startsWith('.')).sort();
yaz('SHA256SUMS', `${dosyalar.map((f) => `${crypto.createHash('sha256').update(fs.readFileSync(yol('mushaf', f))).digest('hex')}  ${f}`).join('\n')}\n`);
for (const f of dosyalar) console.log(f.padEnd(24), `${Math.round(fs.statSync(yol('mushaf', f)).size / 1024)} KB`);
