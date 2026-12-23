import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  X,
  RotateCcw,
  Send,
  ArrowRight,
  Copy,
  Check,
  Bot,
} from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Language } from '../data/translations';
import {
  ASSISTANT_UI,
  QUICK_PROMPTS,
  AssistantAction,
  matchAssistantIntent,
} from '../data/assistantKnowledge';
import { TabId } from '../types';

interface PortfolioAssistantProps {
  onNavigate: (tab: TabId) => void;
  onCopyEmail: () => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text?: string;
  textByLang?: Record<Language, string>;
  actions?: AssistantAction[];
}

const createWelcomeMessage = (): ChatMessage => ({
  id: 'welcome',
  sender: 'bot',
  textByLang: ASSISTANT_UI.welcome,
});

export const PortfolioAssistant: React.FC<PortfolioAssistantProps> = ({
  onNavigate,
  onCopyEmail,
}) => {
  const { language } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedMsgId, setCopiedMsgId] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const typingTimerRef = useRef<number | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isTyping, isOpen]);

  useEffect(() => {
    return () => {
      if (typingTimerRef.current !== null) {
        window.clearTimeout(typingTimerRef.current);
      }
    };
  }, []);

  const clearPendingTimer = () => {
    if (typingTimerRef.current !== null) {
      window.clearTimeout(typingTimerRef.current);
      typingTimerRef.current = null;
    }
  };

  const handleReset = () => {
    clearPendingTimer();
    setIsTyping(false);
    setInputValue('');
    setMessages([createWelcomeMessage()]);
  };

  const submitQuery = (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    const matched = matchAssistantIntent(trimmed);

    clearPendingTimer();
    typingTimerRef.current = window.setTimeout(() => {
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        textByLang: matched.text,
        actions: matched.actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
      typingTimerRef.current = null;
    }, 500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitQuery(inputValue);
  };

  const handleActionClick = (action: AssistantAction, messageId: string) => {
    if (action.type === 'navigate') {
      onNavigate(action.tab);
      setIsOpen(false);
    } else if (action.type === 'copy_email') {
      onCopyEmail();
      setCopiedMsgId(messageId);
      window.setTimeout(() => {
        setCopiedMsgId((current) => (current === messageId ? null : current));
      }, 2000);
    }
  };

  return (
    <>
      {/* Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.aside
            role="dialog"
            aria-label={ASSISTANT_UI.title}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed bottom-24 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[380px] max-w-[380px] h-[480px] max-h-[calc(100vh-8rem)] bg-white/95 dark:bg-[#141416]/95 backdrop-blur-xl border border-zinc-200 dark:border-white/10 rounded-3xl shadow-2xl shadow-black/15 dark:shadow-black/50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-4 py-3.5 border-b border-zinc-200 dark:border-white/10 bg-zinc-50/90 dark:bg-[#1B1B1F]/80 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-indigo-500/25 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {ASSISTANT_UI.title}
                    </h3>
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                    </span>
                  </div>
                  <p className="text-[11px] font-mono text-zinc-500 dark:text-zinc-400 truncate">
                    {ASSISTANT_UI.status[language]}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  title={ASSISTANT_UI.resetTooltip[language]}
                  aria-label={ASSISTANT_UI.resetTooltip[language]}
                  className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  title={ASSISTANT_UI.closeTooltip[language]}
                  aria-label={ASSISTANT_UI.closeTooltip[language]}
                  className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200/70 dark:hover:bg-white/10 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Messages Container */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3.5">
              {messages.map((msg) => {
                const displayText = msg.textByLang ? msg.textByLang[language] : msg.text || '';
                const isBot = msg.sender === 'bot';

                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isBot ? 'items-start' : 'items-end'}`}
                  >
                    <div
                      className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                        isBot
                          ? 'bg-zinc-100 dark:bg-white/[0.06] text-zinc-800 dark:text-zinc-200 border border-zinc-200/80 dark:border-white/10 rounded-tl-sm'
                          : 'bg-gradient-to-r from-indigo-600 to-cyan-600 text-white shadow-sm shadow-indigo-600/20 rounded-tr-sm'
                      }`}
                    >
                      {displayText}
                    </div>

                    {/* Action buttons attached to bot replies */}
                    {isBot && msg.actions && msg.actions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2 max-w-[90%]">
                        {msg.actions.map((action, idx) => {
                          const isCopied =
                            action.type === 'copy_email' && copiedMsgId === msg.id;

                          return (
                            <button
                              key={`${msg.id}-action-${idx}`}
                              type="button"
                              onClick={() => handleActionClick(action, msg.id)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-mono font-medium bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-500/15 dark:hover:bg-indigo-500/25 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30 transition-colors"
                            >
                              {action.type === 'copy_email' ? (
                                isCopied ? (
                                  <>
                                    <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                                    <span>{ASSISTANT_UI.copiedLabel[language]}</span>
                                  </>
                                ) : (
                                  <>
                                    <Copy className="w-3 h-3" />
                                    <span>{action.label[language]}</span>
                                  </>
                                )
                              ) : (
                                <>
                                  <span>{action.label[language]}</span>
                                  <ArrowRight className="w-3 h-3" />
                                </>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* 500ms Typing Indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-zinc-100 dark:bg-white/[0.06] border border-zinc-200/80 dark:border-white/10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400 animate-bounce" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-3.5 pt-2.5 pb-2 border-t border-zinc-200/80 dark:border-white/5 bg-zinc-50/70 dark:bg-white/[0.02] flex flex-wrap gap-1.5 shrink-0">
              {QUICK_PROMPTS.map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  disabled={isTyping}
                  onClick={() => submitQuery(chip.query[language])}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-white hover:bg-indigo-50 dark:bg-white/5 dark:hover:bg-indigo-500/15 text-zinc-700 hover:text-indigo-700 dark:text-zinc-300 dark:hover:text-indigo-300 border border-zinc-200 dark:border-white/10 hover:border-indigo-300 dark:hover:border-indigo-500/30 transition-colors disabled:opacity-50"
                >
                  {chip.label[language]}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleFormSubmit}
              className="p-3 border-t border-zinc-200 dark:border-white/10 bg-white dark:bg-[#141416] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={ASSISTANT_UI.placeholder[language]}
                className="flex-1 min-w-0 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-white/[0.04] border border-zinc-200 dark:border-white/10 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500/80 transition-colors"
              />
              <button
                type="submit"
                disabled={isTyping || !inputValue.trim()}
                aria-label={ASSISTANT_UI.sendAria[language]}
                className="p-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-md shadow-indigo-600/20 disabled:opacity-40 disabled:cursor-not-allowed transition-all shrink-0"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <div className="fixed bottom-6 right-6 z-50">
        {!isOpen && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-indigo-500/40 dark:bg-indigo-400/30 animate-ping pointer-events-none"
          />
        )}
        <motion.button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          aria-label={
            isOpen
              ? ASSISTANT_UI.closeTooltip[language]
              : ASSISTANT_UI.openTooltip[language]
          }
          title={
            isOpen
              ? ASSISTANT_UI.closeTooltip[language]
              : ASSISTANT_UI.openTooltip[language]
          }
          className="relative w-14 h-14 rounded-full bg-gradient-to-br from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white shadow-xl shadow-indigo-600/30 dark:shadow-indigo-500/30 border border-white/20 flex items-center justify-center transition-colors"
        >
          <AnimatePresence mode="wait" initial={false}>
            {isOpen ? (
              <motion.span
                key="close"
                initial={{ opacity: 0, rotate: -90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
              >
                <X className="w-6 h-6" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ opacity: 0, rotate: 90 }}
                animate={{ opacity: 1, rotate: 0 }}
                exit={{ opacity: 0, rotate: -90 }}
                transition={{ duration: 0.15 }}
              >
                <Sparkles className="w-6 h-6" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
};
