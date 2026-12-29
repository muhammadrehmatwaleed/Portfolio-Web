import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import {
  Send,
  Mail,
  MapPin,
  CheckCircle2,
  AlertCircle,
  Github,
  Linkedin,
  ExternalLink,
  MessageCircle,
  Instagram,
  Facebook,
  Music2,
  Copy,
  Check,
  ArrowUpRight,
  Loader2,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { sendMessage } from '../services/api';
import Text3D from '../components/3d/Text3D';
import MagneticButton from '../components/3d/MagneticButton';

const ContactScene3D = lazy(() => import('../components/3d/ContactScene3D'));

gsap.registerPlugin(ScrollTrigger);

const PROJECT_TYPES = [
  'Full-Stack MERN',
  'Python & AI',
  'Automation',
  'FYP Project',
  'General Inquiry',
];

function formatWhatsAppUrl(value) {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) return value;
  const digits = value.replace(/[^\d]/g, '');
  return digits ? `https://wa.me/${digits}` : '';
}

export default function Contact({ profile, preselectedSubject = '' }) {
  const sectionRef = useRef(null);
  const [enable3D, setEnable3D] = useState(false);
  const [selectedType, setSelectedType] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: preselectedSubject || '',
    message: '',
  });
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const isDesktop = window.innerWidth > 768;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && !reduced) setEnable3D(true);
  }, []);

  useEffect(() => {
    if (preselectedSubject) {
      setFormData((prev) => ({ ...prev, subject: preselectedSubject }));
    }
  }, [preselectedSubject]);

  useEffect(() => {
    const isDesktop = window.innerWidth > 768;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (isDesktop && !reduced) setEnable3D(true);
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.contact-reveal', {
        opacity: 0,
        y: 20,
        duration: 0.45,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const rawSocial = profile?.socialLinks || {};
  const social = {
    whatsapp: rawSocial.whatsapp || 'https://wa.me/',
    facebook: rawSocial.facebook || 'https://facebook.com',
    instagram: rawSocial.instagram || 'https://instagram.com',
    tiktok: rawSocial.tiktok || 'https://tiktok.com',
    github: rawSocial.github || 'https://github.com',
    linkedin: rawSocial.linkedin || 'https://linkedin.com',
    upwork: rawSocial.upwork || 'https://upwork.com',
    email: rawSocial.email || 'contact@mrw-works.com',
  };

  const handleCopyEmail = (e) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard?.writeText(social.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setFormData((prev) => ({
      ...prev,
      subject: prev.subject && !PROJECT_TYPES.some((t) => prev.subject.startsWith(t))
        ? prev.subject
        : `${type} — Project Inquiry`,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Full name is required.';
    if (!formData.email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!formData.message.trim()) errors.message = 'Please share a brief message about your project.';
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) {
      setStatus({ type: 'error', message: 'Please complete all required fields.' });
      return;
    }

    setSubmitting(true);
    setStatus({ type: '', message: '' });

    try {
      const res = await sendMessage(formData);
      if (res.success) {
        setStatus({
          type: 'success',
          message: 'Message received! Thank you for reaching out — Muhammad Rehmat Waleed will review your inquiry.',
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
        setSelectedType('');
      } else {
        setStatus({ type: 'error', message: res.message || 'Failed to send message.' });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: error.response?.data?.message || 'Something went wrong. Please try again or reach out directly via email.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const primaryChannels = [
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: 'Direct Chat',
      href: formatWhatsAppUrl(social.whatsapp),
      icon: MessageCircle,
      accent: 'text-[#00FF70] border-[#00FF70]/35 bg-[#00FF70]/10',
      hoverBorder: 'hover:border-[#00FF70]/50',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Professional Profile',
      href: social.linkedin,
      icon: Linkedin,
      accent: 'text-zinc-200 border-white/20 bg-white/[0.06]',
      hoverBorder: 'hover:border-[#00FF70]/50',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'Code & Repositories',
      href: social.github,
      icon: Github,
      accent: 'text-[#FF173D] border-[#FF173D]/35 bg-[#FF173D]/10',
      hoverBorder: 'hover:border-[#FF173D]/50',
    },
  ];

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-28 overflow-hidden bg-gradient-to-b from-transparent via-[#050706]/80 to-[#050706]"
    >
      {/* Viewport-Aware Lazy 3D Planetary & Orbital Contact Environment */}
      {enable3D && (
        <Suspense fallback={null}>
          <ContactScene3D />
        </Suspense>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-14">

        {/* A. CINEMATIC CONTACT HERO */}
        <div className="contact-reveal max-w-4xl space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.24em] text-zinc-400">
            <span className="text-[#00FF70] font-semibold">06</span>
            <span className="w-8 h-[1px] bg-white/15" />
            <span>Contact • MRW Tech</span>
          </div>
          <h2 className="font-display text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.04]">
            <Text3D variant="extrude">CONTACT</Text3D>
          </h2>
          <p className="text-xl sm:text-3xl font-heading font-bold">
            <Text3D variant="holo">Let&apos;s Build Something Extraordinary.</Text3D>
          </p>
          <p className="text-zinc-400 text-sm sm:text-base max-w-2xl leading-relaxed">
            Whether you need a production MERN web platform, a Python &amp; AI integration, workflow automation, or a full-time developer on your team—reach out directly below.
          </p>
        </div>

        {/* B. PRIMARY CONTACT CHANNELS GRID */}
        <div className="contact-reveal grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Email Card with One-Click Copy */}
          <div className="glass-card rounded-2xl p-5 border border-white/12 hover:border-[#00FF70]/45 transition-all flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <div className="w-10 h-10 rounded-xl bg-[#00FF70]/10 border border-[#00FF70]/35 flex items-center justify-center text-[#00FF70]">
                <Mail className="w-4 h-4" />
              </div>
              <button
                type="button"
                onClick={handleCopyEmail}
                title="Copy email address"
                className="px-2.5 py-1 rounded-lg bg-[#050706]/80 border border-white/10 hover:border-[#00FF70]/45 text-[11px] font-mono text-zinc-300 hover:text-[#00FF70] flex items-center gap-1 transition-colors"
              >
                {copiedEmail ? <Check className="w-3 h-3 text-[#00FF70]" /> : <Copy className="w-3 h-3" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
            </div>
            <a href={`mailto:${social.email}`} className="group block min-w-0">
              <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                Email
              </span>
              <span className="text-sm font-semibold text-white group-hover:text-[#00FF70] transition-colors truncate block mt-0.5">
                {social.email}
              </span>
            </a>
          </div>

          {/* WhatsApp, LinkedIn, GitHub Cards */}
          {primaryChannels.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.id}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`glass-card rounded-2xl p-5 border border-white/12 ${ch.hoverBorder} transition-all flex flex-col justify-between gap-4 group hover:-translate-y-0.5`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${ch.accent}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                </div>
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                    {ch.label}
                  </span>
                  <span className="text-sm font-semibold text-white group-hover:text-[#00FF70] transition-colors block mt-0.5">
                    {ch.value}
                  </span>
                </div>
              </a>
            );
          })}
        </div>

        {/* C. MAIN CENTERPIECE: CONTACT FORM + AVAILABILITY PANEL */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left: Premium Glass & Metallic Contact Form */}
          <div className="contact-reveal lg:col-span-7">
            <div className="glass-card rounded-3xl p-6 sm:p-10 border border-white/12 relative overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-[#00FF70]/50 to-[#FF173D]/40" />

              <div className="mb-6 space-y-1.5">
                <h3 className="text-2xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-sm text-zinc-400">
                  Select a project focus or write your inquiry below.
                </p>
              </div>

              {/* Project Type Quick-Select (Maps into Subject cleanly) */}
              <div className="mb-6 space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block">
                  Project Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROJECT_TYPES.map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => handleTypeSelect(type)}
                      className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        selectedType === type
                          ? 'bg-[#00FF70] text-black font-semibold'
                          : 'bg-[#050706]/80 text-zinc-300 border border-white/10 hover:border-white/25 hover:text-white'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Status Banner */}
              {status.message && (
                <div
                  role="status"
                  className={`p-4 rounded-2xl mb-6 flex items-start gap-3 text-sm ${
                    status.type === 'success'
                      ? 'bg-[#00FF70]/10 border border-[#00FF70]/40 text-emerald-200'
                      : 'bg-[#FF173D]/10 border border-[#FF173D]/40 text-red-200'
                  }`}
                >
                  {status.type === 'success' ? (
                    <CheckCircle2 className="w-5 h-5 text-[#00FF70] shrink-0 mt-0.5" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-[#FF173D] shrink-0 mt-0.5" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                      Full Name <span className="text-[#FF173D]">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your full name"
                      className={`w-full bg-[#050706]/85 border rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        fieldErrors.name
                          ? 'border-[#FF173D] focus:border-[#FF173D]'
                          : 'border-white/12 focus:border-[#00FF70]'
                      }`}
                    />
                    {fieldErrors.name && (
                      <p className="text-[11px] text-[#FF173D]">{fieldErrors.name}</p>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                      Email Address <span className="text-[#FF173D]">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="you@example.com"
                      className={`w-full bg-[#050706]/85 border rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors ${
                        fieldErrors.email
                          ? 'border-[#FF173D] focus:border-[#FF173D]'
                          : 'border-white/12 focus:border-[#00FF70]'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="text-[11px] text-[#FF173D]">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Full-Stack MERN App / AI Integration"
                    className="w-full bg-[#050706]/85 border border-white/12 focus:border-[#00FF70] rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="text-xs font-semibold text-zinc-200 uppercase tracking-wider">
                    Message <span className="text-[#FF173D]">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Share your project scope, goals, or role details..."
                    className={`w-full bg-[#050706]/85 border rounded-xl px-4 py-3 text-sm text-white placeholder-zinc-500 focus:outline-none transition-colors resize-none ${
                      fieldErrors.message
                        ? 'border-[#FF173D] focus:border-[#FF173D]'
                        : 'border-white/12 focus:border-[#00FF70]'
                    }`}
                  />
                  {fieldErrors.message && (
                    <p className="text-[11px] text-[#FF173D]">{fieldErrors.message}</p>
                  )}
                </div>

                <MagneticButton className="w-full sm:w-auto">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full text-sm font-bold text-black bg-[#00FF70] hover:bg-emerald-400 shadow-[0_8px_24px_rgba(0,255,112,0.22)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {submitting ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </MagneticButton>
              </form>
            </div>
          </div>

          {/* Right: Availability, Location & Social Ecosystem */}
          <div className="contact-reveal lg:col-span-5 space-y-6">
            {/* D. Availability & Location Panel */}
            <div className="glass-card rounded-3xl p-7 border border-white/12 space-y-5 border-l-2 border-l-[#00FF70]">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#00FF70]/10 border border-[#00FF70]/35 text-xs font-mono text-[#00FF70]">
                <span className="w-2 h-2 rounded-full bg-[#00FF70]" />
                <span>{profile?.availabilityStatusText || 'Available for Freelance & Full-Time Roles'}</span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">
                  Collaboration &amp; Availability
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  Open to collaborating on full-stack MERN applications, Python &amp; AI integrations, workflow automation, and software engineering roles.
                </p>
              </div>

              <div className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#050706]/80 border border-white/10">
                <div className="w-10 h-10 rounded-xl bg-[#FF173D]/10 border border-[#FF173D]/35 flex items-center justify-center text-[#FF173D] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="block text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                    Location
                  </span>
                  <span className="text-sm font-semibold text-white">
                    Pakistan • Remote Worldwide
                  </span>
                </div>
              </div>
            </div>

            {/* Additional Social Channels */}
            <div className="glass-card rounded-3xl p-7 border border-white/12 space-y-4">
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-zinc-400 block">
                More Platforms
              </span>
              <div className="flex flex-wrap gap-2.5">
                {social.facebook && (
                  <a
                    href={social.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#050706]/80 border border-white/10 hover:border-[#00FF70]/45 text-xs font-semibold text-zinc-300 hover:text-[#00FF70] transition-colors"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                )}
                {social.instagram && (
                  <a
                    href={social.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#050706]/80 border border-white/10 hover:border-[#FF173D]/45 text-xs font-semibold text-zinc-300 hover:text-[#FF173D] transition-colors"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>
                )}
                {social.tiktok && (
                  <a
                    href={social.tiktok}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#050706]/80 border border-white/10 hover:border-white/35 text-xs font-semibold text-zinc-300 hover:text-white transition-colors"
                  >
                    <Music2 className="w-4 h-4" />
                    <span>TikTok</span>
                  </a>
                )}
                {social.upwork && (
                  <a
                    href={social.upwork}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#050706]/80 border border-white/10 hover:border-[#00FF70]/45 text-xs font-semibold text-zinc-300 hover:text-[#00FF70] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Upwork</span>
                  </a>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
