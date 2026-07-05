import React from 'react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0B1320] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            🤝 About <span className="text-[#E31E24]">Cineslice</span>
          </h2>
          <div className="h-1 w-20 bg-[#E31E24] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="bg-[#161F30]/40 border border-gray-800 p-8 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Who We Are</h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              Cineslice operates at the intersection of professional learning, next-generation engineering, and digital art fields. We break down standard regional geographical restrictions by supplying technical architectures directly to tier-2 and tier-3 communities.
            </p>
          </div>
          <div className="bg-[#161F30]/40 border border-gray-800 p-8 rounded-xl flex flex-col justify-center">
            <h3 className="text-xl font-bold text-white mb-2">Our Vision</h3>
            <p className="text-gray-300 italic text-sm leading-relaxed">
              "To emerge as an elite comprehensive technical incubation network across India, accelerating self-reliant employment through accessible professional digital development frameworks."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}