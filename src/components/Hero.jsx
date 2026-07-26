import React from 'react';

export default function Hero({ onOpenModal }) {
  const stats = [
    { label: "Students Trained", value: "1000+" },
    { label: "Projects Delivered", value: "250+" },
    { label: "Industry Collaborations", value: "50+" },
    { label: "Professional Programs", value: "15+" }
  ];

  return (
    <section className="relative pt-8 pb-20 overflow-hidden bg-white text-slate-900">
      {/* Background Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <span className="inline-flex items-center px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-red-50 border border-red-100 text-[#E31E24] mb-6">
          🚀 From Small Cities to Global Success
        </span>

        {/* FORCED BLACK TEXT */}
        <h1 
          className="text-4xl sm:text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6 max-w-5xl mx-auto leading-[1.15]"
          style={{ color: '#0f172a' }}
        >
          Building India's Future <br />
          <span className="text-slate-900" style={{ color: '#0f172a' }}>
            Through Skills, Innovation & Opportunity
          </span>
        </h1>

        <p className="text-slate-600 text-base md:text-lg max-w-3xl mx-auto mb-10 leading-relaxed">
          At Cineslice, we believe talent has no boundaries. Our mission is to empower students, professionals, entrepreneurs, and businesses through industry-focused training, cutting-edge technology solutions, and creative innovation. Whether you're learning a new skill, building a startup, or transforming your business digitally, we're here to help you succeed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button 
            onClick={onOpenModal}
            className="w-full sm:w-auto bg-[#E31E24] hover:bg-[#c21419] text-white font-bold px-8 py-4 rounded-xl transition-all duration-300 shadow-xl shadow-red-500/20 transform hover:-translate-y-0.5"
          >
            Explore Programs
          </button>
          <a 
            href="#contact"
            className="w-full sm:w-auto text-center border border-slate-200 hover:border-slate-400 text-slate-800 font-semibold px-8 py-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-all duration-300"
          >
            Partner With Us
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-slate-50 border border-slate-100 rounded-2xl max-w-5xl mx-auto shadow-sm">
          {stats.map((stat, idx) => (
            <div key={idx} className="text-center p-2">
              <div className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-1">{stat.value}</div>
              <div className="text-xs md:text-sm text-slate-500 font-medium tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}