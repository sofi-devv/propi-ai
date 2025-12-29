
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 h-24 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="text-black" // Changed to black
          >
            <path
              d="M16 0L19.4526 12.5474L32 16L19.4526 19.4526L16 32L12.5474 19.4526L0 16L12.5474 12.5474L16 0Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-extrabold text-2xl tracking-tighter text-[#1A1A1A]">Propí</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-10">
          <a href="#" className="text-[#1A1A1A] font-medium text-sm hover:text-[#FF8D80] transition-colors">About us</a>
          <a href="#" className="text-[#1A1A1A] font-medium text-sm hover:text-[#FF8D80] transition-colors">Demo video</a>
          <a href="#" className="text-[#1A1A1A] font-medium text-sm hover:text-[#FF8D80] transition-colors">Blog</a>
          <button className="px-6 py-3 border border-black rounded-xl text-sm font-semibold hover:bg-black hover:text-white transition-all">
            Request a quote
          </button>
        </nav>

        {/* Mobile menu toggle */}
        <div className="md:hidden">
            <button className="p-2">
                <div className="w-6 h-0.5 bg-black mb-1.5"></div>
                <div className="w-6 h-0.5 bg-black mb-1.5"></div>
                <div className="w-6 h-0.5 bg-black"></div>
            </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
