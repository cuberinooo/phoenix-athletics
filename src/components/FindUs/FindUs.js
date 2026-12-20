import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  MapPin,
  Navigation as NavIcon,
  Copy,
  Check,
  Car,
  Bike,
  Bus,
  DoorOpen,
  Building2,
  Maximize2,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import SectionAnchor from '../common/SectionAnchor';
import SnowyText from '../../seasonal/SnowyText';

// Our box (the club's official address in the Impressum stays Curd-Jürgens-Str. 23, Neu-Ulm).
const STREET = 'Ehinger Straße 19';
const CITY = '89077 Ulm';
const FULL_ADDRESS = `${STREET}, ${CITY}`;
const MAPS_QUERY = encodeURIComponent(FULL_ADDRESS);
const GOOGLE_MAPS = `https://www.google.com/maps/dir/?api=1&destination=${MAPS_QUERY}`;
const APPLE_MAPS = `https://maps.apple.com/?daddr=${MAPS_QUERY}`;

// Photos are pre-cropped to 4:5, so marker positions (in %) line up with the card.
const BASE = '/media/findus';
const STEP_MEDIA = [
  {
    key: 'balcony',
    srcSet: `${BASE}/balcony-800.webp 800w, ${BASE}/balcony-1600.webp 1600w`,
    src: `${BASE}/balcony-800.webp`,
    full: `${BASE}/balcony-full.webp`,
    markers: [
      { x: 35, y: 47.5, size: 64 },
      { x: 64, y: 45, size: 64, label: true, labelPos: 'below' },
    ],
  },
  {
    key: 'door',
    srcSet: `${BASE}/door-800.webp 800w, ${BASE}/door-1200.webp 1204w`,
    src: `${BASE}/door-800.webp`,
    full: `${BASE}/door-full.webp`,
    markers: [{ x: 37.5, y: 66, size: 72, label: true }],
  },
  {
    key: 'bell',
    srcSet: `${BASE}/bell-800.webp 800w, ${BASE}/bell-1600.webp 1600w`,
    src: `${BASE}/bell-800.webp`,
    full: `${BASE}/bell-full.webp`,
    markers: [{ x: 82, y: 58.5, size: 52, label: true, labelPos: 'below' }],
  },
];

const copyText = async (text) => {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
};

// Hollow ring so the thing it points at stays visible.
const LABEL_POS = {
  right: 'left-8 top-0 -translate-y-1/2',
  left: 'right-8 top-0 -translate-y-1/2',
  below: 'top-8 left-0 -translate-x-1/2',
};

const Marker = ({ x, y, size = 48, label, labelPos = 'right', text }) => (
  <span
    className="absolute pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%` }}
    aria-hidden="true"
  >
    <span
      className="absolute block rounded-full border-2 border-primary/70 animate-ping"
      style={{ width: size, height: size, marginLeft: -size / 2, marginTop: -size / 2 }}
    />
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2 block rounded-full border-[3px] border-primary shadow-[0_0_0_2px_rgba(0,0,0,0.55)]"
      style={{ width: size, height: size }}
    />
    {label && (
      <span
        className={`absolute whitespace-nowrap bg-primary text-black font-display text-sm font-extrabold uppercase tracking-wider px-2.5 py-1 shadow-lg ${LABEL_POS[labelPos]}`}
      >
        {text}
      </span>
    )}
  </span>
);

const StepCard = ({ media, step, index, t, onOpen }) => (
  <li className="snap-center shrink-0 w-[82%] sm:w-[60%] md:w-auto flex flex-col bg-dark-lighter border border-white/10">
    <button
      type="button"
      onClick={() => onOpen(index)}
      aria-label={`${t.findUs.enlarge}: ${step.alt}`}
      className="group relative block w-full aspect-[4/5] overflow-hidden bg-slate-900 focus:outline-none focus-visible:ring-4 focus-visible:ring-primary"
    >
      <img
        src={media.src}
        srcSet={media.srcSet}
        sizes="(min-width: 768px) 33vw, 82vw"
        alt={step.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      {media.markers.map((m, i) => (
        <Marker key={i} {...m} text={step.marker} />
      ))}
      <span className="absolute top-4 left-4 flex items-center justify-center w-12 h-12 bg-primary text-black font-display text-2xl font-black shadow-lg">
        {index + 1}
      </span>
      <span className="absolute top-4 right-4 flex items-center justify-center w-10 h-10 rounded-full bg-black/50 text-white opacity-80 group-hover:opacity-100 group-hover:bg-primary group-hover:text-black transition-colors">
        <Maximize2 className="w-5 h-5" />
      </span>
    </button>
    <div className="p-6 space-y-2">
      <p className="text-primary font-display text-sm font-bold uppercase tracking-widest">
        {t.findUs.stepLabel} {index + 1}
      </p>
      <h3 className="text-white font-display text-2xl font-extrabold uppercase tracking-tight leading-tight">
        {step.title}
      </h3>
      <p className="text-slate-300 leading-relaxed">{step.text}</p>
    </div>
  </li>
);

const Lightbox = ({ index, steps, t, onClose, onPrev, onNext }) => {
  const media = STEP_MEDIA[index];
  const step = steps[index];
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    closeRef.current && closeRef.current.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') onPrev();
      else if (e.key === 'ArrowRight') onNext();
      else if (e.key === 'Tab' && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll('button');
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, onPrev, onNext]);

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) < 50) return;
    if (dx > 0) onPrev();
    else onNext();
  };

  const navBtn =
    'flex items-center justify-center w-12 h-12 rounded-full bg-white/10 hover:bg-primary hover:text-black text-white transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary';

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={step.alt}
      className="fixed inset-0 z-[100] flex flex-col bg-black"
      onClick={(e) => e.target === e.currentTarget && onClose()}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div className="flex items-center justify-between px-4 py-3 text-white">
        <span className="font-display text-lg font-bold tracking-widest uppercase">
          {t.findUs.stepLabel} {index + 1} / {STEP_MEDIA.length}
        </span>
        <button ref={closeRef} type="button" onClick={onClose} aria-label={t.findUs.close} className={navBtn}>
          <X className="w-6 h-6" />
        </button>
      </div>
      <div
        className="relative flex-1 flex items-center justify-center px-4 pb-4 min-h-0"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <img
          key={media.full}
          src={media.full}
          alt={step.alt}
          className="max-h-full max-w-full object-contain shadow-2xl"
        />
        <button
          type="button"
          onClick={onPrev}
          aria-label={t.findUs.previous}
          className={`${navBtn} absolute left-4 top-1/2 -translate-y-1/2 hidden sm:flex`}
        >
          <ChevronLeft className="w-7 h-7" />
        </button>
        <button
          type="button"
          onClick={onNext}
          aria-label={t.findUs.next}
          className={`${navBtn} absolute right-4 top-1/2 -translate-y-1/2 hidden sm:flex`}
        >
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
      <div className="px-4 pb-6 text-center">
        <p className="text-white font-display text-xl font-bold uppercase tracking-wide">{step.title}</p>
        <p className="text-slate-400 text-sm max-w-xl mx-auto mt-1">{step.text}</p>
      </div>
    </div>
  );
};

const FindUs = ({ t }) => {
  const f = t.findUs;
  const [copied, setCopied] = useState(false);
  const [openIndex, setOpenIndex] = useState(null);
  const lastTrigger = useRef(null);

  const handleCopy = async () => {
    try {
      await copyText(FULL_ADDRESS);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch (e) {
      // Clipboard unavailable: the address is still visible and selectable.
    }
  };

  const open = (i) => {
    lastTrigger.current = document.activeElement;
    setOpenIndex(i);
  };
  const close = useCallback(() => {
    setOpenIndex(null);
    lastTrigger.current && lastTrigger.current.focus && lastTrigger.current.focus();
  }, []);
  const prev = useCallback(
    () => setOpenIndex((i) => (i - 1 + STEP_MEDIA.length) % STEP_MEDIA.length),
    []
  );
  const next = useCallback(() => setOpenIndex((i) => (i + 1) % STEP_MEDIA.length), []);

  const btnBase =
    'inline-flex items-center justify-center gap-2 px-5 py-3 font-display text-lg font-bold uppercase tracking-wider transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-primary/60';

  return (
    <section id="anfahrt" className="py-24 bg-dark relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-3 text-primary font-display text-xl font-bold tracking-widest uppercase">
            <MapPin className="w-6 h-6" />
            <span>{f.eyebrow}</span>
            <SectionAnchor id="anfahrt" />
          </div>
          <h2 className="relative text-white font-display text-4xl md:text-5xl font-extrabold uppercase tracking-tighter">
            <SnowyText>{f.title}</SnowyText>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">{f.subtitle}</p>
        </div>

        {/* Address card */}
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_auto] items-center bg-dark-lighter border border-white/10 border-l-4 border-l-primary p-6 md:p-8">
          <address className="not-italic flex items-start gap-4">
            <span className="hidden sm:flex shrink-0 items-center justify-center w-14 h-14 bg-primary text-black">
              <MapPin className="w-7 h-7" />
            </span>
            <span className="space-y-2">
              <span className="block text-white font-display text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-none">
                {STREET}
              </span>
              <span className="block text-slate-300 text-lg">{CITY}</span>
              <span className="flex flex-wrap gap-2 pt-2">
                {[
                  { Icon: DoorOpen, label: f.courtyard },
                  { Icon: Building2, label: f.floor },
                  { Icon: Bus, label: f.transit },
                  { Icon: Car, label: f.parking },
                  { Icon: Bike, label: f.bikes },
                ].map(({ Icon, label }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 bg-white/5 border border-white/10 text-slate-200 text-sm font-semibold px-3 py-1.5"
                  >
                    <Icon className="w-4 h-4 text-primary" aria-hidden="true" />
                    {label}
                  </span>
                ))}
              </span>
            </span>
          </address>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={GOOGLE_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnBase} bg-primary hover:bg-primary-dark text-black`}
            >
              <NavIcon className="w-5 h-5" />
              {f.googleMaps}
            </a>
            <a
              href={APPLE_MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnBase} border-2 border-white/20 hover:border-primary text-white`}
            >
              <NavIcon className="w-5 h-5" />
              {f.appleMaps}
            </a>
            <button
              type="button"
              onClick={handleCopy}
              className={`${btnBase} border-2 border-white/20 hover:border-primary text-white`}
            >
              {copied ? <Check className="w-5 h-5 text-primary" /> : <Copy className="w-5 h-5" />}
              <span aria-live="polite">{copied ? f.copied : f.copy}</span>
            </button>
          </div>
        </div>

        {/* Steps: swipe row on mobile, three columns from md up */}
        <ol className="-mx-4 px-4 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0">
          {STEP_MEDIA.map((media, i) => (
            <StepCard key={media.key} media={media} step={f.steps[i]} index={i} t={t} onOpen={open} />
          ))}
        </ol>
      </div>

      {openIndex !== null && (
        <Lightbox index={openIndex} steps={f.steps} t={t} onClose={close} onPrev={prev} onNext={next} />
      )}
    </section>
  );
};

export default FindUs;
