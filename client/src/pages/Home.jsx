import React, { useState, useEffect, Suspense, lazy } from 'react';
import Navbar from '../components/Navbar';
import BackgroundGlow from '../components/BackgroundGlow';
import Footer from '../components/Footer';
import TechMarquee from '../components/TechMarquee';
import CommandPalette from '../components/CommandPalette';
import Preloader from '../components/Preloader';
import LetsScrollHUD from '../components/3d/LetsScrollHUD';
import Hero from '../sections/Hero';
import About from '../sections/About';
import Skills from '../sections/Skills';
import Projects from '../sections/Projects';
import Experience from '../sections/Experience';
import Services from '../sections/Services';
import ProcessSection from '../sections/ProcessSection';
import Contact from '../sections/Contact';
import { getProfile } from '../services/api';

const AIChatbot = lazy(() => import('../components/AIChatbot'));

export default function Home() {
  const [profile, setProfile] = useState(null);
  const [commandOpen, setCommandOpen] = useState(false);
  const [quoteSubject, setQuoteSubject] = useState('');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getProfile();
        if (res.success && res.profile) {
          setProfile(res.profile);
        }
      } catch {
        // Fallback profile gracefully handled inside components
      }
    };

    loadProfile();
  }, []);

  const sidebarOffset = sidebarCollapsed ? 'lg:pl-20' : 'lg:pl-64';

  return (
    <div className="relative min-h-screen bg-[#050706] text-text-primary selection:bg-[#00FF70] selection:text-black">
      {/* Skip to main content for keyboard accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-[#00FF70] focus:text-black focus:font-bold focus:text-xs"
      >
        Skip to main content
      </a>

      {/* Custom MRW Tech Preloader */}
      <Preloader />

      {/* Background Images */}
      <BackgroundGlow />

      {/* Scroll Route Indicator */}
      <LetsScrollHUD />

      {/* Quick Command Palette (Ctrl+K) */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={(openState) => setCommandOpen(openState === true)}
        profile={profile}
      />

      {/* Collapsible Vertical Sidebar (Desktop) & Mobile Header */}
      <Navbar
        profile={profile}
        onOpenCommand={() => setCommandOpen(true)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
      />

      {/* Main Content Offset for Sidebar */}
      <div className={`relative z-10 transition-all duration-200 ${sidebarOffset}`}>
        <main id="main-content">
          <Hero profile={profile} />
          <TechMarquee />
          <About profile={profile} />
          <Skills profile={profile} />
          <Projects />
          <Experience profile={profile} />
          <Services onSelectQuote={(subject) => setQuoteSubject(subject)} />
          <ProcessSection />
          <Contact profile={profile} preselectedSubject={quoteSubject} />
        </main>

        <Footer profile={profile} />
      </div>

      {/* Floating AI Assistant (Lazy-Loaded) */}
      <Suspense fallback={null}>
        <AIChatbot profile={profile} />
      </Suspense>
    </div>
  );
}
