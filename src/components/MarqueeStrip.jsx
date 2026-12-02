import { SITE_CONFIG } from '../config/siteConfig';

export default function MarqueeStrip() {
  const items = SITE_CONFIG.marqueeItems;

  return (
    <div
      aria-label="Roastery highlights"
      className="relative overflow-hidden border-y border-[#E6D3BA]/12 bg-[#3A261C] py-4 text-[#E6D3BA]"
    >
      <div className="animate-marquee flex items-center">
        {[0, 1, 2, 3].map((groupIdx) => (
          <div
            key={groupIdx}
            aria-hidden={groupIdx > 0}
            className="flex shrink-0 items-center"
          >
            {items.map((item, idx) => (
              <div key={`${groupIdx}-${idx}`} className="flex items-center">
                <span className="px-6 text-xs font-medium tracking-[0.26em] uppercase sm:px-8 sm:text-[13px]">
                  {item}
                </span>
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rotate-45 bg-[#B8693A]"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
