import { Instagram, Mail, Phone, ArrowUp } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Footer() {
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
    <footer className="relative border-t border-[#F5EDE1]/10 bg-[#1B1310] pt-16 pb-24 text-[#F5EDE1] md:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 border-b border-[#F5EDE1]/10 pb-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <div className="flex flex-col leading-none">
              <span className="font-serif text-3xl font-normal tracking-[0.22em] text-[#F5EDE1]">
                EXHALE
              </span>
              <span className="mt-1.5 text-[10px] tracking-[0.34em] uppercase text-[#B8693A]">
                Coffee Co · Roastery &amp; Café
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#E6D3BA]/75">
              {SITE_CONFIG.brand.tagline} Small-batch specialty coffee roasted
              slow in Gurugram for our café bar, home brewers, and hospitality
              partners.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-[#E6D3BA]/55">
              {SITE_CONFIG.location.fullAddress}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-4">
            <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B8693A]">
              Explore
            </span>
            <ul className="mt-4 grid grid-cols-2 gap-y-3 gap-x-4 text-sm text-[#E6D3BA]/80">
              {SITE_CONFIG.navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(link.id);
                    }}
                    className="transition-colors hover:text-[#F5EDE1]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Back to top */}
          <div className="flex flex-col justify-between md:col-span-3 md:items-end">
            <div>
              <span className="text-[11px] font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                Connect
              </span>
              <div className="mt-4 flex items-center gap-3">
                <a
                  href={SITE_CONFIG.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Exhale Coffee Co on Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EDE1]/15 text-[#E6D3BA] transition-colors hover:border-[#B8693A] hover:text-[#F5EDE1]"
                >
                  <Instagram className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  aria-label="Email Exhale Coffee Co"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EDE1]/15 text-[#E6D3BA] transition-colors hover:border-[#B8693A] hover:text-[#F5EDE1]"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={SITE_CONFIG.contact.phoneHref}
                  aria-label="Call Exhale Coffee Co"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EDE1]/15 text-[#E6D3BA] transition-colors hover:border-[#B8693A] hover:text-[#F5EDE1]"
                >
                  <Phone className="h-4 w-4" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollTo('home')}
              className="mt-8 inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#E6D3BA]/70 transition-colors hover:text-[#B8693A]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* Bottom Copyright Row — padded right on desktop to clear floating WhatsApp pill */}
        <div className="mt-8 flex flex-col items-start justify-between gap-3 text-xs text-[#E6D3BA]/55 sm:flex-row sm:items-center md:pr-44">
          <p>© {SITE_CONFIG.brand.year} Exhale Coffee Co. All rights reserved.</p>
          <p className="font-serif italic text-[#E6D3BA]/70">
            Slow down. Exhale.
          </p>
        </div>
      </div>
    </footer>
  );
}
