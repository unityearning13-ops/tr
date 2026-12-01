import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onApplyClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onApplyClick }) => {
  const officialWebsite = 'https://www.unityearning.com/';

  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          
          <div className="md:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <img
                src="/assets/aistudio/FB_IMG_1794220694511_d10738d6.jpg"
                alt="Unity Earning E-Learning Platform Logo"
                className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0"
              />
              <div className="leading-none">
                <span className="text-base font-bold tracking-tight text-white block">
                  Unity Earning
                </span>
                <span className="text-[11px] font-medium text-slate-400 mt-0.5 block">
                  E-Learning Platform
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-400 max-w-md leading-relaxed font-bengali">
              ইউনিটি আর্নিং ই-লার্নিং প্ল্যাটফর্মের অফিসিয়াল সাব-এডমিন রেজিস্ট্রেশন ও টিম ট্রেইনার নির্দেশিকা পোর্টাল।
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 font-bengali">
              নেভিগেশন
            </h4>
            <ul className="space-y-2 text-sm text-slate-300 font-bengali">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('hero')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  হোম
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('guide-video')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  নির্দেশিকা ভিডিও
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('rules')}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  শর্তাবলী
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-semibold text-slate-400 font-bengali">
              অফিসিয়াল লিংক
            </h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>
                <a
                  href={officialWebsite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5"
                >
                  <span>UnityEarning.com</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onApplyClick}
                  className="hover:text-white transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <span>Sub-Admin Registration</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                </button>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-bengali">
          <p>© {new Date().getFullYear()} Unity Earning E-Learning Platform. সর্বস্বত্ব সংরক্ষিত।</p>
        </div>

      </div>
    </footer>
  );
};
