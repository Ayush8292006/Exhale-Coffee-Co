import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';

const SESSION_KEY = 'exhale_intro_played';

export default function OpeningIntro({ onComplete }) {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [phase, setPhase] = useState('wordmark'); // wordmark -> expand -> exit

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    onComplete?.();
  }, [onComplete]);

  useEffect(() => {
    if (!visible || prefersReduced) {
      if (prefersReduced && visible) {
        finish();
      } else if (!visible) {
        onComplete?.();
      }
      return;
    }

    // Lock scroll briefly during intro
    document.body.style.overflow = 'hidden';

    const t1 = setTimeout(() => setPhase('expand'), 1650);
    const t2 = setTimeout(() => setPhase('exit'), 2450);
    const t3 = setTimeout(() => finish(), 3050);

    const onKey = (e) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        finish();
      }
    };
    window.addEventListener('keydown', onKey);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [visible, prefersReduced, finish, onComplete]);

  // Restore scroll when dismissed
  useEffect(() => {
    if (!visible) {
      document.body.style.overflow = '';
    }
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Exhale Coffee Co opening sequence"
          onClick={finish}
          initial={{ opacity: 1 }}
          animate={{ opacity: phase === 'exit' ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex cursor-pointer items-center justify-center overflow-hidden bg-[#1B1310] select-none"
        >
          {/* Expanding coffee-ring circle filling screen with Crema Cream */}
          <motion.div
            aria-hidden="true"
            initial={{ scale: 0, opacity: 0.9 }}
            animate={
              phase === 'expand' || phase === 'exit'
                ? { scale: 1, opacity: 1 }
                : { scale: 0, opacity: 0 }
            }
            transition={{ duration: 0.95, ease: [0.65, 0, 0.35, 1] }}
            className="pointer-events-none absolute h-[180vmax] w-[180vmax] rounded-full border-[12px] border-[#B8693A]/45 bg-[#F5EDE1] will-change-transform"
          />

          {/* Center wordmark + rising steam wisp + copper line */}
          <motion.div
            animate={
              phase === 'expand' || phase === 'exit'
                ? { opacity: 0, scale: 0.96 }
                : { opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="relative z-10 flex flex-col items-center px-6 text-center"
          >
            {/* Soft steam wisp SVG path animation */}
            <svg
              width="72"
              height="68"
              viewBox="0 0 72 68"
              fill="none"
              className="mb-3"
              aria-hidden="true"
            >
              <motion.path
                d="M24 62 C18 48, 30 38, 24 24 C20 15, 25 9, 28 5"
                stroke="#E6D3BA"
                strokeWidth="1.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.8, 0.45] }}
                transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
              />
              <motion.path
                d="M38 64 C32 46, 46 35, 38 18 C34 11, 38 6, 41 3"
                stroke="#B8693A"
                strokeWidth="1.6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.95, 0.6] }}
                transition={{
                  duration: 1.35,
                  delay: 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
              <motion.path
                d="M50 60 C46 48, 56 39, 50 27 C47 21, 50 15, 53 12"
                stroke="#E6D3BA"
                strokeWidth="1.3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: [0, 0.65, 0.35] }}
                transition={{
                  duration: 1.15,
                  delay: 0.24,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            </svg>

            {/* Wordmark */}
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl font-normal tracking-[0.28em] text-[#F5EDE1] sm:text-5xl md:text-6xl pl-[0.28em]"
            >
              EXHALE
            </motion.span>

            {/* Thin copper line drawing under wordmark */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 h-[1.5px] w-40 origin-center bg-[#B8693A] sm:w-52"
            />

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 0.5, delay: 1.05 }}
              className="mt-3 text-[11px] tracking-[0.3em] uppercase text-[#E6D3BA]"
            >
              Slow down. Exhale.
            </motion.span>
          </motion.div>

          {/* Subtle tap to skip */}
          <span className="absolute bottom-8 text-[11px] tracking-[0.22em] uppercase text-[#E6D3BA]/55">
            Tap anywhere to skip
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
