import React from 'react';
import { Compass, Code2, ShieldCheck, Rocket } from 'lucide-react';
import Text3D from '../components/3d/Text3D';

const STEPS = [
  {
    step: '01',
    title: 'Architecture & Scope',
    desc: 'Requirement mapping, database schema design, API contracts, and UI/UX wireframing before writing a line of code.',
    icon: Compass,
    accent: 'text-[#00FF70] border-[#00FF70]/35 bg-[#00FF70]/10',
  },
  {
    step: '02',
    title: 'Full-Stack & AI Build',
    desc: 'Modular MERN, Python, and AI implementation with clean REST APIs, JWT security, and responsive interfaces.',
    icon: Code2,
    accent: 'text-[#FF173D] border-[#FF173D]/35 bg-[#FF173D]/10',
  },
  {
    step: '03',
    title: 'Testing & Polish',
    desc: 'End-to-end API debugging, performance optimization, mobile responsiveness checks, and micro-interaction refinement.',
    icon: ShieldCheck,
    accent: 'text-[#00FF70] border-[#00FF70]/35 bg-[#00FF70]/10',
  },
  {
    step: '04',
    title: 'Cloud Launch & Support',
    desc: 'Zero-downtime deployment on Vercel, Render, and MongoDB Atlas with documentation, GitHub handoff, and maintenance.',
    icon: Rocket,
    accent: 'text-white border-white/25 bg-white/[0.06]',
  },
];

export default function ProcessSection() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mb-12 space-y-3">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
            <span className="text-[#00FF70] font-semibold">Workflow</span>
            <span className="w-8 h-[1px] bg-white/15" />
            <span>How MRW Tech Delivers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            <Text3D variant="flip">Concept to</Text3D>{' '}
            <Text3D variant="holo">Production Launch</Text3D>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {STEPS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.step}
                className="glass-card rounded-2xl p-6 border border-white/10 hover:border-[#00FF70]/40 flex flex-col justify-between gap-5 group transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                    Step {item.step}
                  </span>
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${item.accent}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white group-hover:text-[#00FF70] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
