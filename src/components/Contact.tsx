import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Copy, 
  Send, 
  MapPin, 
  Clock, 
  Sparkles, 
  Check, 
  MessageSquare,
  ArrowUpRight
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useLanguage } from './LanguageContext';

interface ContactProps {
  onCopyEmail: () => void;
  showToast: (msg: string) => void;
}

export const Contact: React.FC<ContactProps> = ({ onCopyEmail, showToast }) => {
  const { t } = useLanguage();
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopyClick = () => {
    onCopyEmail();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      showToast(t.contact.toasts.missingFields);
      return;
    }

    setIsSubmitting(true);
    // Simulate API submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      showToast(t.contact.toasts.messageSent);
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="pt-28 pb-16 md:pt-32 md:pb-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="flex flex-col items-center mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 text-indigo-600 dark:text-indigo-400 text-xs font-mono font-medium mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.contact.badge}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-zinc-100">
            {t.contact.heading}
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 mt-2 max-w-xl text-sm sm:text-base">
            {t.contact.subheading}
          </p>
        </div>

        {/* Bento Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Quick Info & Direct Email (5 cols) */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-5 flex flex-col gap-6"
          >
            {/* Quick Copy Email Card */}
            <div className="glass-panel p-8 rounded-3xl relative overflow-hidden">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 dark:bg-indigo-500/10 border border-indigo-200 dark:border-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6">
                <Mail className="w-5 h-5" />
              </div>

              <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 mb-2">
                {t.contact.directEmailTitle}
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-6 font-mono">
                {t.contact.directEmailDesc}
              </p>

              <button
                type="button"
                onClick={handleCopyClick}
                className="w-full flex items-center justify-between gap-3 p-4 rounded-2xl bg-zinc-100/80 hover:bg-zinc-200/80 dark:bg-white/[0.03] dark:hover:bg-white/[0.07] border border-zinc-200 dark:border-white/10 hover:border-indigo-400 dark:hover:border-indigo-500/40 transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0" />
                  <span className="font-mono text-sm text-zinc-800 dark:text-zinc-200 truncate">
                    {PORTFOLIO_DATA.email}
                  </span>
                </div>
                <div
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono font-medium transition-colors shrink-0 ${
                    copied
                      ? 'bg-emerald-600 text-white'
                      : 'bg-indigo-100 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400 group-hover:bg-indigo-600 group-hover:text-white'
                  }`}
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>{t.contact.copiedButton}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">{t.contact.copyButton}</span>
                    </>
                  )}
                </div>
              </button>
            </div>

            {/* Location & Timezone Bento Card */}
            <div className="glass-panel p-6 rounded-3xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-cyan-50 dark:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 block">{t.contact.locationLabel}</span>
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                    {PORTFOLIO_DATA.location}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-3 border-t border-zinc-200/80 dark:border-white/5">
                <div className="p-2.5 rounded-xl bg-purple-50 dark:bg-purple-500/10 text-purple-600 dark:text-purple-400">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 block">{t.contact.timezoneLabel}</span>
                  <span className="text-sm font-semibold text-zinc-900 dark:text-zinc-200">
                    {t.contact.timezoneValue}
                  </span>
                </div>
              </div>
            </div>

            {/* Social Network Link Out */}
            <div className="glass-panel p-6 rounded-3xl">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 block mb-4 uppercase tracking-wider">
                {t.contact.socialsLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {PORTFOLIO_DATA.socials.filter(s => s.name !== 'Email').map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-zinc-100/70 hover:bg-zinc-200/80 dark:bg-white/[0.02] dark:hover:bg-white/[0.06] border border-zinc-200 dark:border-white/5 text-xs text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white transition-all group"
                  >
                    <span>{s.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 dark:text-zinc-500 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

          </motion.div>

          {/* Right Column: Functional Contact Form UI (7 cols) */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl"
          >
            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-zinc-200/80 dark:border-white/5">
              <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                  {t.contact.formTitle}
                </h3>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono">{t.contact.formSubtitle}</p>
              </div>
            </div>

            {submitted ? (
              <div className="py-12 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-4">
                  <Check className="w-7 h-7" />
                </div>
                <h4 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-1">{t.contact.submittedTitle}</h4>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 max-w-sm">
                  {t.contact.submittedDesc}
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">
                      {t.contact.fields.nameLabel} <span className="text-indigo-600 dark:text-indigo-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder={t.contact.fields.namePlaceholder}
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/80 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">
                      {t.contact.fields.emailLabel} <span className="text-indigo-600 dark:text-indigo-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder={t.contact.fields.emailPlaceholder}
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/80 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">
                    {t.contact.fields.subjectLabel}
                  </label>
                  <input
                    type="text"
                    placeholder={t.contact.fields.subjectPlaceholder}
                    value={formState.subject}
                    onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/80 transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-zinc-600 dark:text-zinc-400 mb-2">
                    {t.contact.fields.messageLabel} <span className="text-indigo-600 dark:text-indigo-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder={t.contact.fields.messagePlaceholder}
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-50 dark:bg-white/[0.03] border border-zinc-200 dark:border-white/10 text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/80 transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white font-medium text-sm shadow-lg shadow-indigo-600/25 transition-all disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>{t.contact.submittingButton}</span>
                  ) : (
                    <>
                      <span>{t.contact.submitButton}</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}

          </motion.div>

        </div>

      </div>
    </section>
  );
};
