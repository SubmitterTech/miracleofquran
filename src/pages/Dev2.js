import React, { useState, useEffect, useCallback, useRef, useMemo } from 'react';

//import quran from '../assets/quran.json';
import quran from '../assets/quranwithdiacritics.json';
import counts from '../assets/counts.json';
import '../App.css';
import colorMap from '../utils/ColorMap';
import VerseDetail from '../components/VerseDetail';
import FormulaHelp from '../components/FormulaHelp';
import { letters, toPlain } from '../utils/letters';

// Sayım ve arama harekesiz metin üzerinden yapılır, ekranda harekeli metin gösterilir.
const plainQuran = Object.fromEntries(Object.entries(quran).map(([sno, verses]) => [
    sno,
    Object.fromEntries(Object.entries(verses).map(([vno, text]) => [vno, toPlain(text)])),
]));
const displayText = (sno, vno) => quran[sno]?.[vno]?.normalize('NFC') || '';

// How the letters are read, in Turkish
const LETTER_NAMES = {
    'ا': 'elif', 'ء': 'hemze', 'ب': 'be', 'ت': 'te', 'ث': 'se', 'ج': 'cim', 'ح': 'ha', 'خ': 'hı', 'د': 'dal', 'ذ': 'zel',
    'ر': 'ra', 'ز': 'ze', 'س': 'sin', 'ش': 'şın', 'ص': 'sad', 'ض': 'dad', 'ط': 'tı', 'ظ': 'zı', 'ع': 'ayn', 'غ': 'gayn',
    'ف': 'fe', 'ق': 'kaf', 'ك': 'kef', 'ل': 'lam', 'م': 'mim', 'ن': 'nun', 'ه': 'he', 'ة': 'he/te', 'و': 'vav', 'ى': 'ye', 'ي': 'ye',
};

const NOT_JOINING = 'ادذرزوةء'; // letters that never join the next one
const JOINER = '\u200D';
// The joiner is only for painting, copied verses stay clean
const copyClean = (e) => {
    const text = String(window.getSelection());
    if (!text.includes(JOINER)) return;
    e.clipboardData.setData('text/plain', text.split(JOINER).join(''));
    e.preventDefault();
};

function Dev2() {
    const [quranMap, setQuranMap] = useState({});

    const [selectedSura, setSelectedSura] = useState(null);
    const [selectedVerse, setSelectedVerse] = useState(null);
    const [filter, setFilter] = useState(null);

    const [formula, setFormula] = useState('');

    const [filteredVerses, setFilteredVerses] = useState([]);
    const [loadedVerses, setLoadedVerses] = useState([]);
    const [loadedVerseDetails, setLoadedVerseDetails] = useState([]);

    const [occ, setOcc] = useState(0);
    const [gvt, setGvt] = useState(0);
    const [sosl, setSosl] = useState(0);

    const observerVerses = useRef();
    const observerVerseDetails = useRef();

    const detailBatchSize = 7;
    const batchSize = 38;
    const factor = 19;

    const overColor = 'bg-rose-500';
    const underColor = 'bg-yellow-500';
    const balancedColor = 'bg-orange-500'; // sums match, some verses do not
    const perfectColor = 'bg-emerald-600'; // every verse matches

    const arabicLetterValues = useMemo(() =>
    ({
        'ا': 1, 'ب': 2, 'ج': 3, 'د': 4, 'ه': 5, 'و': 6, 'ز': 7, 'ح': 8, 'ط': 9,
        'ي': 10, 'ك': 20, 'ل': 30, 'م': 40, 'ن': 50, 'س': 60, 'ع': 70, 'ف': 80, 'ص': 90,
        'ق': 100, 'ر': 200, 'ش': 300, 'ت': 400, 'ث': 500, 'خ': 600, 'ذ': 700, 'ض': 800, 'ظ': 900,
        'غ': 1000,
        'ء': 1, 'ئ': 10, 'ى': 10, 'ة': 5, 'ؤ': 6
    }), []);

    const arabicLetters = [
        'ا', 'ء',
        'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ه', 'ة', 'و',
        'ى', 'ي'
    ];

    /**
   * Count all “equivalent” forms of a given Arabic letter.
   *
   * @param {string} letter  One of your arabicLetters, e.g. 'ا','ء','و','ؤ',etc.
   * @param {object} c       Your counts map, e.g. { 'ا':2, 'ء':1, ... }
   * @returns {number}       Sum of c[...] over every char whose gematria equals this letter’s
   */
    const specialCount = useCallback((letter, c) => {
        // look up this letter’s numeric value (or 0 if missing)
        const target = arabicLetterValues[letter] || 0;

        // gather every key whose value matches
        const equivalents = Object
            .entries(arabicLetterValues)
            .filter(([, val]) => val === target)
            .map(([char]) => char);

        // sum up
        return equivalents.reduce((sum, ch) => sum + (c[ch] || 0), 0);
    }, [arabicLetterValues]);

    const letterMapping = useMemo(() => ({
        ALM: ['م', 'ل', 'ا'],
        ALR: ['ر', 'ل', 'ا'],
        ALMR: ['ر', 'م', 'ل', 'ا'],
        ALMS: ['ص', 'م', 'ل', 'ا'],
        KHYAS: ['ص', 'ع', 'ي', 'ه', 'ك'],
        TH: ['ط', 'ه'],
        TSM: ['ط', 'س', 'م'],
        TS: ['ط', 'س'],
        YS: ['س', 'ي'],
        Q: ['ق'],
        S: ['ص'],
        HM: ['ح', 'م'],
        HMASQ: ['ح', 'م', 'ع', 'س', 'ق'],
        N: ['ن'],
    }), []);

    const snoMap = useMemo(() => {
        const m = {};
        Object.entries(letterMapping).forEach(([groupKey, letters]) => {
            const groupCounts = counts[groupKey] || {};
            Object.entries(groupCounts).forEach(([snoKey, letterCounts]) => {
                m[snoKey] = { letters, counts: letterCounts };
            });
        });
        return m;
    }, [letterMapping]);

    const [checkHM, setCheckHM] = useState(false);
    const [isExactMatchEnabled, setIsExactMatchEnabled] = useState(false);

    const [selectedLetters, setSelectedLetters] = useState([]);

    const toggleLetterSelection = (letter) => {
        setSelectedLetters((prevSelected) =>
            prevSelected.includes(letter)
                ? prevSelected.filter((l) => l !== letter)
                : [...prevSelected, letter]
        );
    };

    useEffect(() => {

        setQuranMap(plainQuran);
    }, []);

    // function getRegex(f) {
    //     const sunLetters = 'تثدذرزسشصضطظنخ';
    //     return new RegExp(`(?<![${sunLetters}])(${f})(?![\\u0600-\\u06FF${(f?.slice(-1) === 'ه' || f?.slice(-1) === 'ن') ? '' : '&&[^ا]'}])`, 'g');
    // }


    const besmele = (quranMap && quranMap['1']) ? quranMap['1']['1'] : null;
    const verseText = (quranMap && quranMap[selectedSura] && quranMap[selectedSura][selectedVerse]) || '';

    const formatDivisible = useCallback((count) => {
        if (isDivisible(factor, count)) {
            return `${count} (${factor} x ${count / factor})`;
        }
        return count;
    }, []);

    // Helper function to check if all verses of a Surah are included
    const isCompleteSurahIncluded = useCallback((sno) => {
        const surahVerses = filteredVerses.filter(verseObj => verseObj.sno === sno);
        const totalVersesInSurah = Object.keys(quranMap[sno]).length; // Get total number of verses in the Surah
        return ((surahVerses.length === totalVersesInSurah) && sno !== '1' && sno !== '9');
    }, [filteredVerses, quranMap]);

    const includedBesmeleCount = useMemo(() => {
        const surahSet = new Set(filteredVerses.map(v => v.sno))
        let extra = 0
        for (let sno of surahSet) {
            if (isCompleteSurahIncluded(sno)) extra++
        }
        return extra
    }, [filteredVerses, isCompleteSurahIncluded])

    const lc = useMemo(() => {
        if (selectedVerse !== null) {
            return verseText.split('').reduce((counts, letter) => {
                if (letter !== ' ') {
                    counts[letter] = (counts[letter] || 0) + 1;
                }
                return counts;
            }, {});
        }
        // Helper function to count letters
        const countLetters = (text) => {
            return text.split('').reduce((counts, letter) => {
                if (letter !== ' ') {
                    counts[letter] = (counts[letter] || 0) + 1;
                }
                return counts;
            }, {});
        };

        // When no selectedVerse and formula is provided, sum up the letter counts from filteredVerses
        if (formula.trim() !== '') {
            // Keep track of surahs that have already had Besmele included
            let includedSurahs = new Set();

            return filteredVerses.reduce((totalCounts, verseObj) => {
                const { sno, verse } = verseObj;
                let fullText = verse;

                // Include "Besmele" only once per Surah (if Surah is not 1 or 9, and all verses of the Surah are included)
                if (!includedSurahs.has(sno) && isCompleteSurahIncluded(sno)) {
                    fullText = besmele + verse;
                    includedSurahs.add(sno); // Mark this Surah as having Besmele included
                }

                // Count the letters for this verse (with or without Besmele)
                const verseLetterCounts = countLetters(fullText);

                // Add the verse's letter counts to the total counts
                Object.entries(verseLetterCounts).forEach(([letter, count]) => {
                    totalCounts[letter] = (totalCounts[letter] || 0) + count;
                });

                return totalCounts;
            }, {});
        }

        // Default case if no selectedVerse and no formula
        return {};
    }, [filteredVerses, formula, besmele, verseText, selectedVerse, isCompleteSurahIncluded]);



    useEffect(() => {
        const getLetterCounts = verse =>
            verse.split('').reduce((counts, l) => {
                if (l !== ' ') counts[l] = (counts[l] || 0) + 1;
                return counts;
            }, {});

        const getLetterNumericSum = verse =>
            [...verse].reduce((sum, ch) => sum + (arabicLetterValues[ch] || 0), 0);

        const isLost = (letters, countsMap, vno, actualCounts) =>
            letters.some(letter =>
                specialCount(letter, actualCounts) !== (countsMap[letter]?.[vno] || 0)
            );

        // Main scan
        const verseList = [];
        let count = 0;
        let gematrical = 0;

        for (const [sno, content] of Object.entries(plainQuran)) {
            const entry = snoMap[sno];
            for (const [vno, verse] of Object.entries(content)) {
                const c = getLetterCounts(verse);
                const ns = getLetterNumericSum(verse);

                if (checkHM) {
                    if (entry && isLost(entry.letters, entry.counts, vno, c)) {
                        gematrical += ns;
                        verseList.push({ sno, vno, verse, c, ns });
                    }

                } else if (filter) {
                    const regex = new RegExp(filter, 'g');
                    const matches = verse.match(regex) || [];
                    const hc = matches.length;

                    if (isExactMatchEnabled) {
                        const ec = verse
                            .split(/\s+/)
                            .filter(w => w.trim() === filter)
                            .length;

                        if (ec > 0) {
                            count += ec;
                            gematrical += ns;
                            verseList.push({ sno, vno, verse, hc, ec, c, ns });
                        }
                    } else if (hc > 0) {
                        count += hc;
                        gematrical += ns;
                        verseList.push({ sno, vno, verse, hc, c, ns });
                    }

                } else if (formula.trim() !== '') {
                    const sf = formula.trim().split(' ');
                    const sn = Number(sno);
                    const vn = Number(vno);

                    // regex to detect letter‐position formulas like "24.25.نو"
                    const letterFormulaRegex = /^(\d+(?:\.\d+)*)\.([\u0600-\u06FF]+)$/;

                    for (const f of sf) {
                        // skip already‐pushed verses
                        if (verseList.some(v => v.sno === sno && v.vno === vno)) {
                            continue;
                        }

                        // --- 1) LETTER‐POSITION FORMULA (e.g. "24.25.نو") ---
                        const m = f.match(letterFormulaRegex);
                        if (m) {
                            const posParts = m[1].split('.').map(Number);
                            const letters = Array.from(m[2]).reverse();
                            const stripped = verse.replace(/\s+/g, '');

                            const allMatch = posParts.every((pos, i) => {
                                if (stripped.length < pos) return false;
                                const charAtPos = stripped.charAt(pos - 1);
                                const targetValue = arabicLetterValues[letters[i]] || 0;
                                const group = Object.keys(arabicLetterValues)
                                    .filter(k => arabicLetterValues[k] === targetValue);
                                return group.includes(charAtPos);
                            });

                            if (allMatch) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }
                            continue;
                        }

                        // --- 2) LETTER‐ONLY FORMULA (e.g. "نو" or "اا") ---
                        if (/^[\u0600-\u06FF]+$/.test(f)) {
                            const lettersArr = Array.from(f);
                            const freqMap = lettersArr.reduce((acc, l) => {
                                acc[l] = (acc[l] || 0) + 1;
                                return acc;
                            }, {});

                            const allMatch = Object.entries(freqMap).every(([letter, reqCount]) => {
                                const foundCount = specialCount(letter, c);
                                return reqCount === 1
                                    ? foundCount > 0
                                    : foundCount === reqCount;
                            });

                            if (allMatch) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }
                            continue;
                        }

                        // --- 2.5) PURE-NUMBER FORMULA (e.g. "42" or "42 18") ---
                        if (/^\d+$/.test(f)) {
                            const required = Number(f);
                            const actualCount = Object.values(c).reduce((sum, cnt) => sum + cnt, 0);
                            if (required === actualCount) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }
                            continue;
                        }

                        // --- 2.75) GEMATRICAL-VALUE FORMULA (e.g. "!361" or "!361 !212") ---
                        if (/^!(\d+)$/.test(f)) {
                            const requiredGV = Number(f.slice(1));
                            if (ns === requiredGV) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }
                            continue;
                        }

                        // --- 3) NUMERIC‐BASED FORMULAE (unchanged) ---
                        const [s, vrange] = f.split(':');
                        if (vrange === undefined) continue;

                        if (vrange === '' && Number(s) === sn) {
                            gematrical += ns;
                            verseList.push({ sno, vno, verse, hc: 0, c, ns });

                        } else if (s === '' && vrange !== '' && !vrange.includes('-')) {
                            if (vn === Number(vrange)) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }

                        } else if (vrange.includes('-')) {
                            const [vstart, vend] = vrange.split('-').map(Number);

                            if (vstart !== 0 && vend === 0) {
                                if (Number(s) === sn && vstart <= vn) {
                                    gematrical += ns;
                                    verseList.push({ sno, vno, verse, hc: 0, c, ns });
                                }

                            } else if (vstart === 0 && vend !== 0) {
                                if (Number(s) <= sn && sn <= vend) {
                                    gematrical += ns;
                                    verseList.push({ sno, vno, verse, hc: 0, c, ns });
                                }

                            } else {
                                if (Number(s) === sn && vstart <= vn && vn <= vend) {
                                    gematrical += ns;
                                    verseList.push({ sno, vno, verse, hc: 0, c, ns });
                                }
                            }

                        } else {
                            if (Number(s) === sn && vn === Number(vrange)) {
                                gematrical += ns;
                                verseList.push({ sno, vno, verse, hc: 0, c, ns });
                            }
                        }
                    }
                }
                else {
                    gematrical += ns;
                    verseList.push({ sno, vno, verse, hc: 0, c, ns });
                }
            }
        }

        setOcc(count);

        if (filter) {

            console.log(
                verseList.map(v => `${v.sno}, ${v.vno.trim()}`).join('\n')
            );
            console.log('------');
            console.log(
                verseList.map(v => `${v.sno}:${v.vno.trim()}`).join(' ')
            );
        } else if (checkHM) {
            console.log(
                verseList.map(v => `${v.sno}:${v.vno.trim()}`).join(' ')
            );
        }
        else if (formula) {
            console.log(
                verseList.map(v => `${v.sno}, ${v.vno}`).join('\n')
            );
            console.log(
                verseList.map(v => `${v.sno}:${v.vno}`).join(' ')
            );
        }
        setGvt(gematrical);
        setFilteredVerses(verseList);

    }, [
        filter,
        formula,
        arabicLetterValues,
        checkHM,
        isExactMatchEnabled,
        snoMap,
        formatDivisible,
        specialCount
    ]);


    const handleSelectedVerse = (s, v) => {
        if (selectedSura === s && selectedVerse === v) {
            setSelectedSura(null);
            setSelectedVerse(null);
            setFilter(null);
            setOcc(0);
        } else {
            setSelectedSura(s);
            setSelectedVerse(v);
        }
    }

    const handleSelectedWord = (w) => {
        if (filter === w) {
            setFilter(null);
            setOcc(0);
        } else {
            if (!checkHM) {
                setFilter(w);
            }
            //setFormula('');
        }
    }

    const lightMatchWords = useCallback((verse, display = verse) => {
        if (!filter && selectedLetters.length === 0) {
            return display; // No highlights needed
        }

        // 1) Colour every character of the plain text
        const colors = new Array(verse.length).fill('');
        const EXACT = '#0ea5e9';
        const PARTIAL = '#22c55e';
        const paint = (start, end, color) => colors.fill(color, start, end);
        const wanted = filter ? filter.trim() : '';

        if (wanted && /\s/.test(wanted)) {
            for (let at = verse.indexOf(wanted); at !== -1; at = verse.indexOf(wanted, at + wanted.length)) {
                const end = at + wanted.length;
                const isExact = (at === 0 || verse[at - 1] === ' ') && (end === verse.length || verse[end] === ' ');
                paint(at, end, isExact ? EXACT : PARTIAL);
            }
        } else if (wanted) {
            let at = 0;
            for (const word of verse.split(' ')) {
                if (word === wanted) paint(at, at + word.length, EXACT);
                else if (!isExactMatchEnabled && (' ' + word + ' ').includes(filter)) paint(at, at + word.length, PARTIAL);
                at += word.length + 1;
            }
        }
        selectedLetters.forEach((letter) => {
            for (let at = verse.indexOf(letter); at !== -1; at = verse.indexOf(letter, at + 1)) colors[at] = colorMap[letter];
        });

        // 2) Carry the colours over to the displayed text, letter by letter
        const units = letters(display);
        const tones = colors.filter((_, i) => verse[i] !== ' ');
        const sameWord = (i) => units[i - 1]?.end === units[i]?.start;
        // Lam-alif is one crossed shape, so it takes one colour
        units.forEach(({ ch }, i) => {
            if (ch === 'ا' && units[i - 1]?.ch === 'ل' && sameWord(i)) {
                tones[i - 1] = tones[i] = selectedLetters.includes('ل') ? tones[i - 1] : tones[i];
            }
        });
        // Where the colour changes inside a joined word an invisible joiner keeps the letters joined;
        // without it Safari paints the neighbouring letter
        const joiner = (i) => (i > 0 && i < units.length && sameWord(i) && !NOT_JOINING.includes(units[i - 1].ch) && units[i].ch !== 'ء' ? JOINER : '');
        const parts = [];
        for (let i = 0, end; i < units.length; i = end) {
            for (end = i + 1; end < units.length && tones[end] === tones[i];) end++;
            const text = display.slice(i ? units[i].start : 0, units[end]?.start ?? display.length);
            parts.push(<span key={i} style={tones[i] ? { color: tones[i] } : undefined}>{joiner(i) + text + joiner(end)}</span>);
        }
        return <div dir="rtl">{parts}</div>;
    }, [filter, selectedLetters, isExactMatchEnabled]);

    const lastVerseElementRef = useCallback(node => {
        if (observerVerses.current) observerVerses.current.disconnect();
        observerVerses.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && loadedVerses.length < filteredVerses.length) {
                setLoadedVerses(prevLoaded => [
                    ...prevLoaded,
                    ...filteredVerses.slice(prevLoaded.length, prevLoaded.length + batchSize)
                ]);
            }
        });
        if (node) observerVerses.current.observe(node);
    }, [filteredVerses, loadedVerses]);

    const lastVerseDetailElementRef = useCallback(node => {
        if (observerVerseDetails.current) observerVerseDetails.current.disconnect();
        observerVerseDetails.current = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && loadedVerseDetails.length < filteredVerses.length) {
                setLoadedVerseDetails(prevLoaded => [
                    ...prevLoaded,
                    ...filteredVerses.slice(prevLoaded.length, prevLoaded.length + detailBatchSize)
                ]);
            }
        });
        if (node) observerVerseDetails.current.observe(node);
    }, [filteredVerses, loadedVerseDetails]);

    useEffect(() => {
        setLoadedVerses(filteredVerses.slice(0, batchSize));
        setLoadedVerseDetails(filteredVerses.slice(0, detailBatchSize));
    }, [filteredVerses]);

    useEffect(() => {
        if (formula !== '') {
            setSelectedVerse(null);
        }
    }, [formula]);

    useEffect(() => {
        if (selectedLetters.length > 0) {
            let t = 0;
            selectedLetters.forEach((l) => {
                t = t + (lc[l] || 0);
            });
            setSosl(t);
        } else {
            setSosl(0);
        }
    }, [selectedLetters, lc]);

    const isDivisible = (f, n) => {
        n = Number(n);
        return (n > 0 && n % f === 0);
    };

    const formatDivisibleOnlyMultiplier = (count) => {

        if (isDivisible(factor, count)) {
            return `${factor} x ${count / factor}`;
        }
        return count;
    };

    const surahSummaries = useMemo(() => {
        if (!checkHM) return [];

        // 1️⃣ init every Sura with zero diffs + no mismatches
        const summaryMap = {};
        Object.entries(snoMap).forEach(([sno, { letters }]) => {
            summaryMap[sno] = {
                sno,
                diffs: letters.reduce((acc, l) => ({ ...acc, [l]: 0 }), {}),
                net: 0,
                hasMismatch: false
            };
        });

        // 2️⃣ accumulate only your HM-mismatched verses
        filteredVerses.forEach(({ sno, vno, c }) => {
            const entry = snoMap[sno];
            if (!entry) return;
            const { letters, counts: countsObj } = entry;

            // mark that this Sura actually had a mismatch
            summaryMap[sno].hasMismatch = true;

            letters.forEach(letter => {
                const expected = countsObj?.[letter]?.[vno] || 0;
                const actual = specialCount(letter, c);
                const delta = actual - expected;
                summaryMap[sno].diffs[letter] += delta;
                summaryMap[sno].net += delta;
            });
        });

        return Object.values(summaryMap);
    }, [checkHM, snoMap, filteredVerses, specialCount]);



    return (
        <div className="App fixed w-screen h-full " onCopy={copyClean}>
            <div className={`w-full h-full bg-neutral-600 text-neutral-100 overflow-auto text-xl flex flex-col gap-y-0.5`}>
                <div className={`flex-1 min-h-0 w-full grid grid-cols-2 grid-rows-8`}>
                    <div className="col-span-2 row-span-3 lg:col-span-1 lg:row-span-8 w-full h-full flex flex-col space-y-1 ">
                        <div className="flex w-full lg:px-0.5">
                            <div className="rounded w-full text-lg md:text-xl lg:text-2xl shadow-lg p-2 text-start bg-neutral-400 text-neutral-900 flex flex-wrap justify-between">
                                <div>
                                    {`Verses: ` + formatDivisible(filteredVerses.length + includedBesmeleCount)}
                                </div>
                                <div>
                                    {`GVT: ` + formatDivisible(gvt)}
                                </div>
                                <div>
                                    {`Occurance: ` + formatDivisible(occ)}
                                </div>
                            </div>
                        </div>
                        <div className={`h-full w-full overflow-auto`}>
                            <div className={`text-sm md:text-base text-justify w-full h-full px-1 pb-10`}>
                                <div className={`flex flex-col space-y-1 pt-1 pb-12 text-neutral-200`}>
                                    {
                                        loadedVerses.map(({ sno, vno, verse, c, ns }, index) => {
                                            const isbesmele = parseInt(sno) !== 1 && parseInt(sno) !== 9 && parseInt(vno) === 1 && isCompleteSurahIncluded(sno);
                                            //let hastobe;
                                            let has;
                                            const entry = snoMap[sno] || { letters: [], counts: {} };
                                            const letters = entry.letters;
                                            const countsObj = entry.counts;        // { '1':42, '2':13, … }
                                            const hasHM = letters.length > 0;
                                            const cc = verse.replace(/\s+/g, '').length;

                                            if (formula) {

                                                // Initialize expected and actual counts
                                                const ht_counts = {};
                                                const actual_counts = {};

                                                // Calculate expected and actual counts for each letter
                                                letters.forEach(letter => {
                                                    // Expected count for this letter & verse
                                                    ht_counts[letter] = countsObj?.[letter]?.[vno] || 0;

                                                    // Actual count using the new specialCount logic
                                                    actual_counts[letter] = specialCount(letter, c);
                                                });

                                                // Define color classes for styling
                                                const over = 'text-rose-600 text-xl';
                                                const under = 'text-amber-400 text-xl';
                                                //const equal = 'text-green-400/50';


                                                // hastobe = (
                                                //  <span className="text-neutral-500">
                                                //    {letters.map((letter) => (
                                                //      <span key={`ht-${letter}`}>
                                                //        {letter}: {ht_counts[letter]}{' '}
                                                //      </span>
                                                //    ))}
                                                //  </span>
                                                //); 

                                                has = (() => {
                                                    const allEqual = letters.every((letter) => actual_counts[letter] === ht_counts[letter]);
                                                    // If all are equal, return a single OK logo
                                                    if (allEqual && Object.keys(ht_counts).length > 0) {
                                                        return (
                                                            <svg
                                                                className="w-7 h-7 text-emerald-500"
                                                                fill="none"
                                                                stroke="currentColor"
                                                                strokeWidth="2"
                                                                viewBox="0 0 24 24"
                                                                aria-hidden="true"
                                                            >
                                                                <path
                                                                    strokeLinecap="round"
                                                                    strokeLinejoin="round"
                                                                    d="M5 13l4 4L19 7"
                                                                />
                                                            </svg>
                                                        );
                                                    }

                                                    // Otherwise, show over/under letters only
                                                    return (
                                                        <span className="text-neutral-400">
                                                            {letters
                                                                .filter((letter) => actual_counts[letter] !== ht_counts[letter])
                                                                .map((letter) => {
                                                                    const countClass = actual_counts[letter] > ht_counts[letter] ? over : under;

                                                                    return (
                                                                        <span key={`has-${letter}`} className={`text-2xl`}>
                                                                            {letter}
                                                                            <span dir={'ltr'} className={`text-xs`}>
                                                                                {'(' + ht_counts[letter] + ')'}
                                                                            </span>
                                                                            :{' '}
                                                                            <span dir={'ltr'} className={countClass}>
                                                                                {(actual_counts[letter] - ht_counts[letter]) > 0 ? `+` + (actual_counts[letter] - ht_counts[letter]) : actual_counts[letter] - ht_counts[letter]}
                                                                            </span>
                                                                            {' '}
                                                                        </span>
                                                                    );
                                                                })}
                                                        </span>
                                                    );
                                                })();
                                            }
                                            return (
                                                <div ref={index === loadedVerses.length - 1 ? lastVerseElementRef : null} key={`verse-${sno}:${vno}-index`}>
                                                    {isbesmele && !filter && (
                                                        <div className="text-start w-full flex justify-between space-x-1 mb-1">
                                                            <div className="w-full p-2 rounded shadow-md bg-gradient-to-r from-cyan-400 to-neutral-950 text-neutral-100">
                                                                <div className="flex w-full space-x-2">
                                                                    <div dir="ltr" className="text-neutral-900">
                                                                        {sno}:{0}
                                                                    </div>
                                                                    <div dir="rtl" className="w-full font-arabic text-xl md:text-2xl">
                                                                        {lightMatchWords(besmele, displayText('1', '1'))}
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    )}
                                                    <div className="text-start w-full flex justify-between space-x-1">
                                                        <div className={`w-full rounded shadow-md  ${selectedSura === sno && selectedVerse === vno ? 'bg-neutral-950 ring-1 ring-neutral-100' : 'bg-neutral-950'}`}>
                                                            <div className="flex w-full space-x-1.5 h-full items-center">
                                                                <div
                                                                    onClick={() => handleSelectedVerse(sno, vno)}
                                                                    dir="ltr" className="text-sky-500 flex flex-col h-full justify-between w-1/6 p-1 cursor-pointer bg-neutral-900 rounded-l">
                                                                    {sno}:{vno}
                                                                    <div className='text-nowrap text-sm text-neutral-400'>{formatDivisible(cc)}</div>
                                                                    <div className='text-nowrap text-sm text-neutral-400'>{formatDivisible(ns)}</div>
                                                                </div>
                                                                <div dir="rtl" className={` ${hasHM > 0 ? `w-3/4` : `w-full p-1.5`}  p-1 cursor-auto font-arabic text-xl md:text-2xl !leading-loose`}>
                                                                    {lightMatchWords(verse, displayText(sno, vno))}
                                                                </div>
                                                                {hasHM > 0 &&
                                                                    <div dir="ltr" className={`min-w-24 flex flex-col text-sm `}>
                                                                        <div className="flex w-full items-center justify-between p-1.5 h-full text-nowrap border-l border-neutral-600">
                                                                            <div className={`w-full text-base flex justify-center px-1`} dir="rtl">{has}</div>
                                                                        </div>
                                                                    </div>
                                                                }
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })
                                    }
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-span-2 row-span-5 lg:col-span-1 lg:row-span-8 w-full h-full flex flex-col space-y-1 ">
                        <div className="flex flex-col w-full lg:px-0.5">
                            <div className="rounded w-full text-lg md:text-xl lg:text-2xl shadow-lg shadow-neutral-800 text-center px-2 py-1.5 bg-neutral-400 text-neutral-900 flex justify-between ">

                                <div className={`flex items-center space-x-2 w-2/3 lg:w-3/4 justify-between`}>
                                    <div>Formula:</div>
                                    <div className="relative w-full">
                                        <input
                                            type="text"
                                            disabled={filter}
                                            className=" w-full p-0.5 pl-2 pr-9 text-start bg-neutral-500/80 rounded shadow-inner placeholder:text-neutral-100/50"
                                            value={formula || ''}
                                            onChange={(e) => setFormula(e.target.value)}
                                            placeholder={`${selectedVerse ? `${selectedSura}:${selectedVerse}` : `formula e.g. 3:18 33:7 33:40`}`}
                                        />
                                        <FormulaHelp onPick={(f) => { setFilter(null); setCheckHM(false); setFormula(f); }} />
                                    </div>
                                </div>
                                <div className={`flex items-center w-1/2 pl-2`}>
                                    <button className={`flex justify-center`} onClick={() => setCheckHM(!checkHM)}>
                                        {checkHM ?
                                            (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="size-9">
                                                <path fillRule="evenodd" d="M2.25 2.25a.75.75 0 0 0 0 1.5H3v10.5a3 3 0 0 0 3 3h1.21l-1.172 3.513a.75.75 0 0 0 1.424.474l.329-.987h8.418l.33.987a.75.75 0 0 0 1.422-.474l-1.17-3.513H18a3 3 0 0 0 3-3V3.75h.75a.75.75 0 0 0 0-1.5H2.25Zm6.04 16.5.5-1.5h6.42l.5 1.5H8.29Zm7.46-12a.75.75 0 0 0-1.5 0v6a.75.75 0 0 0 1.5 0v-6Zm-3 2.25a.75.75 0 0 0-1.5 0v3.75a.75.75 0 0 0 1.5 0V9Zm-3 2.25a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0v-1.5Z" clipRule="evenodd" />
                                            </svg>
                                            )
                                            :
                                            (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-9">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6" />
                                            </svg>
                                            )}
                                    </button>

                                    <button className={`flex justify-center`} onClick={() => setFilter(null)}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-8 h-8`}>
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                    <div className=" w-full flex items-center space-x-2 mr-2">
                                        <div>Filter:</div>
                                        <input
                                            type="text"
                                            dir={`rtl`}
                                            className=" w-full p-0.5 px-2 text-start bg-neutral-500/80 rounded shadow-inner placeholder:text-neutral-100/50"
                                            value={filter === null ? '' : filter}
                                            onChange={(e) => setFilter(e.target.value === '' ? null : e.target.value)}
                                            placeholder={`N / A`}
                                        />
                                    </div>
                                    <button className={`flex justify-center`} onClick={() => setIsExactMatchEnabled(!isExactMatchEnabled)}>
                                        {isExactMatchEnabled ?
                                            (<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={`w-8 h-8`}>
                                                <path fillRule="evenodd" d="M4.848 2.771A49.144 49.144 0 0 1 12 2.25c2.43 0 4.817.178 7.152.52 1.978.292 3.348 2.024 3.348 3.97v6.02c0 1.946-1.37 3.678-3.348 3.97a48.901 48.901 0 0 1-3.476.383.39.39 0 0 0-.297.17l-2.755 4.133a.75.75 0 0 1-1.248 0l-2.755-4.133a.39.39 0 0 0-.297-.17 48.9 48.9 0 0 1-3.476-.384c-1.978-.29-3.348-2.024-3.348-3.97V6.741c0-1.946 1.37-3.68 3.348-3.97ZM6.75 8.25a.75.75 0 0 1 .75-.75h9a.75.75 0 0 1 0 1.5h-9a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5H12a.75.75 0 0 0 0-1.5H7.5Z" clipRule="evenodd" />
                                            </svg>)
                                            :
                                            (<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-8 h-8`}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 8.25h9m-9 3H12m-9.75 1.51c0 1.6 1.123 2.994 2.707 3.227 1.129.166 2.27.293 3.423.379.35.026.67.21.865.501L12 21l2.755-4.133a1.14 1.14 0 0 1 .865-.501 48.172 48.172 0 0 0 3.423-.379c1.584-.233 2.707-1.626 2.707-3.228V6.741c0-1.602-1.123-2.995-2.707-3.228A48.394 48.394 0 0 0 12 3c-2.392 0-4.744.175-7.043.513C3.373 3.746 2.25 5.14 2.25 6.741v6.018Z" />
                                            </svg>)}
                                    </button>
                                </div>
                            </div>
                            {checkHM && surahSummaries.length > 0 && (
                                <div className="flex space-x-1.5 overflow-x-auto mt-4 px-1 pb-4 select-none cursor-pointer">
                                    {surahSummaries.map(({ sno, net, diffs, hasMismatch }) => {
                                        let colorClass;
                                        if (net > 0) colorClass = overColor;
                                        else if (net < 0) colorClass = underColor;
                                        else if (hasMismatch) colorClass = balancedColor;
                                        else colorClass = perfectColor;

                                        return (
                                            <div
                                                key={sno}
                                                onClick={(_) => { setFormula(`${sno}:`); setSelectedSura(sno); setSelectedVerse(null); setCheckHM(false); }}
                                                title={Object.entries(diffs)
                                                    .filter(([, d]) => d !== 0)
                                                    .map(([l, d]) => `${l}${d > 0 ? `+${d}` : d}`)
                                                    .join(', ')
                                                }
                                                className={`
            relative flex-shrink-0 flex items-end pb-1.5
            justify-center w-9 h-11 rounded text-white font-bold
            text-lg shadow-black shadow ${colorClass}
          `}
                                            >
                                                {sno}
                                                {!hasMismatch && (
                                                    <span className="absolute -top-0.5 right-0.5 text-xs">✓</span>
                                                )}
                                                {net !== 0 && (
                                                    <span className="absolute -top-0.5 right-0.5 text-xs rounded text-neutral-900">
                                                        {net > 0 ? `+${net}` : net}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                        <div className={`overflow-auto h-full w-full pt-2 pr-0.5 pl-1 pb-14`}>
                            {selectedVerse ?
                                (
                                    <VerseDetail
                                        quranMap={quranMap}
                                        displayText={displayText}
                                        handleSelectedWord={handleSelectedWord}
                                        filter={filter}
                                        selectedLetters={selectedLetters}
                                        arabicLetterValues={arabicLetterValues}
                                        surano={selectedSura}
                                        verseno={selectedVerse}
                                        lightMatchWords={lightMatchWords}
                                    />
                                ) : (
                                    formula !== '' && (
                                        <div className="flex flex-col space-y-2 ">
                                            {loadedVerseDetails.map(({ sno, vno, verse }, index) => (
                                                <div
                                                    ref={index === loadedVerseDetails.length - 1 ? lastVerseDetailElementRef : null}
                                                    key={`${sno}-${vno}-detail`}>
                                                    <VerseDetail
                                                        quranMap={quranMap}
                                                        displayText={displayText}
                                                        handleSelectedWord={handleSelectedWord}
                                                        filter={filter}
                                                        selectedLetters={selectedLetters}
                                                        arabicLetterValues={arabicLetterValues}
                                                        surano={sno}
                                                        verseno={vno}
                                                        lightMatchWords={lightMatchWords}
                                                        single={false}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    ))
                            }

                        </div>
                    </div>
                </div>
                <div className={`flex-none w-full bg-neutral-600 relative z-50`}>
                    {isDivisible(factor, sosl) &&
                        <div className={`absolute bottom-full mb-16 left-1/2 -translate-x-1/2 text-3xl text-nowrap bg-sky-500 p-3 rounded-lg flex select-none items-center justify-center shadow-lg shadow-black`}>
                            {formatDivisible(sosl)}
                        </div>}
                    <div dir={'ltr'} className={`w-full grid grid-cols-11 md:grid-cols-[repeat(16,minmax(0,1fr))] lg:grid-cols-[repeat(31,minmax(0,1fr))] p-0.5 gap-0.5`}>
                        {arabicLetters.map((letter, index) => (
                            <div
                                key={`${index}${letter}`}
                                onClick={() => toggleLetterSelection(letter)}
                                className={`relative rounded border-t-4 cursor-pointer flex flex-col justify-between py-1 transition-transform ${selectedLetters.includes(letter) ? `-translate-y-7 ring-1 ring-sky-500` : ``}  ${lc[letter] ? `bg-neutral-900` : `bg-neutral-800/50`}  ${isDivisible(factor, lc[letter]) || (isDivisible(factor, sosl) && selectedLetters.includes(letter)) ? `border-sky-500` : `border-transparent`}  `}
                                dir="rtl">
                                <div className={`text-lg md:text-xl lg:text-3xl min-w-6 w-full flex items-center md:items-end justify-center  ${lc[letter] ? ` brightness-100` : ` brightness-50`}`} style={{ color: colorMap[letter] }}>
                                    {letter}
                                </div>
                                <div dir="ltr" className={`text-[9px] md:text-xs lg:text-[9px] xl:text-[11px] leading-4 tracking-tight text-nowrap flex justify-center ${lc[letter] ? `text-neutral-200` : `text-neutral-400`}`}>
                                    {`(${LETTER_NAMES[letter]})`}
                                </div>
                                {isDivisible(factor, lc[letter]) &&
                                    <div dir="ltr" className={`absolute whitespace-pre-line -top-8 left-0 text-xs text-nowrap w-full py-1  rounded text-neutral-950 ${selectedLetters.includes(letter) ? `bg-sky-500` : `bg-sky-500/90`}`}>
                                        {formatDivisibleOnlyMultiplier(lc[letter])}
                                    </div>
                                }
                                <div className={`text-xs w-full ${lc[letter] ? `text-neutral-100` : `text-neutral-500`} `}>
                                    {lc[letter] || 0}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                {sosl > 0 && !isDivisible(factor, sosl) &&
                    <div className={`absolute z-10 text-xl bg-neutral-600 px-2 py-2.5 rounded-lg top-6 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex select-none items-center justify-center shadow-lg shadow-black`}>
                        {`SLC: ` + sosl}
                    </div>}
            </div>
        </div>
    );
}

export default Dev2;