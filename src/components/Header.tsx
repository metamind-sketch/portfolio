import React, { useState } from 'react';
import { Play, ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookMeeting: () => void;
  onNavigate: (sectionId: string) => void;
  onSwitchView?: (view: 'agency' | 'designer') => void;
}

export const MetaMindsLogo: React.FC<{ lightBg?: boolean }> = ({ lightBg = true }) => (
  <div className="flex items-center gap-2">
    <div className="flex flex-col text-left">
      <span className="font-display font-black text-xl tracking-tight leading-none">
        <span className="text-[#0066CC]">Meta</span>
        <span className="text-[#66CC00]">Minds</span>
      </span>
    </div>
  </div>
);

// Keep ClipzyLogo for backwards compatibility of exports if needed
export const ClipzyLogo = MetaMindsLogo;

export const Header: React.FC<HeaderProps> = ({ onBookMeeting, onNavigate, onSwitchView }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);

  const handleLinkClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-4 z-50 px-4 md:px-8 max-w-7xl mx-auto w-full">
      <div className="bg-white/95 backdrop-blur-md rounded-2xl md:rounded-full px-6 py-3.5 flex items-center justify-between border border-black/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
        {/* Brand Logo */}
        <button 
          onClick={() => handleLinkClick('hero')} 
          className="hover:opacity-90 transition-opacity cursor-pointer focus:outline-none"
        >
          <MetaMindsLogo lightBg={true} />
        </button>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          <button 
            onClick={() => handleLinkClick('hero')} 
            className="hover:text-[#0066CC] transition-colors cursor-pointer"
          >
            Home
          </button>
          <button 
            onClick={() => handleLinkClick('about')} 
            className="hover:text-[#0066CC] transition-colors cursor-pointer"
          >
            About
          </button>
          <button 
            onClick={() => handleLinkClick('work')} 
            className="hover:text-[#0066CC] transition-colors cursor-pointer"
          >
            Projects
          </button>
        </nav>

        {/* CTA Button */}
        <div className="hidden md:block">
          <button
            onClick={onBookMeeting}
            className="relative overflow-hidden group bg-charcoal hover:bg-[#0066CC] text-white font-medium text-sm px-6 py-2.5 rounded-full transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md active:scale-98"
          >
            <span>Get Started</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-charcoal hover:text-[#0066CC] transition-colors p-1"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 bg-white/95 backdrop-blur-md border border-black/5 rounded-2xl shadow-xl p-5 flex flex-col gap-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={() => handleLinkClick('hero')}
            className="text-left font-medium text-neutral-700 hover:text-[#0066CC] py-1 border-b border-neutral-100"
          >
            Home
          </button>
          <button
            onClick={() => handleLinkClick('about')}
            className="text-left font-medium text-neutral-700 hover:text-[#0066CC] py-1 border-b border-neutral-100"
          >
            About
          </button>
          <button
            onClick={() => handleLinkClick('work')}
            className="text-left font-medium text-neutral-700 hover:text-[#0066CC] py-1"
          >
            Projects
          </button>
          <button
            onClick={() => {
              onBookMeeting();
              setMobileMenuOpen(false);
            }}
            className="w-full bg-[#0066CC] text-white py-3 rounded-xl font-medium flex items-center justify-center gap-1.5 mt-2 active:scale-95 transition-transform"
          >
            Get Started <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>
      )}
    </header>
  );
};
