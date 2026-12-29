import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Download, Terminal, Code2, Cpu } from 'lucide-react';
import MagneticButton from '../components/3d/MagneticButton';
import { triggerResumeDownload } from '../utils/downloadResume';

const TYPING_ROLES = [
  'Building Digital Experiences',
  'Developing Intelligent Solutions',
  'Creating Modern Web Applications',
  'Exploring AI & Automation',
];

export default function Hero({ profile }) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const visualRef = useRef(null);

  useEffect(() => {
    const currentRole = TYPING_ROLES[roleIndex % TYPING_ROLES.length];
    const typingSpeed = isDeleting ? 35 : 70;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        if (displayedText.length + 1 === currentRole.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % TYPING_ROLES.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  // Lightweight mouse parallax on hero visual (zero RAF loop)
  const handleMouseMove = (e) => {
    const el = visualRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 14;
    el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (visualRef.current) {
      visualRef.current.style.transform = 'translate3d(0px, 0px, 0)';
    }
  };

  const name = profile?.name || 'Muhammad Rehmat Waleed';
  const resumeUrl = profile?.resumeUrl || '/resume.pdf';

  return (
    <section
      id="hero"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-24 lg:pt-12 pb-16 flex items-center justify-center overflow-hidden"
    >
      {/* Subtle Planetary Horizon Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 pointer-events-none"
        style={{ backgroundImage: "url('/assets/hero/hero-planet-bg.jpg')" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#050706] via-[#050706]/85 to-[#050706]/55 pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* LEFT SIDE */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#0B100D] border border-white/15 text-xs font-medium text-zinc-200">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00FF70] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00FF70]" />
              </span>
              <span>{profile?.availabilityStatusText || 'Available for Freelance & Full-Time Roles'}</span>
              <span className="w-1 h-1 rounded-full bg-[#FF173D]" />
            </div>

            {/* Greeting, Name & Role */}
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-mono uppercase tracking-[0.24em] text-[#00FF70]">
                Hello, I&apos;m
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold tracking-tight text-white leading-[1.06]">
                {name}
              </h1>
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <span className="text-base sm:text-xl font-heading font-bold text-zinc-200">
                  MERN + Python Developer
                </span>
                <span className="text-[#FF173D] font-bold">•</span>
                <span className="text-sm sm:text-base font-mono text-zinc-400">
                  AI Integration &amp; Automation
                </span>
              </div>
            </div>

            {/* Animated Typing Text */}
            <div className="h-9 flex items-center justify-center lg:justify-start gap-2.5">
              <Terminal className="w-4 h-4 text-[#00FF70] shrink-0" />
              <div className="font-mono text-base sm:text-lg text-zinc-200">
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-5 bg-[#FF173D] ml-1 align-middle animate-pulse" />
              </div>
            </div>

            {/* Short Introduction */}
            <p className="text-sm sm:text-base text-zinc-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              {profile?.bio ||
                'Engineering scalable MERN stack applications, Python backends, and intelligent AI workflows with clean architecture and responsive modern interfaces.'}
            </p>

            {/* Primary & Secondary Magnetic CTAs */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2">
              <MagneticButton>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-bold bg-[#00FF70] text-black hover:bg-emerald-400 transition-colors shadow-[0_8px_24px_rgba(0,255,112,0.25)]"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </MagneticButton>

              <MagneticButton>
                <a
                  href={resumeUrl}
                  download="Muhammad_Rehmat_Waleed_CV.pdf"
                  onClick={(e) => triggerResumeDownload(e, resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white bg-[#0B100D] hover:bg-white/5 border border-white/15 hover:border-[#FF173D]/60 transition-colors"
                >
                  <Download className="w-4 h-4 text-[#FF173D]" />
                  <span>Download CV</span>
                </a>
              </MagneticButton>
            </div>
          </div>

          {/* RIGHT SIDE: 3D Developer Character + Dual Planetary Orb + Orbital Rings */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            <div
              ref={visualRef}
              style={{ transition: 'transform 180ms ease-out' }}
              className="relative flex items-center justify-center w-[300px] h-[300px] sm:w-[390px] sm:h-[390px]"
            >
              {/* Dual Emerald & Crimson Planetary Orb Backdrop */}
              <img
                src="/assets/hero/hero-orb-dual.jpg"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 w-full h-full object-cover rounded-full opacity-55 pointer-events-none"
              />

              {/* Emerald & Crimson Orbital Rings */}
              <div
                aria-hidden="true"
                className="absolute inset-2 rounded-full border border-[#00FF70]/45 border-dashed animate-spin-slow pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-full border border-[#FF173D]/35 pointer-events-none"
              />

              {/* 3D Developer Character Frame */}
              <div className="relative w-60 h-60 sm:w-76 sm:h-76 md:w-80 md:h-80 rounded-full p-1 bg-gradient-to-tr from-[#00FF70] via-white/30 to-[#FF173D] shadow-[0_20px_60px_rgba(0,0,0,0.85)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#050706]">
                  <img
                    src="/assets/hero/developer-hero.jpg"
                    alt={`${name} — 3D Developer`}
                    className="w-full h-full object-cover object-center"
                    onError={(e) => {
                      e.currentTarget.src = '/mrw-hero.jpg';
                    }}
                  />
                </div>
              </div>

              {/* Floating Glass Panel 1 */}
              <div className="absolute -top-2 right-0 sm:right-2 bg-[#0B100D]/90 backdrop-blur-md border border-[#00FF70]/35 px-3.5 py-2 rounded-xl shadow-lg flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#00FF70]" />
                <span className="text-xs font-semibold text-white">MERN + Python</span>
              </div>

              {/* Floating Glass Panel 2 */}
              <div className="hidden sm:flex absolute bottom-4 -left-4 bg-[#0B100D]/90 backdrop-blur-md border border-[#FF173D]/40 px-3.5 py-2 rounded-xl shadow-lg items-center gap-2">
                <Cpu className="w-4 h-4 text-[#FF173D]" />
                <span className="text-xs font-semibold text-white">AI &amp; Automation</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
