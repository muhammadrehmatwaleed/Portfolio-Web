import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  FileText,
  ArrowRight,
  Shield,
  Search,
  Home,
  User,
  Code2,
  FolderKanban,
  Clock,
  Briefcase,
  Mail,
  PanelLeftClose,
  PanelLeftOpen,
  Github,
  Linkedin,
  MessageCircle,
} from 'lucide-react';
import Logo from './Logo';
import { useAuth } from '../context/AuthContext';
import { triggerResumeDownload } from '../utils/downloadResume';

const NAV_ITEMS = [
  { name: 'Home', href: '#hero', icon: Home },
  { name: 'About', href: '#about', icon: User },
  { name: 'Skills', href: '#skills', icon: Code2 },
  { name: 'Projects', href: '#projects', icon: FolderKanban },
  { name: 'Experience', href: '#experience', icon: Clock },
  { name: 'Services', href: '#services', icon: Briefcase },
  { name: 'Contact', href: '#contact', icon: Mail },
];

export default function Navbar({
  profile,
  onOpenCommand,
  collapsed = false,
  onToggleCollapse,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  const isHomePage = location.pathname === '/';

  useEffect(() => {
    if (!isHomePage) return;

    const sectionIds = ['hero', 'about', 'skills', 'projects', 'experience', 'services', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.01 }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [isHomePage]);

  const handleNavClick = (e, href) => {
    if (isHomePage && href.startsWith('#')) {
      e.preventDefault();
      const targetId = href.replace('#', '');
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const social = profile?.socialLinks || {};
  const whatsappUrl = social.whatsapp
    ? social.whatsapp.startsWith('http')
      ? social.whatsapp
      : `https://wa.me/${social.whatsapp.replace(/[^\d]/g, '')}`
    : 'https://wa.me/';

  return (
    <>
      {/* DESKTOP: Collapsible Vertical Sidebar */}
      <aside
        className={`hidden lg:flex fixed top-0 left-0 bottom-0 z-50 flex-col justify-between bg-[#050706]/95 backdrop-blur-xl border-r border-white/10 transition-all duration-200 ${
          collapsed ? 'w-20 px-3' : 'w-64 px-4'
        } py-5`}
      >
        {/* Top: Logo + Collapse Toggle */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <Logo collapsed={collapsed} />
            {onToggleCollapse && (
              <button
                type="button"
                onClick={onToggleCollapse}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors shrink-0"
              >
                {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
              </button>
            )}
          </div>

          {/* Quick Command Search */}
          {onOpenCommand && (
            <button
              type="button"
              onClick={onOpenCommand}
              title="Quick Navigation (Ctrl+K)"
              className={`w-full flex items-center ${
                collapsed ? 'justify-center px-2' : 'justify-between px-3'
              } py-2 rounded-xl bg-[#0B100D] border border-white/10 hover:border-[#00FF70]/40 text-xs font-mono text-zinc-400 hover:text-white transition-colors`}
            >
              <span className="flex items-center gap-2">
                <Search className="w-3.5 h-3.5 text-[#00FF70]" />
                {!collapsed && <span>Search</span>}
              </span>
              {!collapsed && (
                <kbd className="text-[10px] px-1.5 py-0.5 rounded bg-black border border-white/10 text-zinc-500">
                  Ctrl K
                </kbd>
              )}
            </button>
          )}
        </div>

        {/* Middle: Navigation Links */}
        <nav className="flex-1 py-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const sectionKey = item.href.replace('#', '');
            const isActive = isHomePage && activeSection === sectionKey;

            return (
              <a
                key={item.name}
                href={isHomePage ? item.href : `/${item.href}`}
                onClick={(e) => handleNavClick(e, item.href)}
                title={item.name}
                className={`relative flex items-center ${
                  collapsed ? 'justify-center px-2' : 'gap-3 px-3.5'
                } py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? 'text-white bg-[#00FF70]/10 border border-[#00FF70]/35'
                    : 'text-zinc-400 hover:text-white hover:bg-white/[0.04] border border-transparent'
                }`}
              >
                {isActive && (
                  <span className="absolute left-0 top-2 bottom-2 w-[3px] rounded-r-full bg-[#00FF70]" />
                )}
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#00FF70]' : 'text-zinc-400'}`} />
                {!collapsed && <span>{item.name}</span>}
              </a>
            );
          })}
        </nav>

        {/* Bottom: Socials + Resume + Admin + Hire Me */}
        <div className="space-y-3 pt-3 border-t border-white/10">
          {!collapsed && (
            <div className="flex items-center justify-between px-1">
              <a
                href={social.github || 'https://github.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="p-2 rounded-lg bg-[#0B100D] border border-white/10 text-zinc-400 hover:text-[#00FF70] hover:border-[#00FF70]/40 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
              <a
                href={social.linkedin || 'https://linkedin.com'}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="p-2 rounded-lg bg-[#0B100D] border border-white/10 text-zinc-400 hover:text-[#00FF70] hover:border-[#00FF70]/40 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 rounded-lg bg-[#0B100D] border border-white/10 text-zinc-400 hover:text-[#00FF70] hover:border-[#00FF70]/40 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
              </a>
              <Link
                to={isAuthenticated ? '/admin/dashboard' : '/admin/login'}
                title={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
                aria-label={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
                className={`p-2 rounded-lg border transition-colors ${
                  isAuthenticated
                    ? 'bg-[#00FF70]/10 border-[#00FF70]/40 text-[#00FF70]'
                    : 'bg-[#0B100D] border-white/10 text-zinc-400 hover:text-[#FF173D] hover:border-[#FF173D]/40'
                }`}
              >
                <Shield className="w-3.5 h-3.5" />
              </Link>
            </div>
          )}

          {collapsed && (
            <Link
              to={isAuthenticated ? '/admin/dashboard' : '/admin/login'}
              title={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
              className="w-full flex items-center justify-center p-2.5 rounded-xl bg-[#0B100D] border border-white/10 text-zinc-300 hover:text-[#00FF70] hover:border-[#00FF70]/40"
            >
              <Shield className="w-4 h-4" />
            </Link>
          )}

          {!collapsed && (
            <a
              href={profile?.resumeUrl || '/resume.pdf'}
              download="Muhammad_Rehmat_Waleed_CV.pdf"
              onClick={(e) => triggerResumeDownload(e, profile?.resumeUrl || '/resume.pdf')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2 text-xs font-semibold text-zinc-200 bg-[#0B100D] hover:bg-white/5 border border-white/10 rounded-xl transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-[#00FF70]" />
              <span>Download CV</span>
            </a>
          )}

          <a
            href={isHomePage ? '#contact' : '/#contact'}
            onClick={(e) => handleNavClick(e, '#contact')}
            title="Hire Me"
            className={`w-full flex items-center justify-center gap-2 py-2.5 px-3 text-xs font-bold text-black bg-[#00FF70] hover:bg-emerald-400 rounded-xl transition-colors ${
              collapsed ? 'px-0' : ''
            }`}
          >
            {!collapsed && <span>Hire Me</span>}
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </aside>

      {/* MOBILE / TABLET: Top Bar + Slide-Down Drawer */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#050706]/95 backdrop-blur-xl border-b border-white/10 px-4 py-2.5 flex items-center justify-between">
        <Logo size="sm" />

        <div className="flex items-center gap-2">
          <Link
            to={isAuthenticated ? '/admin/dashboard' : '/admin/login'}
            aria-label={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
            className="p-2 rounded-lg bg-[#0B100D] border border-white/10 text-zinc-300 hover:text-[#00FF70]"
          >
            <Shield className="w-4 h-4" />
          </Link>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-zinc-300 hover:text-white rounded-lg bg-[#0B100D] border border-white/10 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-5 h-5 text-[#00FF70]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {isOpen && (
          <div className="fixed inset-x-0 top-[64px] bg-[#050706]/95 backdrop-blur-2xl border-b border-white/10 px-5 py-5 space-y-4 shadow-2xl">
            <div className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={isHomePage ? item.href : `/${item.href}`}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 text-sm font-medium text-zinc-200 hover:text-[#00FF70] bg-[#0B100D] border border-white/10 rounded-xl"
                  >
                    <Icon className="w-4 h-4 text-[#00FF70]" />
                    <span>{item.name}</span>
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
              <a
                href={profile?.resumeUrl || '/resume.pdf'}
                download="Muhammad_Rehmat_Waleed_CV.pdf"
                onClick={(e) => triggerResumeDownload(e, profile?.resumeUrl || '/resume.pdf')}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-white bg-[#0B100D] border border-white/10 rounded-xl"
              >
                <FileText className="w-4 h-4 text-[#00FF70]" />
                <span>Download CV</span>
              </a>
              <a
                href={isHomePage ? '#contact' : '/#contact'}
                onClick={(e) => handleNavClick(e, '#contact')}
                className="flex items-center justify-center gap-2 py-2.5 text-xs font-bold text-black bg-[#00FF70] rounded-xl"
              >
                <span>Hire Me</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
