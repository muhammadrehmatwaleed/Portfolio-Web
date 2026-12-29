import { useEffect } from 'react';

// Har section ki apni 3D entrance. Sirf CSS translate/rotate/scale use hota hai
// taake framer-motion ke transform se takrao na ho.
const FX = [
  ['main h2', (k) => [`0 ${40 * k}px 0`, `x ${75 * k}deg`]],
  ['#about .grid > *', (k, s) => [`0 0 ${-260 * k}px`, `y ${30 * s * k}deg`]],
  ['#skills .grid > *', (k) => [`0 ${90 * k}px ${-120 * k}px`, `x ${-40 * k}deg`]],
  ['#projects .grid > *', (k, s) => [`${110 * s * k}px 0 ${-180 * k}px`, `y ${-35 * s * k}deg`]],
  ['#experience .glass-card', (k) => [`${-140 * k}px 0 0`, `y ${45 * k}deg`]],
  ['#services .glass-card', (k) => [`0 ${60 * k}px ${-200 * k}px`, `y ${60 * k}deg`]],
  ['#process .grid > *, main section:not([id]) .grid > *', (k, s) => [`0 ${120 * s * k}px 0`, `y ${80 * k}deg`]],
  ['#contact .grid.gap-12 > *', (k, s) => [`${70 * s * k}px 0 0`, `y ${-18 * s * k}deg`]],
];

const pageTop = (el) => {
  let y = 0;
  for (; el; el = el.offsetParent) y += el.offsetTop;
  return y;
};

export default function Scroll3D() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let items = [];
    let dirty = true;
    let frame = 0;

    const run = () => {
      frame = 0;
      if (dirty) {
        items = FX.flatMap(([sel, fn]) =>
          [...document.querySelectorAll(sel)].map((el, i) => ({ el, fn, s: i % 2 ? 1 : -1 }))
        );
        dirty = false;
      }
      const vh = window.innerHeight;
      const depth = window.innerWidth < 768 ? 0.4 : 1;
      for (const { el, fn, s } of items) {
        const p = Math.min(Math.max((window.scrollY + vh - pageTop(el)) / (vh * 0.45), 0), 1);
        const k = (1 - p) ** 2 * depth;
        const [t, r] = k > 0.001 ? fn(k, s) : ['', ''];
        if (el.parentElement) el.parentElement.style.perspective = k > 0.001 ? '1100px' : '';
        el.style.translate = t;
        el.style.rotate = r;
      }
      document.documentElement.style.setProperty('--sy', window.scrollY);
    };
    const queue = () => { frame ||= requestAnimationFrame(run); };

    const observer = new MutationObserver(() => { dirty = true; queue(); });
    observer.observe(document.body, { childList: true, subtree: true });
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    queue();

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);
  return null;
}
