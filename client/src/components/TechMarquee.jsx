import React from 'react';

const TECH_ITEMS = [
  'React.js & Vite',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB Atlas',
  'Python',
  'FastAPI & Flask',
  'Three.js 3D',
  'Tailwind CSS',
  'Framer Motion',
  'LLMs & RAG',
  'AI Agents',
  'Socket.IO',
  'Docker',
  'Vercel & Render',
];

export default function TechMarquee() {
  return (
    <div className="relative py-5 border-y border-white/10 bg-black/60 backdrop-blur-md overflow-hidden select-none z-10">
      <div
        className="flex w-max gap-8 animate-marquee"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        {[...TECH_ITEMS, ...TECH_ITEMS].map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center gap-3 text-xs sm:text-sm font-mono text-zinc-400 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green/80" />
            <span className="hover:text-white transition-colors">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
