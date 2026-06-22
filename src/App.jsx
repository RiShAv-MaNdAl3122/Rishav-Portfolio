import React, { useState, useEffect, useRef } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Education from './components/sections/Education';
import Projects from './components/sections/Projects';
import Skills from './components/sections/Skills';
import Certificates from './components/sections/Certificates';
import CTA from './components/sections/CTA';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeCert, setActiveCert] = useState(null);
  const scrollDirection = useRef('down');
  const lastScrollY = useRef(0);

  // Lock / unlock body scroll when cert lightbox is open
  useEffect(() => {
    document.body.style.overflow = activeCert ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [activeCert]);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0);
      const currentScrollY = window.scrollY;
      if (currentScrollY > lastScrollY.current) scrollDirection.current = 'down';
      else if (currentScrollY < lastScrollY.current) scrollDirection.current = 'up';
      lastScrollY.current = currentScrollY;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          if (scrollDirection.current === 'down') {
            entry.target.classList.remove('animate-reveal-up');
            entry.target.classList.add('animate-reveal-down');
          } else {
            entry.target.classList.remove('animate-reveal-down');
            entry.target.classList.add('animate-reveal-up');
          }
        } else {
          entry.target.classList.remove('animate-reveal-down', 'animate-reveal-up');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal-on-scroll').forEach((el) => observer.observe(el));
    const heroEl = document.getElementById('hero');
    if (heroEl) heroEl.classList.add('animate-reveal-down');

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-[#0b1326] text-[#dae2fd] transition-colors duration-300">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-gradient-to-r from-[#2e66ff] to-[#00eefc] z-[100] transition-all duration-75 ease-out"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Page content — blurred & non-interactive when a cert is open.
           brightness() is intentionally omitted: the overlay handles dimming,
           so cards keep their true theme colors instead of appearing dark. */}
      <div
        style={{
          filter: activeCert ? 'blur(14px)' : 'none',
          transition: 'filter 0.35s ease',
          pointerEvents: activeCert ? 'none' : 'auto',
          userSelect: activeCert ? 'none' : 'auto',
        }}
      >
        <Navbar />
        <main className="w-full space-y-24 py-16 overflow-hidden">
          <Hero />
          <About />
          <Education />
          <Projects />
          <Skills />
          <Certificates setActiveCert={setActiveCert} />
          <CTA />
        </main>
        <Footer />
      </div>

      {/* ── Certificate Lightbox ────────────────────────────────────────────────
          • Rendered OUTSIDE the blurred wrapper — always fully interactive.
          • Colors use CSS variables so they track light/dark theme automatically.
          • Close button is always white-on-dark regardless of theme.
      ──────────────────────────────────────────────────────────────────────── */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[300] overflow-y-auto"
          style={{ background: 'var(--lightbox-overlay)' }}
          onClick={() => setActiveCert(null)}
        >
          {/* Close button — theme-aware via cert-close-btn CSS class */}
          <button
            onClick={() => setActiveCert(null)}
            className="cert-close-btn fixed top-6 right-6 z-[310] material-symbols-outlined p-3 rounded-full border transition-all scale-100 hover:scale-105 active:scale-95 shadow-xl"
            title="Close"
          >
            close
          </button>

          {/* Scrollable centring wrapper */}
          <div
            className="min-h-full flex items-center justify-center py-16 px-6"
            onClick={() => setActiveCert(null)}
          >
            {/* Card — click stops propagation */}
            <div
              className="animate-fade-in-up flex flex-col items-center gap-6 w-full"
              style={{ maxWidth: '620px' }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Certificate image */}
              <img
                src={activeCert.image}
                alt={activeCert.title}
                className="rounded-xl shadow-2xl"
                style={{
                  maxHeight: '55vh',
                  width: '100%',
                  objectFit: 'contain',
                  border: '1px solid var(--border-primary)',
                }}
              />

              {/* Details panel — CSS vars adapt to live theme automatically */}
              <div
                className="w-full rounded-2xl p-6 space-y-3 text-left"
                style={{
                  background: 'var(--bg-card)',
                  backdropFilter: 'blur(20px)',
                  WebkitBackdropFilter: 'blur(20px)',
                  border: '1px solid var(--border-primary)',
                  boxShadow: 'var(--card-shadow)',
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <h3
                    className="text-lg font-bold leading-snug"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {activeCert.title}
                  </h3>
                  <span
                    className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      color: '#2e66ff',
                      border: '1px solid rgba(46,102,255,0.4)',
                      background: 'rgba(46,102,255,0.12)',
                    }}
                  >
                    Certificate
                  </span>
                </div>

                <p className="text-sm font-semibold" style={{ color: '#2e66ff' }}>
                  {activeCert.issuer}
                </p>

                <div
                  className="h-px w-full"
                  style={{ background: 'var(--border-secondary)' }}
                />

                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  {activeCert.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
