import React from 'react';

export default function Founder() {
  const canvaProfileLink = "https://uplifystudiovinayakjadhav.my.canva.site/copy-of-subramanyam-chowdary";
  
  // Directly references the file inside the public folder at runtime
  const founderImg = "/founder-subramanyam.jpeg"; 

  return (
    <section id="founder" className="py-24 bg-[#0F172A] border-t border-gray-800 relative">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#E31E24]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold text-white mb-4">
            Meet Our <span className="text-[#E31E24]">Founder</span>
          </h2>
          <div className="h-1 w-20 bg-[#E31E24] mx-auto rounded-full"></div>
        </div>

        <div className="bg-[#161F30]/50 border border-gray-800 rounded-2xl p-8 md:p-12 max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 backdrop-blur-sm">
          
          <div className="w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-[#E31E24] shadow-xl flex-shrink-0 bg-[#0B1320]">
            <img 
              src={founderImg} 
              alt="Founder - Subramanyam" 
              className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = "https://api.dicebear.com/7.x/initials/svg?seed=Subramanyam&backgroundColor=161f30,0b1320&textColor=e31e24";
              }}
            />
          </div>

          <div className="flex-1 text-center md:text-left">
            <h3 className="text-2xl font-bold text-white mb-1">Subramanyam</h3>
            <p className="text-[#E31E24] text-xs font-semibold tracking-wider uppercase mb-4">Founder & Vision Director, CineSlice</p>
            
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              Driven by the passion to uncover top-tier potential across local tier-2 and tier-3 ecosystems, Subramanyam established CineSlice to bridge industry gaps. By blending immersive design knowledge, modern development frameworks, and digital art strategies, he continues to open international technical avenues for modern creators all over India.
            </p>

            <a 
              href={canvaProfileLink}
              target="_blank" 
              rel="noopener noreferrer" 
              className="inline-flex items-center gap-2 bg-[#161F30] hover:bg-[#0B1320] border border-gray-700 hover:border-[#E31E24] text-white text-xs font-bold px-5 py-3 rounded-md transition-all duration-300 shadow-md group"
            >
              ✨ View Founder Portfolio
              <span className="group-hover:translate-x-1 transition-transform inline-block">➔</span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}