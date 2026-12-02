import React from 'react';
import useSeason from './useSeason';
import SnowCap from './SnowCap';

/**
 * Wrap a title's text: during the season, adds snow caps on its letters.
 * The parent heading must be `relative` (the overlay is positioned inset-0).
 */
const SnowyText = ({ children }) => {
    const season = useSeason();
    return (
        <>
            {children}
            {season && <SnowCap />}
        </>
    );
};

export default SnowyText;
