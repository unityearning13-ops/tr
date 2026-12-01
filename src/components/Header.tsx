import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  onApplyClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onNavigate, onApplyClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        
        {/* Zone 1: Brand Wordmark & Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('hero')}
          className="flex items-center gap-3 cursor-pointer shrink-0 text-left group focus-visible:outline-none"
        >
          <img
            src="/assets/aistudio/FB_IMG_1794220694511_d10738d6.jpg"
            alt="Unity Earning E-Learning Platform Logo"
            className="w-10 h-10 rounded-full object-cover border border-slate-200 shrink-0"
          />
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-slate-900 whitespace-nowrap">
              Unity Earning
            </span>
            <span className="text-[11px] font-semibold text-blue-800 whitespace-nowrap mt-0.5">
              E-Learning Platform
            </span>
          </span>
        </button>

        {/* Zone 2: Clean Text Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600 font-bengali">
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="hover:text-slate-950 hover:underline underline-offset-4 decoration-slate-300 transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            হোম
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('guide-video')}
            className="hover:text-slate-950 hover:underline underline-offset-4 decoration-slate-300 transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            নির্দেশিকা ভিডিও
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('rules')}
            className="hover:text-slate-950 hover:underline underline-offset-4 decoration-slate-300 transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            শর্তাবলী
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('agreement')}
            className="hover:text-slate-950 hover:underline underline-offset-4 decoration-slate-300 transition-colors py-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            সম্মতি
          </button>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="hidden md:flex items-center shrink-0">
          <button
            type="button"
            onClick={onApplyClick}
            className="px-4 py-2 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 active:scale-[0.99] transition-all duration-150 flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Sub-Admin Registration</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="flex md:hidden items-center">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'মেনু বন্ধ করুন' : 'মেনু খুলুন'}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 py-4 space-y-1 font-bengali">
          <button
            type="button"
            onClick={() => handleNavClick('hero')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            হোম
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('guide-video')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            নির্দেশিকা ভিডিও
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('rules')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            শর্তাবলী
          </button>
          <button
            type="button"
            onClick={() => handleNavClick('agreement')}
            className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
          >
            সম্মতি
          </button>
          <div className="pt-3 mt-2 border-t border-slate-200">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onApplyClick();
              }}
              className="w-full min-h-[44px] px-4 py-2.5 text-sm font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 flex items-center justify-center gap-1.5 font-sans"
            >
              <span>Sub-Admin Registration</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
