import React from 'react';

export default function Achievements() {
  const items = [
    { title: "Regional Placement Rate", stat: "88%", note: "Graduates active inside technology houses." },
    { title: "Incubated Startups", stat: "12+", note: "Student micro-studios actively billing clients." },
    { title: "Production Render Hours", stat: "5,000+", note: "Visual assets delivered across platforms." }
  ];

  return (
    <section id="achievements" className="py-24 bg-[#0F172A] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            🏆 Our <span className="text-[#E31E24]">Achievements</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {items.map((item, idx) => (
            <div key={idx} className="bg-[#161F30]/40 border border-gray-800 p-8 rounded-xl text-center">
              <div className="text-4xl md:text-5xl font-black text-[#E31E24] mb-2">{item.stat}</div>
              <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs text-gray-400">{item.note}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}