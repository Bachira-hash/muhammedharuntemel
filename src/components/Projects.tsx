import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ExternalLink, 
  Github, 
  Sparkles, 
  FolderGit2, 
  Terminal, 
  Activity, 
  Gamepad2, 
  Layers 
} from 'lucide-react';
import { PROJECTS, Project, ProjectCategoryKey } from '../data/projects';
import { useLanguage } from './LanguageContext';

export const Projects: React.FC = () => {
  const { language, t } = useLanguage();
  const [activeCategoryKey, setActiveCategoryKey] = useState<'all' | ProjectCategoryKey>('all');

  const filteredProjects =
    activeCategoryKey === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.categoryKey === activeCategoryKey);

  const getCategoryIcon = (categoryKey: ProjectCategoryKey) => {
    switch (categoryKey) {
      case 'web':
        return <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />;
      case 'python':
        return <Activity className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />;
      case 'game':
        return <Gamepad2 className="w-4 h-4 text-purple-600 dark:text-purple-400" />;
      default:
        return <Terminal className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />;
    }
  };

  return (
    <section id="projects" className="pt-28 pb-16 md:pt-32 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-50 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 text-cyan-700 dark:text-cyan-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.projects.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t.projects.heading}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            {t.projects.subheading}
          </p>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
            {t.projects.categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategoryKey(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                  activeCategoryKey === cat.key
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/25 scale-105'
                    : 'glass-panel text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:border-zinc-300 dark:hover:border-white/20'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
        >
          <AnimatePresence>
            {filteredProjects.map((project: Project) => {
              const localized = project.content[language];
              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className={`group glass-panel rounded-3xl p-7 sm:p-8 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300 relative overflow-hidden ${
                    project.bentoSpan || 'col-span-1'
                  }`}
                >
                  {/* Background subtle gradient sheen */}
                  <div 
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} 
                  />

                  <div className="relative z-10">
                    {/* Card Header: Category & Action Links */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/5 text-xs font-mono text-zinc-700 dark:text-zinc-300">
                        {getCategoryIcon(project.categoryKey)}
                        <span>{localized.categoryLabel}</span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/5 dark:hover:bg-white/10 border border-zinc-200 dark:border-white/10 transition-all"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>{t.projects.githubRepoLabel}</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-indigo-700 hover:text-indigo-800 dark:text-indigo-300 dark:hover:text-indigo-200 bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/10 dark:hover:bg-indigo-500/20 border border-indigo-200 dark:border-indigo-500/25 transition-all"
                          >
                            <span>{t.projects.liveDemoLabel}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Title & Tagline */}
                    <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                      {localized.title}
                    </h3>
                    <p className="text-xs font-mono text-cyan-700 dark:text-cyan-400 mt-1 mb-3">
                      {localized.tagline}
                    </p>

                    {/* Description */}
                    <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed mb-6">
                      {localized.description}
                    </p>

                    {/* Highlights / Metrics if available */}
                    {localized.metrics && (
                      <div className="grid grid-cols-2 gap-3 mb-6">
                        {localized.metrics.map((metric, idx) => (
                          <div key={idx} className="p-2.5 rounded-xl bg-zinc-100/70 dark:bg-white/[0.03] border border-zinc-200/80 dark:border-white/5">
                            <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 block">{metric.label}</span>
                            <span className="text-sm font-mono font-bold text-indigo-600 dark:text-indigo-400">{metric.value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Card Footer: Tech Stack Badges */}
                  <div className="relative z-10 pt-5 border-t border-zinc-200/80 dark:border-white/5 flex flex-wrap items-center gap-2">
                    {localized.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-white/[0.04] text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-white/5 group-hover:border-zinc-300 dark:group-hover:border-white/10 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* GitHub CTA banner */}
        <div className="mt-12 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-mono text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 glass-panel hover:border-indigo-400 dark:hover:border-indigo-500/40 transition-all"
          >
            <FolderGit2 className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>{t.projects.githubCta}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
