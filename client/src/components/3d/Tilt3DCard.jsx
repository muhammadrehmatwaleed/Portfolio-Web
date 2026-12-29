import React, { useRef } from 'react';

/**
 * Refined, ultra-lightweight 3D perspective card for Project showcases.
 * Disabled on touch devices and prefers-reduced-motion.
 */
export default function Tilt3DCard({ children, className = '', maxTilt = 3.5 }) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia?.('(hover: none), (prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-y * maxTilt * 2).toFixed(2);
    const ry = (x * maxTilt * 2).toFixed(2);
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg)';
  };

  return (
    <div className="h-full">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ transition: 'transform 160ms cubic-bezier(0.22, 1, 0.36, 1), border-color 180ms ease' }}
        className={`relative h-full will-change-transform ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
