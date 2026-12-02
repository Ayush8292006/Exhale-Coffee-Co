import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';

function CountUpNumber({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReduced) {
      setDisplay(value);
      return;
    }

    const duration = 1400;
    const start = performance.now();
    let rafId;

    const step = (now) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / duration);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(Math.round(eased * value));
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

export default function StatsBand() {
  return (
    <section
      aria-label="Roastery metrics"
      className="border-y border-[#E6D3BA]/12 bg-[#3A261C] py-16 text-[#F5EDE1] sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-2 gap-y-10 gap-x-6 lg:grid-cols-4 lg:gap-8">
          {SITE_CONFIG.stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`flex flex-col items-start lg:px-4 ${
                idx > 0 ? 'lg:border-l lg:border-[#E6D3BA]/15' : ''
              }`}
            >
              <span className="font-serif text-4xl font-light tracking-[-0.02em] text-[#F5EDE1] sm:text-5xl">
                <CountUpNumber value={stat.value} suffix={stat.suffix} />
              </span>
              <span className="mt-2 text-xs tracking-[0.18em] uppercase text-[#E6D3BA]/75">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
