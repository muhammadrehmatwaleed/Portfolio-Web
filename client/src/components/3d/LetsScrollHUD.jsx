import React, { useEffect, useState } from 'react';

const ROUTE_STOPS = [
  { id: 'hero', num: '01', label: 'Intro' },
  { id: 'about', num: '02', label: 'Philosophy' },
  { id: 'skills', num: '03', label: 'Tech Stack' },
  { id: 'projects', num: '04', label: 'Projects' },
  { id: 'experience', num: '05', label: 'Experience' },
  { id: 'services', num: '06', label: 'Services' },
  { id: 'contact', num: '07', label: 'Contact' },
];

/**
 * Scroll choreography HUD inspired by lets-scroll's scrub-engine:
 * 1. Top neon progress bar (scaleX)
 * 2. Right-side interactive route rail with section pills
 * 3. Bottom scroll-to-fly-in hint that fades out on scroll
 */
export default function LetsScrollHUD() {
  const [progress, setProgress] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hintOpacity, setHintOpacity] = useState(1);

  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY || window.pageYOffset;
      const vh = window.innerHeight || 1;
      const maxScroll = Math.max(document.documentElement.scrollHeight - vh, 1);

      setProgress(Math.min(1, Math.max(0, y / maxScroll)));
      setHintOpacity(Math.min(1, Math.max(0, 1 - y / (0.45 * vh))));

      const probe = y + vh * 0.42;
      let current = 0;
      ROUTE_STOPS.forEach((stop, idx) => {
        const el = document.getElementById(stop.id);
        if (el && probe >= el.offsetTop) {
          current = idx;
        }
      });
      setActiveIndex(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
    };
  }, []);

  const jumpTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <>
      {/* Top Scroll Progress Bar (lets-scroll sw-scrollbar) */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-[60] bg-neon-green/10 pointer-events-none"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-neon-emerald via-neon-green to-neon-glow shadow-[0_0_12px_rgba(0,230,118,0.75)]"
          style={{ transform: `scaleX(${progress})` }}
        />
      </div>

      {/* Right-Side Interactive Route Rail (lets-scroll sw-route) */}
      <nav
        aria-label="Scroll route navigation"
        className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col gap-5 py-4 px-2"
      >
        {/* Vertical glowing track */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-5 bottom-5 w-[2px] -translate-x-1/2 bg-neon-green/20 rounded-full"
        />

        {ROUTE_STOPS.map((stop, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={stop.id}
              type="button"
              onClick={() => jumpTo(stop.id)}
              aria-label={`Jump to ${stop.label}`}
              className="group relative w-4 h-4 grid place-items-center focus:outline-none"
            >
              {/* Pill label */}
              <span
                className={`absolute right-7 top-1/2 -translate-y-1/2 whitespace-nowrap px-3 py-1 rounded-full text-[11px] font-mono font-semibold backdrop-blur-md border transition-all duration-250 pointer-events-none ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-surface-card/90 text-neon-green border-neon-green/45 shadow-[0_0_16px_rgba(0,230,118,0.22)]'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 bg-surface-card/85 text-text-primary border-white/15'
                }`}
              >
                <span className="text-text-muted mr-1.5">{stop.num}</span>
                {stop.label}
              </span>

              {/* Route dot */}
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive
                    ? 'w-3 h-3 bg-neon-green shadow-[0_0_0_5px_rgba(0,230,118,0.22),0_0_14px_rgba(0,230,118,0.75)]'
                    : 'w-2 h-2 bg-neon-green/40 group-hover:bg-neon-green group-hover:scale-125'
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Scroll-to-Fly-In Mouse Hint (lets-scroll sw-hint) */}
      {hintOpacity > 0.02 && (
        <div
          aria-hidden="true"
          style={{ opacity: hintOpacity }}
          className="fixed left-1/2 bottom-6 -translate-x-1/2 z-30 hidden sm:flex flex-col items-center gap-2 pointer-events-none transition-opacity duration-200"
        >
          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-text-secondary">
            Scroll to fly in
          </span>
          <div className="w-[22px] h-[34px] rounded-xl border-2 border-neon-green/40 relative bg-black/30 backdrop-blur-sm">
            <span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-1 h-2 rounded-full bg-neon-green animate-bounce" />
          </div>
        </div>
      )}
    </>
  );
}
