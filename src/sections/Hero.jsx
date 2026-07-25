import React from 'react';
import AnimatedCounter from '../components/AnimatedCounter';

export default function Hero() {
  // -------------------------------------------------------------
  // DYNAMIC ILLUSTRATION PATH:
  // Change this path whenever you want to swap the right-side graphic!
  // You can put your image in /public/hero-illustration.png or use an asset path.
  // -------------------------------------------------------------
  const heroIllustration = "/hero-illustration.png"; 

  const stats = [
    { 
      value: 1000, 
      suffix: '+', 
      label: 'Students Trained',
      icon: (
        <svg className="w-5 h-5 text-[#E31E24]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3.005 3.005 0 013.75-2.906z" />
        </svg>
      )
    },
    { 
      value: 250, 
      suffix: '+', 
      label: 'Projects Completed',
      icon: (
        <svg className="w-5 h-5 text-[#E31E24]" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
        </svg>
      )
    },
    { 
      value: 50, 
      suffix: '+', 
      label: 'Industry Partners',
      icon: (
        <svg className="w-5 h-5 text-[#E31E24]" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
        </svg>
      )
    },
    { 
      value: 15, 
      suffix: '+', 
      label: 'Expert Mentors',
      icon: (
        <svg className="w-5 h-5 text-[#E31E24]" fill="currentColor" viewBox="0 0 20 20">
          <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
        </svg>
      )
    },
  ];

  const handleScroll = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen bg-white text-slate-900 pt-28 pb-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-between overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-red-50/50 rounded-full blur-[160px] pointer-events-none" />

      {/* TWO-COLUMN MAIN HERO CONTENT */}
      <div className="max-w-7xl mx-auto w-full my-auto relative z-10 pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT COLUMN: TEXT CONTENT & CTAS */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-100 text-[#E31E24] text-xs font-bold tracking-wide">
              <span>🚀</span>
              <span className="uppercase">FROM SMALL CITIES TO GLOBAL SUCCESS</span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] text-slate-900">
              Building India's Future <br />
              <span className="text-[#E31E24]">Through</span> <br />
              <span className="text-[#E31E24]">Skills, Innovation & Opportunity</span>
            </h1>

            {/* Subtitle Paragraph */}
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-xl">
              At Cineslice, we believe talent has no boundaries. Our mission is to empower students, 
              professionals, entrepreneurs, and businesses through industry-focused training, cutting-edge 
              technology solutions, and creative innovation.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#courses"
                onClick={(e) => handleScroll(e, 'courses')}
                className="px-7 py-3 bg-[#E31E24] hover:bg-[#c2181d] text-white font-bold text-sm rounded-xl transition-all duration-200 shadow-md shadow-[#E31E24]/20 hover:scale-105 flex items-center gap-2"
              >
                <span>Explore Programs</span>
                <span className="text-xs">❯</span>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScroll(e, 'contact')}
                className="px-7 py-3 bg-slate-50 hover:bg-slate-100 text-slate-800 font-semibold text-sm rounded-xl border border-slate-200 transition-all duration-200 hover:scale-105 flex items-center gap-2"
              >
                <span>Partner With Us</span>
                <span className="text-xs">❯</span>
              </a>
            </div>

          </div>

          {/* RIGHT COLUMN: DYNAMIC ILLUSTRATION */}
          <div className="lg:col-span-5 flex justify-center items-center relative">
            {/* Subtle background circle shape behind image */}
            <div className="absolute inset-0 bg-gradient-to-tr from-red-100/40 to-indigo-50/40 rounded-full blur-2xl -z-10 scale-95" />
            
            <img 
              src={heroIllustration} 
              alt="Cineslice Learning & Innovation" 
              className="w-full max-w-lg lg:max-w-none h-auto object-contain transition-all duration-300 drop-shadow-sm hover:scale-[1.02]"
              onError={(e) => {
                // SVG placeholder if image is missing from public folder
                e.target.onerror = null;
                e.target.src = "https://illustrations.popsy.co/red/work-from-home.svg";
              }}
            />
          </div>

        </div>
      </div>

      {/* BOTTOM STATS BOX WITH ICONS */}
      <div className="max-w-7xl mx-auto w-full mt-12 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-white border border-slate-100 rounded-3xl p-6 shadow-xl shadow-slate-100/80">
          {stats.map((stat, index) => (
            <div 
              key={index} 
              className={`flex flex-col items-center justify-center text-center p-2 ${
                index !== stats.length - 1 ? 'md:border-r md:border-slate-100' : ''
              }`}
            >
              {/* Icon Container */}
              <div className="w-10 h-10 rounded-xl bg-red-50 flex items-center justify-center mb-3">
                {stat.icon}
              </div>

              {/* Number Counter */}
              <div className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight flex items-center gap-0.5">
                <AnimatedCounter target={stat.value} />
                <span className="text-[#E31E24]">{stat.suffix}</span>
              </div>

              {/* Label */}
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}