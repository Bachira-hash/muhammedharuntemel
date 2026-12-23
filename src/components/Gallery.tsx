import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Camera,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Image as ImageIcon,
} from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { useLanguage } from './LanguageContext';

export const Gallery: React.FC = () => {
  const { language, t } = useLanguage();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const handlePrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);

  const handleNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, handleClose, handlePrev, handleNext]);

  const activeItem =
    selectedIndex !== null ? GALLERY_ITEMS[selectedIndex] : null;

  return (
    <section id="gallery" className="pt-28 pb-16 md:pt-32 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium mb-3">
            <Camera className="w-3.5 h-3.5" />
            <span>{t.gallery.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t.gallery.heading}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            {t.gallery.subheading}
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-200 dark:border-white/10 text-xs font-mono text-zinc-600 dark:text-zinc-400">
            <ImageIcon className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>
              {GALLERY_ITEMS.length} {t.gallery.photoCountSuffix}
            </span>
          </div>
        </div>

        {/* Gallery Grid */}
        {GALLERY_ITEMS.length === 0 ? (
          <div className="glass-panel rounded-3xl p-12 text-center text-sm font-mono text-zinc-500 dark:text-zinc-400">
            {t.gallery.emptyState}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GALLERY_ITEMS.map((item, idx) => {
              const localized = item.content[language];
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="group glass-panel rounded-3xl overflow-hidden flex flex-col hover:border-zinc-300 dark:hover:border-white/20 transition-all duration-300"
                >
                  {/* Image Container */}
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(idx)}
                    aria-label={`${t.gallery.viewPhoto}: ${localized.title}`}
                    className="relative w-full aspect-[4/5] overflow-hidden bg-zinc-200 dark:bg-zinc-900 focus:outline-none"
                  >
                    <img
                      src={item.src}
                      alt={localized.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Subtle gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Top badges */}
                    <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-medium bg-black/55 backdrop-blur-md text-white border border-white/15">
                        {localized.tag}
                      </span>
                      <span className="p-2 rounded-xl bg-black/55 backdrop-blur-md text-white border border-white/15 opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all">
                        <Maximize2 className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </button>

                  {/* Card Footer */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <h3 className="text-base font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-300 transition-colors">
                          {localized.title}
                        </h3>
                        <span className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 shrink-0">
                          {item.dateLabel}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                        {localized.caption}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {activeItem && selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.content[language].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-panel-elevated rounded-3xl overflow-hidden border border-zinc-200 dark:border-white/15 shadow-2xl"
            >
              {/* Modal Top Bar */}
              <div className="px-5 py-3.5 border-b border-zinc-200 dark:border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="px-2.5 py-0.5 rounded-md text-xs font-mono bg-indigo-50 dark:bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/25 shrink-0">
                    {selectedIndex + 1} / {GALLERY_ITEMS.length}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-zinc-900 dark:text-zinc-100 truncate">
                    {activeItem.content[language].title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={handleClose}
                  aria-label={t.gallery.closeModal}
                  className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Image */}
              <div className="relative bg-zinc-950 flex items-center justify-center">
                <img
                  src={activeItem.src}
                  alt={activeItem.content[language].title}
                  className="max-h-[70vh] w-auto object-contain mx-auto"
                />

                {GALLERY_ITEMS.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label={t.gallery.previousPhoto}
                      className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/15 transition-colors"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label={t.gallery.nextPhoto}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 hover:bg-black/75 text-white border border-white/15 transition-colors"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>

              {/* Modal Caption */}
              <div className="px-5 py-4 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300">
                  {activeItem.content[language].caption}
                </p>
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                  {activeItem.dateLabel}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
