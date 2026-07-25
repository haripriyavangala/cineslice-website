import React from 'react';

export default function Contact() {
  const emailAddress = "Cineslice1@gmail.com";

  return (
    <section id="contact" className="bg-slate-50/60 py-20 px-4 sm:px-6 lg:px-8 text-slate-900 relative overflow-hidden">
      
      {/* SECTION HEADER */}
      <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
        <div className="flex items-center justify-center gap-2 text-[#E31E24] text-xs font-bold tracking-widest uppercase">
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
          </svg>
          Let's Connect
        </div>

        <h2 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight">
          Let's <span className="text-[#E31E24]">Connect</span>
        </h2>

        <p className="text-slate-600 text-sm sm:text-base font-medium max-w-xl mx-auto leading-relaxed pt-2">
          Have a question, business proposal, institutional collaboration, partnership opportunity, or training enquiry?
          <br className="hidden sm:inline" />
          <strong className="text-slate-900 block pt-1">We'd love to hear from you.</strong>
        </p>
      </div>

      {/* MAIN CONTAINER GRID */}
      <div className="max-w-5xl mx-auto bg-white rounded-3xl border border-slate-200/80 shadow-2xl shadow-slate-200/50 p-6 sm:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
        
        {/* LEFT CARD: GET IN TOUCH */}
        <div className="md:col-span-6 bg-slate-50/70 border border-slate-100 rounded-2xl p-6 sm:p-8 text-center space-y-6">
          
          {/* Envelope Badge */}
          <div className="w-12 h-12 rounded-2xl bg-red-100 border border-red-200 flex items-center justify-center text-[#E31E24] mx-auto">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>

          <div>
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">
              Get in Touch
            </h3>
            <p className="text-xs text-slate-500 font-medium pt-2">
              Whether you're reaching out about:
            </p>
          </div>

          {/* Category Tags */}
          <div className="text-xs font-semibold text-slate-600 space-y-1.5 leading-relaxed">
            <p>
              Courses & Training <span className="text-[#E31E24] mx-1">•</span> Business Proposals <span className="text-[#E31E24] mx-1">•</span> Institutional Collaborations
            </p>
            <p>
              Partnerships <span className="text-[#E31E24] mx-1">•</span> General Enquiries
            </p>
          </div>

          {/* Email Box */}
          <div className="bg-red-50/80 border border-red-100 rounded-xl py-3 px-4 flex items-center justify-center gap-2 text-slate-900 font-bold text-sm sm:text-base">
            <svg className="w-5 h-5 text-[#E31E24] shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <a href={`mailto:${emailAddress}`} className="hover:underline">
              {emailAddress}
            </a>
          </div>

          {/* CTA Mailto Button */}
          <div className="space-y-2">
            <a
              href={`mailto:${emailAddress}`}
              className="inline-flex items-center justify-center gap-2 w-full py-3.5 px-6 bg-[#E31E24] hover:bg-[#c2181d] text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all duration-200 shadow-lg shadow-[#E31E24]/25 hover:scale-[1.02]"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" />
              </svg>
              Send Us an Email
            </a>
            <p className="text-[11px] text-slate-400 font-medium">
              Click the button above to open your email application.
            </p>
          </div>

        </div>

        {/* RIGHT GRAPHIC ILLUSTRATION */}
        <div className="md:col-span-6 flex flex-col items-center justify-center relative p-4">
          
          <div className="w-full max-w-sm relative flex flex-col items-center">
            
            {/* SVG Paper Plane and Envelope Vector */}
            <svg className="w-full h-auto text-blue-500" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Background Glow */}
              <circle cx="200" cy="150" r="120" fill="#3B82F6" fillOpacity="0.05" />
              
              {/* Plant Pots */}
              <path d="M70 250 H120 L110 280 H80 Z" fill="#3B82F6" opacity="0.8" />
              <path d="M290 250 H340 L330 280 H300 Z" fill="#3B82F6" opacity="0.8" />
              <path d="M75 220 Q60 200 80 180 Q95 210 95 250" stroke="#10B981" strokeWidth="4" strokeLinecap="round" fill="none" />
              <path d="M310 220 Q290 190 320 170 Q335 200 325 250" stroke="#10B981" strokeWidth="4" strokeLinecap="round" fill="none" />

              {/* Envelope Body */}
              <rect x="100" y="120" width="200" height="130" rx="12" fill="#3B82F6" />
              
              {/* Letter Inside */}
              <rect x="120" y="80" width="160" height="100" rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="2" />
              <line x1="140" y1="105" x2="240" y2="105" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <line x1="140" y1="120" x2="220" y2="120" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              <line x1="140" y1="135" x2="200" y2="135" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />

              {/* Envelope Flap Fold */}
              <path d="M100 120 L200 185 L300 120" stroke="#60A5FA" strokeWidth="6" strokeLinejoin="round" fill="#60A5FA" fillOpacity="0.4" />

              {/* Dotted Trail */}
              <path d="M230 110 Q280 80 320 40" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" fill="none" />

              {/* Paper Airplane */}
              <g transform="translate(300,20) rotate(-10)">
                <path d="M0 25 L45 0 L25 45 L18 28 Z" fill="#60A5FA" />
                <path d="M45 0 L18 28 L40 32 Z" fill="#3B82F6" />
              </g>
            </svg>

          </div>

        </div>

      </div>

    </section>
  );
}