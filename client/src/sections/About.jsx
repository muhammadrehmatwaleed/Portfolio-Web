import React from 'react';
import { Download, ExternalLink, GraduationCap, MapPin } from 'lucide-react';
import Text3D from '../components/3d/Text3D';
import { triggerResumeDownload } from '../utils/downloadResume';

export default function About({ profile }) {
  const pillars = [
    {
      title: 'Maintainable Architecture',
      desc: 'Clean, predictable Node.js, Express, Python, and React codebases structured for long-term iteration.',
    },
    {
      title: 'End-to-End Ownership',
      desc: 'From MongoDB schema indexing and JWT auth flows to responsive client interfaces and cloud deployment.',
    },
    {
      title: 'Practical AI Integration',
      desc: 'Embedding modern AI models and Python automation into real product workflows—chatbots, RAG, and tooling.',
    },
  ];

  const name = profile?.name || 'Muhammad Rehmat Waleed';
  const resumeUrl = profile?.resumeUrl || '/resume.pdf';

  return (
    <section id="about" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-14 space-y-3">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
            <span className="text-[#00FF70] font-semibold">01</span>
            <span className="w-8 h-[1px] bg-white/15" />
            <span>About Me</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            <Text3D variant="flip">Crafted Interfaces,</Text3D>{' '}
            <Text3D variant="holo">Resilient Backends.</Text3D>
          </h2>
        </div>

        {/* Editorial Asymmetric Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          {/* Left Column: Prominent Personal Portrait & Identity */}
          <div className="lg:col-span-5">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-white/10 space-y-6">
              <div className="aspect-[4/4.3] w-full rounded-2xl p-[2px] bg-gradient-to-tr from-[#00FF70]/70 via-white/25 to-[#FF173D]/70 overflow-hidden">
                <img
                  src={profile?.avatarUrl || '/mrw-hero.jpg'}
                  alt={name}
                  className="w-full h-full rounded-[14px] object-cover object-top bg-[#050706]"
                  onError={(e) => {
                    e.currentTarget.src = '/mrw-hero.jpg';
                  }}
                />
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-white">{name}</h3>
                <p className="text-xs font-mono text-[#00FF70]">
                  MRW Tech • MERN + Python &amp; AI Developer
                </p>
                <div className="flex items-center gap-2 text-xs text-zinc-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FF173D]" />
                  <span>Pakistan • Available for Freelance &amp; Full-Time Roles</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2 border-t border-white/10">
                <a
                  href={resumeUrl}
                  download="Muhammad_Rehmat_Waleed_CV.pdf"
                  onClick={(e) => triggerResumeDownload(e, resumeUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#0B100D] hover:bg-white/5 text-white border border-white/15 hover:border-[#FF173D]/60 transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#FF173D]" />
                  <span>Download CV</span>
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold text-black bg-[#00FF70] hover:bg-emerald-400 transition-colors"
                >
                  <span>Let&apos;s Work Together</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Bio, Training & Unboxed Principles */}
          <div className="lg:col-span-7 space-y-10">
            <div className="space-y-4">
              <p className="text-zinc-200 leading-relaxed text-base sm:text-lg">
                {profile?.bio || (
                  `I'm Muhammad Rehmat Waleed, a full-stack engineer, MERN stack & Python developer, and AI integrator. Whether it's designing Node.js & FastAPI backends, building scalable MERN web applications, architecting MongoDB database layers, or integrating custom AI workflows, I engineer reliable systems built for production.`
                )}
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm sm:text-base">
                My focus with <strong className="text-white">MRW Tech</strong> is turning ambitious ideas into fast, maintainable digital products using structured backend systems, modern React interfaces, and practical AI automation.
              </p>
            </div>

            {/* Education & Journey */}
            <div className="glass-card rounded-2xl p-6 border-l-2 border-l-[#FF173D]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#FF173D]/10 border border-[#FF173D]/35 flex items-center justify-center shrink-0 text-[#FF173D] mt-0.5">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#FF173D]">
                    Education &amp; Development Journey
                  </span>
                  <h4 className="text-base font-bold text-white">
                    Corvit Systems Faisalabad • DigiSkills.pk • DNA Youth Club • Elite Club
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                    Completed 3-month MERN Stack training at Corvit Systems Faisalabad (1 Dec – 1 Mar), specialized DigiSkills tracks (MERN Stack, AI with Python, UI/UX &amp; Webflow, Vibe Coding), and actively developing with DNA Youth Club and Elite Club.
                  </p>
                </div>
              </div>
            </div>

            {/* Key Strengths (Unboxed Editorial List) */}
            <div className="space-y-5">
              <h4 className="text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
                Core Engineering Strengths
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {pillars.map((pillar, index) => (
                  <div
                    key={pillar.title}
                    className="border-l border-[#00FF70]/40 pl-4 space-y-1.5"
                  >
                    <span className="text-[11px] font-mono text-[#00FF70]">0{index + 1}</span>
                    <h5 className="text-sm font-bold text-white">{pillar.title}</h5>
                    <p className="text-xs text-zinc-400 leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
