import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, MoveRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';

gsap.registerPlugin(ScrollTrigger);

function RoastMeter({ level, scale }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-[11px] tracking-[0.16em] uppercase text-[#E6D3BA]/65">
        Roast · {level}
      </span>
      <div className="flex items-center gap-1.5" aria-label={`Roast level ${scale} out of 5`}>
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className={`h-2 w-2 rounded-full transition-colors ${
              dot <= scale ? 'bg-[#B8693A]' : 'bg-[#F5EDE1]/18'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export default function OurBeans({ onEnquire }) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () => {
        const containerWidth = section.clientWidth;
        return Math.max(0, track.scrollWidth - containerWidth + 80);
      };

      const tween = gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.9,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced]);

  return (
    <section
      id="beans"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1B1310] py-24 text-[#F5EDE1] lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-20"
    >
      {/* Header */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Our Beans
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              lines={['Small-batch roasts', 'for your home ritual.']}
              className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#F5EDE1] sm:text-5xl"
            />
          </div>

          <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#E6D3BA]/65">
            <span className="hidden lg:inline">Scroll to explore roasts</span>
            <span className="lg:hidden">Swipe to explore roasts</span>
            <MoveRight className="h-4 w-4 text-[#B8693A]" />
          </div>
        </div>
      </div>

      {/* Horizontal Track (Pinned on lg+, swipe-snap on mobile/tablet) */}
      <div className="mt-12 w-full">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:overflow-visible lg:px-10 lg:pb-0 will-change-transform"
        >
          {SITE_CONFIG.coffeeBeans.map((bean, index) => (
            <motion.article
              key={bean.id}
              whileHover={
                prefersReduced
                  ? {}
                  : { y: -6, transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] } }
              }
              data-cursor="expand"
              className="group flex w-[82vw] max-w-[360px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-[#F5EDE1]/10 bg-[#251A15] shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:w-[360px] lg:w-[370px]"
            >
              {/* Bag / Bean Image */}
              <div className="relative overflow-hidden">
                <SmartImage
                  src={bean.image}
                  alt={`${bean.name} — ${bean.origin} specialty coffee beans`}
                  aspectClass="aspect-[4/3]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                  <span className="rounded-full bg-[#1B1310]/85 px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#E6D3BA] backdrop-blur-sm">
                    0{index + 1} · {bean.origin}
                  </span>
                </div>
                <span className="absolute right-3.5 bottom-3.5 rounded-full bg-[#F5EDE1]/92 px-3 py-1 text-[10px] font-medium tracking-[0.14em] uppercase text-[#1B1310]">
                  {bean.weight}
                </span>
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#B8693A]">
                    {bean.subtitle}
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-2xl font-normal text-[#F5EDE1]">
                      {bean.name}
                    </h3>
                    <span className="shrink-0 font-serif text-lg text-[#E6D3BA]">
                      {bean.price}
                    </span>
                  </div>

                  {/* Roast Level Indicator */}
                  <div className="mt-4 border-y border-[#F5EDE1]/10 py-3">
                    <RoastMeter level={bean.roastLevel} scale={bean.roastScale} />
                  </div>

                  {/* Tasting Notes */}
                  <div className="mt-4">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#E6D3BA]/55">
                      Tasting Notes
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {bean.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-[#E6D3BA]/18 bg-[#1B1310]/55 px-3 py-1 text-xs text-[#E6D3BA]"
                        >
                          {note}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onEnquire?.(
                      'Coffee Beans Order',
                      `I would like to enquire about ${bean.name} (${bean.weight}).`
                    )
                  }
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded-full border border-[#B8693A] bg-transparent py-3 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#B8693A]"
                >
                  <span>Enquire / Buy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
