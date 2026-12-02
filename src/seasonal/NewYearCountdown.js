import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const fill = (str, vars) => str.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

function label(now, targetYear, t) {
    const target = new Date(targetYear, 0, 1, 0, 0, 0);
    const ms = target - now;
    if (ms <= 0) return fill(t.newYearMessage, { year: targetYear });

    const hoursLeft = Math.floor(ms / 3_600_000);
    if (hoursLeft < 24) {
        const minutes = Math.floor((ms % 3_600_000) / 60_000);
        return fill(t.countdownHours, { h: hoursLeft, m: minutes, year: targetYear });
    }
    // Count calendar days, not 24h blocks, so it reads naturally ("1 day" on Dec 30).
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const days = Math.round((target - today) / 86_400_000);
    return fill(days === 1 ? t.countdownDay : t.countdownDays, { n: days, year: targetYear });
}

const NewYearCountdown = ({ targetYear, t }) => {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 30_000);
        return () => clearInterval(id);
    }, []);

    return (
        <div data-seasonal="" className="flex justify-center animate-fade-in-delay">
            <span
                aria-live="off"
                className="inline-flex items-center gap-2 rounded-full border border-primary/60 bg-white/10 backdrop-blur-md px-5 py-2 font-display text-base md:text-lg font-bold uppercase tracking-widest text-white shadow-[0_0_24px_rgba(255,193,7,0.25)]"
            >
                <Sparkles className="w-4 h-4 text-primary" aria-hidden="true" />
                {label(now, targetYear, t)}
            </span>
        </div>
    );
};

export default NewYearCountdown;
