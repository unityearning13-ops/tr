import React, { useState } from 'react';
import { vacancies } from '../data/vacancies';
import { Check, Info } from 'lucide-react';
import { motion } from 'framer-motion';

interface VacancySelectorProps {
  rulesAgreed: boolean;
  onToggleRulesAgreed: (agreed: boolean) => void;
}

type RuleCategory = 'all' | 'meeting' | 'performance' | 'policy';

export const VacancySelector: React.FC<VacancySelectorProps> = ({
  rulesAgreed,
  onToggleRulesAgreed,
}) => {
  const [activeCategory, setActiveCategory] = useState<RuleCategory>('all');
  const trainerVacancy = vacancies.find((v) => v.id === 'team-trainer') || vacancies[0];
  const allItems = trainerVacancy.sections?.daily?.items || [];

  const getRuleCategory = (id: number): { key: Exclude<RuleCategory, 'all'>; label: string; tone: string } => {
    if (id >= 1 && id <= 4) {
      return { key: 'meeting', label: 'দৈনন্দিন মিটিং', tone: 'text-blue-800' };
    }
    if (id >= 5 && id <= 10) {
      return { key: 'performance', label: 'পারফরম্যান্স ও দায়িত্ব', tone: 'text-emerald-800' };
    }
    return { key: 'policy', label: 'শর্তাবলী ও নীতিমালা', tone: 'text-amber-800' };
  };

  const filteredItems = allItems.filter((item) => {
    if (activeCategory === 'all') return true;
    return getRuleCategory(item.id).key === activeCategory;
  });

  const categories: { id: RuleCategory; label: string; count: string }[] = [
    { id: 'all', label: 'সকল শর্ত', count: '১৪' },
    { id: 'meeting', label: 'দৈনন্দিন মিটিং', count: '০৪' },
    { id: 'performance', label: 'পারফরম্যান্স ও দায়িত্ব', count: '০৬' },
    { id: 'policy', label: 'শর্তাবলী ও নীতিমালা', count: '০৪' },
  ];

  const formatBnNumber = (num: number) => {
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    const padded = num < 10 ? `0${num}` : `${num}`;
    return padded
      .split('')
      .map((d) => bnDigits[parseInt(d, 10)] ?? d)
      .join('');
  };

  return (
    <section id="vacancies" className="bg-slate-50 border-b border-slate-200 py-14 sm:py-20">
      <div id="rules" className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Sticky Editorial Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium text-slate-500 font-bengali">
                অফিসিয়াল নীতিমালা · টিম ট্রেইনার
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 leading-snug font-bengali">
                টিম ট্রেইনার সকল শর্তাবলী ও কার্যক্রম
              </h2>
              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed font-bengali">
                নিয়োগ প্রক্রিয়ার স্বচ্ছতা নিশ্চিত করতে প্রতিটি শর্ত মনোযোগ সহকারে পড়ুন। আপনার কাজের গুণমানই আপনার সাফল্য নিশ্চিত করবে।
              </p>
            </div>

            {/* Interactive Segmented Filter */}
            <div className="space-y-2">
              <span className="block text-xs font-semibold text-slate-500 font-bengali">
                বিভাগ অনুযায়ী দেখুন
              </span>
              <div
                role="tablist"
                aria-label="শর্তাবলীর বিভাগ"
                className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1 lg:pb-0"
              >
                {categories.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(cat.id)}
                      className={`px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors duration-150 flex items-center justify-between gap-4 whitespace-nowrap shrink-0 cursor-pointer font-bengali border ${
                        isActive
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100/80 hover:text-slate-950'
                      }`}
                    >
                      <span>{cat.label}</span>
                      <span
                        className={`font-mono tabular-nums text-xs ${
                          isActive ? 'text-slate-300' : 'text-slate-400'
                        }`}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quiet Notice Box (No thick left border) */}
            <div className="p-4 rounded-lg bg-white border border-slate-200 flex items-start gap-3">
              <Info className="w-4 h-4 text-blue-800 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed font-bengali">
                সকল ১৪টি শর্তাবলী ভালোভাবে পড়ে নিচের সম্মতি বক্সে টিক চিহ্ন প্রদান করুন।
              </p>
            </div>
          </div>

          {/* Right Rules Ledger Column */}
          <div className="lg:col-span-8 space-y-3">
            {filteredItems.map((item) => {
              const meta = getRuleCategory(item.id);
              const paddedNum = item.id < 10 ? `0${item.id}` : `${item.id}`;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 hover:border-slate-300 transition-colors duration-150"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className="w-8 h-8 rounded-md bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center font-mono tabular-nums text-xs font-semibold shrink-0 mt-0.5"
                      aria-label={`শর্ত ${formatBnNumber(item.id)}`}
                    >
                      {paddedNum}
                    </span>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <div className="flex items-center gap-2 text-xs font-medium font-bengali">
                        <span className={meta.tone}>{meta.label}</span>
                        <span className="text-slate-300" aria-hidden="true">·</span>
                        <span className="text-slate-500">শর্ত {formatBnNumber(item.id)}</span>
                      </div>

                      <p className="text-[15px] sm:text-base font-medium text-slate-900 leading-[1.7] font-bengali">
                        {item.textBn}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}

            {/* Formal Agreement Consent Panel */}
            <div
              id="agreement"
              className={`mt-6 rounded-xl border p-5 sm:p-6 transition-colors duration-150 ${
                rulesAgreed
                  ? 'bg-blue-50/60 border-blue-800'
                  : 'bg-white border-slate-300'
              }`}
            >
              <label className="flex items-start gap-4 cursor-pointer">
                <span className="relative flex items-center justify-center w-6 h-6 mt-0.5 shrink-0">
                  <input
                    type="checkbox"
                    checked={rulesAgreed}
                    onChange={(e) => onToggleRulesAgreed(e.target.checked)}
                    className="peer sr-only"
                  />
                  <span
                    className={`w-6 h-6 rounded-md border flex items-center justify-center transition-colors duration-150 ${
                      rulesAgreed
                        ? 'bg-blue-800 border-blue-800 text-white'
                        : 'bg-white border-slate-400 text-transparent hover:border-slate-600'
                    }`}
                  >
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                </span>

                <span className="space-y-1 font-bengali">
                  <span className="block text-base sm:text-[17px] font-semibold text-slate-950 leading-snug">
                    আমি সমস্ত নিয়ম ও শর্তাবলী পড়েছি এবং বুঝে সম্মতি প্রদান করছি
                  </span>
                  <span className="block text-xs font-medium text-slate-600">
                    {rulesAgreed
                      ? 'সম্মতি নিশ্চিত করা হয়েছে — আপনি এখন রেজিস্ট্রেশন সম্পন্ন করতে পারেন।'
                      : 'বাধ্যতামূলক সম্মতি · আবেদনের পূর্বে অনুগ্রহ করে টিক দিন।'}
                  </span>
                </span>
              </label>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
