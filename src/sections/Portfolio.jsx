import React from 'react';

export default function Portfolio() {
  const projects = [
    { name: "E-Commerce Cloud Architecture", tag: "Tech Deployment" },
    { name: "Cinematic Branding Campaign", tag: "Creative Studio" },
    { name: "FinTech Mobile Platform Dashboard", tag: "UI/UX & Engineering" }
  ];

  return (
    <section id="portfolio" className="py-24 bg-[#0B1320] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            🎨 Featured <span className="text-[#E31E24]">Work</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((proj, idx) => (
            <div key={idx} className="group relative bg-[#161F30] border border-gray-800 rounded-xl overflow-hidden hover:border-gray-700 transition-all p-6 min-h-[180px] flex flex-col justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#E31E24] bg-red-950/40 border border-red-900/30 px-2.5 py-1 rounded w-fit">
                {proj.tag}
              </span>
              <h3 className="text-lg font-bold text-white mt-4 group-hover:text-[#E31E24] transition-colors">
                {proj.name}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}