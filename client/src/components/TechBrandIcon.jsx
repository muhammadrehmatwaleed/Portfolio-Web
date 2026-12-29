import React from 'react';
import {
  Code2,
  Database,
  Cpu,
  Terminal,
  GitBranch,
  Cloud,
  Shield,
  Layers,
  Zap,
  Sparkles,
  Globe,
  Box,
} from 'lucide-react';

/**
 * Renders recognizable official technology SVG marks with authentic brand colors,
 * falling back cleanly to Lucide icons for general engineering concepts.
 */
export default function TechBrandIcon({ name, className = 'w-4 h-4' }) {
  const n = (name || '').toLowerCase();

  if (n.includes('react')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#61DAFB" strokeWidth="1.6">
        <circle cx="12" cy="12" r="2.2" fill="#61DAFB" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    );
  }

  if (n.includes('next.js')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <circle cx="12" cy="12" r="9.5" stroke="#FFFFFF" strokeWidth="1.6" />
        <path d="M9 16V8l8.5 10.5M15 8v5" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  if (n.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#F7DF1E" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#000">JS</text>
      </svg>
    );
  }

  if (n.includes('typescript')) {
    return (
      <svg viewBox="0 0 24 24" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="4" fill="#3178C6" />
        <text x="12" y="16.5" textAnchor="middle" fontSize="10" fontWeight="800" fill="#FFF">TS</text>
      </svg>
    );
  }

  if (n.includes('tailwind')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#38BDF8">
        <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
      </svg>
    );
  }

  if (n.includes('node.js')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="#5FA04E" strokeWidth="1.8">
        <path d="M12 2.5L20.2 7.25V16.75L12 21.5L3.8 16.75V7.25L12 2.5Z" />
        <path d="M9.5 14.5c0 .8.9 1.3 2.5 1.3s2.5-.5 2.5-1.3-.8-1.1-2.5-1.4c-1.7-.3-2.5-.6-2.5-1.4s.9-1.3 2.5-1.3 2.5.5 2.5 1.3" strokeLinecap="round" />
      </svg>
    );
  }

  if (n.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#47A248">
        <path d="M12 2C9.5 6.2 7 9.3 7 13.2c0 3.3 2.1 5.9 4.5 6.7V22h1v-2.1c2.4-.8 4.5-3.4 4.5-6.7C17 9.3 14.5 6.2 12 2z" />
      </svg>
    );
  }

  if (n.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path d="M12 3c-3 0-4.5 1.3-4.5 3.2V8.5h4.5v1H6.2C4.4 9.5 3 10.8 3 13s1.4 3.5 3.2 3.5H8v-2c0-1.6 1.3-3 3-3h4c1.4 0 2.5-1.1 2.5-2.5V6.2C17.5 4.3 15 3 12 3z" fill="#3776AB" />
        <path d="M12 21c3 0 4.5-1.3 4.5-3.2V15.5H12v-1h5.8c1.8 0 3.2-1.3 3.2-3.5s-1.4-3.5-3.2-3.5H16v2c0 1.6-1.3 3-3 3H9c-1.4 0-2.5 1.1-2.5 2.5v2.8C6.5 19.7 9 21 12 21z" fill="#FFD43B" />
      </svg>
    );
  }

  if (n.includes('docker')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#2496ED">
        <path d="M4 13h3v-2.5H4V13zm3.8 0h3v-2.5h-3V13zm3.8 0h3v-2.5h-3V13zm-3.8-3.3h3V7.2h-3v2.5zm3.8 0h3V7.2h-3v2.5zM21 13.8c-.6-.4-1.8-.5-2.6-.3-.2-1.1-.9-2-1.8-2.6l-.4-.3-.3.4c-.4.6-.5 1.6-.2 2.3-.5.3-1.2.4-1.8.4H2.5c-.2 2.6.9 5.5 3.8 6.8 2.6 1.1 6.7 1.1 9.8-.6 2.5-1.4 4.2-3.9 5.1-6.5l-.2-.2z" />
      </svg>
    );
  }

  if (n.includes('git')) return <GitBranch className={`${className} text-[#F05032]`} />;
  if (n.includes('database') || n.includes('crud') || n.includes('sql')) return <Database className={`${className} text-[#00FF70]`} />;
  if (n.includes('vercel') || n.includes('render') || n.includes('cloudinary') || n.includes('cloud') || n.includes('deploy')) return <Cloud className={`${className} text-sky-400`} />;
  if (n.includes('jwt') || n.includes('security') || n.includes('auth')) return <Shield className={`${className} text-[#FF173D]`} />;
  if (n.includes('ai') || n.includes('llm') || n.includes('gemini') || n.includes('rag') || n.includes('machine') || n.includes('vision') || n.includes('scikit')) return <Cpu className={`${className} text-[#00FF70]`} />;
  if (n.includes('fastapi') || n.includes('flask') || n.includes('c++') || n.includes('dsa')) return <Terminal className={`${className} text-emerald-400`} />;
  if (n.includes('socket') || n.includes('api') || n.includes('rest')) return <Zap className={`${className} text-amber-400`} />;
  if (n.includes('framer') || n.includes('ui/ux')) return <Sparkles className={`${className} text-pink-400`} />;
  if (n.includes('html') || n.includes('web')) return <Globe className={`${className} text-orange-400`} />;
  if (n.includes('component') || n.includes('redux')) return <Layers className={`${className} text-violet-400`} />;
  if (n.includes('express')) return <Box className={`${className} text-zinc-200`} />;
  return <Code2 className={`${className} text-[#00FF70]`} />;
}
