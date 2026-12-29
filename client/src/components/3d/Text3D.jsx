import React from 'react';
import { motion } from 'framer-motion';

/**
 * Crisp typography component with fast horizontal slide-reveal on scroll.
 */
export default function Text3D({
  children,
  variant = 'extrude',
  className = '',
}) {
  if (variant === 'flip') {
    return (
      <motion.span
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`inline-block ${className}`}
      >
        {children}
      </motion.span>
    );
  }

  if (variant === 'holo') {
    return (
      <motion.span
        initial={{ opacity: 0, x: 14 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`text-3d-holo inline-block ${className}`}
      >
        {children}
      </motion.span>
    );
  }

  if (variant === 'neon3d') {
    return (
      <span
        style={{
          textShadow: '0 1px 0 #a1a1aa, 0 2px 0 #3f3f46, 0 6px 16px rgba(0, 230, 118, 0.2)',
        }}
        className={`text-zinc-100 inline-block ${className}`}
      >
        {children}
      </span>
    );
  }

  // Default: "extrude"
  return (
    <span className={`text-3d-extrude inline-block ${className}`}>
      {children}
    </span>
  );
}
