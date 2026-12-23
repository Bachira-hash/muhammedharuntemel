import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Trophy, 
  Compass, 
  Sparkles, 
  Terminal, 
  Gamepad2, 
  Layers,
  Headphones
} from 'lucide-react';
import { useLanguage } from './LanguageContext';

export const About: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section id="about" className="pt-28 pb-16 md:pt-32 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.about.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t.about.heading}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            {t.about.subheading}
          </p>
        </div>

        {/* Two-Column Bento Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Personal Story & Philosophy (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Story Card */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                <Compass className="w-5 h-5" />
              </div>

              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-4">
                {t.about.storyTitle}
              </h3>

              <div className="space-y-4 text-zinc-600 dark:text-zinc-300 text-sm leading-relaxed">
                {t.about.detailedBio.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>

              {/* Focus areas pills */}
              <div className="mt-6 pt-6 border-t border-zinc-200/80 dark:border-white/5">
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider mb-3">
                  {t.about.coreInterestsLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 text-xs font-medium border border-indigo-200 dark:border-indigo-500/20">
                    <Layers className="w-3.5 h-3.5" />
                    {t.about.coreInterests.systems}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-cyan-50 dark:bg-cyan-500/10 text-cyan-700 dark:text-cyan-300 text-xs font-medium border border-cyan-200 dark:border-cyan-500/20">
                    <Terminal className="w-3.5 h-3.5" />
                    {t.about.coreInterests.software}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-purple-50 dark:bg-purple-500/10 text-purple-700 dark:text-purple-300 text-xs font-medium border border-purple-200 dark:border-purple-500/20">
                    <Gamepad2 className="w-3.5 h-3.5" />
                    {t.about.coreInterests.gamedev}
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium border border-emerald-200 dark:border-emerald-500/20">
                    <Headphones className="w-3.5 h-3.5" />
                    {t.about.coreInterests.audio}
                  </span>
                </div>
              </div>
            </div>

            {/* Quick Quote / Philosophy Card */}
            <div className="glass-panel p-6 rounded-3xl relative">
              <p className="text-sm italic text-zinc-600 dark:text-zinc-300 leading-relaxed font-sans">
                {t.about.quote}
              </p>
            </div>
          </motion.div>

          {/* Right Column: Education & Milestones Timeline (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 flex flex-col gap-6"
          >
            {/* Education Timeline */}
            <div className="glass-panel p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 flex items-center justify-center text-cyan-600 dark:text-cyan-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                    {t.about.educationTitle}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{t.about.educationSubtitle}</p>
                </div>
              </div>

              <div className="relative pl-6 space-y-8 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-indigo-500 before:via-cyan-500/40 before:to-transparent">
                {t.about.education.map((item, idx) => (
                  <div key={idx} className="relative group">
                    {/* Timeline Node dot */}
                    <div className="absolute -left-[27px] top-1.5 w-3.5 h-3.5 rounded-full bg-white dark:bg-[#0A0A0B] border-2 border-indigo-500 dark:border-indigo-400 group-hover:scale-125 transition-transform" />
                    
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
                      <h4 className="text-base font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                      </h4>
                      <span className="text-xs font-mono text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-200 dark:border-indigo-500/20">
                        {item.year}
                      </span>
                    </div>

                    <div className="text-xs font-mono text-cyan-700 dark:text-cyan-400 mb-2 font-medium">
                      {item.institution}
                    </div>

                    <p className="text-sm text-zinc-600 dark:text-zinc-400 mb-3 leading-relaxed">
                      {item.description}
                    </p>

                    {item.highlights && (
                      <ul className="space-y-1.5">
                        {item.highlights.map((hl, hlIdx) => (
                          <li key={hlIdx} className="text-xs text-zinc-700 dark:text-zinc-300 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 dark:bg-cyan-400/80 shrink-0" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Key Milestones Bento Card */}
            <div className="glass-panel p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 flex items-center justify-center text-purple-600 dark:text-purple-400">
                  <Trophy className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                    {t.about.milestonesTitle}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{t.about.milestonesSubtitle}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {t.about.milestones.map((milestone, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-2xl bg-zinc-100/70 dark:bg-white/[0.02] border border-zinc-200/80 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/10 transition-colors"
                  >
                    <span className="text-xs font-mono text-purple-600 dark:text-purple-400 font-bold block mb-1">
                      {milestone.year}
                    </span>
                    <h5 className="text-sm font-semibold text-zinc-900 dark:text-zinc-200 mb-1 leading-snug">
                      {milestone.title}
                    </h5>
                    <p className="text-xs text-zinc-600 dark:text-zinc-400 line-clamp-3">
                      {milestone.description}
                    </p>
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
