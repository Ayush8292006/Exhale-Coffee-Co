import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SITE_CONFIG } from '../config/siteConfig';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';

gsap.registerPlugin(ScrollTrigger);

export default function BeanToCup() {
  const steps = SITE_CONFIG.beanToCupSteps;
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const pinRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const triggerEl = pinRef.current;
      if (!triggerEl) return;

      const st = ScrollTrigger.create({
        trigger: triggerEl,
        start: 'top top',
        end: () => `+=${steps.length * 520}`,
        pin: true,
        scrub: 0.5,
        anticipatePin: 1,
        onUpdate: (self) => {
          setProgress(self.progress);
          const idx = Math.min(
            steps.length - 1,
            Math.floor(self.progress * steps.length)
          );
          setActiveIndex(idx);
        },
      });

      return () => st.kill();
    });

    return () => mm.revert();
  }, [steps.length, prefersReduced]);

  const currentStep = steps[activeIndex] || steps[0];

  return (
    <section
      id="journey"
      className="relative bg-[#F5EDE1] text-[#1B1310]"
      aria-label="From Bean to Cup journey"
    >
      {/* Desktop Pinned Scroll Story (lg+) */}
      <div
        ref={pinRef}
        className="hidden lg:flex lg:min-h-screen lg:items-center lg:py-16"
      >
        <div className="mx-auto w-full max-w-7xl px-10">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            {/* Left Story & Progress Column */}
            <div className="lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span className="h-[1px] w-8 bg-[#B8693A]" />
                <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                  From Bean to Cup
                </span>
              </div>

              <h2 className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] xl:text-5xl">
                Six quiet steps to a cleaner cup.
              </h2>

              {/* Step progress bar + step titles */}
              <div className="mt-8 flex items-stretch gap-6">
                {/* Vertical progress rail */}
                <div className="relative w-[2px] shrink-0 overflow-hidden rounded-full bg-[#1B1310]/12">
                  <div
                    className="w-full origin-top bg-[#B8693A] transition-transform duration-150 will-change-transform"
                    style={{
                      height: '100%',
                      transform: `scaleY(${Math.max(0.08, progress || (activeIndex + 1) / steps.length)})`,
                    }}
                  />
                </div>

                {/* Step navigation pills */}
                <div className="flex flex-1 flex-col gap-2.5">
                  {steps.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    const isPast = idx < activeIndex;
                    return (
                      <button
                        key={step.number}
                        type="button"
                        onClick={() => {
                          setActiveIndex(idx);
                          setProgress((idx + 0.5) / steps.length);
                        }}
                        className={`flex items-baseline gap-4 rounded-xl px-4 py-2.5 text-left transition-all duration-300 ${
                          isActive
                            ? 'bg-[#E6D3BA]/75 text-[#1B1310]'
                            : 'text-[#3A261C]/60 hover:text-[#1B1310]'
                        }`}
                      >
                        <span
                          className={`text-xs font-medium tracking-[0.18em] ${
                            isActive || isPast ? 'text-[#B8693A]' : 'text-[#3A261C]/45'
                          }`}
                        >
                          {step.number}
                        </span>
                        <span className="font-serif text-lg font-medium">
                          {step.title}
                        </span>
                        <span className="ml-auto text-xs text-[#3A261C]/65">
                          {step.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Step Description */}
              <div className="mt-7 min-h-[96px] border-t border-[#1B1310]/12 pt-5">
                <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#B8693A]">
                  Step {currentStep.number} · {currentStep.title}
                </p>
                <p className="mt-2 text-base leading-relaxed text-[#3A261C]/90">
                  {currentStep.description}
                </p>
              </div>
            </div>

            {/* Right Crossfading Image Stage */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-3xl bg-[#E6D3BA] shadow-[0_28px_70px_rgba(27,19,16,0.14)]">
                {steps.map((step, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <div
                      key={step.number}
                      aria-hidden={!isActive}
                      className={`absolute inset-0 transition-[opacity,transform] duration-700 ease-out will-change-transform ${
                        isActive
                          ? 'z-10 scale-100 opacity-100'
                          : 'z-0 scale-[1.04] opacity-0'
                      }`}
                    >
                      <SmartImage
                        src={step.image}
                        alt={`${step.title} — ${step.subtitle}`}
                        className="h-full w-full"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1B1310]/80 via-[#1B1310]/25 to-transparent p-8 text-[#F5EDE1]">
                        <span className="text-[11px] tracking-[0.24em] uppercase text-[#E6D3BA]/80">
                          {step.number} / 0{steps.length}
                        </span>
                        <h3 className="mt-1 font-serif text-3xl font-light">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#E6D3BA]/85">
                          {step.subtitle}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Clean Vertical Story (< lg) */}
      <div className="mx-auto max-w-4xl px-5 py-24 sm:px-8 lg:hidden">
        <div className="mb-4 flex items-center gap-3">
          <span className="h-[1px] w-8 bg-[#B8693A]" />
          <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
            From Bean to Cup
          </span>
        </div>

        <SplitTextReveal
          as="h2"
          lines={['Six quiet steps', 'to a cleaner cup.']}
          className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] sm:text-5xl"
        />

        <div className="relative mt-12 space-y-10 border-l border-[#B8693A]/35 pl-6 sm:pl-8">
          {steps.map((step) => (
            <motion.article
              key={step.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="relative"
            >
              <span
                aria-hidden="true"
                className="absolute top-1.5 -left-[31px] h-3 w-3 rounded-full border-2 border-[#F5EDE1] bg-[#B8693A] sm:-left-[39px]"
              />
              <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#B8693A]">
                Step {step.number} · {step.subtitle}
              </span>
              <h3 className="mt-1 font-serif text-2xl font-medium text-[#1B1310]">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#3A261C]/85">
                {step.description}
              </p>
              <div className="mt-4 overflow-hidden rounded-2xl">
                <SmartImage
                  src={step.image}
                  alt={`${step.title} — ${step.subtitle}`}
                  aspectClass="aspect-[16/10]"
                />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
