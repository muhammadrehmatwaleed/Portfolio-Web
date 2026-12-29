import React, { useEffect, useRef, useState } from 'react';

/**
 * Ultra-lightweight custom pointer cursor:
 * Updates directly on mousemove with zero requestAnimationFrame background loops.
 */
export default function Cursor3D() {
  const [enabled, setEnabled] = useState(false);
  const pointerRef = useRef(null);

  useEffect(() => {
    const finePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return;

    setEnabled(true);
    document.body.classList.add('cursor-3d-enabled');

    const handleMouseMove = (e) => {
      const el = e.target instanceof Element ? e.target : null;
      const isText = Boolean(el?.closest('input, textarea, select'));
      if (pointerRef.current) {
        pointerRef.current.style.opacity = isText ? '0' : '1';
        pointerRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const handleMouseLeave = () => {
      if (pointerRef.current) pointerRef.current.style.opacity = '0';
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      document.body.classList.remove('cursor-3d-enabled');
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      <div
        ref={pointerRef}
        className="fixed top-0 left-0 opacity-0 will-change-transform origin-top-left"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          className="drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
        >
          <path
            d="M3 2.5L19.5 11.2L11.6 13.4L8.6 21L3 2.5Z"
            fill="#0A0A0C"
            stroke="#00E676"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M4.6 4.4L10.9 12.6L8.7 18.2L4.6 4.4Z"
            fill="#00E676"
            fillOpacity="0.24"
          />
        </svg>
      </div>
    </div>
  );
}
