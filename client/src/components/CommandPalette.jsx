import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  Copy,
  Check,
  FileText,
  Mail,
  Briefcase,
  Code2,
  FolderKanban,
  User,
  Clock,
} from 'lucide-react';

export default function CommandPalette({ isOpen, onClose, profile }) {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  const email = profile?.socialLinks?.email || 'contact@mrw-works.com';

  const actions = useMemo(
    () => [
      { id: 'hero', label: 'Go to Home / Intro', group: 'Navigation', icon: User, href: '#hero' },
      { id: 'about', label: 'Go to Philosophy & Stats', group: 'Navigation', icon: User, href: '#about' },
      { id: 'skills', label: 'Go to Technical Expertise', group: 'Navigation', icon: Code2, href: '#skills' },
      { id: 'projects', label: 'Go to Featured Projects', group: 'Navigation', icon: FolderKanban, href: '#projects' },
      { id: 'experience', label: 'Go to Work History', group: 'Navigation', icon: Clock, href: '#experience' },
      { id: 'services', label: 'Go to MRW Works Services', group: 'Navigation', icon: Briefcase, href: '#services' },
      { id: 'contact', label: 'Go to Contact & Hire', group: 'Navigation', icon: Mail, href: '#contact' },
      {
        id: 'copy-email',
        label: `Copy Email (${email})`,
        group: 'Quick Actions',
        icon: copied ? Check : Copy,
        onRun: () => {
          navigator.clipboard?.writeText(email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1600);
        },
      },
      ...(profile?.resumeUrl
        ? [
            {
              id: 'resume',
              label: 'Open Resume / CV',
              group: 'Quick Actions',
              icon: FileText,
              external: profile.resumeUrl,
            },
          ]
        : []),
    ],
    [email, copied, profile?.resumeUrl]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) => a.label.toLowerCase().includes(q) || a.group.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else onClose(true); // parent toggles
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const handleSelect = (item) => {
    if (item.onRun) {
      item.onRun();
      return;
    }
    if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
      onClose();
      return;
    }
    if (item.href) {
      const el = document.querySelector(item.href);
      el?.scrollIntoView({ behavior: 'smooth' });
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-start justify-center pt-[14vh] px-4 bg-black/75 backdrop-blur-md"
          onClick={() => onClose()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl glass-card rounded-2xl border border-neon-green/35 shadow-[0_24px_70px_rgba(0,0,0,0.85)] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/10">
              <Search className="w-4 h-4 text-neon-green shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, copy email, open CV..."
                className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onClose()}
                className="p-1 rounded-lg text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[340px] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-8 text-center text-xs text-zinc-500">
                  No matching commands found.
                </div>
              ) : (
                filtered.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item)}
                      className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left hover:bg-neon-green/10 border border-transparent hover:border-neon-green/30 group transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <Icon className="w-4 h-4 text-neon-green" />
                        <div>
                          <span className="text-sm text-zinc-200 group-hover:text-white font-medium block">
                            {item.label}
                          </span>
                          <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                            {item.group}
                          </span>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-zinc-500 group-hover:text-neon-green group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })
              )}
            </div>

            <div className="px-4 py-2.5 border-t border-white/10 bg-black/40 flex items-center justify-between text-[11px] font-mono text-zinc-500">
              <span>MRW Works Quick Launcher</span>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
