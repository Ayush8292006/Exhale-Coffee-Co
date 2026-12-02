import { MessageCircle, Phone, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function FloatingActions() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill
  )}`;

  return (
    <>
      {/* Floating WhatsApp Button — sits cleanly above mobile sticky bar on small screens */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Exhale Coffee Co on WhatsApp"
        className="group fixed right-4 bottom-20 z-40 flex items-center gap-2.5 rounded-full border border-[#B8693A]/40 bg-[#1B1310] px-4 py-3 text-[#F5EDE1] shadow-[0_10px_28px_rgba(27,19,16,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B8693A] hover:bg-[#3A261C] md:right-7 md:bottom-7"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#8A9A7B] opacity-75" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#8A9A7B]" />
        </span>
        <MessageCircle className="h-4 w-4 text-[#E6D3BA]" />
        <span className="hidden text-xs font-medium tracking-[0.12em] uppercase sm:inline">
          WhatsApp
        </span>
      </a>

      {/* Sticky Mobile "Call / Directions" Bar */}
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed right-0 bottom-0 left-0 z-40 grid grid-cols-2 border-t border-[#F5EDE1]/12 bg-[#1B1310]/96 backdrop-blur-md md:hidden"
      >
        <a
          href={SITE_CONFIG.contact.phoneHref}
          className="flex items-center justify-center gap-2 border-r border-[#F5EDE1]/12 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5EDE1] transition-colors active:bg-[#3A261C]"
        >
          <Phone className="h-3.5 w-3.5 text-[#B8693A]" />
          <span>Call Us</span>
        </a>
        <a
          href={SITE_CONFIG.location.mapsQueryUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5EDE1] transition-colors active:bg-[#3A261C]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#B8693A]" />
          <span>Directions</span>
        </a>
      </div>
    </>
  );
}
