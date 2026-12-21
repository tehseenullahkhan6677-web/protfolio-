import { useCallback, useEffect, useRef, useState } from 'react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { NotFound } from './components/NotFound';
import { ProcessAndStrengths } from './components/ProcessAndStrengths';
import { ProjectModal } from './components/ProjectModal';
import { ScrollProgress } from './components/ScrollProgress';
import { Skills } from './components/Skills';
import { Toast } from './components/Toast';
import { NAV_LINKS, type ProjectItem } from './data/portfolioData';

type Theme = 'dark' | 'light';

function isHomePath(pathname: string): boolean {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    return localStorage.getItem('mubashir-theme') === 'light' ? 'light' : 'dark';
  } catch {
    return 'dark';
  }
}

export default function App() {
  const [theme, setTheme] = useState<Theme>(getInitialTheme);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [showNotFound, setShowNotFound] = useState<boolean>(() =>
    typeof window !== 'undefined' ? !isHomePath(window.location.pathname) : false
  );

  const contactNameRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#060B16' : '#F8FAFC');
    }
    try {
      localStorage.setItem('mubashir-theme', theme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [theme]);

  useEffect(() => {
    const handlePopState = () => {
      setShowNotFound(!isHomePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    if (showNotFound) return;
    const sectionIds = NAV_LINKS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [showNotFound]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNotify = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  }, []);

  const handleNavigateContact = useCallback(() => {
    const section = document.getElementById('contact');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' });
    window.setTimeout(() => {
      contactNameRef.current?.focus({ preventScroll: true });
    }, prefersReduced ? 50 : 450);
  }, []);

  const handleReturnHome = useCallback(() => {
    window.history.pushState({}, '', '/');
    setShowNotFound(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  if (showNotFound) {
    return <NotFound onReturnHome={handleReturnHome} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0B1221] transition-colors duration-200 dark:bg-[#060B16] dark:text-[#F1F5F9]">
      <ScrollProgress />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-[#2563EB] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onNavigateContact={handleNavigateContact}
      />

      <main id="main-content">
        <Hero
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onNavigateContact={handleNavigateContact}
          onNotify={handleNotify}
        />
        <About />
        <Skills />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <ProcessAndStrengths onNavigateContact={handleNavigateContact} />
        <Contact nameInputRef={contactNameRef} onNotify={handleNotify} />
      </main>

      <Footer theme={theme} onToggleTheme={handleToggleTheme} />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <Toast message={toastMessage} />
    </div>
  );
}
