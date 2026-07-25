import React, { useState } from 'react';
// Import the logo directly from src/assets
import logoImg from '../assets/logo.png';

export default function Navbar({ setActiveCategory }) {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Courses & Training', href: '#courses' },
    { name: 'Achievements', href: '#achievements' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScroll = (e, href) => {
    e.preventDefault();
    setIsOpen(false);

    // Reset sub-page view to home if open
    if (setActiveCategory) {
      setActiveCategory(null);
    }

    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b border-slate-200 z-50 transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* 1. LOGO BRANDING */}
          <a href="#home" onClick={(e) => handleScroll(e, '#home')} className="flex items-center gap-2">
            <img 
              src={logoImg} 
              alt="Cineslice Logo" 
              className="w-[105px] sm:w-[120px] md:w-[140px] lg:w-[150px] h-auto object-contain" 
            />
          </a>

          {/* 2. DESKTOP NAVIGATION LINKS */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="text-sm font-semibold text-slate-700 hover:text-[#E31E24] transition-colors duration-200"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* 3. ENROLL NOW BUTTON */}
          <div className="hidden lg:flex items-center">
            <a
              href="#courses"
              onClick={(e) => handleScroll(e, '#courses')}
              className="px-6 py-2.5 bg-[#E31E24] hover:bg-[#c2181d] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 shadow-md shadow-[#E31E24]/20 hover:scale-105"
            >
              Enroll Now
            </a>
          </div>

          {/* MOBILE HAMBURGER TOGGLE */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              type="button"
              className="p-2 rounded-lg text-slate-700 hover:text-[#E31E24] focus:outline-none"
              aria-label="Toggle Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN MENU */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          <div className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className="px-3 py-2 text-sm font-bold text-slate-800 hover:text-[#E31E24] hover:bg-slate-50 rounded-lg transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-slate-100">
            <a
              href="#courses"
              onClick={(e) => handleScroll(e, '#courses')}
              className="block w-full text-center py-3 bg-[#E31E24] text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md"
            >
              Enroll Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}