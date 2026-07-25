import React, { useState } from 'react';

// Core layout UI components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Layout Sections
import Hero from "./sections/Hero";
import About from "./sections/About";
import Courses from "./sections/Courses";
import Achievements from "./sections/Achievements";
import Training from "./sections/Training";
import Contact from "./sections/Contact";

export default function App() {
  // Global state to track if a sub-academy page is active
  const [activeCategory, setActiveCategory] = useState(null);

  return (
    <div className="bg-white min-h-screen antialiased text-slate-900">
      {/* 1. Navbar ALWAYS stays visible at the top */}
      <Navbar setActiveCategory={setActiveCategory} />

      {/* 2. Conditional Section Router Logic */}
      {activeCategory === null ? (
        <>
          {/* Default Home Page Grid Flow */}
          <Hero />
          <About />
          <Courses activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
          <Achievements />
          <Training />
          <Contact />
        </>
      ) : (
        <>
          {/* Clean Sub-Courses Page Only */}
          <Courses activeCategory={activeCategory} setActiveCategory={setActiveCategory} />
        </>
      )}

      {/* 3. Footer appears cleanly at the base of both views */}
      <Footer />
    </div>
  );
}