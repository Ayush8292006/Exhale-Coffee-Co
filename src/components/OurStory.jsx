import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { IMAGES } from '../config/images';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';

const PILLARS = [
  {
    title: 'Small-Batch Drum Roasting',
    text: 'Every lot is profiled in modest batches so natural sweetness develops cleanly—never rushed, never charred.',
  },
  {
    title: 'A Quiet Pause in Gurugram',
    text: 'Designed as an antidote to hurried days on Golf Course Road: warm timber, unhurried pours, and space to breathe.',
  },
  {
    title: 'Honest Estate Sourcing',
    text: 'We cup seasonal Indian single origins and curated blends directly for clarity, balance, and daily drinkability.',
  },
];

export default function OurStory() {
  const sectionRef = useRef(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const yImageMain = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [26, -34]);
  const yImageFloat = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-18, 36]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F5EDE1] py-24 text-[#1B1310] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative Column */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6 }}
              className="mb-4 flex items-center gap-3"
            >
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Our Story
              </span>
            </motion.div>

            <SplitTextReveal
              as="h2"
              lines={['Why we named it', 'Exhale.']}
              className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] sm:text-5xl lg:text-[3.35rem]"
            />

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-7 space-y-5 text-base leading-relaxed text-[#3A261C]/90 sm:text-[17px]"
            >
              <p>
                Most coffee is treated like fuel—ordered in a rush, gulped between
                meetings, forgotten by noon. We built Exhale Coffee Co around the
                opposite instinct: that the best moment in a crowded day is the
                quiet breath you take before the first sip.
              </p>
              <p>
                From our roastery and café-store in Sector 55, Gurugram, we roast
                specialty coffee slowly, let each batch rest to peak aroma, and
                brew it with patience—whether you sit at our bar, carry a bag home,
                or serve our beans across your own hospitality counter.
              </p>
            </motion.div>

            {/* Three subtle editorial pillars — horizontal swipe on mobile, 3-col on sm+ */}
            <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto border-t border-[#1B1310]/12 px-5 pt-7 pb-2 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-6 sm:overflow-visible sm:px-0 sm:pt-8 sm:pb-0">
              {PILLARS.map((pillar, i) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, delay: 0.1 * i }}
                  className="w-[74vw] max-w-[260px] shrink-0 snap-center rounded-2xl border border-[#1B1310]/8 bg-[#E6D3BA]/40 p-4 sm:w-auto sm:max-w-none sm:rounded-none sm:border-0 sm:bg-transparent sm:p-0"
                >
                  <span className="text-[11px] font-medium tracking-[0.2em] text-[#B8693A]">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-medium text-[#1B1310]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#3A261C]/80">
                    {pillar.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Parallax Collage */}
          <div className="relative lg:col-span-6">
            <div className="grid grid-cols-12 items-start gap-4 sm:gap-6">
              {/* Primary large clip-path revealed image */}
              <motion.div
                style={{ y: yImageMain }}
                initial={
                  prefersReduced
                    ? { opacity: 1 }
                    : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.2 }
                }
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
                className="col-span-8 overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(27,19,16,0.12)]"
              >
                <SmartImage
                  src={IMAGES.story.barista}
                  alt={IMAGES.story.baristaAlt}
                  aspectClass="aspect-[3/4]"
                />
              </motion.div>

              {/* Stacked secondary images with subtle opposite parallax */}
              <motion.div
                style={{ y: yImageFloat }}
                className="col-span-4 mt-10 flex flex-col gap-4 sm:mt-16 sm:gap-6"
              >
                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.2 }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.95, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(27,19,16,0.1)]"
                >
                  <SmartImage
                    src={IMAGES.story.beans}
                    alt={IMAGES.story.beansAlt}
                    aspectClass="aspect-square"
                  />
                </motion.div>

                <motion.div
                  initial={
                    prefersReduced
                      ? { opacity: 1 }
                      : { clipPath: 'inset(12% 0% 12% 0%)', opacity: 0.2 }
                  }
                  whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.95, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden rounded-2xl shadow-[0_18px_40px_rgba(27,19,16,0.1)]"
                >
                  <SmartImage
                    src={IMAGES.story.roaster}
                    alt={IMAGES.story.roasterAlt}
                    aspectClass="aspect-[4/5]"
                  />
                </motion.div>
              </motion.div>
            </div>

            {/* Subtle editorial caption tag */}
            <div className="mt-6 flex items-center justify-between border-t border-[#1B1310]/12 pt-4 text-xs text-[#3A261C]/75">
              <span className="tracking-[0.18em] uppercase">Roastery &amp; Slow Bar</span>
              <span className="font-serif italic text-[#B8693A]">
                Slow down. Exhale.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
