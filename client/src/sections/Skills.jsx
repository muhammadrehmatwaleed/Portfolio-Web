import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Code2, Server, Bot, Wrench, Search } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Text3D from '../components/3d/Text3D';
import TechBrandIcon from '../components/TechBrandIcon';

gsap.registerPlugin(ScrollTrigger);

const CATEGORY_ICONS = {
  'Frontend Development': Code2,
  'Backend & MERN Stack Engineering': Server,
  'Python, AI & Automation': Bot,
  'Programming Fundamentals, Tools & DevOps': Wrench,
};

const CATEGORY_TABS = [
  { id: 'all', label: 'All Technologies' },
  { id: 'Frontend Development', label: 'Frontend' },
  { id: 'Backend & MERN Stack Engineering', label: 'Backend & MERN' },
  { id: 'Python, AI & Automation', label: 'Python & AI' },
  { id: 'Programming Fundamentals, Tools & DevOps', label: 'Tools & DevOps' },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const gridRef = useRef(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.skill-card-item', {
        opacity: 0,
        y: 18,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 85%',
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, []);

  const skills = [
    {
      category: 'Frontend Development',
      subtitle: 'Frontend Engineering',
      summary: 'React · Next.js · Tailwind · Three.js',
      items: [
        'React.js & Vite',
        'JavaScript (ES6+)',
        'HTML5 & CSS3',
        'Tailwind CSS',
        'Responsive Web Design',
        'Framer Motion',
        'Next.js App Router',
        'TypeScript',
        'Redux Toolkit & Zustand',
        'UI/UX Implementation',
        'Component-Based Architecture',
        'REST API Integration',
      ],
    },
    {
      category: 'Backend & MERN Stack Engineering',
      subtitle: 'Full-Stack Engineering',
      summary: 'Node · Express · MongoDB · Python',
      items: [
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose ODM',
        'RESTful API Development',
        'JWT Authentication',
        'Authorization & RBAC',
        'CRUD & Database Architecture',
        'API Security',
        'Middleware Development',
        'Next.js Backend Integration',
        'Cloudinary Integration',
        'Socket.IO',
        'Third-Party API Integration',
      ],
    },
    {
      category: 'Python, AI & Automation',
      subtitle: 'AI Development',
      summary: 'LLMs · RAG · AI Agents · FastAPI',
      items: [
        'Python Programming',
        'Object-Oriented Programming (OOP)',
        'Data Structures & Algorithms (DSA)',
        'Google Gemini API',
        'Generative AI Integration',
        'Large Language Models (LLMs)',
        'Prompt Engineering',
        'AI Chatbot Development',
        'FastAPI',
        'Flask',
        'Machine Learning Fundamentals',
        'Scikit-learn',
        'Computer Vision',
        'AI Agents & Automation',
        'RAG Architecture',
        'AI-Powered Applications',
      ],
    },
    {
      category: 'Programming Fundamentals, Tools & DevOps',
      subtitle: 'Engineering Tools',
      summary: 'Git · Docker · Cloud · CI/CD',
      items: [
        'C++ / Programming Fundamentals',
        'OOP Principles & Design Patterns',
        'DSA & Problem Solving',
        'Git & GitHub',
        'VS Code & Antigravity IDE',
        'Postman',
        'MongoDB Atlas',
        'Vercel',
        'Render',
        'Cloudinary',
        'npm & Package Management',
        'API Testing & Debugging',
        'Environment Configuration',
        'Deployment & Hosting',
        'Docker',
      ],
    },
  ];

  const filteredGroups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return skills
      .filter((g) => activeTab === 'all' || g.category === activeTab)
      .map((g) => ({
        ...g,
        items: q ? g.items.filter((name) => name.toLowerCase().includes(q)) : g.items,
      }))
      .filter((g) => g.items.length > 0);
  }, [activeTab, searchQuery]);

  return (
    <section id="skills" className="relative py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header with Subtle Circuit Core Backdrop */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B100D] p-6 sm:p-8 mb-10">
          <img
            src="/assets/hero/circuit-core.jpg"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover opacity-18 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#050706] via-[#050706]/90 to-[#050706]/70 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl space-y-3">
              <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
                <span className="text-[#00FF70] font-semibold">02</span>
                <span className="w-8 h-[1px] bg-white/15" />
                <span>Technical Expertise</span>
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
                <Text3D variant="flip">Building. Automating.</Text3D>{' '}
                <Text3D variant="holo">Innovating.</Text3D>
              </h2>
              <p className="text-zinc-400 text-base sm:text-lg">
                Technologies powering intelligent digital experiences across frontend, backend, Python AI, and cloud tooling.
              </p>
            </div>

            <div className="relative w-full lg:w-72 shrink-0">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter skills (e.g. Python, React)..."
                className="w-full bg-[#050706]/90 border border-white/15 focus:border-[#00FF70] rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {CATEGORY_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#00FF70] text-black font-semibold'
                  : 'bg-[#0B100D] text-zinc-400 hover:text-white border border-white/10 hover:border-white/25'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Skill Category Cards Grid */}
        <div ref={gridRef} className={`grid grid-cols-1 ${filteredGroups.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'} gap-8`}>
          {filteredGroups.map((categoryGroup) => {
            const IconComponent = CATEGORY_ICONS[categoryGroup.category] || Code2;

            return (
              <div
                key={categoryGroup.category}
                className="skill-card-item glass-card rounded-2xl p-6 sm:p-8 border border-white/10 relative overflow-hidden group"
              >
                {/* Header of Card */}
                <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-white/10">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-xl bg-[#00FF70]/10 border border-[#00FF70]/30 flex items-center justify-center text-[#00FF70] shrink-0 mt-0.5">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-[#00FF70] block mb-0.5">
                        {categoryGroup.subtitle}
                      </span>
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {categoryGroup.category}
                      </h3>
                      <p className="text-[11px] font-mono text-zinc-400 mt-1">
                        {categoryGroup.summary}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-zinc-400 shrink-0 px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/10">
                    {categoryGroup.items.length}
                  </span>
                </div>

                {/* Clean Tech Chip Grid with Official Brand Icons */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {categoryGroup.items.map((itemName) => (
                    <div
                      key={itemName}
                      className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl bg-[#050706]/75 border border-white/8 hover:border-[#00FF70]/35 transition-colors"
                    >
                      <TechBrandIcon name={itemName} className="w-4 h-4 shrink-0" />
                      <span className="text-xs font-medium text-zinc-200 truncate" title={itemName}>
                        {itemName}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
