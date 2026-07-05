import React from "react";
// Make sure this path points exactly to your logo location
import logoImg from "../assets/logo.png"; 

export default function Navbar({ onOpenModal }) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1320]/80 backdrop-blur-md border-b border-b-gray-800/80">
      {/* Container max-width element wrapper */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Changed items to grid with 6 evenly spaced columns for clean symmetry */}
        <div className="grid grid-cols-3 md:grid-cols-6 items-center h-20 text-center">
          
          {/* Column 1: Logo (Left Aligned within its box) */}
          <div className="text-left flex items-center justify-start">
            <a href="#" className="inline-block group py-2">
              <img 
                src={logoImg} 
                alt="CineSlice Logo" 
                className="h-11 sm:h-12 md:h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]" 
              />
            </a>
          </div>

          {/* Columns 2 to 5: Evenly Distributed Core Link Items */}
          <div className="hidden md:block">
            <a href="#courses" className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide">Courses</a>
          </div>
          <div className="hidden md:block">
            <a href="#services" className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide">Services</a>
          </div>
          <div className="hidden md:block">
            <a href="#about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide">About</a>
          </div>
          <div className="hidden md:block">
            <a href="#founder" className="text-sm font-medium text-gray-300 hover:text-white transition-colors tracking-wide">Founder</a>
          </div>

          {/* Column 6: Action CTA Button (Right Aligned within its box) */}
          <div className="col-span-2 md:col-span-1 text-right flex items-center justify-end">
            <button 
              onClick={onOpenModal} 
              className="bg-[#E31E24] hover:bg-[#c21419] text-white text-xs font-bold px-5 py-2.5 rounded-md transition-all duration-300 whitespace-nowrap shadow-md"
            >
              Apply Now
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
}