// Seasonal homepage layer: Dec 1 – Jan 6 (visitor's local time).
// Flip to false to switch the whole thing off without touching anything else.
export const SEASONAL_ENABLED = true;

export const PHASES = ['christmas', 'newyear'];

/**
 * @param {Date} date
 * @returns {null | { phase: 'christmas' | 'newyear', targetYear: number }}
 */
export function getSeason(date) {
    const month = date.getMonth(); // 0 = Jan, 11 = Dec
    const day = date.getDate();
    const year = date.getFullYear();

    if (month === 11) {
        if (day === 31) return { phase: 'newyear', targetYear: year + 1 };
        return { phase: 'christmas', targetYear: year + 1 };
    }
    if (month === 0 && day <= 6) return { phase: 'newyear', targetYear: year };
    return null;
}

/** Resolve a `?season=` override (christmas | newyear | off) for previews/QA. */
export function seasonFromOverride(value, date) {
    if (!value) return undefined;
    if (value === 'off') return null;
    if (!PHASES.includes(value)) return undefined;
    const year = date.getFullYear();
    // In the override case, keep the target year sensible for the countdown.
    const targetYear = date.getMonth() === 0 ? year : year + 1;
    return { phase: value, targetYear };
}
