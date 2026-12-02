import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Testimonials() {
  const reviews = SITE_CONFIG.testimonials;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (paused || prefersReduced) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused, prefersReduced, reviews.length]);

  const current = reviews[index];

  return (
    <section
      aria-label="Guest and partner testimonials"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative bg-[#E6D3BA] py-24 text-[#1B1310] sm:py-28"
    >
      <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
        <div className="mb-5 inline-flex items-center gap-3">
          <span className="h-[1px] w-7 bg-[#B8693A]" />
          <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
            Word Around the Bar
          </span>
          <span className="h-[1px] w-7 bg-[#B8693A]" />
        </div>

        <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full border border-[#1B1310]/12 bg-[#F5EDE1]/70 text-[#B8693A]">
          <Quote className="h-4 w-4" />
        </div>

        <div className="relative mt-8 min-h-[190px] sm:min-h-[160px]">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -14 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center"
            >
              <p className="font-serif text-2xl leading-relaxed font-light text-[#1B1310] sm:text-3xl">
                “{current.quote}”
              </p>
              <footer className="mt-6">
                <span className="block text-sm font-medium tracking-[0.14em] uppercase text-[#1B1310]">
                  {current.author}
                </span>
                <span className="mt-1 block text-xs text-[#3A261C]/75">
                  {current.role}
                </span>
              </footer>
            </motion.blockquote>
          </AnimatePresence>
        </div>

        {/* Controls & Dots */}
        <div className="mt-10 flex items-center justify-center gap-5">
          <button
            type="button"
            onClick={() => setIndex((i) => (i - 1 + reviews.length) % reviews.length)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B1310]/15 text-[#1B1310] transition-colors hover:border-[#B8693A] hover:text-[#B8693A]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-2.5">
            {reviews.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`View testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index
                    ? 'w-9 bg-[#B8693A]'
                    : 'w-2.5 bg-[#1B1310]/20 hover:bg-[#1B1310]/40'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIndex((i) => (i + 1) % reviews.length)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#1B1310]/15 text-[#1B1310] transition-colors hover:border-[#B8693A] hover:text-[#B8693A]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
