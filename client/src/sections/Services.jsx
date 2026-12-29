import React, { useState, useEffect, useMemo } from 'react';
import {
  Code2,
  Server,
  Bot,
  Layers,
  Cpu,
  Globe,
  Terminal,
  GraduationCap,
  Cloud,
  Check,
  ArrowRight,
  X,
  ShieldCheck,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { getServices } from '../services/api';
import { DEFAULT_SERVICES } from '../data/defaultServices';
import Tilt3DCard from '../components/3d/Tilt3DCard';
import Text3D from '../components/3d/Text3D';

const ICON_MAP = {
  Code2,
  Server,
  Bot,
  Layers,
  Cpu,
  Globe,
  Terminal,
  GraduationCap,
  Cloud,
};

const FYP_CATEGORIES = [
  {
    title: 'Web-Based FYP Projects',
    description: 'Management systems, portals, dashboards, e-commerce, SaaS and business applications.',
    icon: Globe,
    accent: 'text-[#00FF70] border-[#00FF70]/35 bg-[#00FF70]/10',
  },
  {
    title: 'AI-Based FYP Projects',
    description: 'AI assistants, recommendation engines, predictive systems, computer vision and intelligent platforms.',
    icon: Bot,
    accent: 'text-[#FF173D] border-[#FF173D]/35 bg-[#FF173D]/10',
  },
  {
    title: 'Python-Based FYP Projects',
    description: 'Automation systems, APIs, data processing, machine learning and Python applications.',
    icon: Terminal,
    accent: 'text-zinc-200 border-white/20 bg-white/[0.06]',
  },
];

const SERVICE_FILTERS = [
  { id: 'all', label: 'All Services' },
  { id: '01', label: '01 Web' },
  { id: '02', label: '02 Backend' },
  { id: '03', label: '03 AI & Agents' },
  { id: '04', label: '04 Python' },
  { id: '05', label: '05 FYP' },
  { id: '06', label: '06 DevOps' },
];

function ServiceCategoryEmblem({ prefix }) {
  if (prefix === '01') {
    return (
      <div className="w-9 h-9 rounded-xl bg-[#00FF70]/10 border border-[#00FF70]/35 flex items-center justify-center shrink-0">
        <Layers className="w-4 h-4 text-[#00FF70]" />
      </div>
    );
  }
  if (prefix === '02') {
    return (
      <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/20 flex items-center justify-center shrink-0">
        <Server className="w-4 h-4 text-zinc-200" />
      </div>
    );
  }
  if (prefix === '03') {
    return (
      <div className="w-9 h-9 rounded-xl bg-[#FF173D]/10 border border-[#FF173D]/35 flex items-center justify-center shrink-0">
        <Bot className="w-4 h-4 text-[#FF173D]" />
      </div>
    );
  }
  if (prefix === '04') {
    return (
      <div className="w-9 h-9 rounded-xl bg-[#00FF70]/10 border border-[#00FF70]/35 flex items-center justify-center shrink-0">
        <Terminal className="w-4 h-4 text-[#00FF70]" />
      </div>
    );
  }
  if (prefix === '05') {
    return (
      <div className="w-9 h-9 rounded-xl bg-[#FF173D]/10 border border-[#FF173D]/35 flex items-center justify-center shrink-0">
        <GraduationCap className="w-4 h-4 text-[#FF173D]" />
      </div>
    );
  }
  return (
    <div className="w-9 h-9 rounded-xl bg-white/[0.06] border border-white/20 flex items-center justify-center shrink-0">
      <Cloud className="w-4 h-4 text-zinc-200" />
    </div>
  );
}

export default function Services({ onSelectQuote }) {
  const [services, setServices] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedService, setSelectedService] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        if (res.success && res.services && res.services.length > 0) {
          setServices(res.services);
        } else {
          setServices(DEFAULT_SERVICES);
        }
      } catch {
        setServices(DEFAULT_SERVICES);
      }
    };

    fetchServices();
  }, []);

  // Group services by their category subtitle (01..06) while preserving order
  const groupedServices = useMemo(() => {
    const groups = [];
    const map = new Map();

    const visibleServices =
      activeFilter === 'all'
        ? services
        : services.filter((svc) => (svc.subtitle || '').startsWith(activeFilter));

    visibleServices.forEach((svc) => {
      const key = svc.subtitle || 'Additional Services';
      if (!map.has(key)) {
        const group = {
          category: key,
          badge: svc.priceTag || '',
          items: [],
        };
        map.set(key, group);
        groups.push(group);
      }
      map.get(key).items.push(svc);
    });

    return groups;
  }, [services, activeFilter]);

  const handleQuoteClick = (serviceTitle) => {
    if (onSelectQuote) {
      onSelectQuote(`Quote Request: ${serviceTitle}`);
    }
    setSelectedService(null);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="relative py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Editorial Section Header with Decorative 3D Hero Sphere */}
        <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-[#0B100D] p-6 sm:p-10 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-3xl space-y-3 relative z-10">
            <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.22em] text-zinc-400">
              <span className="text-[#00FF70] font-semibold">05</span>
              <span className="w-8 h-[1px] bg-white/15" />
              <span>MRW Tech • Professional Services</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              <Text3D variant="flip">Engineering Digital</Text3D>{' '}
              <Text3D variant="holo">Solutions.</Text3D>
            </h2>
            <p className="text-zinc-300 text-base sm:text-lg max-w-2xl">
              From Full-Stack Development to AI-Powered Innovation — We Turn Ideas Into Powerful Digital Products.
            </p>
          </div>

          <div className="hidden md:flex items-center justify-center shrink-0">
            <div className="w-36 h-36 rounded-2xl overflow-hidden border border-[#00FF70]/25 bg-black shadow-2xl">
              <img
                src="/assets/hero/hero-sphere.jpg"
                alt="MRW Tech 3D Solutions Core"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Service Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-12">
          {SERVICE_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeFilter === tab.id
                  ? 'bg-neon-green text-black font-semibold shadow-[0_4px_16px_rgba(0,230,118,0.28)]'
                  : 'bg-white/[0.03] text-zinc-400 hover:text-white border border-white/10 hover:border-white/25'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grouped 01–06 Service Categories */}
        <div className="space-y-16">
          {groupedServices.map((group) => {
            const isFypGroup =
              group.category.toLowerCase().includes('fyp') ||
              group.category.startsWith('05');

            const prefix = group.category.slice(0, 2);
            return (
              <div key={group.category} className="space-y-6">
                {/* Category Header with Distinct Architectural Emblem */}
                <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
                  <div className="flex items-center gap-3">
                    <ServiceCategoryEmblem prefix={prefix} />
                    <h3 className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                      <span className="text-[#00FF70] font-mono mr-2">
                        {group.category.includes('•') ? group.category.split('•')[0].trim() : ''}
                      </span>
                      {group.category.includes('•')
                        ? group.category.split('•').slice(1).join('•').trim()
                        : group.category}
                    </h3>
                  </div>
                  {group.badge && (
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-[#00FF70]/10 border border-[#00FF70]/30 text-[#00FF70]">
                      {group.badge}
                    </span>
                  )}
                </div>

                {/* Service Cards in this Category */}
                <div
                  className={`grid grid-cols-1 ${
                    group.items.length === 1 ? 'lg:grid-cols-1' : 'lg:grid-cols-2'
                  } gap-7`}
                >
                  {group.items.map((service, idx) => {
                    const Icon = ICON_MAP[service.icon] || Code2;
                    const allFeatures = service.features || [];
                    const visibleFeatures = allFeatures.slice(0, 4);
                    const remainingCount = allFeatures.length - visibleFeatures.length;

                    return (
                      <motion.div
                        key={service._id || idx}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.18 }}
                        className="h-full"
                      >
                        <Tilt3DCard
                          className={`glass-card rounded-3xl p-7 sm:p-8 border flex flex-col justify-between relative group ${
                            service.featured
                              ? 'border-white/20 hover:border-[#00FF70]/40'
                              : 'border-white/10 hover:border-white/25'
                          }`}
                        >
                          <div className="space-y-4">
                            <div className="flex items-center justify-between gap-3">
                              <div className="w-11 h-11 rounded-2xl bg-[#00FF70]/10 border border-[#00FF70]/35 flex items-center justify-center text-[#00FF70] group-hover:bg-[#00FF70] group-hover:text-black transition-colors">
                                <Icon className="w-5 h-5" />
                              </div>
                              {service.priceTag && (
                                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/[0.04] border border-white/10 text-zinc-300">
                                  {service.priceTag}
                                </span>
                              )}
                            </div>

                            <div>
                              <h4 className="text-xl font-bold text-white group-hover:text-[#00FF70] transition-colors">
                                {service.title}
                              </h4>
                              <p className="text-zinc-400 text-sm leading-relaxed mt-2">
                                {service.description}
                              </p>
                            </div>

                            {/* Top 4 Key Deliverables (clean breathing space) */}
                            {visibleFeatures.length > 0 && (
                              <div className="space-y-2.5 pt-4 border-t border-white/10">
                                <ul className="space-y-2">
                                  {visibleFeatures.map((feat, fIdx) => (
                                    <li key={fIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                                      <Check className="w-3.5 h-3.5 text-[#00FF70] shrink-0 mt-0.5" />
                                      <span>{feat}</span>
                                    </li>
                                  ))}
                                </ul>
                                {remainingCount > 0 && (
                                  <button
                                    type="button"
                                    onClick={() => setSelectedService(service)}
                                    className="text-[11px] font-mono text-[#00FF70] hover:underline pt-1"
                                  >
                                    View all {allFeatures.length} deliverables →
                                  </button>
                                )}
                              </div>
                            )}

                            {/* Tech Stack */}
                            {service.techStack && service.techStack.length > 0 && (
                              <div className="flex flex-wrap gap-1.5 pt-1">
                                {service.techStack.slice(0, 5).map((tech, tIdx) => (
                                  <span
                                    key={tIdx}
                                    className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-[#050706]/80 border border-white/10 text-zinc-300"
                                  >
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>

                          <div
                            style={{ transform: 'translateZ(24px)' }}
                            className="pt-5 mt-6 border-t border-white/10 flex items-center justify-between gap-3"
                          >
                            <button
                              type="button"
                              onClick={() => setSelectedService(service)}
                              className="text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                            >
                              Explore Service →
                            </button>
                            <button
                              type="button"
                              onClick={() => handleQuoteClick(service.title)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-neon-green/10 hover:bg-neon-green border border-neon-green/35 text-neon-green hover:text-black text-xs font-semibold transition-all"
                            >
                              <span>Get a Quote</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>
                        </Tilt3DCard>
                      </motion.div>
                    );
                  })}
                </div>

                {/* Academic Project Categories Showcase under 05 FYP */}
                {isFypGroup && (
                  <div className="space-y-5 pt-2">
                    <div className="flex items-center justify-between">
                      <h4 className="text-base sm:text-lg font-bold text-white">
                        Academic Project Categories
                      </h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {FYP_CATEGORIES.map((cat) => {
                        const CatIcon = cat.icon;
                        return (
                          <div
                            key={cat.title}
                            className="glass-card rounded-2xl p-6 border border-white/10 hover:border-[#00FF70]/35 group flex flex-col gap-4 transition-colors"
                          >
                            <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${cat.accent}`}>
                              <CatIcon className="w-5 h-5" />
                            </div>
                            <div className="space-y-1.5">
                              <h5 className="text-base font-bold text-white group-hover:text-[#00FF70] transition-colors">
                                {cat.title}
                              </h5>
                              <p className="text-xs text-zinc-400 leading-relaxed">
                                {cat.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="glass-card rounded-2xl p-4 sm:p-5 border border-neon-green/25 flex items-start gap-3">
                      <ShieldCheck className="w-5 h-5 text-neon-green shrink-0 mt-0.5" />
                      <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                        <strong className="text-white">Academic integrity:</strong> project development, mentoring, technical guidance and documentation support. Students should understand, test and be able to defend their own work.
                      </p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Service Details Modal */}
        <AnimatePresence>
          {selectedService && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 16 }}
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl p-6 sm:p-8 border border-neon-green/40 shadow-[0_0_50px_rgba(0,230,118,0.2)]"
              >
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-6 right-6 p-2 rounded-full bg-surface-light border border-white/10 text-text-secondary hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="space-y-6">
                  <div>
                    {selectedService.subtitle && (
                      <span className="text-xs font-mono text-neon-green uppercase tracking-wider block mb-1">
                        {selectedService.subtitle}
                      </span>
                    )}
                    <h3 className="text-2xl sm:text-3xl font-bold text-white pr-10">
                      {selectedService.title}
                    </h3>
                  </div>

                  <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
                    {selectedService.description}
                  </p>

                  {selectedService.features && selectedService.features.length > 0 && (
                    <div className="space-y-2.5">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                        Key Deliverables
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedService.features.map((feat, i) => (
                          <li key={i} className="flex items-start gap-2 text-xs text-zinc-300 bg-white/[0.03] border border-white/10 rounded-xl p-2.5">
                            <Check className="w-3.5 h-3.5 text-neon-green shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {selectedService.techStack && selectedService.techStack.length > 0 && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                        Technology Stack
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedService.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-3 py-1 rounded-lg bg-surface-light border border-white/10 text-xs font-mono text-zinc-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    {selectedService.priceTag && (
                      <span className="text-xs font-mono text-neon-green">
                        Engagement: {selectedService.priceTag}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => handleQuoteClick(selectedService.title)}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold text-black bg-neon-green hover:bg-neon-emerald transition-all"
                    >
                      <span>Request Quote for This Service</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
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
