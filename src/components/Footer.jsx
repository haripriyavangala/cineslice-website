import React from 'react';
import logoImg from '../assets/logo.png';

export default function Footer({ setActiveCategory }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (sectionId) => {
    if (setActiveCategory) setActiveCategory(null);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCourseClick = (courseName) => {
    if (setActiveCategory) {
      setActiveCategory(courseName);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#121214] text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: 4 COLUMNS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12">
          
          {/* COLUMN 1: BRANDING & SOCIALS */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('hero')}>
              <img src={logoImg} alt="Cineslice Logo" className="h-16 md:h-16 w-auto object-contain" />
              <div>
                <h3 className="text-2xl font-black text-white tracking-wider leading-none">CINESLICE</h3>
                <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase mt-1">EXPECT MORE EARN MORE</p>
              </div>
            </div>

            <p className="text-slate-400 text-sm leading-relaxed max-w-md">
              Building skills, inspiring innovation,and creating opportunities through industry-focused learning
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#E31E24] hover:border-red-900/50 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#E31E24] hover:border-red-900/50 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#E31E24] hover:border-red-900/50 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-[#E31E24] hover:border-red-900/50 transition-colors">
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              </a>
            </div>
          </div>

          {/* COLUMN 2: COURSES */}
          <div className="lg:col-span-3 space-y-4">
            <div>
              <h4 className="text-white font-bold text-base tracking-wide">Courses</h4>
              <div className="w-8 h-1 bg-[#E31E24] rounded-full mt-2" />
            </div>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              {[
                { name: 'Design', id: 'Design' },
                { name: 'Video Production', id: 'Video Production' },
                { name: 'Web Development', id: 'Web Development' },
                { name: 'Ai & Productivity', id: 'Ai & Productivity' },
                { name: 'Digital Marketing', id: 'Digital Marketing' },
                { name: 'Startup & Freelancing', id: 'Startup & Freelancing' }
              ].map((course, idx) => (
                <li key={idx}>
                  <button onClick={() => handleCourseClick(course.id)} className="hover:text-white transition-colors flex items-center gap-2 group text-left">
                    <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> {course.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: COMPANY */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h4 className="text-white font-bold text-base tracking-wide">Company</h4>
              <div className="w-8 h-1 bg-[#E31E24] rounded-full mt-2" />
            </div>
            <ul className="space-y-3 text-sm font-medium text-slate-400">
              <li>
                <button onClick={() => handleNavClick('hero')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> Home
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('about')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> About Us
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('courses')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> Courses & Training
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('achievements')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> Achievements
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('contact')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> Contact
                </button>
              </li>
              <li>
                <button onClick={() => handleNavClick('courses')} className="hover:text-white transition-colors flex items-center gap-2 group">
                  <span className="text-slate-500 group-hover:text-[#E31E24] transition-colors">&gt;</span> Enroll Now
                </button>
              </li>
            </ul>
          </div>

          {/* COLUMN 4: ADDRESS */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <h4 className="text-white font-bold text-base tracking-wide">Address</h4>
              <div className="w-8 h-1 bg-[#E31E24] rounded-full mt-2" />
            </div>
            <ul className="space-y-4 text-sm font-medium text-slate-300">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-[#E31E24] shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-[#E31E24] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:Cineslice1@gmail.com" className="hover:text-white transition-colors">
                  Cineslice1@gmail.com
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM BAR / COPYRIGHT */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-400">
          <p>© 2026 Cineslice. All rights reserved.</p>

          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <span className="text-slate-700">|</span>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>

          {/* Back to top button */}
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="w-10 h-10 rounded-full border border-[#E31E24] text-[#E31E24] flex items-center justify-center hover:bg-[#E31E24] hover:text-white transition-all duration-200 shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          </button>
        </div>

      </div>
    </footer>
  );
}