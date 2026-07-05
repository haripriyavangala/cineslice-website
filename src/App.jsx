import React, { useState } from 'react';

// Core layout UI components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Layout Sections
import Hero from "./sections/Hero";
import Courses from "./sections/Courses";
import Services from "./sections/Services";
import About from "./sections/About";
import Achievements from "./sections/Achievements";
import Portfolio from "./sections/Portfolio";
import Training from "./sections/Training";
import Founder from "./sections/Founder";

export default function App() {
  // Global state to track if a sub-academy page is active
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div className="bg-[#0B1320] min-h-screen antialiased">
      {/* 1. Navbar ALWAYS stays visible at the top */}
      <Navbar />

      {/* 2. Conditional Section Router Logic */}
      {activeCategory === null ? (
        <>
          {/* Default Home Page Grid Flow */}
          <Hero />
          <Courses activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
          <Services />
          <About />
          <Achievements />
          <Portfolio />
          <Training />
          <Founder />
        </>
      ) : (
        <>
          {/* Clean Sub-Courses Page Only — All other home sections are removed */}
          <Courses activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </>
      )}

      {/* 3. Footer appears cleanly at the base of both views */}
      <Footer />
    </div>
  );
}