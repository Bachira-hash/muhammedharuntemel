import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun, Menu, X, FileText, ArrowUpRight } from 'lucide-react';
import { useTheme } from './ThemeContext';
import { useLanguage } from './LanguageContext';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { TabId } from '../types';

interface NavbarProps {
  activeTab: TabId;
  onTabChange: (tab: TabId) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, onTabChange }) => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks: { id: TabId; name: string }[] = [
    { id: 'home', name: t.nav.home },
    { id: 'about', name: t.nav.about },
    { id: 'projects', name: t.nav.projects },
    { id: 'skills', name: t.nav.skills },
    { id: 'gallery', name: t.nav.gallery },
    { id: 'contact', name: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (tab: TabId) => {
    onTabChange(tab);
    setMobileMenuOpen(false);
  };

  const renderLanguageToggle = () => (
    <div
      role="group"
      aria-label={t.nav.toggleLanguage}
      className="inline-flex items-center p-0.5 rounded-xl bg-zinc-100/90 dark:bg-white/5 border border-zinc-200 dark:border-white/10 font-mono text-xs"
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        className={`px-2 py-1 rounded-lg font-semibold transition-all duration-150 ${
          language === 'en'
            ? 'bg-white dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 shadow-sm border border-zinc-200/80 dark:border-indigo-500/30'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 border border-transparent'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => setLanguage('tr')}
        aria-pressed={language === 'tr'}
        className={`px-2 py-1 rounded-lg font-semibold transition-all duration-150 ${
          language === 'tr'
            ? 'bg-white dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 shadow-sm border border-zinc-200/80 dark:border-indigo-500/30'
            : 'text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 border border-transparent'
        }`}
      >
        TR
      </button>
    </div>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3.5 bg-white/85 dark:bg-[#0A0A0B]/80 backdrop-blur-md border-b border-zinc-200/80 dark:border-white/5 shadow-sm dark:shadow-lg dark:shadow-black/20'
          : 'py-5 bg-zinc-50/70 dark:bg-[#0A0A0B]/40 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* Brand / Logo */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex items-center gap-2.5 font-mono text-base font-semibold tracking-tight text-left shrink-0"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white text-xs font-bold font-mono tracking-wider shadow-md shadow-indigo-500/25 group-hover:scale-105 transition-transform duration-200">
            {PORTFOLIO_DATA.monogram}
          </div>
          <span className="text-zinc-900 dark:text-zinc-100 font-bold hidden sm:inline">
            Muhammed Harun
            <span className="text-indigo-600 dark:text-indigo-400">.dev</span>
          </span>
        </button>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 glass-panel px-2 py-1.5 rounded-full border border-zinc-200/80 dark:border-white/10"
        >
          {navLinks.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleNavClick(link.id)}
                className={`relative px-2.5 lg:px-3.5 py-1.5 text-sm font-medium transition-colors rounded-full whitespace-nowrap ${
                  isActive
                    ? 'text-indigo-600 dark:text-indigo-400'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full border border-indigo-500/20 dark:border-indigo-500/25"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions: Language Switcher + Theme Toggle + Resume */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          {renderLanguageToggle()}

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            title={t.nav.toggleTheme}
            className="p-2 rounded-xl text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 bg-zinc-100/80 hover:bg-zinc-200/70 dark:bg-white/5 dark:hover:bg-white/10 transition-colors border border-zinc-200 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>

          {/* Resume Button */}
          <a
            href={PORTFOLIO_DATA.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium text-zinc-800 dark:text-zinc-200 bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-all duration-200 whitespace-nowrap"
          >
            <FileText className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{t.nav.resume}</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          {renderLanguageToggle()}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t.nav.toggleTheme}
            className="p-2 rounded-xl text-zinc-700 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 bg-zinc-100/80 dark:bg-white/5 border border-zinc-200 dark:border-white/10"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-300" /> : <Moon className="w-4 h-4 text-indigo-600" />}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t.nav.toggleMenu}
            className="p-2 rounded-xl text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white bg-zinc-100/80 dark:bg-white/5 border border-zinc-200 dark:border-white/10"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden glass-panel-elevated border-b border-zinc-200 dark:border-white/10 overflow-hidden"
          >
            <div className="px-6 py-5 flex flex-col gap-2">
              {navLinks.map((link) => {
                const isActive = activeTab === link.id;
                return (
                  <button
                    key={link.id}
                    type="button"
                    onClick={() => handleNavClick(link.id)}
                    className={`w-full text-left px-4 py-2.5 rounded-xl text-base font-medium transition-colors flex items-center justify-between ${
                      isActive
                        ? 'bg-indigo-500/10 dark:bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20 dark:border-indigo-500/25'
                        : 'text-zinc-700 dark:text-zinc-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-zinc-100 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{link.name}</span>
                    {isActive && <span className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400" />}
                  </button>
                );
              })}
              <div className="pt-3 mt-1 border-t border-zinc-200 dark:border-white/10">
                <a
                  href={PORTFOLIO_DATA.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl font-medium text-sm bg-indigo-600 hover:bg-indigo-500 text-white transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  <span>{t.nav.resume}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
