import React, { useRef } from 'react';

/**
 * Magnetic CTA wrapper that subtly pulls toward the cursor on fine-pointer desktops.
 */
export default function MagneticButton({ children, className = '', strength = 0.22 }) {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia?.('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transition: 'transform 180ms cubic-bezier(0.22, 1, 0.36, 1)' }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
}
