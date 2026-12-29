import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setVisible(false), reduced ? 150 : 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="fixed inset-0 z-[100] bg-[#050706] flex flex-col items-center justify-center gap-5 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className="relative flex flex-col items-center"
          >
            <div className="w-56 sm:w-64 aspect-video rounded-2xl overflow-hidden border border-white/15 bg-[#050706] shadow-[0_0_32px_rgba(0,255,112,0.16)]">
              <img
                src="/assets/branding/mrw-tech-logo.png"
                alt="MRW TECH"
                className="w-full h-full object-contain"
              />
            </div>
          </motion.div>

          <div className="w-44 h-[2px] rounded-full bg-white/10 overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="h-full w-full bg-gradient-to-r from-[#00FF70] via-white to-[#FF173D]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
