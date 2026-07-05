import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#0B1320] border-t border-gray-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Column 1: Info */}
          <div className="space-y-4">
            <img src="/src/assets/logo.png" alt="CineSlice Logo" className="h-8 w-auto object-contain" />
            <p className="text-gray-400 text-sm leading-relaxed">
              Empowering the next generation of digital architects, media professionals, and visual storytellers through elite, hybrid technical instruction.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="#courses" className="text-gray-400 hover:text-[#E31E24] transition-colors">All Courses</a></li>
              <li><a href="#services" className="text-gray-400 hover:text-[#E31E24] transition-colors">Our Production Ecosystem</a></li>
              <li><a href="#about" className="text-gray-400 hover:text-[#E31E24] transition-colors">Meet the Team</a></li>
              <li><a href="#achievements" className="text-gray-400 hover:text-[#E31E24] transition-colors">Student Portfolio Success</a></li>
            </ul>
          </div>

          {/* Column 3: Specialized Clusters */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Core Clusters</h4>
            <ul className="space-y-2.5 text-sm">
              <li className="text-gray-400">VFX & Post Production</li>
              <li className="text-gray-400">Full-Stack Cloud Development</li>
              <li className="text-gray-400">Cybersecurity Architecture</li>
              <li className="text-gray-400">UI/UX & Interactive Design</li>
            </ul>
          </div>

          {/* Column 4: Location Contact Context */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Contact Academy</h4>
            <ul className="space-y-2.5 text-sm text-gray-400">
              <li className="flex items-start space-x-2">
                <span className="text-gray-400 mt-0.5">📍</span>
                <span>Hyderabad, Telangana, India</span>
              </li>
              <li className="flex items-center space-x-2">
                <span>📧</span>
                <span>Cineslice1@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>© {new Date().getFullYear()} CineSlice Private Limited. All Rights Reserved.</p>
          <div className="flex space-x-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-gray-400 transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gray-400 transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}