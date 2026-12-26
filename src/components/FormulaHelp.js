import React, { useRef } from 'react';

// Every kind of formula the page understands, each with an example that finds verses
const FORMULAS = [
    ['Sure ve ayet', [
        ['2:', '2. surenin tamamı'],
        ['40:-46', '40. sureden 46. sureye kadar bütün sureler'],
        ['3:18', '3. surenin 18. ayeti'],
        ['2:1-7', '2. surenin 1. ayetinden 7. ayetine kadar'],
        ['2:255-', '2. surenin 255. ayetinden sonuna kadar'],
        [':19', 'Her surenin 19. ayeti'],
    ]],
    ['Harf', [
        ['ق', 'İçinde ق geçen ayetler'],
        ['قن', 'İçinde hem ق hem ن geçen ayetler'],
        ['ققق', 'İçinde tam üç tane ق geçen ayetler'],
        ['1.ق', 'İlk harfi ق olan ayetler'],
        ['24.25.نو', '24. harfi و, 25. harfi ن olan ayetler (harfler sondan başa yazılır)'],
    ]],
    ['Sayı', [
        ['42', 'Toplam 42 harfli ayetler'],
        ['!361', 'Ebced değeri (GV) 361 olan ayetler'],
    ]],
    ['Birden çok formül', [
        ['3:18 33:7 33:40', 'Araya boşluk konur, hepsi birlikte listelenir'],
    ]],
];

// Arabic letters stand apart from the sentence, otherwise the numbers after them change places
const withLetters = (text) => text.split(/([\u0600-\u06FF]+)/).map((part, i) => (
    i % 2 ? <bdi key={i} lang="ar" className="text-xl">{part}</bdi> : part
));

/** The "?" inside the formula box; it lists the formulas, a tapped one goes into the box. */
const FormulaHelp = ({ onPick }) => {
    const dialog = useRef(null), title = useRef(null);
    const open = () => { dialog.current.showModal(); dialog.current.scrollTop = 0; title.current.focus(); };
    const close = () => dialog.current.close();

    return (
        <>
            <button
                type="button"
                aria-label="Desteklenen formüller"
                onClick={open}
                className="absolute right-1 inset-y-0 my-auto w-7 h-7 rounded-full bg-neutral-200 text-neutral-900 text-lg leading-none font-bold before:absolute before:-inset-2 before:content-['']">
                ?
            </button>
            <dialog
                ref={dialog}
                aria-labelledby="formula-help"
                onClick={(e) => { if (e.target === dialog.current) close(); }}
                className="w-[36rem] max-w-[calc(100%-1.5rem)] max-h-[88%] overflow-y-auto rounded-lg bg-neutral-800 text-neutral-100 text-base text-start shadow-xl shadow-black backdrop:bg-black/60">
                <div className="px-4 pb-4">
                    <div className="sticky top-0 -mx-4 px-4 py-2 flex items-center justify-between bg-neutral-800">
                        <h2 id="formula-help" ref={title} tabIndex={-1} className="text-xl font-bold outline-none">Formüller</h2>
                        <button type="button" aria-label="Kapat" onClick={close} className="w-11 h-11 -mr-2 flex items-center justify-center rounded">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7" aria-hidden="true">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-neutral-300">Örneğe dokunun, kutuya yazılsın.</p>
                    {FORMULAS.map(([kind, items]) => (
                        <section key={kind} className="mt-4">
                            <h3 className="font-bold text-sky-400">{kind}</h3>
                            {items.map(([formula, text]) => (
                                <button
                                    type="button"
                                    key={formula}
                                    onClick={() => { close(); onPick(formula); }}
                                    className="w-full min-h-11 py-1 grid grid-cols-[9rem_1fr] gap-3 items-center text-start rounded hover:bg-neutral-700">
                                    <bdi dir="ltr" className="justify-self-start px-2 py-0.5 rounded bg-neutral-950 text-amber-400 text-lg text-nowrap">{formula}</bdi>
                                    <span>{withLetters(text)}</span>
                                </button>
                            ))}
                        </section>
                    ))}
                    <p className="mt-4 text-neutral-300">{withLetters('Harf ararken elifle birlikte ء, he ile birlikte ة, ye ile birlikte ى de sayılır.')}</p>
                </div>
            </dialog>
        </>
    );
};

export default FormulaHelp;
