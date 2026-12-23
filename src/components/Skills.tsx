import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Sparkles,
  Code,
  Layout,
  Server,
  Wrench,
  Headphones,
  CheckCircle,
  Cpu,
} from 'lucide-react';
import { SKILL_CATEGORIES, SkillLevelKey } from '../data/skills';
import { useLanguage } from './LanguageContext';

export const Skills: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<number>(0);

  const getCategoryIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Code className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
      case 1:
        return <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-400" />;
      case 2:
        return <Layout className="w-5 h-5 text-purple-600 dark:text-purple-400" />;
      case 3:
        return <Wrench className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />;
      case 4:
        return <Headphones className="w-5 h-5 text-amber-600 dark:text-amber-400" />;
      default:
        return <Server className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />;
    }
  };

  const getLevelBadgeStyle = (levelKey: SkillLevelKey) => {
    switch (levelKey) {
      case 'advanced':
        return 'text-indigo-700 bg-indigo-50 border-indigo-200 dark:text-indigo-300 dark:bg-indigo-500/10 dark:border-indigo-500/20 font-semibold';
      case 'proficient':
        return 'text-cyan-700 bg-cyan-50 border-cyan-200 dark:text-cyan-300 dark:bg-cyan-500/10 dark:border-cyan-500/20';
      case 'intermediate':
        return 'text-amber-700 bg-amber-50 border-amber-200 dark:text-amber-300 dark:bg-amber-500/10 dark:border-amber-500/20 font-medium';
      default:
        return 'text-zinc-600 bg-zinc-100 border-zinc-200 dark:text-zinc-400 dark:bg-white/5 dark:border-white/5';
    }
  };

  const activeCategory = SKILL_CATEGORIES[selectedCategory];
  const activeLocalized = activeCategory.content[language];

  return (
    <section id="skills" className="pt-28 pb-16 md:pt-32 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 dark:bg-purple-500/10 border border-purple-200 dark:border-purple-500/20 text-purple-700 dark:text-purple-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.skills.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t.skills.heading}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            {t.skills.subheading}
          </p>
        </div>

        {/* Bento Grid: Categories Navigation + Active Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Category Tabs (4 cols) */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            {SKILL_CATEGORIES.map((category, idx) => {
              const isSelected = selectedCategory === idx;
              const catText = category.content[language];
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(idx)}
                  className={`text-left p-4 sm:p-5 rounded-2xl transition-all duration-200 border flex items-center justify-between group ${
                    isSelected
                      ? 'glass-panel-elevated border-indigo-400 dark:border-indigo-500/40 shadow-md shadow-indigo-500/10'
                      : 'glass-panel border-zinc-200 dark:border-white/5 hover:border-zinc-300 dark:hover:border-white/15'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className="p-2.5 rounded-xl bg-zinc-100 dark:bg-white/5 border border-zinc-200/80 dark:border-white/5 group-hover:scale-105 transition-transform">
                      {getCategoryIcon(idx)}
                    </div>
                    <div>
                      <h3 className={`text-base font-semibold ${isSelected ? 'text-indigo-600 dark:text-indigo-400 font-bold' : 'text-zinc-800 dark:text-zinc-200'}`}>
                        {catText.title}
                      </h3>
                      <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono mt-0.5">
                        {category.skills.length} {t.skills.capabilitiesSuffix}
                      </p>
                    </div>
                  </div>
                  {isSelected && (
                    <motion.div
                      layoutId="activeSkillCategoryDot"
                      className="w-2 h-2 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Active Category Skills Panel (8 cols) */}
          <motion.div
            key={`${selectedCategory}-${language}`}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:col-span-8 glass-panel p-8 sm:p-10 rounded-3xl"
          >
            <div className="flex items-center justify-between mb-6 pb-6 border-b border-zinc-200/80 dark:border-white/5">
              <div>
                <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                  {activeLocalized.title}
                </h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  {activeLocalized.description}
                </p>
              </div>
              <div className="hidden sm:flex p-3 rounded-2xl bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 shrink-0">
                {getCategoryIcon(selectedCategory)}
              </div>
            </div>

            {/* Skills Badges Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {activeCategory.skills.map((skill) => {
                const skillText = skill.content[language];
                return (
                  <div
                    key={skill.content.en.name}
                    className="group p-4 rounded-2xl bg-zinc-50/90 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/5 hover:border-indigo-400 dark:hover:border-indigo-500/30 hover:bg-zinc-100/80 dark:hover:bg-white/[0.05] transition-all flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <CheckCircle className={`w-4 h-4 shrink-0 ${skill.isPrimary ? 'text-indigo-600 dark:text-indigo-400' : 'text-zinc-400 dark:text-zinc-500'}`} />
                        <span className="text-sm font-medium text-zinc-800 dark:text-zinc-200">
                          {skillText.name}
                        </span>
                      </div>

                      <span className={`text-[11px] font-mono px-2.5 py-1 rounded-md border shrink-0 ${getLevelBadgeStyle(skill.levelKey)}`}>
                        {skillText.levelLabel}
                      </span>
                    </div>

                    {skillText.detail && (
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 pl-7 leading-relaxed">
                        {skillText.detail}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Micro summary */}
            <div className="mt-8 pt-6 border-t border-zinc-200/80 dark:border-white/5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-zinc-500">
              <span>{t.skills.summaryLeft}</span>
              <span>{t.skills.summaryRight}</span>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
};
