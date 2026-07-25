import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white text-slate-900 border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center mb-16">
          <span className="text-[#E31E24] text-xs font-black uppercase tracking-widest px-3 py-1 bg-red-50 rounded-full border border-red-100">
            About Cineslice
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 mt-3 mb-4">
            Empowering Talent. <span className="text-[#E31E24]">Building Futures.</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            At Cineslice, we believe talent has no boundaries. We are committed to bridging the gap between raw potential and industry leadership through hands-on creative & tech training.
          </p>
        </div>

        {/* 1. WHO WE ARE & 2. OUR VISION (TWO COLUMN GRID) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          
          {/* WHO WE ARE CARD */}
          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-[#E31E24]/10 text-[#E31E24] flex items-center justify-center font-black text-xl mb-6">
              🚀
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">
              Who We Are
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-4">
              Cineslice is a next-generation learning and production ecosystem. We train creative enthusiasts, developers, and entrepreneurs using real-world production models rather than plain theoretical lectures.
            </p>
            <p className="text-slate-600 text-sm leading-relaxed">
              From small-town talent to global opportunities, our platform brings world-class digital tools, post-production workflows, and development stacks to aspiring professionals.
            </p>
          </div>

          {/* OUR VISION CARD */}
          <div className="bg-slate-50 border-2 border-slate-200 rounded-3xl p-8 sm:p-10 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black text-xl mb-6">
              👁️
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight">
              Our Vision
            </h3>
            <p className="text-slate-600 text-sm leading-relaxed mb-6">
              To build India’s largest ecosystem of skilled creators, engineers, and digital pioneers ready to tackle real-world global challenges.
            </p>
            
            <ul className="space-y-3 text-xs sm:text-sm text-slate-700 font-bold">
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                Practical, Project-First Learning Architecture
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                Direct Mentorship from Working Industry Leaders
              </li>
              <li className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs">✓</span>
                Career Placement & Freelance Agency Guidance
              </li>
            </ul>
          </div>

        </div>

        {/* 3. MEET OUR FOUNDER SECTION */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          
          {/* Subtle background glow effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#E31E24]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
            
            {/* Founder Image Container */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative group">
                {/* Decorative Frame Border */}
                <div className="absolute -inset-2 rounded-2xl bg-gradient-to-r from-[#E31E24] to-amber-500 opacity-75 blur-sm group-hover:opacity-100 transition duration-300" />
                
                <img 
                  src="/founder-subramanyam.jpeg" 
                  alt="Subramanyam - Founder of Cineslice" 
                  className="relative rounded-2xl w-full max-w-xs sm:max-w-sm h-80 sm:h-96 object-cover object-top shadow-2xl border border-slate-700"
                  onError={(e) => {
                    // Fallback to public/Founder.jpeg if name differs
                    e.target.src = "/Founder.jpeg";
                  }}
                />
              </div>
            </div>

            {/* Founder Details */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div>
                <span className="text-[#E31E24] text-xs font-black uppercase tracking-widest block mb-1">
                  • Leadership
                </span>
                <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                  Meet Our Founder
                </h3>
                <h4 className="text-xl font-bold text-slate-300 mt-1">
                  Subramanyam
                </h4>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mt-0.5">
                  Founder & Managing Director, Cineslice
                </p>
              </div>

              <blockquote className="text-slate-300 text-sm sm:text-base italic border-l-4 border-[#E31E24] pl-4 lg:pl-6 py-1 leading-relaxed">
                "Our goal with Cineslice isn't just to teach tools or coding languages—it's to transform ambitious learners into confident creators capable of launching global careers from anywhere."
              </blockquote>

              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                With extensive hands-on experience in visual media, tech development, and digital scaling, Subramanyam founded Cineslice to build a practical institute where students build real commercial projects instead of just taking notes.
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <a 
                  href="https://uplifystudiovinayakjadhav.my.canva.site/copy-of-subramanyam-chowdary" 
                  className="px-6 py-3 bg-[#E31E24] hover:bg-[#c2181d] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-[#E31E24]/20"
                >
                  Explore Founder’s Journey ➔
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}