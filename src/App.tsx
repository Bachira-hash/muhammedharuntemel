import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './components/ThemeContext';
import { LanguageProvider, useLanguage } from './components/LanguageContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { Toast } from './components/Toast';
import { PortfolioAssistant } from './components/PortfolioAssistant';
import { PORTFOLIO_DATA } from './data/portfolioData';
import { TabId } from './types';

const AppContent: React.FC = () => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [toastMessage, setToastMessage] = useState<string>('');

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => {
      setToastMessage('');
    }, 3500);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const handleCopyEmail = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(PORTFOLIO_DATA.email);
    }
    showToast(t.contact.toasts.emailCopied);
  };

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50 dark:bg-[#0A0A0B] text-zinc-900 dark:text-[#F4F4F5] relative selection:bg-indigo-500/20 selection:text-indigo-700 dark:selection:text-indigo-200 transition-colors duration-300">
      
      {/* Ambient Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern opacity-70 dark:opacity-60 pointer-events-none z-0" />
      
      {/* Ambient Top Glow Orbs */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[900px] h-[450px] bg-gradient-to-b from-indigo-500/10 via-cyan-500/5 to-transparent dark:from-indigo-900/15 dark:via-cyan-900/10 dark:to-transparent blur-3xl pointer-events-none z-0" />

      {/* Global Navigation */}
      <Navbar activeTab={activeTab} onTabChange={handleTabChange} />

      {/* Active Tab View */}
      <main className="relative z-10 flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="w-full"
          >
            {activeTab === 'home' && (
              <Hero onCopyEmail={handleCopyEmail} onNavigate={handleTabChange} />
            )}
            {activeTab === 'about' && <About />}
            {activeTab === 'projects' && <Projects />}
            {activeTab === 'skills' && <Skills />}
            {activeTab === 'gallery' && <Gallery />}
            {activeTab === 'contact' && (
              <Contact onCopyEmail={handleCopyEmail} showToast={showToast} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Portfolio Assistant */}
      <PortfolioAssistant
        onNavigate={handleTabChange}
        onCopyEmail={handleCopyEmail}
      />

      {/* Floating Toast Notification */}
      <Toast
        message={toastMessage}
        onClose={() => setToastMessage('')}
      />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <AppContent />
      </LanguageProvider>
    </ThemeProvider>
  );
};

export default App;
