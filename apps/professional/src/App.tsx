import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Skills } from './components/Skills';
import { Education } from './components/Education';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { AdminPage } from './components/AdminPage';
import { professionalApi } from './services/api';

export const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/';
  });

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    if (!window.location.pathname.startsWith('/admin')) {
      professionalApi.trackEvent('page_view', window.location.pathname);
    }

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll & load reveal observer matching data-reveal / data-split
  useEffect(() => {
    if (currentPath.startsWith('/admin')) return;

    const targets = Array.from(document.querySelectorAll('[data-reveal], [data-split]'));
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduced) {
      targets.forEach((el) => el.classList.add('is-in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    targets.forEach((el) => {
      if (el.hasAttribute('data-onload')) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            el.classList.add('is-in');
          });
        });
      } else {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [currentPath]);

  const navigateToHome = () => {
    window.history.pushState({}, '', '/');
    setCurrentPath('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateToAdmin = () => {
    window.history.pushState({}, '', '/admin');
    setCurrentPath('/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (currentPath === '/admin' || currentPath === '/admin/') {
    return <AdminPage onBackToHome={navigateToHome} />;
  }

  return (
    <div>
      <Navbar />
      <main id="main">
        <Hero />
        <FeaturedProjects />
        <Skills />
        <Education />
        <About />
      </main>
      <Footer onNavigateToAdmin={navigateToAdmin} />
    </div>
  );
};

export default App;
