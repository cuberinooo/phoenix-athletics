import { useEffect, useState } from 'react';
import { SEASONAL_ENABLED, getSeason, seasonFromOverride } from './season';

/**
 * Returns the active season, or null. Always null on the first render so the
 * client output matches the season-neutral prerendered HTML (hydration-safe).
 */
export default function useSeason() {
    const [season, setSeason] = useState(null);

    useEffect(() => {
        if (!SEASONAL_ENABLED || window.__PRERENDER__) return;
        const now = new Date();
        const override = seasonFromOverride(
            new URLSearchParams(window.location.search).get('season'),
            now
        );
        setSeason(override !== undefined ? override : getSeason(now));
    }, []);

    return season;
}
