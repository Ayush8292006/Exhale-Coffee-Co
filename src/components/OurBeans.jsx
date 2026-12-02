import { useEffect, useRef, useState } from 'react';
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
      <span className="text-[10px] tracking-[0.16em] uppercase text-[#E6D3BA]/70">
        Roast · {level}
      </span>
      <div
        className="flex items-center gap-1.5"
        aria-label={`Roast level ${scale} out of 5`}
      >
        {[1, 2, 3, 4, 5].map((dot) => (
          <span
            key={dot}
            className={`h-1.5 w-1.5 rounded-full transition-colors ${
              dot <= scale ? 'bg-[#B8693A]' : 'bg-[#F5EDE1]/20'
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
  const cardsRef = useRef([]);
  const [scrollProgress, setScrollProgress] = useState(0);
  const prefersReduced = useReducedMotion();
  const beans = SITE_CONFIG.coffeeBeans;

  useEffect(() => {
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const getScrollAmount = () => {
        const containerWidth = section.clientWidth;
        return Math.max(0, track.scrollWidth - containerWidth + 48);
      };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${Math.max(900, getScrollAmount() * 1.15)}`,
          pin: true,
          scrub: 0.85,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            setScrollProgress(self.progress);
          },
        },
      });

      tl.to(track, {
        x: () => -getScrollAmount(),
        ease: 'none',
      });

      // Subtle staggered entrance wave on cards as track moves
      const cardEls = cardsRef.current.filter(Boolean);
      if (cardEls.length) {
        gsap.fromTo(
          cardEls,
          { y: 24, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              once: true,
            },
          }
        );
      }

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      };
    });

    return () => mm.revert();
  }, [prefersReduced]);

  const activeCardNum = Math.min(
    beans.length,
    Math.max(1, Math.round(scrollProgress * (beans.length - 1)) + 1)
  );

  return (
    <section
      id="beans"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#1B1310] py-20 text-[#F5EDE1] lg:flex lg:h-screen lg:min-h-[640px] lg:flex-col lg:justify-center lg:pt-20 lg:pb-8"
    >
      {/* Header */}
      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-2.5 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Our Beans
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              lines={['Small-batch roasts', 'for your home ritual.']}
              className="font-serif text-3xl leading-[1.08] font-light tracking-[-0.02em] text-[#F5EDE1] sm:text-4xl lg:text-[2.6rem]"
            />
          </div>

          <div className="flex items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#E6D3BA]/70">
            <span className="hidden lg:inline">Scroll to explore roasts</span>
            <span className="lg:hidden">Swipe to explore roasts</span>
            <MoveRight className="h-4 w-4 text-[#B8693A]" />
          </div>
        </div>
      </div>

      {/* Horizontal Track (Pinned on lg+, swipe-snap on mobile/tablet) */}
      <div className="mt-7 w-full lg:mt-6">
        <div
          ref={trackRef}
          className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:w-max lg:snap-none lg:gap-6 lg:overflow-visible lg:px-10 lg:pb-0 will-change-transform"
        >
          {beans.map((bean, index) => (
            <motion.article
              key={bean.id}
              ref={(el) => {
                cardsRef.current[index] = el;
              }}
              whileHover={
                prefersReduced
                  ? {}
                  : {
                      y: -6,
                      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                    }
              }
              data-cursor="expand"
              className="group flex w-[82vw] max-w-[340px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-[#F5EDE1]/12 bg-[#251A15] shadow-[0_20px_50px_rgba(0,0,0,0.28)] sm:w-[330px] lg:w-[340px] xl:w-[355px]"
            >
              {/* Bag / Bean Image — 16:10 aspect keeps full card + CTA visible on all laptop heights */}
              <div className="relative overflow-hidden">
                <SmartImage
                  src={bean.image}
                  alt={`${bean.name} — ${bean.origin} specialty coffee beans`}
                  aspectClass="aspect-[16/10]"
                  imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 flex items-center gap-2">
                  <span className="rounded-full bg-[#1B1310]/85 px-2.5 py-1 text-[10px] font-medium tracking-[0.16em] uppercase text-[#E6D3BA] backdrop-blur-sm">
                    0{index + 1} · {bean.origin}
                  </span>
                </div>
                <span className="absolute right-3 bottom-3 rounded-full bg-[#F5EDE1]/92 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#1B1310]">
                  {bean.weight}
                </span>
              </div>

              {/* Card Body — compact, crisp hierarchy so every element + CTA is 100% visible */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-[10px] tracking-[0.18em] uppercase text-[#B8693A]">
                    {bean.subtitle}
                  </p>
                  <div className="mt-1 flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-normal text-[#F5EDE1]">
                      {bean.name}
                    </h3>
                    <span className="shrink-0 font-serif text-base text-[#E6D3BA]">
                      {bean.price}
                    </span>
                  </div>

                  {/* Roast Level Indicator */}
                  <div className="mt-3 border-y border-[#F5EDE1]/10 py-2.5">
                    <RoastMeter level={bean.roastLevel} scale={bean.roastScale} />
                  </div>

                  {/* Tasting Notes */}
                  <div className="mt-3">
                    <span className="text-[10px] tracking-[0.18em] uppercase text-[#E6D3BA]/55">
                      Tasting Notes
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {bean.tastingNotes.map((note) => (
                        <span
                          key={note}
                          className="rounded-full border border-[#E6D3BA]/18 bg-[#1B1310]/55 px-2.5 py-0.5 text-[11px] text-[#E6D3BA]"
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
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-[#B8693A] bg-transparent py-2.5 text-[11px] font-medium tracking-[0.16em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#B8693A]"
                >
                  <span>Enquire / Buy</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Desktop Scroll Progress Bar — padded right to stay clear of floating WhatsApp pill */}
      <div className="mx-auto mt-6 hidden w-full max-w-7xl items-center gap-4 px-10 lg:flex lg:pr-44">
        <span className="text-[11px] font-medium tabular-nums tracking-[0.2em] text-[#B8693A]">
          0{activeCardNum} / 0{beans.length}
        </span>
        <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[#F5EDE1]/12">
          <div
            className="h-full origin-left bg-[#B8693A] transition-transform duration-150 will-change-transform"
            style={{
              transform: `scaleX(${Math.max(0.12, scrollProgress)})`,
            }}
          />
        </div>
        <span className="text-[10px] tracking-[0.22em] uppercase text-[#E6D3BA]/55">
          Roasted Fresh in Sector 55
        </span>
      </div>
    </section>
  );
}
