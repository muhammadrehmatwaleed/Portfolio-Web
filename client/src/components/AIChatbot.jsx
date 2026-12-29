import React, { useState, useRef, useEffect } from 'react';
import {
  X,
  Send,
  User,
  RefreshCw,
  Minus,
  Maximize2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { sendChatMessage } from '../services/api';

const QUICK_ACTIONS = [
  { label: 'About Rehmat', prompt: 'Tell me about Muhammad Rehmat Waleed and his background.', sectionId: 'about' },
  { label: 'Explore Projects', prompt: 'Tell me about Agri-Pro, MRW PC Assistant, and DN Youth Club.', sectionId: 'projects' },
  { label: 'Technical Skills', prompt: 'What technologies does Rehmat work with?', sectionId: 'skills' },
  { label: 'Services', prompt: 'What services does MRW Tech offer?', sectionId: 'services' },
  { label: 'Hire Me', prompt: 'I want to hire Rehmat for a project. How can we get started?', sectionId: 'contact', isHire: true },
  { label: 'Contact', prompt: 'How can I contact Rehmat?', sectionId: 'contact' },
];

export default function AIChatbot({ profile }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      sender: 'bot',
      text: "Hello! I'm the MRW Assistant. Ask me about Muhammad Rehmat Waleed's MERN + Python skills, AI integration, projects (like Agri-Pro & MRW PC Assistant), services, or how to collaborate.",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen && !isMinimized) {
      scrollToBottom();
      setTimeout(() => inputRef.current?.focus(), 180);
    }
  }, [isOpen, isMinimized, messages]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const jumpToSection = (sectionId) => {
    if (!sectionId) return;
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async (textToSend, options = {}) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    if (options.sectionId) {
      jumpToSection(options.sectionId);
    }

    const userMsg = {
      id: String(Date.now()),
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

    try {
      const historyPayload = messages
        .filter((m) => m.id !== 'welcome' && m.id !== 'reset')
        .slice(-6)
        .map((m) => ({
          sender: m.sender,
          text: m.text,
        }));

      const res = await sendChatMessage(query, historyPayload);
      const botReply =
        res.reply ||
        'Thank you for asking! You can explore the Projects, Services, or Contact sections on this page to connect directly with Muhammad Rehmat Waleed.';

      const showContactAction =
        options.isHire ||
        /\b(hire|contact|quote|email|whatsapp|freelance|project)\b/i.test(query);

      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          sender: 'bot',
          text: botReply,
          showContactAction,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } catch {
      const email = profile?.socialLinks?.email || 'contact@mrw-works.com';
      setMessages((prev) => [
        ...prev,
        {
          id: String(Date.now() + 1),
          sender: 'bot',
          text: `I couldn't reach the live assistant right now, but Muhammad Rehmat Waleed specializes in MERN Stack, Python, and AI integration. You can reach him via the Contact form below or at ${email}.`,
          showContactAction: true,
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setMessages([
      {
        id: 'reset',
        sender: 'bot',
        text: 'Conversation cleared. How can I help you explore MRW Tech?',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {/* 1. FLOATING 3D AI ORB LAUNCHER */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.88 }}
            transition={{ duration: 0.2 }}
            onClick={() => {
              setIsOpen(true);
              setIsMinimized(false);
            }}
            aria-label="Open MRW Assistant AI Chat"
            className="group relative flex items-center gap-3 p-2.5 sm:pr-4 rounded-full bg-[#0B100D]/90 backdrop-blur-xl border border-white/15 hover:border-[#00FF70]/60 shadow-[0_14px_38px_rgba(0,0,0,0.75)] transition-all duration-200 hover:-translate-y-0.5"
          >
            {/* Animated 3D Emerald & Crimson AI Orb */}
            <div className="relative w-11 h-11 rounded-full flex items-center justify-center shrink-0">
              <span className="absolute -inset-1 rounded-full border border-[#00FF70]/50 border-dashed animate-spin-slow pointer-events-none" />
              <span className="absolute -inset-0.5 rounded-full border border-[#FF173D]/35 pointer-events-none" />
              <div className="w-10 h-10 rounded-full overflow-hidden bg-[#050706] border border-[#00FF70]/50 shadow-[0_0_18px_rgba(0,255,112,0.3)]">
                <img
                  src="/assets/hero/hero-orb-dual.jpg"
                  alt="MRW AI Orb"
                  className="w-full h-full object-cover scale-125 group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#00FF70] border-2 border-[#050706]" />
            </div>

            <div className="hidden sm:flex flex-col items-start text-left">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-white tracking-wide">MRW Assistant</span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#00FF70]/15 border border-[#00FF70]/35 text-[#00FF70] font-mono">
                  AI
                </span>
              </div>
              <span className="text-[10px] text-zinc-400">Ask about projects &amp; hiring</span>
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* 2. FUTURISTIC GLASS CHAT INTERFACE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className={`w-[calc(100vw-2rem)] sm:w-[410px] ${
              isMinimized ? 'h-auto' : 'h-[540px] max-h-[82vh]'
            } rounded-3xl bg-[#050706]/95 backdrop-blur-2xl border border-white/15 shadow-[0_24px_70px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden`}
          >
            {/* Top Emerald-Crimson Rim Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-[#00FF70] via-white/30 to-[#FF173D]" />

            {/* Header */}
            <div className="p-3.5 sm:p-4 bg-[#0B100D]/90 border-b border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative h-9 w-16 aspect-video rounded-lg overflow-hidden border border-white/15 bg-[#050706] shrink-0">
                  <img
                    src="/assets/branding/mrw-tech-logo.png"
                    alt="MRW TECH"
                    className="w-full h-full object-contain"
                  />
                  <span className="absolute bottom-0.5 right-0.5 w-2 h-2 rounded-full bg-[#00FF70]" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-sm font-bold text-white flex items-center gap-2 truncate">
                    <span>MRW Assistant</span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#00FF70]/10 text-[#00FF70] font-mono border border-[#00FF70]/30">
                      Online
                    </span>
                  </h3>
                  <p className="text-[11px] text-zinc-400 truncate">MRW Tech Portfolio Guide</p>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={handleReset}
                  className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                  title="Clear conversation"
                  aria-label="Clear conversation"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsMinimized((prev) => !prev)}
                  className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5 transition-colors"
                  title={isMinimized ? 'Expand chat' : 'Minimize chat'}
                  aria-label={isMinimized ? 'Expand chat' : 'Minimize chat'}
                >
                  {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minus className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-zinc-400 hover:text-[#FF173D] rounded-lg hover:bg-white/5 transition-colors"
                  title="Close chat"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {!isMinimized && (
              <>
                {/* Messages Area */}
                <div className="flex-1 p-4 overflow-y-auto space-y-3.5">
                  {messages.map((msg) => (
                    <motion.div
                      key={msg.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.18 }}
                      className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      {msg.sender === 'bot' && (
                        <div className="w-7 h-7 rounded-lg bg-[#00FF70]/10 border border-[#00FF70]/30 flex items-center justify-center shrink-0 mt-0.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#00FF70]" />
                        </div>
                      )}

                      <div
                        className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                          msg.sender === 'user'
                            ? 'bg-[#00FF70] text-black font-medium rounded-tr-none'
                            : 'bg-[#0B100D] border border-white/10 text-zinc-200 rounded-tl-none'
                        }`}
                      >
                        <p className="whitespace-pre-wrap">{msg.text}</p>
                        {msg.showContactAction && msg.sender === 'bot' && (
                          <button
                            type="button"
                            onClick={() => jumpToSection('contact')}
                            className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#00FF70]/10 hover:bg-[#00FF70] border border-[#00FF70]/35 text-[#00FF70] hover:text-black text-[11px] font-semibold transition-colors"
                          >
                            <span>Open Contact Form</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        )}
                        <span
                          className={`block text-[9px] mt-1 text-right ${
                            msg.sender === 'user' ? 'text-black/60' : 'text-zinc-500'
                          }`}
                        >
                          {msg.time}
                        </span>
                      </div>

                      {msg.sender === 'user' && (
                        <div className="w-7 h-7 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center shrink-0 mt-0.5">
                          <User className="w-3.5 h-3.5 text-white" />
                        </div>
                      )}
                    </motion.div>
                  ))}

                  {loading && (
                    <div className="flex gap-2.5 justify-start items-center">
                      <div className="w-7 h-7 rounded-lg bg-[#00FF70]/10 border border-[#00FF70]/30 flex items-center justify-center shrink-0">
                        <Sparkles className="w-3.5 h-3.5 text-[#00FF70]" />
                      </div>
                      <div className="bg-[#0B100D] border border-white/10 rounded-2xl px-4 py-2.5 text-xs text-zinc-400 rounded-tl-none flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00FF70] animate-bounce" />
                        <span className="w-1.5 h-1.5 rounded-full bg-white/70 animate-bounce [animation-delay:0.15s]" />
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FF173D] animate-bounce [animation-delay:0.3s]" />
                      </div>
                    </div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Quick Actions */}
                <div className="px-3 py-2.5 bg-[#0B100D]/70 border-t border-white/10 flex gap-1.5 overflow-x-auto">
                  {QUICK_ACTIONS.map((action) => (
                    <button
                      key={action.label}
                      type="button"
                      onClick={() => handleSend(action.prompt, { sectionId: action.sectionId, isHire: action.isHire })}
                      className="text-[11px] whitespace-nowrap px-3 py-1 rounded-full bg-[#050706] hover:bg-[#00FF70]/10 border border-white/10 hover:border-[#00FF70]/45 text-zinc-300 hover:text-[#00FF70] transition-colors shrink-0"
                    >
                      {action.label}
                    </button>
                  ))}
                </div>

                {/* Input Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSend();
                  }}
                  className="p-3 bg-[#0B100D] border-t border-white/10 flex items-center gap-2"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask MRW Assistant..."
                    aria-label="Ask MRW Assistant"
                    className="flex-1 bg-[#050706] border border-white/12 focus:border-[#00FF70] rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none transition-colors"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    aria-label="Send message"
                    className="p-2.5 rounded-xl bg-[#00FF70] text-black hover:bg-emerald-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
