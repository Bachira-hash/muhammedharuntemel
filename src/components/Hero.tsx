import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Terminal,
  Github,
  Linkedin,
  Twitter,
  Mail,
  Sparkles,
  Code2,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';
import { TabId } from '../types';

interface HeroProps {
  onCopyEmail: () => void;
  onNavigate: (tab: TabId) => void;
}

export const Hero: React.FC<HeroProps> = ({ onCopyEmail, onNavigate }) => {
  const { t } = useLanguage();

  const getSocialIcon = (name: string) => {
    switch (name.toLowerCase()) {
      case 'github':
        return <Github className="w-5 h-5" />;
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'x (twitter)':
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'email':
        return <Mail className="w-5 h-5" />;
      default:
        return <Terminal className="w-5 h-5" />;
    }
  };

  return (
    <section id="hero" className="relative pt-28 pb-16 md:pt-36 md:pb-24 overflow-hidden">
      {/* Ambient glowing radial orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[350px] bg-gradient-to-tr from-indigo-500/10 via-cyan-400/10 to-transparent dark:from-indigo-600/15 dark:via-cyan-500/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute -top-10 right-10 w-72 h-72 bg-purple-500/10 dark:bg-purple-600/10 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Bento Grid Header Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Main Hero Card (Left 8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-8 glass-panel p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between group hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300"
          >
            {/* Subtle glow border reflection */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />

            <div>
              {/* Status pill badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-700 dark:text-indigo-300 text-xs font-mono font-medium mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                <span>{t.hero.statusMessage}</span>
              </div>

              {/* Title & Name */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] mb-4 text-zinc-900 dark:text-zinc-100">
                {t.hero.greeting}{' '}
                <span className="bg-gradient-to-r from-indigo-600 via-cyan-600 to-indigo-500 dark:from-indigo-400 dark:via-cyan-400 dark:to-indigo-300 bg-clip-text text-transparent">
                  {PORTFOLIO_DATA.fullName}
                </span>
              </h1>

              {/* Role */}
              <div className="flex items-center gap-2 text-lg sm:text-xl font-mono text-indigo-600 dark:text-indigo-400 mb-5 font-semibold">
                <Code2 className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <span>{t.hero.role}</span>
              </div>

              {/* Short Bio */}
              <p className="text-zinc-600 dark:text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
                {t.hero.shortBio}
              </p>
            </div>

            {/* CTAs and Social Links */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-zinc-200/80 dark:border-white/5">
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/25 hover:shadow-indigo-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
              >
                <span>{t.hero.ctaProjects}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-zinc-100 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 text-zinc-800 dark:text-zinc-200 font-medium text-sm border border-zinc-200 dark:border-white/10 hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-200"
              >
                <span>{t.hero.ctaContact}</span>
              </button>

              {/* Social Icon Pills */}
              <div className="flex items-center gap-1.5 sm:ml-auto">
                {PORTFOLIO_DATA.socials.map((social) => {
                  const isEmail = social.name.toLowerCase() === 'email';
                  return isEmail ? (
                    <button
                      key={social.name}
                      type="button"
                      onClick={onCopyEmail}
                      title={t.hero.copyEmailTooltip}
                      className="p-2.5 rounded-xl text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 transition-all"
                    >
                      {getSocialIcon(social.name)}
                    </button>
                  ) : (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.name}
                      className="p-2.5 rounded-xl text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/20 transition-all"
                    >
                      {getSocialIcon(social.name)}
                    </a>
                  );
                })}
              </div>
            </div>
          </motion.div>

          {/* Quick Stats & Tech Highlights Bento Card (Right 4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            {/* Tech Stack Snippet Card */}
            <div className="glass-panel p-6 rounded-3xl flex-1 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-mono text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                  {t.hero.toolkitTitle}
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-pulse" />
              </div>

              {/* Interactive terminal-styled code snippet */}
              <div className="bg-zinc-100 dark:bg-[#0D0D10] p-4 rounded-xl font-mono text-xs text-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-white/5 overflow-x-auto space-y-1.5">
                <p className="text-zinc-500">{t.hero.codeHeader}</p>
                <p>
                  <span className="text-purple-600 dark:text-purple-400">const</span>{' '}
                  <span className="text-amber-600 dark:text-yellow-300">stack</span> = [
                </p>
                <p className="pl-4 text-cyan-700 dark:text-cyan-300">'Python' <span className="text-zinc-500">{t.hero.codeComments.python}</span>,</p>
                <p className="pl-4 text-cyan-700 dark:text-cyan-300">'HTML5 & CSS3' <span className="text-zinc-500">{t.hero.codeComments.web}</span>,</p>
                <p className="pl-4 text-cyan-700 dark:text-cyan-300">'Steam GameDev' <span className="text-zinc-500">{t.hero.codeComments.game}</span>,</p>
                <p className="pl-4 text-cyan-700 dark:text-cyan-300">'Mix & Master' <span className="text-zinc-500">{t.hero.codeComments.audio}</span></p>
                <p>];</p>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-zinc-200/80 dark:border-white/5">
                {t.hero.stats.map((stat) => (
                  <div key={stat.label} className="p-3 rounded-xl bg-zinc-100/70 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/5">
                    <div className="text-xl font-bold font-mono text-indigo-600 dark:text-indigo-400">
                      {stat.value}
                    </div>
                    <div className="text-xs text-zinc-600 dark:text-zinc-400 font-sans mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
