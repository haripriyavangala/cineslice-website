import React, { useState } from 'react';

// Components imports from src/components/
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Sections imports from src/sections/
import Hero from "./sections/Hero";
import Courses from "./sections/Courses";
import Services from "./sections/Services";
import About from "./sections/About";
import Achievements from "./sections/Achievements";
import Portfolio from "./sections/Portfolio";
import Training from "./sections/Training";
import Founder from "./sections/Founder"; // <-- 1. Double check this import is here!

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const toggleModal = () => setIsModalOpen(!isModalOpen);

  return (
    <div className="min-h-screen bg-[#DDDDDD] text-gray-900 overflow-x-hidden selection:bg-[#E31E24] selection:text-white scroll-smooth">
      
      {/* Sticky Top Header Navigation */}
      <Navbar onOpenModal={toggleModal} />

      {/* Main Screen Layout Container */}
      <main>
        <Hero onOpenModal={toggleModal} />
        <Portfolio />
        <Courses onOpenModal={toggleModal} />
        <Services />
        <Training />
        <Achievements />
        <About />
        
        {/* 2. THIS IS THE CRITICAL LINE. Make sure it's sitting right here! */}
        <Founder /> 
      </main>

      {/* Footer Branding Navigation Block */}
      <Footer />

      {/* Application Form Drawer Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="bg-[#161F30] border border-gray-800 p-8 rounded-xl max-w-md w-full relative shadow-2xl">
            <button onClick={toggleModal} className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl">✕</button>
            <h3 className="text-xl font-bold mb-2">Apply Now</h3>
            <p className="text-sm text-gray-400 mb-6">Submit your details and we will connect back shortly.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert("Application Request Logged Successfully!"); toggleModal(); }} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-semibold">Full Name</label>
                <input required type="text" className="w-full bg-[#0B1320] border border-gray-700 rounded p-2.5 text-white focus:outline-none focus:border-[#E31E24]" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 mb-1 font-semibold">Email Address</label>
                <input required type="email" className="w-full bg-[#0B1320] border border-gray-700 rounded p-2.5 text-white focus:outline-none focus:border-[#E31E24]" />
              </div>
              <button type="submit" className="w-full bg-[#E31E24] hover:bg-[#c21419] py-3 text-sm font-bold text-white rounded transition-colors mt-2">
                Submit Admission Request
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}