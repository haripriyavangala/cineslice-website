import React from 'react';

// Import images directly from src/assets
import googleCloudImg from '../assets/google-cloud.jpeg';
import startupConnectImg from '../assets/startup-capital-connect.jpeg';

export default function Achievements() {
  return (
    <section id="achievements" className="bg-white py-20 px-4 sm:px-6 lg:px-8 text-slate-900">
      <div className="max-w-6xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-4">
            Our Key <span className="text-[#E31E24]">Achievements</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base font-medium">
            Moments that reflect our journey through technology, innovation and entrepreneurship.
          </p>
        </div>

        <div className="space-y-10">

          {/* CARD 01: INDUSTRY EXPOSURE AT GOOGLE CLOUD */}
          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xl shadow-slate-100 grid grid-cols-1 md:grid-cols-12 items-center transition-all duration-300 hover:border-slate-300">
            {/* Left Image */}
            <div className="md:col-span-6 h-64 md:h-full min-h-[320px] relative overflow-hidden bg-slate-100">
              <img 
                src={googleCloudImg} 
                alt="Industry Exposure at Google Cloud" 
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Right Information */}
            <div className="md:col-span-6 p-8 sm:p-10 space-y-5">
              <div className="inline-block px-3 py-1 bg-red-50 text-[#E31E24] text-xs font-black rounded-lg">
                01
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Industry Exposure at Google Cloud
              </h3>

              <div className="w-10 h-1 bg-[#E31E24] rounded-full" />

              <p className="text-slate-600 text-sm leading-relaxed">
                A milestone reflecting Cineslice's exposure to global technology environments and the evolving cloud ecosystem. This experience represents the company's commitment to staying connected with industry innovation, emerging technologies, and real-world practices.
              </p>

              {/* Tag & Meta Line */}
              <div className="pt-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] shrink-0">
                  🌐
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    INDUSTRY EXPOSURE
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Technology • Cloud • Innovation
                  </p>
                </div>
              </div>
            </div>
          </div>


          {/* CARD 02: STARTUP CAPITAL CONNECT 2025 */}
          <div className="bg-white border border-slate-200/80 rounded-3xl overflow-hidden shadow-xl shadow-slate-100 grid grid-cols-1 md:grid-cols-12 items-center transition-all duration-300 hover:border-slate-300">
            
            {/* Left Information */}
            <div className="md:col-span-6 p-8 sm:p-10 space-y-5 order-2 md:order-1">
              <div className="inline-block px-3 py-1 bg-red-50 text-[#E31E24] text-xs font-black rounded-lg">
                02
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight leading-snug">
                Representing Cineslice at Startup Capital Connect 2025
              </h3>

              <div className="w-10 h-1 bg-[#E31E24] rounded-full" />

              <p className="text-slate-600 text-sm leading-relaxed">
                Cineslice Founder Subramanyam Chowdary represented the company at Startup Capital Connect 2025, engaging with the startup and innovation ecosystem. The platform provided an opportunity to present ideas, connect with entrepreneurs and industry professionals, and strengthen Cineslice's entrepreneurial journey.
              </p>

              {/* Tag & Meta Line */}
              <div className="pt-2 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-red-50 border border-red-100 flex items-center justify-center text-[#E31E24] shrink-0">
                  👥
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                    ENTREPRENEURSHIP
                  </h4>
                  <p className="text-xs text-slate-500 font-medium">
                    Connect • Collaborate • Grow
                  </p>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="md:col-span-6 h-64 md:h-full min-h-[320px] relative overflow-hidden bg-slate-100 order-1 md:order-2">
              <img 
                src={startupConnectImg} 
                alt="Startup Capital Connect 2025" 
                className="w-full h-full object-cover object-center"
              />
            </div>

          </div>


          {/* CARD 03: YOUNG ENTREPRENEURIAL LEADERSHIP */}
          <div className="bg-[#0b1329] text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-slate-800">
            <div className="absolute inset-0 bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px] opacity-5 pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-block px-3 py-1 bg-white/10 border border-white/15 text-white text-xs font-black rounded-lg">
                  03
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                  Young Entrepreneurial Leadership
                </h3>

                <div className="w-10 h-1 bg-[#E31E24] rounded-full" />

                <p className="text-slate-300 text-sm leading-relaxed max-w-xl">
                  Founded at a young age with an ambitious vision, Cineslice continues to grow under the leadership of Subramanyam Chowdary. His journey reflects a strong focus on technology, education, entrepreneurship, and creating practical opportunities for learners to develop industry-relevant skills.
                </p>

                {/* Tag & Meta Line */}
                <div className="pt-2 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center text-white shrink-0">
                    🚩
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                      LEADERSHIP & VISION
                    </h4>
                    <p className="text-xs text-slate-400 font-medium">
                      Learn • Innovate • Create Impact
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Side Highlight Quote Box */}
              <div className="lg:col-span-5 flex flex-col justify-center items-center lg:items-end text-center lg:text-right border-t lg:border-t-0 lg:border-l border-slate-800 pt-6 lg:pt-0 lg:pl-8">
                
                <div className="w-16 h-16 text-[#E31E24] mb-4 opacity-90">
                  <svg fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 21l8-14 4 7 6-10M3 21h18" />
                  </svg>
                </div>

                <blockquote className="text-lg sm:text-xl font-extrabold text-[#E31E24] text-2xl font-serif leading-snug">
                  “Building skills. Creating opportunities. Shaping the future.”
                </blockquote>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}