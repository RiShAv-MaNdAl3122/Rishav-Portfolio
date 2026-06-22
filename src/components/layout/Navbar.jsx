import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Synchronize state with document.documentElement class
  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    setIsDarkMode(isDark);
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      setIsDarkMode(true);
    }
  };

  const navItems = [
    { label: 'About', href: '#about' },
    { label: 'Education', href: '#education' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Certificates', href: '#certificates' },
  ];

  // Track scroll position to set active navigation item
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'education', 'projects', 'skills', 'certificates'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="sticky top-0 w-full z-50 bg-[#0b1326]/80 dark:bg-[#0b1326]/80 backdrop-blur-md border-b border-[#434655]/50 transition-colors duration-300">
      <div className="flex justify-between items-center px-4 md:px-16 py-4 max-w-[1200px] mx-auto">
        <a href="#hero" className="text-xl md:text-2xl font-bold font-headline-md text-white select-none hover:text-[#b6c4ff] transition-colors">
          Rishav Mandal
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                className={`transition-colors font-label-md text-sm ${
                  isActive
                    ? 'text-[#b6c4ff] font-bold border-b-2 border-[#2e66ff] pb-1'
                    : 'text-[#c3c5d8] hover:text-[#b6c4ff]'
                }`}
              >
                {item.label}
              </a>
            );
          })}

          <button
            onClick={toggleTheme}
            className="material-symbols-outlined text-[#b6c4ff] hover:text-white scale-100 hover:scale-110 active:scale-95 transition-all p-2 rounded-full hover:bg-[#171f33]"
            title="Toggle Theme"
          >
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </button>

          <a
            href="/Rishav_Mandal_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded border border-[#2e66ff]/60 text-[#2e66ff] hover:bg-[#2e66ff]/10 hover:border-[#2e66ff] font-label-md text-sm font-semibold transition-all active:scale-95"
            title="View CV"
          >
            <span className="material-symbols-outlined text-base">open_in_new</span>
            CV
          </a>
        </div>

        {/* Mobile Header Right */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className="material-symbols-outlined text-[#b6c4ff] p-2 rounded-full hover:bg-[#171f33]"
          >
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="material-symbols-outlined text-[#dae2fd] hover:text-[#b6c4ff]"
          >
            {mobileMenuOpen ? 'close' : 'menu'}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#434655]/50 bg-[#0b1326] px-6 py-4 flex flex-col gap-4 animate-fade-in-up">
          {navItems.map((item) => {
            const id = item.href.substring(1);
            const isActive = activeSection === id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`py-2 text-base font-label-md transition-colors ${
                  isActive ? 'text-[#b6c4ff] font-bold border-l-4 border-[#2e66ff] pl-3' : 'text-[#c3c5d8] pl-3'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/Rishav_Mandal_CV.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 pl-3 text-base font-label-md font-semibold text-[#2e66ff] inline-flex items-center gap-2 transition-colors"
          >
            <span className="material-symbols-outlined text-base">open_in_new</span>
            View CV
          </a>
        </div>
      )}
    </nav>
  );
}
