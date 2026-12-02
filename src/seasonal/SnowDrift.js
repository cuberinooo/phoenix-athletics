import React from 'react';

/** Snow drift along the bottom of the hero, blending into the white section below. */
const SnowDrift = () => (
    <div
        data-seasonal=""
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 z-10 pointer-events-none h-16 md:h-24 animate-fade-in"
    >
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block">
            <path
                fill="#dbe7f3"
                fillOpacity="0.9"
                d="M0,62 C120,30 240,28 360,52 C480,76 600,40 720,34 C840,28 960,70 1080,64 C1200,58 1320,24 1440,40 L1440,120 L0,120 Z"
            />
            <path
                fill="#eef4fa"
                d="M0,82 C160,58 280,70 420,78 C560,86 660,54 800,56 C940,58 1040,90 1180,84 C1300,79 1380,62 1440,66 L1440,120 L0,120 Z"
            />
            <path
                fill="#ffffff"
                d="M0,100 C140,86 260,94 400,98 C560,103 680,84 840,88 C1000,92 1120,106 1260,100 C1340,96 1400,90 1440,92 L1440,120 L0,120 Z"
            />
        </svg>
    </div>
);

export default SnowDrift;
