import React, { Suspense, lazy, useEffect, useState } from 'react';

const ThreeScene3D = lazy(() => import('./3d/ThreeScene3D'));

/**
 * Cohesive, seam-free background environment:
 * - Deep #050706 base canvas
 * - Lazy-loads ThreeScene3D only on desktop (> 768px) without reduced-motion
 */
export default function BackgroundGlow() {
  const [enable3D, setEnable3D] = useState(false);

  useEffect(() => {
    const isDesktop = window.innerWidth > 768;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && !reduced) {
      setEnable3D(true);
    }
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050706]">
      {enable3D && (
        <Suspense fallback={null}>
          <ThreeScene3D />
        </Suspense>
      )}

      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 65% 50% at 75% 15%, rgba(0, 255, 112, 0.04) 0%, transparent 65%), radial-gradient(ellipse 55% 45% at 15% 85%, rgba(255, 23, 61, 0.03) 0%, transparent 65%)',
        }}
      />
    </div>
  );
}
