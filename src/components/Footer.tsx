import React from 'react';
import { ArrowUp, Heart } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';

export const Footer: React.FC = () => {
  const { t } = useLanguage();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="pt-10 pb-24 sm:pb-10 border-t border-zinc-200 dark:border-white/5 bg-white/70 dark:bg-[#08080A]/60 backdrop-blur-sm relative z-10 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
        
        {/* Left: Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold font-mono shadow-sm">
            {PORTFOLIO_DATA.monogram}
          </div>
          <div className="text-xs text-zinc-600 dark:text-zinc-400 font-mono">
            &copy; 2026 {PORTFOLIO_DATA.fullName} &bull; {PORTFOLIO_DATA.location}
          </div>
        </div>

        {/* Center: Tech Stack note */}
        <div className="text-xs text-zinc-500 dark:text-zinc-500 font-mono flex items-center gap-1.5 text-center">
          <span>{t.footer.craftedPrefix}</span>
          <Heart className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600 dark:text-indigo-400 dark:fill-indigo-400 inline shrink-0" />
          <span>{t.footer.craftedSuffix}</span>
        </div>

        {/* Right: Back to Top Button */}
        <button
          type="button"
          onClick={scrollToTop}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl glass-panel text-xs font-mono text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white border border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 transition-all"
        >
          <span>{t.footer.backToTop}</span>
          <ArrowUp className="w-3.5 h-3.5" />
        </button>

      </div>
    </footer>
  );
};
