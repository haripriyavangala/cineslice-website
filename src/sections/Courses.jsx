import React, { useState } from 'react';

export default function Courses({ activeCategory, setActiveCategory }) {
  // Navigation & detailed layout state structures
  const [activeSubCourse, setActiveSubCourse] = useState(null);
  
  // Modal State Variables
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Enrollment Form Values Hook State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    city: '',
    collegeCompany: '',
    qualification: '',
    preferredBatch: '15 July 2026',
    message: '',
    agreeUpdates: false
  });

  const categories = {
    design: {
      title: "Design",
      subtitle: "Our Design Courses",
      heroTitle: "Design. Create. Inspire.",
      heroDesc: "Master the art of visual communication and design thinking. Build stunning visuals, creative identities and user experiences that stand out.",
      emoji: "🎨",
      bgGlow: "from-pink-500/10 to-transparent",
      items: [
        {
          id: "graphic-design",
          name: "Graphic Design",
          level: "Beginner Level",
          duration: "4 Weeks Duration",
          emoji: "🎨",
          mode: "Live Online Classes",
          desc: "Master the art of visual communication and design thinking. Learn to create stunning graphics, brands, and visual content.",
          learn: ["Design Principles & Elements", "Typography & Color Theory", "Layout & Composition", "Branding Basics", "Poster & Banner Design", "Social Media Creatives", "Logo Design", "Real-world Design Projects"],
          tools: [{ name: "Canva", emoji: "🎨" }, { name: "Photoshop", emoji: "Ps" }, { name: "Illustrator", emoji: "Ai" }, { name: "Figma", emoji: "❖" }],
          projects: ["Logo Design", "Brand Identity Kit", "Instagram Post Design", "Poster Design", "Business Card Design", "Packaging Design", "Portfolio Project", "Landing Page Design"],
          careers: ["Graphic Designer", "Brand Designer", "Social Media Designer", "UI Designer", "Creative Executive", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "branding",
          name: "Branding",
          level: "Beginner Level",
          duration: "5 Weeks Duration",
          emoji: "🏷️",
          mode: "Live Online Classes",
          desc: "Learn to build strong brand identities that connect with audiences, communicate values, and build trust.",
          learn: ["Branding Fundamentals", "Brand Strategy", "Brand Identity Design", "Logo & Symbol Design", "Typography for Brands", "Color Psychology", "Brand Guidelines", "Real-world Branding Projects"],
          tools: [{ name: "Canva", emoji: "🎨" }, { name: "Photoshop", emoji: "Ps" }, { name: "Illustrator", emoji: "Ai" }, { name: "Figma", emoji: "❖" }],
          projects: ["Brand Style Guide", "Corporate Identity", "Stationery Kit", "Brand Deck Presentation"],
          careers: ["Brand Designer", "Logo Designer", "Identity Designer", "Creative Director", "Marketing Designer", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "ui-ux-design",
          name: "UI/UX Design",
          level: "Intermediate Level",
          duration: "6 Weeks Duration",
          emoji: "📱",
          mode: "Live Online Classes",
          desc: "Design beautiful, user-friendly mobile and web interfaces and create great user experiences through prototyping.",
          learn: ["User Research & Analysis", "Wireframing & Prototyping", "UI Design Principles", "UX Design Principles", "Interaction Design", "Design Thinking Process", "Usability Testing", "Real-world UX/UI Projects"],
          tools: [{ name: "Figma", emoji: "❖" }, { name: "Adobe XD", emoji: "Xd" }, { name: "Photoshop", emoji: "Ps" }, { name: "Illustrator", emoji: "Ai" }],
          projects: ["Mobile App UI", "Web Dashboard Design", "E-commerce Interface", "Landing Page UI"],
          careers: ["UI Designer", "UX Designer", "Product Designer", "Interaction Designer", "UX Researcher", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "canva-masterclass",
          name: "Canva Masterclass",
          level: "Beginner Level",
          duration: "3 Weeks Duration",
          emoji: "✨",
          mode: "Live Online Classes",
          desc: "Design anything with Canva like a pro. From social media posts and animations to high-converting presentations.",
          learn: ["Canva Basics", "Social Media Graphics", "Presentation Design", "Poster & Flyer Design", "Brand Kit in Canva", "Templates & Elements", "Video & Animation", "Real-world Graphic Projects"],
          tools: [{ name: "Canva", emoji: "🎨" }],
          projects: ["Instagram Grid", "YouTube Thumbnail", "Presentation Presentation", "E-book Layout"],
          careers: ["Social Media Manager", "Content Creator", "Canva Designer", "Virtual Assistant", "Visual Marketer", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "photoshop-essentials",
          name: "Photoshop Essentials",
          level: "Intermediate Level",
          duration: "6 Weeks Duration",
          emoji: "🎨",
          mode: "Live Online Classes",
          desc: "Master photo editing, retouching, multi-layer asset manipulation, and creative composition pipelines.",
          learn: ["Photoshop Basics", "Photo Editing & Retouching", "Layers & Masks", "Color Correction", "Manipulation Techniques", "Text & Typography", "Composite Design", "Real-world Photoshop Projects"],
          tools: [{ name: "Photoshop", emoji: "Ps" }],
          projects: ["Photo Manipulation", "Movie Poster", "Digital Art Assets", "Product Mockup"],
          careers: ["Photo Editor", "Graphic Designer", "Creative Designer", "Digital Artist", "Retoucher", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "illustrator-essentials",
          name: "Illustrator Essentials",
          level: "Intermediate Level",
          duration: "6 Weeks Duration",
          emoji: "📐",
          mode: "Live Online Classes",
          desc: "Create clean vector graphics, logos, beautiful illustrations, and professional print/digital designs.",
          learn: ["Illustrator Basics", "Shapes & Paths", "Logo Design Techniques", "Typography in Illustrator", "Vector Illustration", "Color & Gradients", "Icon Design", "Real-world Illustrator Projects"],
          tools: [{ name: "Illustrator", emoji: "Ai" }],
          projects: ["Vector Illustration", "Custom Typography", "Business Logo Set", "Infographic Design"],
          careers: ["Vector Illustrator", "Illustrator Artist", "Logo Designer", "Brand Designer", "Print Production", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        },
        {
          id: "figma-for-designers",
          name: "Figma for Designers",
          level: "Intermediate Level",
          duration: "4 Weeks Duration",
          emoji: "❖",
          mode: "Live Online Classes",
          desc: "Design, prototype, and collaborate on modern web and mobile application UI frameworks inside Figma.",
          learn: ["Figma Basics", "Auto Layout", "Components & Variants", "Prototyping", "Dashboard Design", "Collaboration", "Real-world Figma Projects", "Design Systems"],
          tools: [{ name: "Figma", emoji: "❖" }],
          projects: ["Mobile App Design", "SaaS Dashboard UI", "Portfolio Site Setup", "Landing Page Component"],
          careers: ["UI Designer", "UX Designer", "Product Designer", "Web Designer", "Dashboard UI Architect", "Freelancer"],
          audience: ["Students", "Job Seekers", "Freelancers", "Entrepreneurs", "Beginners", "Professionals"],
          highlights: ["Live Interactive Classes", "Portfolio Development", "Practical Assignments", "Mentor Support", "Real Client Projects", "Placement Assistance", "Recorded Sessions", "Lifetime Community Access"]
        }
      ]
    },
    video: { title: "Video Production", heroDesc: "Dive into world-class post-production loops.", items: [] },
    webdev: { title: "Web Development", heroDesc: "Engineered for creators wanting to ship scalable applications.", items: [] },
    ai: { title: "AI & Productivity", heroDesc: "Leverage generative machine modeling interfaces.", items: [] },
    marketing: { title: "Digital Marketing", heroDesc: "Deconstruct system algorithms to generate organic velocity.", items: [] },
    startup: { title: "Startup & Freelancing", heroDesc: "Convert creative capability into corporate legal entities.", items: [] }
  };

  const categoryList = Object.entries(categories).map(([key, value]) => ({
    id: key,
    title: value.title,
    emoji: value.emoji || "🎓",
    desc: value.heroDesc.substring(0, 85) + "..."
  }));

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Formspree / Web3Forms Form Submission Simulation Handler (Can wire active actions endpoint directly here)
    try {
      // Future deployment payment gateway components inject location hook
      console.log("Captured Data Sheet Target Submissions (Cineslice1@gmail.com):", formData);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Form transmission failed", err);
    }
  };

  const closeAndResetModal = () => {
    setIsModalOpen(false);
    setIsSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      phone: '',
      city: '',
      collegeCompany: '',
      qualification: '',
      preferredBatch: '15 July 2026',
      message: '',
      agreeUpdates: false
    });
  };

  const returnToCoursesGrid = () => {
    setActiveSubCourse(null);
    setActiveCategory(null);
    setTimeout(() => {
      const el = document.getElementById('courses');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const returnToAcademySection = () => {
    setActiveSubCourse(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // ==========================================
  // VIEW 3: INDIVIDUAL SUB-COURSE DETAILED INFOSHEET PAGE
  // ==========================================
  if (activeCategory && activeSubCourse) {
    const currentAcademy = categories[activeCategory];
    const subData = currentAcademy.items.find(i => i.id === activeSubCourse);

    if (subData) {
      return (
        <section className="py-12 bg-[#0B1320] text-white min-h-screen pt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Extended Multi-tier Breadcrumbs Navigation Row */}
            <div className="mb-6 flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
              <button onClick={returnToCoursesGrid} className="hover:text-white transition-colors">Home</button>
              <span>➔</span>
              <button onClick={returnToCoursesGrid} className="hover:text-white transition-colors">Courses</button>
              <span>➔</span>
              <button onClick={returnToAcademySection} className="hover:text-[#E31E24] transition-colors">{currentAcademy.title}</button>
              <span>➔</span>
              <span className="text-[#E31E24]">{subData.name}</span>
            </div>

            {/* Quick Action Navigation Return Headers Bar Component Row */}
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400 mb-8 border-b border-gray-800/60 pb-4">
              <button onClick={returnToCoursesGrid} className="hover:text-white flex items-center gap-1">⬅ Back to all Courses</button>
              <span className="text-gray-700">|</span>
              <button onClick={returnToAcademySection} className="hover:text-white flex items-center gap-1">⬅ Back to all {currentAcademy.title} Courses</button>
              <span className="text-gray-700">|</span>
              <button onClick={returnToCoursesGrid} className="hover:text-white flex items-center gap-1">⬅ Back to Home</button>
            </div>

            {/* Dual Content Master Sheet Column Wrapper Grid Body */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              
              {/* LEFT MASTER SHEET FRAME */}
              <div className="lg:col-span-2 space-y-10">
                
                {/* Header Information Card Banner Sheet */}
                <div className="bg-[#111926]/40 border border-gray-800/80 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
                  <span className="inline-block bg-[#E31E24]/10 text-[#E31E24] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md border border-[#E31E24]/20 mb-4">
                    • {activeCategory}
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-black text-white mb-4 tracking-tight leading-none">
                    {subData.name}
                  </h1>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {subData.desc}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-gray-400">
                    <span className="flex items-center gap-1.5 bg-[#161F30] px-3 py-1.5 rounded-lg border border-gray-800">👤 {subData.level}</span>
                    <span className="flex items-center gap-1.5 bg-[#161F30] px-3 py-1.5 rounded-lg border border-gray-800">🕒 {subData.duration}</span>
                    <span className="flex items-center gap-1.5 bg-[#161F30] px-3 py-1.5 rounded-lg border border-gray-800">💻 {subData.mode}</span>
                    <span className="flex items-center gap-1.5 bg-[#161F30] px-3 py-1.5 rounded-lg border border-gray-800">📜 Certificate Included</span>
                  </div>
                </div>

                {/* Section Block Matrix: What You'll Learn Elements */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4 flex items-center gap-2">
                    <span className="text-[#E31E24]">✓</span> What you'll learn
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {subData.learn.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-gray-300 bg-[#111926]/20 p-3 rounded-xl border border-gray-800/40">
                        <span className="text-[#E31E24] font-bold mt-0.5">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section Block Matrix: Tools Architecture Framework Row */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4">Tools you'll master</h3>
                  <div className="flex flex-wrap gap-3">
                    {subData.tools.map((tool, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-[#161F30] border border-gray-800 rounded-xl px-5 py-3 text-sm font-bold text-white shadow-inner">
                        <span className="text-[#E31E24] font-extrabold">{tool.emoji}</span>
                        <span>{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section Block Matrix: Projects Map Block Elements Grid */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4">Projects you'll build</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {subData.projects.map((proj, idx) => (
                      <div key={idx} className="bg-[#111926]/40 border border-gray-800/60 p-4 rounded-xl text-center flex flex-col items-center justify-center min-h-[90px]">
                        <span className="text-base mb-1">📁</span>
                        <span className="text-[11px] font-bold tracking-tight text-gray-300 leading-tight">{proj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section Block Matrix: Career Framework Allocation Columns Row */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4">Career opportunities</h3>
                  <div className="flex flex-wrap gap-2">
                    {subData.careers.map((career, idx) => (
                      <span key={idx} className="bg-[#111926]/60 border border-gray-800 text-gray-400 font-medium text-xs px-3 py-1.5 rounded-lg">
                        {career}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Section Block Matrix: Eligibility Audience Filter Blocks */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4">Who can join?</h3>
                  <div className="flex flex-wrap gap-2">
                    {subData.audience.map((aud, idx) => (
                      <span key={idx} className="bg-[#161F30] border border-gray-800 text-gray-300 text-xs font-semibold px-4 py-1.5 rounded-full">
                        {aud}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Section Block Matrix: Core Course Highlights Multi-columns Checklist Grid */}
                <div>
                  <h3 className="text-lg font-black tracking-tight text-white mb-4">Course highlights</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {subData.highlights.map((high, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] font-bold text-gray-400 bg-[#111926]/20 p-2.5 rounded-xl border border-gray-800/40">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24] block shrink-0" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* RIGHT MASTER COLUMN SIDEBAR BLOCK: TRANSACTION AND PRICING ANCHOR TICKET SHEET */}
              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="bg-[#111926]/70 border-2 border-gray-800 rounded-2xl p-6 shadow-2xl">
                  <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block mb-1">Course Fee</span>
                  
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-black text-white">₹2,999</span>
                    <span className="text-sm font-medium text-gray-500 line-through">₹4,999</span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md">
                      40% OFF
                    </span>
                  </div>

                  <ul className="space-y-2.5 text-xs text-gray-300 font-medium border-t border-gray-800/80 pt-4 mb-6">
                    <li className="flex items-center gap-2">✔ <span className="text-gray-400">Lifetime access to course content</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-gray-400">Hands-on projects</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-gray-400">Certificate of completion</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-gray-400">Mentor support</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-gray-400">Placement assistance</span></li>
                  </ul>

                  {/* ENROLL TRIGGER BUTTON */}
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full text-center py-3.5 bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-sm rounded-xl transition-all duration-300 shadow-lg shadow-[#E31E24]/10 tracking-wide uppercase mb-3"
                  >
                    Enroll Now ➔
                  </button>
                  
                  {/* SUPPORT ASSISTANCE AND HELP CHANNELS */}
                  <p className="text-[10px] text-center text-gray-500 font-medium">
                    Have questions? <a href="tel:9392916626" className="text-[#E31E24] underline">Contact us</a>
                  </p>

                  <div className="mt-6 border-t border-gray-800/80 pt-4 space-y-3 text-xs">
                    <div className="flex justify-between items-center"><span className="text-gray-500 font-medium">Duration</span><span className="text-gray-300 font-bold">4 Weeks</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500 font-medium">Language</span><span className="text-gray-300 font-bold">English + Telugu</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500 font-medium">Certificate</span><span className="text-gray-300 font-bold">Included</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500 font-medium">Next Batch</span><span className="text-gray-300 font-bold text-[#E31E24]">15 July 2026</span></div>
                    <div className="flex justify-between items-center"><span className="text-gray-500 font-medium">Seats Left</span><span className="text-emerald-400 font-black">18 Seats</span></div>
                  </div>
                </div>

                {/* CLEAN SINGLE WHATSAPP ACTION COMPONENT HUB PANEL */}
                <div className="bg-[#111926]/30 border border-gray-800/60 rounded-xl p-4 space-y-2 text-xs">
                  <h4 className="font-bold text-white mb-1">Need Help?</h4>
                  <p className="text-gray-500 text-[11px] leading-tight mb-3">Talk to our professional creative course advisors right now.</p>
                  <a 
                    href="https://wa.me/9392916626" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-full block py-2.5 bg-emerald-600/10 hover:bg-emerald-600 text-emerald-400 hover:text-white border border-emerald-500/20 hover:border-transparent text-center font-bold rounded-lg transition-all duration-200"
                  >
                    WhatsApp Support Channel
                  </a>
                </div>
              </div>

            </div>

          </div>

          {/* ==========================================
              POPUP OVERLAY MODAL FORM HOOK COMPONENT
             ========================================== */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-5xl overflow-y-auto">
              <div className="bg-[#0F172A] border border-gray-800 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
                
                {/* Close Button Anchor Icon */}
                <button 
                  onClick={closeAndResetModal} 
                  className="absolute top-4 right-4 text-gray-500 hover:text-white text-lg transition-colors font-bold"
                >
                  ✕
                </button>

                {!isSubmitted ? (
                  // LAYER A: REGISTRATION ENTRY FIELD LAYOUT SHEET
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-white mb-1">Enroll in {subData.name}</h2>
                    <p className="text-gray-500 text-xs mb-6">Please submit your info framework to activate student records processing.</p>
                    <hr className="border-gray-800 my-4" />

                    <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-gray-400 mb-1">Full Name *</label>
                        <input type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="John Doe" />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">Email *</label>
                          <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="name@domain.com" />
                        </div>
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">Phone Number *</label>
                          <input type="tel" name="phone" required value={formData.phone} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="9392916626" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">City *</label>
                          <input type="text" name="city" required value={formData.city} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="Hyderabad" />
                        </div>
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">College / Company</label>
                          <input type="text" name="collegeCompany" value={formData.collegeCompany} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="Institution name" />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">Highest Qualification</label>
                          <input type="text" name="qualification" value={formData.qualification} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors" placeholder="B.Tech / Degree / MBA" />
                        </div>
                        <div>
                          <label className="block font-bold text-gray-400 mb-1">Preferred Batch</label>
                          <select name="preferredBatch" value={formData.preferredBatch} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors">
                            <option value="15 July 2026">15 July 2026 (Live Regular)</option>
                            <option value="August Batch">Upcoming August Batch</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block font-bold text-gray-400 mb-1">Message (Optional)</label>
                        <textarea name="message" rows="2" value={formData.message} onChange={handleInputChange} className="w-full bg-[#161F30] border border-gray-800 focus:border-[#E31E24] rounded-lg p-3 text-white outline-none transition-colors resize-none" placeholder="Any specific learning goals?" />
                      </div>

                      <div className="flex items-center gap-2 pt-2">
                        <input type="checkbox" id="agreeUpdates" name="agreeUpdates" checked={formData.agreeUpdates} onChange={handleInputChange} className="accent-[#E31E24] w-4 h-4 cursor-pointer" />
                        <label htmlFor="agreeUpdates" className="text-gray-400 font-medium select-none cursor-pointer">I agree to receive course updates and training alerts</label>
                      </div>

                      {/* PAYMENT ROUTING FRAMEWORK HOOK ATTACH POINT IN FUTURE */}
                      <button type="submit" className="w-full text-center py-3.5 bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-200 mt-4">
                        Proceed to Registration ➔
                      </button>
                    </form>
                  </div>
                ) : (
                  // LAYER B: SCREEN SHEET - THANK YOU RESPONSIVE CONFIRMATION LAYOUT
                  <div className="text-center py-8 space-y-6">
                    <div className="text-5xl">🎉</div>
                    <h2 className="text-2xl font-black text-white tracking-tight">Thank You!</h2>
                    <p className="text-gray-400 text-sm max-w-xs mx-auto leading-relaxed">
                      Your registration framework record has been safely logged. Our professional advisor will contact you within 24 hours.
                    </p>
                    
                    <div className="flex flex-col gap-2 pt-4 max-w-xs mx-auto">
                      <a 
                        href={`https://wa.me/9392916626?text=Hi%20Cineslice,%20I%20just%20registered%20for%20the%20${encodeURIComponent(subData.name)}%20course.`}
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-200"
                      >
                        Chat on WhatsApp
                      </a>
                      <button 
                        onClick={() => {
                          closeAndResetModal();
                          returnToCoursesGrid();
                        }}
                        className="w-full py-3 bg-[#161F30] hover:bg-[#1f2b42] text-gray-300 font-bold text-xs uppercase tracking-wider rounded-xl border border-gray-800 transition-all duration-200"
                      >
                        Back to Courses
                      </button>
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}

        </section>
      );
    }
  }

  // ==========================================
  // VIEW 2: ISOLATED SUB-ACADEMY LIST VIEW PAGE
  // ==========================================
  if (activeCategory && categories[activeCategory]) {
    const current = categories[activeCategory];
    return (
      <section className="py-12 bg-[#0B1320] text-white min-h-screen pt-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="mb-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            <button onClick={returnToCoursesGrid} className="hover:text-white transition-colors">Home</button>
            <span>➔</span>
            <span className="text-[#E31E24]">{current.title} Academy</span>
          </div>

          <div className={`bg-gradient-to-br ${current.bgGlow} border border-gray-800/80 rounded-3xl p-8 md:p-14 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-20 shadow-2xl`}>
            <div className="max-w-2xl">
              <span className="inline-block bg-[#161F30] text-gray-300 font-bold text-xs px-4 py-1.5 rounded-full border border-gray-800 tracking-wide mb-4">
                {current.emoji} Academy Block
              </span>
              <h1 className="text-4xl md:text-6xl font-black mb-4 tracking-tight text-white leading-none">
                {current.heroTitle}
              </h1>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed font-normal">
                {current.heroDesc}
              </p>
            </div>
          </div>

          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold text-white">
              Our <span className="text-[#E31E24]">{current.title}</span> Courses
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {current.items.map((sub, index) => (
              <div 
                key={index} 
                className="bg-[#111926]/40 border border-gray-800/60 rounded-2xl p-6 flex flex-col justify-between min-h-[260px] relative transition-all duration-300 hover:border-gray-200/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] group"
              >
                <div>
                  <div className="w-14 h-14 bg-[#161F30] border border-gray-800 rounded-xl flex items-center justify-center text-2xl mb-5 shadow-inner">
                    {sub.emoji}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2 leading-tight group-hover:text-[#E31E24] transition-colors">
                    {sub.name}
                  </h3>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-md">
                      • {sub.level.split(' ')[0]}
                    </span>
                    <span className="text-[10px] font-medium text-gray-500">
                      {sub.duration.split(' ')[0]} Wks
                    </span>
                  </div>

                  <button 
                    onClick={() => {
                      setActiveSubCourse(sub.id);
                      window.scrollTo({ top: 0, behavior: 'instant' });
                    }}
                    className="w-full text-center py-2 bg-[#161F30] hover:bg-[#E31E24] border border-gray-800 hover:border-transparent text-gray-300 hover:text-white text-xs font-bold rounded-xl transition-all duration-300"
                  >
                    View Details ➔
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button 
              onClick={returnToCoursesGrid}
              className="text-xs font-bold text-gray-500 hover:text-white border-b border-dashed border-gray-700 hover:border-white pb-1 transition-all duration-200"
            >
              ⬅ Back to all Courses
            </button>
          </div>

        </div>
      </section>
    );
  }

  // ==========================================
  // VIEW 1: LANDING CATALOG STATE BLOCK (DEFAULT HOME GRID)
  // ==========================================
  return (
    <section id="courses" className="py-24 bg-[#0B1320] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold flex items-center justify-center gap-3 tracking-tight mb-4">
            <span>🎓</span> Training & <span className="text-[#E31E24]">Courses</span>
          </h2>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto font-normal">
            Select an academy division block below to reveal nested professional syllabus tracks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {categoryList.map((course) => (
            <div 
              key={course.id} 
              onClick={() => {
                setActiveCategory(course.id);
                window.scrollTo({ top: 0, behavior: 'instant' });
              }}
              className="bg-[#111926]/60 border border-gray-800/60 rounded-xl p-6 flex items-start gap-4 relative group cursor-pointer transition-all duration-300 hover:bg-[#111926]/90 hover:border-gray-200/80 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            >
              <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl flex-shrink-0 border bg-white/5 border-white/10 shadow-md">
                {course.emoji}
              </div>

              <div className="flex-1 pr-6">
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-[#E31E24] transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-400 text-xs leading-relaxed font-normal">
                  {course.desc}
                </p>
              </div>

              <div className="absolute bottom-5 right-5 font-bold transition-transform duration-300 group-hover:translate-x-1 text-xs text-gray-500 group-hover:text-white">
                Explore ➔
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}