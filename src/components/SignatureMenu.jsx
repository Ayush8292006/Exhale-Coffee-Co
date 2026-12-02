import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SITE_CONFIG } from '../config/siteConfig';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';

export default function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState(
    SITE_CONFIG.menuCategories[0]
  );
  const prefersReduced = useReducedMotion();

  const items = SITE_CONFIG.menuItems[activeCategory] || [];

  return (
    <section
      id="menu"
      className="relative bg-[#E6D3BA] py-24 text-[#1B1310] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header & Category Tabs */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Signature Menu
              </span>
            </div>

            <SplitTextReveal
              as="h2"
              lines={['Crafted at the bar,', 'poured to order.']}
              className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] sm:text-5xl"
            />
          </div>

          {/* Tabs */}
          <div
            role="tablist"
            aria-label="Menu categories"
            className="inline-flex w-full flex-wrap gap-1.5 rounded-full border border-[#1B1310]/12 bg-[#F5EDE1]/70 p-1.5 sm:w-auto"
          >
            {SITE_CONFIG.menuCategories.map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className={`relative flex-1 rounded-full px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors duration-200 sm:flex-initial ${
                    isSelected
                      ? 'text-[#F5EDE1]'
                      : 'text-[#3A261C] hover:text-[#1B1310]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="menu-tab-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#1B1310]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Swipe Cue */}
        <div className="mt-7 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#3A261C]/70 sm:hidden">
          <span>{items.length} items in {activeCategory}</span>
          <span className="text-[#B8693A]">Swipe →</span>
        </div>

        {/* Cards: Horizontal swipe-snap on mobile, responsive grid on sm+ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:mt-12 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 xl:grid-cols-4"
          >
            {items.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                whileHover={
                  prefersReduced
                    ? {}
                    : {
                        y: -6,
                        transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
                      }
                }
                data-cursor="expand"
                className="group flex w-[78vw] max-w-[300px] shrink-0 snap-center flex-col overflow-hidden rounded-2xl border border-[#1B1310]/8 bg-[#F5EDE1] shadow-[0_12px_32px_rgba(27,19,16,0.06)] transition-shadow duration-300 hover:shadow-[0_22px_48px_rgba(27,19,16,0.12)] sm:w-auto sm:max-w-none"
              >
                <div className="relative overflow-hidden">
                  <SmartImage
                    src={item.image}
                    alt={`${item.name} served at Exhale Coffee Co`}
                    aspectClass="aspect-[4/3]"
                    imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  {item.tag && (
                    <span className="absolute top-3.5 left-3.5 rounded-full bg-[#1B1310]/85 px-3 py-1 text-[10px] font-medium tracking-[0.18em] uppercase text-[#E6D3BA] backdrop-blur-sm">
                      {item.tag}
                    </span>
                  )}
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-xl font-medium text-[#1B1310]">
                        {item.name}
                      </h3>
                      <span className="shrink-0 font-serif text-base font-medium text-[#B8693A]">
                        {item.price}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#3A261C]/80">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#1B1310]/8 pt-3.5 text-[11px] tracking-[0.14em] uppercase text-[#3A261C]/60">
                    <span>{activeCategory} Bar</span>
                    <span className="text-[#8A9A7B]">Freshly Made</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer note */}
        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1B1310]/12 pt-6 text-xs text-[#3A261C]/75 sm:flex-row sm:items-center">
          <p>
            Alternative milks (oat, almond) and single-origin espresso upgrades
            available at the bar.
          </p>
          <span className="tracking-[0.16em] uppercase text-[#B8693A]">
            Seasonal pours rotate weekly
          </span>
        </div>
      </div>
    </section>
  );
}
