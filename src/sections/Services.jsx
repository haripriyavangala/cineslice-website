import React from 'react';

export default function Services() {
  const servicesList = [
    { title: "Software Development", desc: "Custom web applications, mobile apps, and robust cloud platforms tailored to scale business operations seamlessly." },
    { title: "Creative Studio", desc: "High-end post-production, multi-layered visual effects (VFX), video editing, motion design, and digital content creation." },
    { title: "Digital Transformation", desc: "Helping brick-and-mortar traditional industries modernize architectures with automated CRM architectures and cloud pipelines." }
  ];

  return (
    <section id="services" className="py-24 bg-[#0F172A] border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            💼 Tech & Studio <span className="text-[#E31E24]">Services</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">Enterprise technology configurations and media production delivery structures built for modern brands.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {servicesList.map((service, idx) => (
            <div key={idx} className="bg-[#161F30]/60 border border-gray-800 p-8 rounded-xl hover:border-gray-700 transition-all">
              <div className="w-12 h-12 rounded-lg bg-red-950/50 border border-[#E31E24]/30 flex items-center justify-center text-[#E31E24] font-bold text-lg mb-6">
                0{idx + 1}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}