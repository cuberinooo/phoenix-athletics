import React, { useEffect, useRef } from 'react';

const GOLD = ['255, 193, 7', '255, 224, 138']; // brand amber + light gold

function makeParticle(w, h, sparkle, anywhere) {
    const isSparkle = sparkle && Math.random() < 0.25;
    const r = isSparkle ? 1.5 + Math.random() * 2.5 : 0.8 + Math.random() * 2.6;
    return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10 - Math.random() * h * 0.3,
        r,
        // bigger flakes fall faster -> cheap parallax depth
        vy: 0.25 + r * 0.22 + Math.random() * 0.3,
        sway: 0.3 + Math.random() * 0.9,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.35 + Math.random() * 0.55,
        sparkle: isSparkle,
        color: isSparkle ? GOLD[Math.random() < 0.5 ? 0 : 1] : '255, 255, 255',
    };
}

function drawSparkle(ctx, p, t) {
    const twinkle = 0.45 + 0.55 * Math.abs(Math.sin(t * 0.002 + p.phase));
    const s = p.r * 2.2;
    ctx.fillStyle = `rgba(${p.color}, ${p.alpha * twinkle})`;
    ctx.beginPath();
    // four-point star
    ctx.moveTo(p.x, p.y - s);
    ctx.quadraticCurveTo(p.x, p.y, p.x + s, p.y);
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + s);
    ctx.quadraticCurveTo(p.x, p.y, p.x - s, p.y);
    ctx.quadraticCurveTo(p.x, p.y, p.x, p.y - s);
    ctx.fill();
}

/** Lightweight canvas snowfall. Pauses offscreen / in background tabs. */
const Snowfall = ({ sparkle = false }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return undefined;
        const ctx = canvas.getContext('2d');
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        let w = 0;
        let h = 0;
        let particles = [];
        let raf = null;
        let visible = true;

        const resize = () => {
            const dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.clientWidth;
            h = canvas.clientHeight;
            canvas.width = Math.round(w * dpr);
            canvas.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const count = w < 768 ? 55 : 130;
            particles = Array.from({ length: count }, () => makeParticle(w, h, sparkle, true));
        };

        const draw = (t) => {
            ctx.clearRect(0, 0, w, h);
            for (const p of particles) {
                if (p.sparkle) {
                    drawSparkle(ctx, p, t);
                } else {
                    ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };

        const step = (t) => {
            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.y += p.vy;
                p.x += Math.sin(t * 0.0008 + p.phase) * p.sway * 0.5;
                if (p.y - p.r > h || p.x < -20 || p.x > w + 20) {
                    particles[i] = makeParticle(w, h, sparkle, false);
                }
            }
            draw(t);
            raf = requestAnimationFrame(step);
        };

        const start = () => {
            if (reduced || raf !== null || !visible || document.hidden) return;
            raf = requestAnimationFrame(step);
        };
        const stop = () => {
            if (raf !== null) cancelAnimationFrame(raf);
            raf = null;
        };

        resize();
        draw(0); // static frame (and the only one for reduced-motion users)
        start();

        const onResize = () => {
            resize();
            draw(performance.now());
        };
        const onVisibility = () => (document.hidden ? stop() : start());
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) start();
            else stop();
        });
        io.observe(canvas);
        window.addEventListener('resize', onResize);
        document.addEventListener('visibilitychange', onVisibility);

        return () => {
            stop();
            io.disconnect();
            window.removeEventListener('resize', onResize);
            document.removeEventListener('visibilitychange', onVisibility);
        };
    }, [sparkle]);

    return (
        <canvas
            ref={canvasRef}
            data-seasonal=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full pointer-events-none z-10 animate-fade-in"
        />
    );
};

export default Snowfall;
