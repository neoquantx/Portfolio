import React from 'react';
import { motion } from 'motion/react';

const ScrollPrompt = () => {
  return (
    <motion.div
      className="mt-8 sm:mt-10 flex flex-col items-center opacity-70 z-10 scale-90 sm:scale-100 pointer-events-none"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.9, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    >
      <span className="text-[10px] uppercase tracking-[0.3em] text-text-secondary mb-3 font-mono">Scroll</span>
      <div className="w-[1px] h-14 bg-slate-400/30 dark:bg-white/20 overflow-hidden relative">
        <motion.div
          className="w-full h-1/3 bg-nano-cyan shadow-[0_0_10px_var(--accent-primary)]"
          animate={{
            y: ['-100%', '300%'],
          }}
          transition={{
            duration: 2.5,
            ease: [0.16, 1, 0.3, 1],
            repeat: Infinity,
          }}
        />
      </div>
    </motion.div>
  );
};

export default ScrollPrompt;
