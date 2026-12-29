import React from 'react';
import { Github, Linkedin, Mail, ArrowUp, MessageCircle, Facebook, Instagram, Music2 } from 'lucide-react';
import Logo from './Logo';

function formatWhatsAppUrl(value) {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  const digits = value.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export default function Footer({ profile }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const rawSocial = profile?.socialLinks || {};
  const social = {
    whatsapp: rawSocial.whatsapp || 'https://wa.me/',
    facebook: rawSocial.facebook || 'https://facebook.com',
    instagram: rawSocial.instagram || 'https://instagram.com',
    tiktok: rawSocial.tiktok || 'https://tiktok.com',
    github: rawSocial.github || 'https://github.com',
    linkedin: rawSocial.linkedin || 'https://linkedin.com',
    email: rawSocial.email || 'contact@mrw-works.com',
  };

  return (
    <footer className="relative border-t border-white/10 bg-[#050706]/95 pt-16 pb-12 overflow-hidden">
      {/* Top subtle emerald-crimson accent line */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00FF70]/45 to-[#FF173D]/40" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          {/* Column 1: Brand & Tagline */}
          <div className="md:col-span-2 space-y-4">
            <Logo size="lg" />
            <p className="text-sm text-text-secondary max-w-md leading-relaxed mt-4">
              {profile?.tagline || 'Ideas Into Digital Reality'} — Specializing in modern MERN stack web applications, AI integration workflows, and responsive high-converting digital products.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium rounded-full bg-white/[0.04] text-zinc-300 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-neon-green" />
                Available for Projects &amp; Full-Time Roles
              </span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Quick Navigation</h4>
            <ul className="space-y-2 text-sm text-text-secondary">
              <li><a href="#about" className="hover:text-neon-green transition-colors">About Me</a></li>
              <li><a href="#skills" className="hover:text-neon-green transition-colors">Core Skills</a></li>
              <li><a href="#projects" className="hover:text-neon-green transition-colors">Featured Projects</a></li>
              <li><a href="#experience" className="hover:text-neon-green transition-colors">Experience Timeline</a></li>
              <li><a href="#services" className="hover:text-neon-green transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-neon-green transition-colors">Contact & Hire</a></li>
            </ul>
          </div>

          {/* Column 3: Connect & Social */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Connect & Socials</h4>
            <div className="flex flex-wrap gap-2.5">
              {social.whatsapp && (
                <a
                  href={formatWhatsAppUrl(social.whatsapp)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
              )}
              {social.facebook && (
                <a
                  href={social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {social.instagram && (
                <a
                  href={social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {social.tiktok && (
                <a
                  href={social.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="TikTok"
                >
                  <Music2 className="w-4 h-4" />
                </a>
              )}
              {social.github && (
                <a
                  href={social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
              )}
              {social.linkedin && (
                <a
                  href={social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
              {social.email && (
                <a
                  href={`mailto:${social.email}`}
                  className="p-2.5 rounded-xl bg-surface-light border border-white/10 hover:border-neon-green/50 text-text-secondary hover:text-neon-green hover:shadow-[0_0_15px_rgba(0,230,118,0.25)] transition-all"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              )}
            </div>
            <p className="text-xs text-text-muted pt-2">
              Brand Motto: <span className="text-neon-green font-medium">Good Code, Better Tomorrow.</span>
            </p>
          </div>
        </div>

        {/* Bottom copyright & Scroll to Top */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted">
          <p>© {new Date().getFullYear()} MRW TECH — Muhammad Rehmat Waleed.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface-light hover:bg-surface border border-white/10 hover:border-neon-green text-text-secondary hover:text-white transition-all"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 text-neon-green" />
          </button>
        </div>
      </div>
    </footer>
  );
}
