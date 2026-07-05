import React, { useEffect } from 'react';

export default function ContactModal({ isOpen, onClose }) {
  // Prevent background scrolling when modal is active
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* Form Container */}
      <div className="relative bg-[#161F30] border border-gray-800 rounded-xl max-w-md w-full p-6 md:p-8 shadow-2xl z-10 transform transition-all">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6">
          <h3 className="text-2xl font-bold text-white mb-2">Advance Your Career</h3>
          <p className="text-gray-400 text-sm">Fill out the details below and our creative technology academic advisors will get back to you within 24 hours.</p>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe" 
              className="w-full bg-[#0B1320] border border-gray-700 rounded-md px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#E31E24] transition-colors text-sm"
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Phone Number</label>
            <input 
              type="tel" 
              placeholder="+91 XXXXX XXXXX" 
              className="w-full bg-[#0B1320] border border-gray-700 rounded-md px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#E31E24] transition-colors text-sm"
              required 
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Course of Interest</label>
            <select className="w-full bg-[#0B1320] border border-gray-700 rounded-md px-4 py-2.5 text-white focus:outline-none focus:border-[#E31E24] transition-colors text-sm appearance-none">
              <option value="vfx">VFX & Post-Production Masters</option>
              <option value="uiux">UI/UX & Product Design</option>
              <option value="fullstack">Full-Stack Web Development</option>
              <option value="cybersecurity">Advanced Cybersecurity</option>
              <option value="digitalmarketing">Performance Marketing</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">Message (Optional)</label>
            <textarea 
              rows="3" 
              placeholder="Tell us about your learning goals..." 
              className="w-full bg-[#0B1320] border border-gray-700 rounded-md px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:border-[#E31E24] transition-colors text-sm resize-none"
            />
          </div>

          <button 
            type="submit"
            className="w-full mt-2 bg-[#E31E24] hover:bg-[#c21419] text-white font-semibold text-sm py-3 rounded-md transition-all tracking-wide shadow-lg shadow-red-900/20"
          >
            Submit Application
          </button>
        </form>
      </div>
    </div>
  );
}