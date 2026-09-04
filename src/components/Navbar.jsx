import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  // Helper class for animated underline hover & active state
  const navLinkStyles = ({ isActive }) =>
    `relative py-1 font-medium transition-colors duration-200 
     after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[2px] after:bg-[#E31E24] 
     after:transition-transform after:duration-300 after:origin-left
     ${isActive 
       ? 'text-[#E31E24] after:scale-x-100' 
       : 'text-slate-700 hover:text-[#E31E24] after:scale-x-0 hover:after:scale-x-100'
     }`;

  return (
    <nav className="fixed top-0 left-0 w-full bg-white z-50 shadow-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logoImg}
            alt="Cineslice Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links with Underline Animation */}
        <div className="hidden sm:flex items-center gap-8">
          <NavLink to="/" className={navLinkStyles}>Home</NavLink>
          <NavLink to="/about" className={navLinkStyles}>About</NavLink>
          <NavLink to="/courses" className={navLinkStyles}>Courses</NavLink>
          <NavLink to="/achievements" className={navLinkStyles}>Achievements</NavLink>
          <NavLink to="/contact" className={navLinkStyles}>Contact</NavLink>
          {/* Added Verify Link */}
          <NavLink to="/verify" className={navLinkStyles}>Verify</NavLink>
        </div>

        {/* Action Button & Toggle */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('/courses')}
            className="bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-xs uppercase px-5 py-2.5 rounded-xl shadow-md transition-all"
          >
            Enroll Now
          </button>

          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="sm:hidden p-2 text-slate-700 hover:text-[#E31E24] text-xl"
            aria-label="Toggle Menu"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="sm:hidden bg-white border-b border-slate-200 px-6 py-4 flex flex-col gap-4 font-semibold">
          <NavLink to="/" onClick={() => setIsOpen(false)} className={navLinkStyles}>Home</NavLink>
          <NavLink to="/about" onClick={() => setIsOpen(false)} className={navLinkStyles}>About</NavLink>
          <NavLink to="/courses" onClick={() => setIsOpen(false)} className={navLinkStyles}>Courses</NavLink>
          <NavLink to="/achievements" onClick={() => setIsOpen(false)} className={navLinkStyles}>Achievements</NavLink>
          <NavLink to="/contact" onClick={() => setIsOpen(false)} className={navLinkStyles}>Contact</NavLink>
          {/* Added Verify Link in Mobile Menu */}
          <NavLink to="/verify" onClick={() => setIsOpen(false)} className={navLinkStyles}>Verify</NavLink>
        </div>
      )}
    </nav>
  );
}