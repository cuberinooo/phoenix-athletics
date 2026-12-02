import React, { useLayoutEffect, useRef, useState } from 'react';

// Characters that get no snow (no flat top to rest on).
const SKIP = /[\s,.\-–—'"]/;
// A few dome shapes so the piles don't look stamped.
const SHAPES = [
    '50% 50% 38% 38% / 100% 100% 40% 40%',
    '58% 42% 40% 36% / 100% 100% 42% 38%',
    '42% 58% 36% 40% / 100% 100% 38% 42%',
];

/** Distance from the top of a text box (font ascent) to the top of capitals. */
function capTopOffset(el) {
    const cs = getComputedStyle(el);
    const fallback = parseFloat(cs.fontSize) * 0.17; // measured for Barlow Condensed
    let ctx = null;
    try {
        ctx = document.createElement('canvas').getContext('2d');
    } catch (e) {
        // no canvas (e.g. jsdom)
    }
    if (!ctx) return fallback;
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const m = ctx.measureText('H');
    if (!m.fontBoundingBoxAscent) return fallback; // older browsers
    return m.fontBoundingBoxAscent - m.actualBoundingBoxAscent;
}

/** True when the heading's text is dark, i.e. it sits on a light background. */
function hasDarkText(el) {
    const m = getComputedStyle(el).color.match(/[\d.]+/g);
    if (!m) return false;
    const [r, g, b] = m.map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b < 128;
}

/** Measure every letter of `heading` (skipping our own overlay) and build pile boxes. */
function measurePiles(heading, overlay) {
    const box = heading.getBoundingClientRect();
    const em = parseFloat(getComputedStyle(heading).fontSize);
    const capTop = capTopOffset(heading);
    const piles = [];
    const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) => (overlay.contains(n) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT),
    });
    const range = document.createRange();
    let i = 0;
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const text = node.textContent;
        for (let c = 0; c < text.length; c++) {
            const ch = text[c].toUpperCase();
            if (SKIP.test(ch)) continue;
            range.setStart(node, c);
            range.setEnd(node, c + 1);
            const r = range.getBoundingClientRect ? range.getBoundingClientRect() : null;
            if (!r || !r.width) continue;

            const h = em * (0.1 + ((i * 37) % 5) * 0.011); // 0.10–0.144em tall
            const over = em * 0.02; // overhang past the letter edges
            let left = r.left - box.left - over;
            let width = r.width + over * 2;
            if (ch === 'A') {
                // pointed top: just a small cap on the apex
                left += width * 0.3;
                width *= 0.4;
            }
            piles.push({
                key: i,
                left,
                width,
                top: r.top - box.top + capTop - h + em * 0.035, // rests on (slightly into) the letter
                height: h,
                shape: SHAPES[i % SHAPES.length],
                drip: i % 3 === 1 && ch !== 'A' ? 25 + ((i * 53) % 45) : null, // % from left
            });
            i++;
        }
    }
    return piles;
}

/**
 * Decorative snow piled on top of a heading's letters. Place inside the heading
 * (which must be `relative`); it measures the heading's own text, so it always
 * lines up, whatever the line breaks, language or font size.
 */
const SnowCap = () => {
    const ref = useRef(null);
    const [piles, setPiles] = useState([]);
    const [onLight, setOnLight] = useState(false);

    useLayoutEffect(() => {
        const overlay = ref.current;
        const heading = overlay && overlay.parentElement;
        if (!heading) return undefined;
        setOnLight(hasDarkText(heading));

        let last = '';
        const update = () => {
            const next = measurePiles(heading, overlay);
            const sig = next.map((p) => `${p.left | 0},${p.top | 0},${p.width | 0}`).join(';');
            if (sig !== last) {
                last = sig;
                setPiles(next);
            }
        };

        update();
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(update);
        const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(update) : null;
        if (ro) ro.observe(heading);
        else window.addEventListener('resize', update);
        // Text changes (language switch) without a size change
        const mo = new MutationObserver(update);
        mo.observe(heading, { characterData: true, childList: true, subtree: true });
        return () => {
            if (ro) ro.disconnect();
            else window.removeEventListener('resize', update);
            mo.disconnect();
        };
    }, []);

    return (
        <span ref={ref} data-seasonal="" aria-hidden="true" className={`snow-cap${onLight ? ' snow-cap--on-light' : ''}`}>
            {piles.map((p) => (
                <span
                    key={p.key}
                    className="snow-pile"
                    style={{
                        left: p.left,
                        top: p.top,
                        width: p.width,
                        height: p.height,
                        borderRadius: p.shape,
                    }}
                >
                    {p.drip !== null && <span className="snow-drip" style={{ left: `${p.drip}%` }} />}
                </span>
            ))}
        </span>
    );
};

export default SnowCap;
