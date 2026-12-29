import React, { useState, useEffect } from 'react';
import { Sparkles, ExternalLink, Github, ArrowUpRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getProjects } from '../services/api';
import Tilt3DCard from '../components/3d/Tilt3DCard';
import Text3D from '../components/3d/Text3D';

const CATEGORIES = ['All', 'Full Stack', 'AI & Integrations', 'Frontend'];

const FALLBACK_PROJECTS = [
  {
    _id: 'agri-pro',
    title: 'AGRI-PRO',
    category: 'AI & Integrations',
    description: 'AI-powered smart agriculture platform for intelligent crop monitoring, diagnostics, and data-driven farming insights.',
    longDescription: 'Smart agriculture platform combining modern web dashboards, AI-assisted crop analysis, and real-time environmental monitoring.',
    image: '/assets/projects/agri-pro.jpg',
    tags: ['React', 'Python', 'AI Integration', 'MongoDB', 'Tailwind CSS'],
    featured: true,
  },
  {
    _id: 'mrw-pc-assistant',
    title: 'MRW PC ASSISTANT',
    category: 'AI & Integrations',
    description: 'Intelligent desktop AI assistant built for voice/text automation, system workflows, and smart productivity.',
    longDescription: 'Desktop AI assistant featuring Python automation pipelines, conversational AI, and a dark holographic control interface.',
    image: '/assets/projects/mrw-pc-assistant.jpg',
    tags: ['Python', 'AI Agents', 'Automation', 'LLMs', 'Desktop'],
    featured: true,
  },
  {
    _id: 'dn-youth-club',
    title: 'DN YOUTH CLUB',
    category: 'Full Stack',
    description: 'Youth community website designed for member engagement, events, initiatives, and modern digital collaboration.',
    longDescription: 'Community platform built with responsive React interfaces, structured backend APIs, and interactive member sections.',
    image: '/assets/projects/dn-youth-club.jpg',
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
    featured: true,
  },
  {
    _id: 'personal-portfolio',
    title: 'PERSONAL PORTFOLIO',
    category: 'Frontend',
    description: 'Futuristic 3D developer portfolio for MRW Tech featuring custom branding, interactive sections, and an integrated admin dashboard.',
    longDescription: 'Full-stack MERN portfolio with custom MRW Tech identity, collapsible sidebar navigation, services manager, and AI assistant.',
    image: '',
    useCssMockup: true,
    tags: ['React.js', 'Tailwind CSS', 'Node.js', 'MongoDB', 'Framer Motion'],
    featured: false,
  },
];

function PortfolioCssMockup() {
  return (
    <div className="w-full h-full bg-[#050706] p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-12 -right-12 w-44 h-44 rounded-full bg-[#00FF70]/15 blur-2xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full bg-[#FF173D]/15 blur-2xl pointer-events-none"
      />
      {/* Stylized Browser Frame */}
      <div className="relative z-10 flex-1 rounded-xl border border-white/15 bg-[#0B100D]/90 p-4 flex flex-col gap-3 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF173D]" />
            <span className="w-2.5 h-2.5 rounded-full bg-zinc-500" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#00FF70]" />
          </div>
          <span className="text-[10px] font-mono text-zinc-400 px-2.5 py-0.5 rounded bg-black/60 border border-white/10">
            mrw-tech.portfolio
          </span>
        </div>
        <div className="flex-1 grid grid-cols-12 gap-3">
          <div className="col-span-3 rounded-lg bg-black/50 border border-white/10 p-2 space-y-2">
            <div className="h-2 w-10 rounded bg-[#00FF70]/70" />
            <div className="h-1.5 w-full rounded bg-white/15" />
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
            <div className="h-1.5 w-3/4 rounded bg-white/10" />
          </div>
          <div className="col-span-9 rounded-lg bg-black/50 border border-white/10 p-3 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="h-2.5 w-24 rounded bg-[#00FF70]/80" />
              <div className="h-4 w-40 rounded bg-white/80" />
              <div className="h-2 w-3/4 rounded bg-zinc-500/60" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-5 w-16 rounded-full bg-[#00FF70]" />
              <div className="h-5 w-16 rounded-full border border-[#FF173D]/60" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await getProjects();
        if (res.success && res.projects && res.projects.length > 0) {
          setProjects(res.projects);
        } else {
          setProjects(FALLBACK_PROJECTS);
        }
      } catch (error) {
        setProjects(FALLBACK_PROJECTS);
      } finally {
        setLoading(false);
      }
    };

    fetchProjects();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter((p) => p.category === activeCategory);

  return (
    <section id="projects" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Editorial Section Header & Filter Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
              <span className="text-neon-green font-semibold">03</span>
              <span className="w-8 h-[1px] bg-white/15" />
              <span>Selected Work</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              <Text3D variant="flip">Featured</Text3D>{' '}
              <Text3D variant="holo">Projects</Text3D>
            </h2>
            <p className="text-zinc-400 text-base sm:text-lg">
              Full-stack web applications, API architectures, and AI-integrated products built for production.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeCategory === cat
                    ? 'bg-neon-green text-black font-semibold shadow-[0_4px_18px_rgba(0,230,118,0.3)]'
                    : 'bg-white/[0.03] text-zinc-400 hover:text-white border border-white/10 hover:border-white/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Projects Grid (Flagship Lead Card + 2-Column Showcase) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, idx) => {
              const isFlagship = idx === 0 && filteredProjects.length > 1;
              return (
              <motion.div
                key={project._id || idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className={isFlagship ? 'md:col-span-2' : ''}
              >
                <Tilt3DCard
                  className={`glass-card rounded-3xl overflow-hidden border border-white/12 hover:border-white/25 flex ${
                    isFlagship ? 'flex-col lg:grid lg:grid-cols-12' : 'flex-col'
                  } group relative`}
                >
                  {/* Project Screenshot Gallery Frame (neutral metallic bezel for any screenshot palette) */}
                  <div
                    className={`${
                      isFlagship ? 'lg:col-span-7 p-3 sm:p-4' : 'p-3 sm:p-3.5 pb-0'
                    } cursor-pointer`}
                    onClick={() => setSelectedProject(project)}
                  >
                    <div
                      className={`relative ${
                        isFlagship ? 'aspect-video lg:h-full lg:min-h-[320px]' : 'aspect-video w-full'
                      } rounded-2xl overflow-hidden bg-[#050706] border border-white/12 shadow-inner`}
                    >
                      {project.useCssMockup || !project.image ? (
                        <PortfolioCssMockup />
                      ) : (
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#050706]/80 to-transparent pointer-events-none" />

                      {/* Featured Badge */}
                      {project.featured && (
                        <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#050706]/85 border border-[#00FF70]/50 text-[#00FF70] font-bold text-[10px] tracking-wider uppercase backdrop-blur-md">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </div>
                      )}

                      {/* Category Pill */}
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#050706]/85 border border-white/15 text-zinc-200 text-[11px] font-mono backdrop-blur-md">
                        {project.category}
                      </div>
                    </div>
                  </div>

                  {/* Project Info Content */}
                  <div className={`${isFlagship ? 'lg:col-span-5' : ''} p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-6`}>
                    <div className="space-y-3">
                      <h3
                        onClick={() => setSelectedProject(project)}
                        className="text-2xl font-bold text-white group-hover:text-neon-green transition-colors cursor-pointer flex items-center justify-between"
                      >
                        <span>{project.title}</span>
                        <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all text-neon-green" />
                      </h3>
                      <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-4 pt-2">
                      {/* Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags?.map((tag, tagIdx) => (
                          <span
                            key={tagIdx}
                            className="text-[11px] px-2.5 py-0.5 rounded-lg bg-surface-light border border-white/10 text-text-secondary font-mono"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      {/* Action Links */}
                      <div className="flex items-center justify-between pt-4 border-t border-white/10">
                        <div className="flex items-center gap-3">
                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-surface-light hover:bg-surface border border-white/10 hover:border-white/30 text-text-secondary hover:text-white text-xs font-semibold transition-all"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>Source Code</span>
                            </a>
                          )}

                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neon-green/10 hover:bg-neon-green border border-neon-green/30 hover:border-neon-green text-neon-green hover:text-black text-xs font-bold transition-all shadow-[0_0_12px_rgba(0,230,118,0.15)]"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                              <span>Live Demo</span>
                            </a>
                          )}
                        </div>

                        <button
                          onClick={() => setSelectedProject(project)}
                          className="text-xs text-text-muted hover:text-neon-green font-medium transition-colors"
                        >
                          Details →
                        </button>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Modal: Project Details */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-neon-green/40 shadow-[0_0_50px_rgba(0,230,118,0.25)]"
              >
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-surface-light border border-white/10 text-text-secondary hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-6">
                  <div className="aspect-video rounded-2xl overflow-hidden bg-black border border-white/10">
                    {selectedProject.useCssMockup || !selectedProject.image ? (
                      <PortfolioCssMockup />
                    ) : (
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.title}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-neon-green px-2.5 py-0.5 rounded bg-neon-green/10 border border-neon-green/30">
                        {selectedProject.category}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-bold text-white">
                      {selectedProject.title}
                    </h3>
                  </div>

                  <p className="text-text-secondary text-sm sm:text-base leading-relaxed">
                    {selectedProject.longDescription || selectedProject.description}
                  </p>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold uppercase text-white tracking-wider">Technologies Used</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags?.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 rounded-lg bg-surface-light border border-white/10 text-xs font-mono text-text-primary"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4 pt-4 border-t border-white/10">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald shadow-[0_0_20px_rgba(0,230,118,0.4)] transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Visit Live Platform</span>
                      </a>
                    )}

                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-white bg-surface-light hover:bg-surface border border-white/20 transition-all"
                      >
                        <Github className="w-4 h-4" />
                        <span>View Repository</span>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
