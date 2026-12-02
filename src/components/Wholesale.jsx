import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';
import { IMAGES } from '../config/images';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';
import FloatingBeans from './ui/FloatingBeans';

const AUDIENCES = ['Cafés', 'Restaurants', 'Offices', 'Boutique Hotels'];

export default function Wholesale({ onEnquire }) {
  const prefersReduced = useReducedMotion();

  return (
    <section
      id="wholesale"
      className="relative overflow-hidden bg-[#1B1310] py-24 text-[#F5EDE1] sm:py-32"
    >
      {/* Subtle drifting beans */}
      <FloatingBeans variant="cta" />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Pitch + Editorial Image */}
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Wholesale &amp; Roastery
              </span>
            </div>

            <SplitTextReveal
              as="h2"
              lines={['Roasting for spaces', 'that care about the cup.']}
              className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#F5EDE1] sm:text-5xl"
            />

            <p className="mt-6 text-base leading-relaxed text-[#E6D3BA]/82">
              Whether you run a neighbourhood café, a fine-dining kitchen, a
              modern workspace, or a boutique hotel, our Sector 55 roastery
              supplies freshly roasted beans backed by hands-on training and
              dependable dispatch.
            </p>

            {/* Audience tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              {AUDIENCES.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#E6D3BA]/20 bg-[#3A261C]/50 px-3.5 py-1.5 text-xs tracking-[0.12em] uppercase text-[#E6D3BA]"
                >
                  {item}
                </span>
              ))}
            </div>

            {/* Roastery Image */}
            <motion.div
              initial={
                prefersReduced
                  ? { opacity: 1 }
                  : { clipPath: 'inset(10% 0% 10% 0%)', opacity: 0.25 }
              }
              whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="mt-9 overflow-hidden rounded-2xl border border-[#F5EDE1]/10"
            >
              <SmartImage
                src={IMAGES.wholesale.roastery}
                alt={IMAGES.wholesale.roasteryAlt}
                aspectClass="aspect-[16/10]"
              />
            </motion.div>
          </div>

          {/* Right Column: Structured Benefits + CTA */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#F5EDE1]/10 bg-[#251A15]/85 p-7 sm:p-10">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#E6D3BA]/65">
                  Partner Advantages
                </span>
                <span className="text-[10px] tracking-[0.18em] uppercase text-[#B8693A] sm:hidden">
                  Swipe →
                </span>
              </div>

              <ul className="no-scrollbar -mx-2 mt-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-2 pb-2 sm:mx-0 sm:mt-6 sm:block sm:snap-none sm:divide-y sm:divide-[#F5EDE1]/10 sm:overflow-visible sm:px-0 sm:pb-0">
                {SITE_CONFIG.wholesaleBenefits.map((benefit, idx) => (
                  <motion.li
                    key={benefit.title}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.5, delay: idx * 0.07 }}
                    className="flex w-[76vw] max-w-[280px] shrink-0 snap-center items-start gap-3.5 rounded-2xl border border-[#F5EDE1]/10 bg-[#1B1310]/65 p-4 sm:w-auto sm:max-w-none sm:gap-4 sm:rounded-none sm:border-0 sm:bg-transparent sm:px-0 sm:py-5 sm:first:pt-2 sm:last:pb-2"
                  >
                    <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#B8693A]/60 bg-[#B8693A]/15 text-[#B8693A]">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <div>
                      <h3 className="font-serif text-xl font-normal text-[#F5EDE1]">
                        {benefit.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#E6D3BA]/75">
                        {benefit.description}
                      </p>
                    </div>
                  </motion.li>
                ))}
              </ul>

              {/* Wholesale CTA */}
              <div className="mt-8 flex flex-col items-start justify-between gap-5 border-t border-[#F5EDE1]/12 pt-7 sm:flex-row sm:items-center">
                <div>
                  <p className="font-serif text-lg text-[#F5EDE1]">
                    Request sample bags &amp; wholesale pricing
                  </p>
                  <p className="mt-0.5 text-xs text-[#E6D3BA]/65">
                    Tasting sessions available at our Sector 55 roastery.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onEnquire?.(
                      'Wholesale Partnership',
                      'We are interested in partnering with Exhale Coffee Co for wholesale coffee supply.'
                    )
                  }
                  className="group inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#B8693A] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#a35a30] hover:shadow-[0_10px_28px_rgba(184,105,58,0.35)]"
                >
                  <span>Become a Wholesale Partner</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
