import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { IMAGES } from '../config/images';
import SplitTextReveal from './ui/SplitTextReveal';
import FloatingBeans from './ui/FloatingBeans';

export default function Hero({ introDone }) {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], prefersReduced ? ['0%', '0%'] : ['0%', '16%']);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -64 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-end overflow-hidden bg-[#1B1310] pt-28 pb-16 sm:items-center sm:pt-32 sm:pb-20"
    >
      {/* Background Hero Image with 1.15 -> 1 reveal zoom & scroll parallax */}
      <motion.div
        style={{ y: bgY }}
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.img
          src={IMAGES.hero.main}
          alt={IMAGES.hero.alt}
          loading="eager"
          decoding="sync"
          initial={{ scale: prefersReduced ? 1 : 1.15, opacity: 0.4 }}
          animate={
            introDone
              ? { scale: 1, opacity: 1 }
              : { scale: prefersReduced ? 1 : 1.15, opacity: 0.4 }
          }
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center will-change-transform"
        />
        {/* Warm moody espresso vignette for clear editorial legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#1B1310]/80 via-[#1B1310]/55 to-[#1B1310]/92"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1B1310]/85 via-[#1B1310]/40 to-transparent"
        />
      </motion.div>

      {/* Subtle drifting coffee beans */}
      <FloatingBeans variant="hero" />

      {/* Main Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="max-w-3xl">
          {/* Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#F5EDE1]/15 bg-[#1B1310]/45 px-4 py-1.5 backdrop-blur-sm"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#8A9A7B]" />
            <span className="text-[11px] font-medium tracking-[0.22em] uppercase text-[#E6D3BA]">
              Sector 55, Gurugram · Roastery &amp; Café
            </span>
          </motion.div>

          {/* Headline — masked line by line */}
          {introDone ? (
            <SplitTextReveal
              as="h1"
              immediate
              delay={0.18}
              lines={SITE_CONFIG.brand.heroHeadline}
              className="font-serif text-[2.65rem] leading-[1.06] font-light tracking-[-0.02em] text-[#F5EDE1] sm:text-6xl lg:text-7xl"
            />
          ) : (
            <h1 className="font-serif text-[2.65rem] leading-[1.06] font-light tracking-[-0.02em] text-transparent sm:text-6xl lg:text-7xl">
              {SITE_CONFIG.brand.heroHeadline.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h1>
          )}

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[#E6D3BA]/88 sm:text-lg"
          >
            {SITE_CONFIG.brand.heroSubtext}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{ duration: 0.8, delay: 0.58, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('menu')}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#B8693A] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#a35a30] hover:shadow-[0_10px_28px_rgba(184,105,58,0.35)]"
            >
              <span>Explore Menu</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('beans')}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5EDE1]/35 bg-[#1B1310]/30 px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EDE1] backdrop-blur-sm transition-all duration-300 hover:border-[#E6D3BA] hover:bg-[#F5EDE1]/10"
            >
              Shop Beans
            </button>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator — centered at bottom to stay clear of floating WhatsApp pill */}
      <motion.button
        type="button"
        onClick={() => scrollTo('story')}
        aria-label="Scroll down to Our Story"
        initial={{ opacity: 0 }}
        animate={introDone ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.85 }}
        className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-[#E6D3BA]/75 transition-colors hover:text-[#F5EDE1] sm:flex"
      >
        <span className="text-[10px] tracking-[0.28em] uppercase">
          Slow down
        </span>
        <motion.span
          animate={prefersReduced ? {} : { y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown className="h-4 w-4 text-[#B8693A]" />
        </motion.span>
      </motion.button>
    </section>
  );
}
