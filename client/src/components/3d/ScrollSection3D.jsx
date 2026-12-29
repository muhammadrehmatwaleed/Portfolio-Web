import React from 'react';

/**
 * Lightweight section wrapper — keeps native scroll smooth at 60fps
 * without forcing 3D perspective repaints across large DOM subtrees.
 */
export default function ScrollSection3D({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}
