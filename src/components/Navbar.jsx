import React, { useState } from 'react';
import logoImg from '../assets/logo.png';

export default function Navbar({ setActiveCategory }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId) => {
    if (setActiveCategory) setActiveCategory(null);
    setMobileMenuOpen(false);

    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navLinks = [
    { name: 'Home', id: 'hero' },
    { name: 'About Us', id: 'about' },
    { name: 'Courses & Training', id: 'courses' },
    { name: 'Achievements', id: 'achievements' },
    { name: 'Contact', id: 'contact' },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* BRAND LOGO */}
          <div 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            <img src={logoImg} alt="Cineslice Logo" className="h-16 md:h-16 w-auto object-contain transition-transform duration-300 group-hover:scale-105" />
          </div>

          {/* DESKTOP NAV LINKS WITH HOVER UNDERLINE */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavClick(link.id)}
                className="relative text-sm font-bold text-slate-700 hover:text-[#E31E24] transition-colors py-2 group"
              >
                {link.name}
                {/* Red Underline Animation */}
                <span className="absolute bottom-0 left-0 w-0 h-[2.5px] bg-[#E31E24] rounded-full transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* RIGHT ACTION BUTTON */}
          <div className="hidden md:flex items-center">
            <button
              onClick={() => handleNavClick('courses')}
              className="bg-[#E31E24] hover:bg-[#c2181d] text-white text-xs font-extrabold uppercase tracking-wider px-6 py-3 rounded-xl shadow-md shadow-red-500/20 hover:scale-[1.02] active:scale-95 transition-all duration-200"
            >
              Enroll Now
            </button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-slate-700 hover:text-[#E31E24] hover:bg-slate-50 focus:outline-none"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-3 shadow-xl">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavClick(link.id)}
              className="block w-full text-left py-2.5 text-base font-bold text-slate-700 hover:text-[#E31E24] transition-colors"
            >
              {link.name}
            </button>
          ))}
          <button
            onClick={() => handleNavClick('courses')}
            className="w-full mt-2 bg-[#E31E24] text-white text-center py-3 rounded-xl font-bold uppercase tracking-wider text-xs shadow-md"
          >
            Partner With Us
          </button>
        </div>
      )}
    </nav>
  );
}