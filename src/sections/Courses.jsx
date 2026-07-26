import React, { useState } from 'react';

// Import illustrations from src/assets/portfolio/
import designImg from '../assets/design.png';
import videoImg from '../assets/Video-Production.png';
import webdevImg from '../assets/web-development.png';
import aiImg from '../assets/ai.png';
import marketingImg from '../assets/digital-marketing.png';
import startupImg from '../assets/startup.png';

export default function Courses({ activeCategory, setActiveCategory }) {
  const [activeSubCourse, setActiveSubCourse] = useState(null);
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Enrollment Form State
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
      image: designImg,
      iconBg: "bg-gradient-to-br from-pink-500 to-[#E31E24]",
      badge: "Visual & UI",
      glowColor: "hover:border-[#E31E24] hover:shadow-red-500/20",
      items: [
        {
          id: "graphic-design",
          name: "Graphic Design Masterclass",
          level: "Beginner Level",
          duration: "4 Weeks Duration",
          emoji: "🎨",
          mode: "Live Online Classes",
          desc: "Master the art of visual communication and design thinking. Learn to create stunning graphics, brands, and visual content.",
          learn: ["Design Principles & Elements", "Typography & Color Theory", "Layout & Composition", "Branding Basics", "Poster & Banner Design", "Social Media Creatives", "Logo Design", "Real-world Design Projects"],
          tools: [{ name: "Canva", emoji: "🎨" }, { name: "Photoshop", emoji: "Ps" }, { name: "Illustrator", emoji: "Ai" }, { name: "Figma", emoji: "❖" }],
          projects: ["Logo Design", "Brand Identity Kit", "Instagram Post Design", "Poster Design"],
          careers: ["Graphic Designer", "Brand Designer", "Freelancer"],
          audience: ["Students", "Beginners", "Professionals"],
          highlights: ["Live Classes", "Portfolio Development", "Mentor Support", "Placement Assistance"]
        },
        {
          id: "ui-ux-design",
          name: "UI/UX Product Design",
          level: "Intermediate Level",
          duration: "6 Weeks Duration",
          emoji: "📱",
          mode: "Live Online Classes",
          desc: "Design beautiful, user-friendly mobile and web interfaces and create great user experiences through prototyping.",
          learn: ["User Research & Analysis", "Wireframing & Prototyping", "UI Design Principles", "UX Design Principles"],
          tools: [{ name: "Figma", emoji: "❖" }, { name: "Adobe XD", emoji: "Xd" }],
          projects: ["Mobile App UI", "Web Dashboard Design"],
          careers: ["UI Designer", "UX Designer", "Product Designer"],
          audience: ["Students", "Job Seekers", "Professionals"],
          highlights: ["Live Interactive Classes", "Practical Assignments", "Mentor Support"]
        }
      ]
    },
    video: {
      title: "Video Production",
      subtitle: "Our Video & Audio Courses",
      heroTitle: "Edit. Render. Captivate.",
      heroDesc: "Dive into world-class post-production loops. From cutting-edge social edits to high-fidelity audio design frameworks.",
      emoji: "🎬",
      image: videoImg,
      iconBg: "bg-gradient-to-br from-amber-500 to-orange-600",
      badge: "Media & Post",
      glowColor: "hover:border-orange-500 hover:shadow-orange-500/20",
      items: [
        {
          id: "video-editing",
          name: "Advanced Video Editing",
          level: "Beginner to Pro",
          duration: "5 Weeks Duration",
          emoji: "✂️",
          mode: "Live Online Classes",
          desc: "Learn high-end video storytelling, transitions, dynamic pacing, color grading, and professional timeline assembly.",
          learn: ["Timeline Orchestration", "Multi-cam Editing", "Color Grading Matrices", "Sound Design Dynamics"],
          tools: [{ name: "Premiere Pro", emoji: "Pr" }, { name: "DaVinci Resolve", emoji: "🎨" }],
          projects: ["Cinematic Short Film", "High-Retention Reel"],
          careers: ["Video Editor", "Content Creator", "YouTube Post Architect"],
          audience: ["Content Creators", "Vloggers", "Aspiring Filmmakers"],
          highlights: ["Project-based Training", "Footage Assets Provided", "1-on-1 Feedback Loops"]
        }
      ]
    },
    webdev: {
      title: "Web Development",
      subtitle: "Our Coding Tracks",
      heroTitle: "Code. Compile. Deploy.",
      heroDesc: "Engineered for creators wanting to ship scalable applications. Build responsive modern storefronts from raw logic blocks up to deployment.",
      emoji: "💻",
      image: webdevImg,
      iconBg: "bg-gradient-to-br from-cyan-500 to-blue-600",
      badge: "Full-Stack & Code",
      glowColor: "hover:border-blue-500 hover:shadow-blue-500/20",
      items: [
        {
          id: "fullstack-next",
          name: "Full-Stack Web Architect",
          level: "Intermediate Level",
          duration: "8 Weeks Duration",
          emoji: "⚡",
          mode: "Live Online Classes",
          desc: "Build highly responsive web platforms utilizing modern reactive interface loops and relational database mechanics.",
          learn: ["Component Architecture", "State Infrastructure", "API Route Provisioning", "Database Modeling"],
          tools: [{ name: "React / Next.js", emoji: "⚛️" }, { name: "Tailwind CSS", emoji: "🎨" }],
          projects: ["SaaS Product Portal", "E-Commerce System Storefront"],
          careers: ["Frontend Engineer", "Full-Stack Web Dev", "UI Technical Specialist"],
          audience: ["Computer Science Students", "Tech Transitioners"],
          highlights: ["Live Project Deployments", "Codebase Code Audits", "Interview Blueprint Preps"]
        }
      ]
    },
    ai: {
      title: "AI & Productivity",
      subtitle: "Our AI Accelerators",
      heroTitle: "Automate. Prompt. Scale.",
      heroDesc: "Leverage generative machine modeling interfaces to amplify human output pipelines. Build operational systems with modern API models.",
      emoji: "🤖",
      image: aiImg,
      iconBg: "bg-gradient-to-br from-emerald-500 to-teal-600",
      badge: "GenAI & Automation",
      glowColor: "hover:border-emerald-500 hover:shadow-emerald-500/20",
      items: [
        {
          id: "ai-workflows",
          name: "Generative AI Workflows",
          level: "All Skill Levels",
          duration: "3 Weeks Duration",
          emoji: "🧠",
          mode: "Live Online Classes",
          desc: "Integrate advanced generative models directly inside corporate business, marketing, and creative production workflows.",
          learn: ["Prompt Engineering Matrices", "Autonomous Automation Funnels", "Custom GPT Agents Pipeline"],
          tools: [{ name: "ChatGPT Plus", emoji: "🤖" }, { name: "Midjourney", emoji: "🖼️" }, { name: "Make.com", emoji: "⚡" }],
          projects: ["Automated Enterprise Funnel", "Content Asset Engine"],
          careers: ["AI Automation Consultant", "Operations Specialist"],
          audience: ["Business Owners", "Freelancers", "Marketing Executives"],
          highlights: ["Practical Workflows", "API Token Resource Access", "Automation Blueprint Swaps"]
        }
      ]
    },
    marketing: {
      title: "Digital Marketing",
      subtitle: "Our Growth Frameworks",
      heroTitle: "Reach. Engage. Convert.",
      heroDesc: "Deconstruct system algorithms to generate organic velocity across global platform layers. Master retention formulas and growth funnels.",
      emoji: "📈",
      image: marketingImg,
      iconBg: "bg-gradient-to-br from-purple-500 to-indigo-600",
      badge: "Growth & Ads",
      glowColor: "hover:border-purple-500 hover:shadow-purple-500/20",
      items: [
        {
          id: "growth-marketing",
          name: "Performance & Growth Marketing",
          level: "Beginner Friendly",
          duration: "4 Weeks Duration",
          emoji: "🎯",
          mode: "Live Online Classes",
          desc: "Master system advertising layers to convert traffic into qualified customers, leads, and high-retention transactions.",
          learn: ["Paid Ad Optimization Loops", "SEO Architecture", "Conversion Funnel Systems"],
          tools: [{ name: "Meta Ads Manager", emoji: "📱" }, { name: "Google Analytics", emoji: "📊" }],
          projects: ["Active Ad Campaign Strategy", "Landing Page Audit Matrix"],
          careers: ["Performance Marketer", "Growth Strategist"],
          audience: ["Entrepreneurs", "Marketing Specialists"],
          highlights: ["Real Ad Budgets Dissections", "Analytical Dashboard Frameworks"]
        }
      ]
    },
    startup: {
      title: "Startup & Freelancing",
      subtitle: "Our Venture Frameworks",
      heroTitle: "Monetize. Pitch. Scale.",
      heroDesc: "Convert creative capability into corporate legal entities. Master client discovery channels, value pricing engines, and high-ticket pipeline structures.",
      emoji: "🚀",
      image: startupImg,
      iconBg: "bg-gradient-to-br from-fuchsia-500 to-pink-600",
      badge: "Business & Scale",
      glowColor: "hover:border-pink-500 hover:shadow-pink-500/20",
      items: [
        {
          id: "freelance-agency",
          name: "Freelance Agency Accelerator",
          level: "All Skill Levels",
          duration: "4 Weeks Duration",
          emoji: "💼",
          mode: "Live Online Classes",
          desc: "Package your skills into premium structural tiers, hook high-paying accounts, and manage structural client relationships.",
          learn: ["Inbound Client Funnel Filters", "Value-Based Contracts Frameworks", "Cold Outreach Protocols"],
          tools: [{ name: "LinkedIn Premium", emoji: "👔" }, { name: "Notion Enterprise", emoji: "📓" }],
          projects: ["Premium Agency Brand Deck", "System Proposal Layout"],
          careers: ["Agency Founder", "High-Ticket Freelancer"],
          audience: ["Creators", "Designers", "Developers Looking to Scale"],
          highlights: ["Live Proposal Breakdowns", "Contract Agreements Library Access"]
        }
      ]
    }
  };

  const categoryList = Object.entries(categories).map(([key, value]) => ({
    id: key,
    title: value.title,
    emoji: value.emoji,
    iconBg: value.iconBg,
    badge: value.badge,
    glowColor: value.glowColor,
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
    try {
      console.log("Captured Submission (Target: Cineslice1@gmail.com):", formData);
      setIsSubmitted(true);
    } catch (err) {
      console.error("Form submission failed", err);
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
  // VIEW 3: SUB-COURSE DETAILED PAGE
  // ==========================================
  if (activeCategory && activeSubCourse) {
    const currentAcademy = categories[activeCategory];
    const subData = currentAcademy.items.find(i => i.id === activeSubCourse);
    if (subData) {
      return (
        <section className="py-12 bg-white text-slate-900 min-h-screen pt-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* TOP NAVIGATION BUTTONS */}
            <div className="mb-8 border-b border-slate-200 pb-6">
              <div className="flex flex-wrap items-center gap-4">
                {/* Back to Current Course Category */}
                <button
                  onClick={returnToAcademySection}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl
                             bg-[#1E293B] hover:bg-[#0F172A]
                             text-white font-semibold text-sm
                             transition-all duration-200 shadow-sm hover:shadow-md"
                >
                  <span>←</span>
                  <span>Back to {currentAcademy.title} Courses</span>
                </button>
                {/* Back to All Courses */}
                <button
                  onClick={returnToCoursesGrid}
                  className="inline-flex items-center gap-2.5 px-5 py-3 rounded-xl
                             bg-white hover:bg-slate-50
                             text-slate-700 hover:text-slate-900
                             font-semibold text-sm
                             border border-slate-200
                             transition-all duration-200 shadow-sm"
                >
                  <span>←</span>
                  <span>Back to All Courses</span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 space-y-10">
                <div className="bg-slate-50 border border-slate-300 rounded-2xl p-6 sm:p-8 relative overflow-hidden shadow-md">
                  <span className="inline-block bg-[#E31E24]/10 text-[#E31E24] text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-md border border-[#E31E24]/20 mb-4">
                    • {currentAcademy.title} Academy
                  </span>
                  <h1 className="text-3xl sm:text-5xl font-black text-slate-900 mb-4 tracking-tight leading-none">
                    {subData.name}
                  </h1>
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {subData.desc}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-slate-700">
                    <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">👤 {subData.level}</span>
                    <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">🕒 {subData.duration}</span>
                    <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">💻 {subData.mode}</span>
                    <span className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm">📜 Certificate Included</span>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-4 flex items-center gap-2">
                    <span className="text-[#E31E24]">✓</span> What you'll learn
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {subData.learn.map((item, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                        <span className="text-[#E31E24] font-bold mt-0.5">✓</span>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-4">Tools you'll master</h3>
                  <div className="flex flex-wrap gap-3">
                    {subData.tools.map((tool, idx) => (
                      <div key={idx} className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-5 py-3 text-sm font-bold text-slate-800 shadow-sm">
                        <span className="text-[#E31E24] font-extrabold">{tool.emoji}</span>
                        <span>{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-4">Projects you'll build</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {subData.projects.map((proj, idx) => (
                      <div key={idx} className="bg-slate-50 border border-slate-200 p-4 rounded-xl text-center flex flex-col items-center justify-center min-h-[90px]">
                        <span className="text-base mb-1">📁</span>
                        <span className="text-[11px] font-bold tracking-tight text-slate-700 leading-tight">{proj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-4">Career opportunities</h3>
                  <div className="flex flex-wrap gap-2">
                    {subData.careers.map((career, idx) => (
                      <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-700 font-medium text-xs px-3 py-1.5 rounded-lg">
                        {career}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-black tracking-tight text-slate-900 mb-4">Course highlights</h3>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {subData.highlights.map((high, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] font-bold text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#E31E24] block shrink-0" />
                        <span>{high}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-6 lg:sticky lg:top-28">
                <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xl">
                  <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Course Fee</span>
                  
                  <div className="flex items-baseline gap-3 mb-4">
                    <span className="text-3xl font-black text-slate-900">₹2,999</span>
                    <span className="text-sm font-medium text-slate-400 line-through">₹4,999</span>
                    <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-50 text-emerald-600 border border-emerald-200 px-2 py-0.5 rounded-md">
                      40% OFF
                    </span>
                  </div>
                  <ul className="space-y-2.5 text-xs text-slate-600 font-medium border-t border-slate-100 pt-4 mb-6">
                    <li className="flex items-center gap-2">✔ <span className="text-slate-700">Lifetime access to course content</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-slate-700">Hands-on projects</span></li>
                    <li className="flex items-center gap-2">✔ <span className="text-slate-700">Certificate of completion</span></li>
                  </ul>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="w-full text-center py-3.5 bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-sm rounded-xl transition-all duration-300 shadow-lg shadow-[#E31E24]/20 tracking-wide uppercase mb-3"
                  >
                    Enroll Now ➔
                  </button>
                  
                  <p className="text-[10px] text-center text-slate-500 font-medium">
                    Have questions? <a href="tel:9392916626" className="text-[#E31E24] underline">Contact us</a>
                  </p>
                  <div className="mt-6 border-t border-slate-100 pt-4 space-y-3 text-xs">
                    <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Duration</span><span className="text-slate-800 font-bold">4 Weeks</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Language</span><span className="text-slate-800 font-bold">English + Telugu</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Certificate</span><span className="text-slate-800 font-bold">Included</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Next Batch</span><span className="text-[#E31E24] font-bold">15 July 2026</span></div>
                    <div className="flex justify-between items-center"><span className="text-slate-500 font-medium">Seats Left</span><span className="text-emerald-600 font-black">18 Seats</span></div>
                  </div>
                </div>
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                  <h4 className="font-bold text-slate-900 mb-1">Need Help?</h4>
                  <p className="text-slate-500 text-[11px] leading-tight mb-3">Talk to our professional creative course advisors right now.</p>
                  <a 
                    href="https://wa.me/9392916626" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="w-full block py-2.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 hover:border-transparent text-center font-bold rounded-lg transition-all duration-200"
                  >
                    WhatsApp Support Channel
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* LIGHT MODAL POPUP */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 z-[999] overflow-y-auto">
              <div className="bg-white border border-slate-200 rounded-2xl max-w-lg w-full p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto shadow-2xl">
                
                <button onClick={closeAndResetModal} className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 text-lg font-bold">✕</button>
                {!isSubmitted ? (
                  <div>
                    <h2 className="text-xl sm:text-2xl font-black text-slate-900 mb-1">Enroll in {subData.name}</h2>
                    <p className="text-slate-500 text-xs mb-6">Please submit your info framework to activate student records processing.</p>
                    <hr className="border-slate-200 my-4" />
                    <form onSubmit={handleFormSubmit} className="space-y-4 text-xs">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
                        <input type="text" name="fullName" required value={formData.fullName} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="John Doe" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Email *</label>
                          <input type="email" name="email" required value={formData.email} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="name@domain.com" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Phone Number *</label>
                          <input type="text" name="phone" required value={formData.phone} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="9392916626" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">City *</label>
                          <input type="text" name="city" required value={formData.city} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="Hyderabad" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">College / Company</label>
                          <input type="text" name="collegeCompany" value={formData.collegeCompany} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="Institution/Company name" />
                        </div>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Highest Qualification</label>
                          <input type="text" name="qualification" value={formData.qualification} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none" placeholder="B.Tech / Degree / MBA" />
                        </div>
                        <div>
                          <label className="block font-bold text-slate-700 mb-1">Preferred Batch</label>
                          <select name="preferredBatch" value={formData.preferredBatch} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none">
                            <option value="15 July 2026">15 July 2026 (Live Regular)</option>
                            <option value="August Batch">Upcoming August Batch</option>
                          </select>
                        </div>
                      </div>
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">Message (Optional)</label>
                        <textarea name="message" rows="2" value={formData.message} onChange={handleInputChange} className="w-full bg-slate-50 border border-slate-200 focus:border-[#E31E24] rounded-lg p-3 text-slate-900 outline-none resize-none" placeholder="Any specific targets?" />
                      </div>
                      <div className="flex items-center gap-2 pt-2">
                        <input type="checkbox" id="agreeUpdates" name="agreeUpdates" checked={formData.agreeUpdates} onChange={handleInputChange} className="accent-[#E31E24] w-4 h-4 cursor-pointer" />
                        <label htmlFor="agreeUpdates" className="text-slate-600 font-medium cursor-pointer select-none">I agree to receive course updates and training alerts</label>
                      </div>
                      <button type="submit" className="w-full text-center py-3.5 bg-[#E31E24] hover:bg-[#b8151a] text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all duration-200 mt-4 shadow-md">
                        Proceed to Registration ➔
                      </button>
                    </form>
                  </div>
                ) : (
                  <div className="text-center py-8 space-y-6">
                    <div className="text-5xl">🎉</div>
                    <h2 className="text-2xl font-black text-slate-900 tracking-tight">Thank You!</h2>
                    <p className="text-slate-600 text-sm max-w-xs mx-auto leading-relaxed">
                      Your registration record has been received. Our professional advisor will contact you within 24 hours.
                    </p>
                    
                    <div className="flex flex-col gap-2 pt-4 max-w-xs mx-auto">
                      <a 
                        href={`https://wa.me/9392916626?text=Hi%20Cineslice,%20I%20just%20registered%20for%20the%20${encodeURIComponent(subData.name)}%20course.`}
                        target="_blank" 
                        rel="noreferrer"
                        className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs uppercase tracking-wider rounded-xl text-center block shadow-md"
                      >
                        Chat on WhatsApp
                      </a>
                      <button 
                        onClick={() => {
                          closeAndResetModal();
                          returnToCoursesGrid();
                        }}
                        className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs uppercase tracking-wider rounded-xl border border-slate-200 transition-all duration-200"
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
  // VIEW 2: SUB-ACADEMY LIST
  // ==========================================
  if (activeCategory && categories[activeCategory]) {
    const current = categories[activeCategory];
    return (
      <section className="bg-white min-h-screen pt-28 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* BACK BUTTON */}
          <div className="flex flex-wrap items-center gap-4 border-b border-slate-100 pb-6 mb-8">
            <button
              onClick={returnToCoursesGrid}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-slate-700 font-semibold text-sm border border-slate-200 hover:bg-slate-50 transition-all"
            >
              ← Back to All Courses
            </button>
          </div>

          {/* ACADEMY BANNER */}
          <div className="bg-slate-50/60 border border-slate-200 rounded-3xl p-8 md:p-12 mb-14 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              {/* LEFT SIDE - CONTENT */}
              <div className="md:col-span-8 text-center md:text-left">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider bg-red-50 text-[#E31E24] border border-red-100 mb-5">
                  <span>{current.emoji}</span>
                  {current.title} Academy
                </span>
                <h1 className="text-4xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
                  {current.heroTitle}
                </h1>
                <p className="text-slate-600 text-sm md:text-base leading-relaxed max-w-2xl">
                  {current.heroDesc}
                </p>
              </div>

              {/* RIGHT SIDE - ILLUSTRATION */}
              <div className="md:col-span-4 flex justify-center items-center">
                <img
                  src={current.image}
                  alt={`${current.title} illustration`}
                  className="w-full max-w-[280px] h-auto object-contain"
                />
              </div>
            </div>
          </div>

          {/* COURSES HEADING */}
          <div className="text-center mb-10">
            <h2 className="text-3xl md:text-4xl font-black text-slate-900">
              Our{" "}
              <span className="text-[#E31E24]">
                {current.title}
              </span>{" "}
              Courses
            </h2>
          </div>

          {/* SUB COURSES */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {current.items.map((sub, index) => (
              <div
                key={index}
                className="bg-slate-50 border border-slate-300 rounded-2xl p-6 flex flex-col justify-between min-h-[260px] relative transition-all duration-300 hover:border-[#E31E24] hover:shadow-xl group shadow-sm"
              >
                <div>
                  <div className="w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-2xl mb-5 shadow-sm">
                    {sub.emoji}
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-[#E31E24] transition-colors">
                    {sub.name}
                  </h3>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 px-2.5 py-0.5 rounded-md">
                      • {sub.level.split(" ")[0]}
                    </span>
                    <span className="text-[10px] font-medium text-slate-500">
                      {sub.duration}
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      setActiveSubCourse(sub.id);
                      window.scrollTo({
                        top: 0,
                        behavior: "instant",
                      });
                    }}
                    className="w-full text-center py-2 bg-white hover:bg-[#E31E24] border border-slate-200 hover:border-transparent text-slate-700 hover:text-white text-xs font-bold rounded-xl transition-all duration-300 shadow-sm"
                  >
                    View Details ➔
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  // ==========================================
  // VIEW 1: ENHANCED LANDING CATALOG GRID
  // ==========================================
  return (
    <section id="courses" className="py-24 bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold flex items-center justify-center gap-3 tracking-tight mb-4 text-slate-900">
            <span>🎓</span> Training & <span className="text-[#E31E24]">Courses</span>
          </h2>
          <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto font-normal">
            Build practical skills through structured courses and industry-focused training programs.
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
              className={`bg-slate-50 hover:bg-white border-2 border-slate-200 rounded-2xl p-6 flex flex-col justify-between relative group cursor-pointer transition-all duration-300 shadow-md shadow-slate-200/60 hover:-translate-y-1.5 hover:shadow-2xl ${course.glowColor}`}
            >
              <div>
                {/* Top Header: Badge + Gradient Icon */}
                <div className="flex items-center justify-between mb-5">
                  {/* Vibrant Gradient Icon Box */}
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl text-white shadow-md transition-transform duration-300 group-hover:scale-110 ${course.iconBg}`}>
                    {course.emoji}
                  </div>
                  {/* Category Pill Tag */}
                  <span className="text-[10px] font-extrabold tracking-wider uppercase text-slate-600 bg-white border border-slate-300 px-2.5 py-1 rounded-full shadow-xs">
                    {course.badge}
                  </span>
                </div>
                {/* Content */}
                <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-[#E31E24] transition-colors">
                  {course.title}
                </h3>
                <p className="text-slate-600 text-xs leading-relaxed font-normal mb-6">
                  {course.desc}
                </p>
              </div>
              {/* Bottom Action Link */}
              <div className="flex items-center justify-between border-t border-slate-200 pt-4">
                <span className="text-[11px] font-bold text-slate-400 group-hover:text-slate-700 transition-colors">
                  View Syllabus
                </span>
                <span className="text-xs font-extrabold text-slate-400 group-hover:text-[#E31E24] transition-all duration-300 group-hover:translate-x-1">
                  Explore ➔
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}