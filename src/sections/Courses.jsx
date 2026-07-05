import React from 'react';

export default function Courses({ onOpenModal }) {
  const programs = [
    "UI/UX Design", "Product Design", "Graphic Design", "Motion Graphics", 
    "Artificial Intelligence Tools", "Web Development", "Mobile App Development", 
    "Digital Marketing", "Video Editing", "Visual Effects (VFX)", "Entrepreneurship"
  ];

  return (
    <section id="courses" className="py-24 bg-[#0B1320] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            🎓 Training & <span className="text-[#E31E24]">Courses</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Learn production-grade skills that build actual careers.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {programs.map((prog, idx) => (
            <div key={idx} className="bg-[#161F30] border border-gray-800 p-4 rounded-lg hover:border-[#E31E24]/50 transition-all duration-300 flex items-center justify-between group cursor-pointer" onClick={onOpenModal}>
              <span className="text-sm font-medium text-gray-200 group-hover:text-white">{prog}</span>
              <span className="text-gray-600 group-hover:text-[#E31E24] text-xs transition-colors">➔</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}