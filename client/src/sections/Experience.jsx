import React, { useEffect, useRef } from 'react';
import { Calendar, Building } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Text3D from '../components/3d/Text3D';

gsap.registerPlugin(ScrollTrigger);

export default function Experience() {
  const timelineRef = useRef(null);
  const spineRef = useRef(null);

  const experiences = [
    {
      title: 'MERN Stack, AI & Vibe Coding Developer',
      company: 'Elite Club',
      period: 'Present',
      accent: 'emerald',
      description:
        'Learning and actively collaborating with Elite Club on modern MERN stack web applications, AI-powered product workflows, and rapid vibe coding engineering.',
      technologies: ['MERN Stack', 'Vibe Coding', 'AI Integration', 'React', 'Node.js', 'MongoDB'],
    },
    {
      title: 'Web & Full-Stack Developer',
      company: 'DNA Youth Club',
      period: 'Current Role',
      accent: 'emerald',
      description:
        'Working as a developer for DNA Youth Club, building responsive web interfaces, backend APIs, and digital platform features.',
      technologies: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    },
    {
      title: 'Specialized Online Tracks & Self-Taught Engineering',
      company: 'DigiSkills.pk & Independent Study',
      period: 'Continuous Learning',
      accent: 'crimson',
      description:
        'Completed dedicated courses from DigiSkills in MERN Stack, AI with Python, UI/UX & Webflow, and Vibe Coding alongside hands-on self-taught online projects.',
      technologies: ['MERN Stack', 'AI with Python', 'UI/UX', 'Webflow', 'Vibe Coding'],
    },
    {
      title: 'MERN Stack Development Course (3 Months)',
      company: 'Corvit Systems, Faisalabad',
      period: '1 Dec – 1 Mar',
      accent: 'crimson',
      description:
        'Completed an intensive 3-month MERN Stack training program at Corvit Systems Faisalabad, building foundational full-stack skills across MongoDB, Express, React, and Node.js.',
      technologies: ['HTML5/CSS3', 'JavaScript ES6+', 'React.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
  ];

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !timelineRef.current || !spineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        spineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 75%',
            end: 'bottom 70%',
            scrub: true,
          },
        }
      );

      gsap.from('.exp-milestone-card', {
        opacity: 0,
        y: 22,
        duration: 0.45,
        stagger: 0.1,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: timelineRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-16 space-y-3">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
            <span className="text-[#00FF70] font-semibold">04</span>
            <span className="w-8 h-[1px] bg-white/15" />
            <span>Experience &amp; Education</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            <Text3D variant="flip">Work History &amp;</Text3D>{' '}
            <Text3D variant="holo">Track Record</Text3D>
          </h2>
          <p className="text-zinc-400 text-base sm:text-lg max-w-2xl">
            Verified training, community engineering, and full-stack product development.
          </p>
        </div>

        {/* Scroll-Activated Vertical Timeline */}
        <div ref={timelineRef} className="relative max-w-4xl mx-auto">
          {/* Static Track */}
          <div className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-[2px] bg-white/10 -translate-x-1/2" />
          {/* Scroll-Scrubbed Active Spine */}
          <div
            ref={spineRef}
            className="absolute left-4 sm:left-1/2 top-4 bottom-4 w-[2px] -translate-x-1/2 origin-top bg-gradient-to-b from-[#00FF70] via-[#00FF70] to-[#FF173D]"
          />

          <div className="space-y-12">
            {experiences.map((item, idx) => {
              const isEven = idx % 2 === 0;
              const isCrimson = item.accent === 'crimson';

              return (
                <div
                  key={idx}
                  className={`exp-milestone-card relative flex flex-col sm:flex-row items-start ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <div
                    className={`absolute left-4 sm:left-1/2 top-6 -translate-x-1/2 w-7 h-7 rounded-full bg-[#050706] border-2 flex items-center justify-center z-10 ${
                      isCrimson
                        ? 'border-[#FF173D] shadow-[0_0_14px_rgba(255,23,61,0.45)]'
                        : 'border-[#00FF70] shadow-[0_0_14px_rgba(0,255,112,0.45)]'
                    }`}
                  >
                    <div
                      className={`w-2 h-2 rounded-full ${
                        isCrimson ? 'bg-[#FF173D]' : 'bg-[#00FF70]'
                      }`}
                    />
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden sm:block sm:w-1/2" />

                  {/* Content Card */}
                  <div className={`w-full sm:w-1/2 pl-12 sm:pl-0 ${isEven ? 'sm:pr-12' : 'sm:pl-12'}`}>
                    <div className="glass-card rounded-2xl p-6 sm:p-8 border border-white/10 group relative">
                      <div
                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono mb-3 border ${
                          isCrimson
                            ? 'bg-[#FF173D]/10 border-[#FF173D]/30 text-[#FF173D]'
                            : 'bg-[#00FF70]/10 border-[#00FF70]/30 text-[#00FF70]'
                        }`}
                      >
                        <Calendar className="w-3 h-3" />
                        <span>{item.period}</span>
                      </div>

                      <h3 className="text-xl font-bold text-white group-hover:text-[#00FF70] transition-colors">
                        {item.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs text-zinc-300 font-medium mt-1 mb-4">
                        <Building className="w-3.5 h-3.5 text-[#00FF70]" />
                        <span>{item.company}</span>
                      </div>

                      <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-5">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5">
                        {item.technologies.map((tech, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] px-2.5 py-0.5 rounded-lg bg-[#050706]/80 border border-white/10 text-zinc-300 font-mono"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
