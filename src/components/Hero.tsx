import React from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onRulesClick: () => void;
  onApplyClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRulesClick, onApplyClick }) => {
  return (
    <section id="hero" className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20">
        
        {/* Hero Statement & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto space-y-5"
        >
          <h1 className="text-[clamp(2rem,4vw,3.35rem)] font-bold tracking-tight text-slate-950 leading-[1.18] font-bengali">
            ইউনিটি আর্নিং ই-লার্নিং প্ল্যাটফর্ম{' '}
            <span className="text-blue-800">সাব-এডমিন রেজিস্ট্রেশন</span>
          </h1>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onApplyClick}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 text-sm sm:text-[15px] font-semibold text-white bg-blue-800 rounded-lg hover:bg-blue-900 active:scale-[0.99] transition-all duration-150 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Sub-Admin Registration</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onRulesClick}
              className="w-full sm:w-auto min-h-[44px] px-6 py-3 text-sm sm:text-[15px] font-semibold text-slate-800 bg-white border border-slate-300 rounded-lg hover:bg-slate-50 hover:border-slate-400 active:scale-[0.99] transition-all duration-150 flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer font-bengali"
            >
              <BookOpen className="w-4 h-4 text-slate-600" />
              <span>নিয়মাবলী পর্যালোচনা করুন</span>
            </button>
          </div>
        </motion.div>

        {/* Clean Embedded YouTube Video directly below registration with no text above */}
        <motion.div
          id="guide-video"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 sm:mt-12 max-w-3xl mx-auto"
        >
          <div className="rounded-xl border border-slate-200 bg-slate-950 overflow-hidden shadow-sm">
            <div className="relative aspect-video w-full">
              <iframe
                src="https://www.youtube.com/embed/eXVo50dtI9c?rel=0"
                title="Unity Earning E-Learning Platform Sub-Admin Registration Video"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
};
