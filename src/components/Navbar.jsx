import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

export default function Navbar({ introDone }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = SITE_CONFIG.navLinks.map((l) => l.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -14 }}
        animate={introDone ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
        transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 right-0 left-0 z-50 transition-[background-color,border-color,padding,box-shadow] duration-300 ${
          scrolled
            ? 'border-b border-[#1B1310]/10 bg-[#F5EDE1]/92 py-3.5 shadow-[0_8px_30px_rgba(27,19,16,0.06)] backdrop-blur-md'
            : 'border-b border-transparent bg-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">
          {/* Logo Wordmark */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, 'home')}
            className="group flex flex-col leading-none"
            aria-label="Exhale Coffee Co Home"
          >
            <span
              className={`font-serif text-xl font-medium tracking-[0.2em] transition-colors duration-300 sm:text-2xl ${
                scrolled ? 'text-[#1B1310]' : 'text-[#F5EDE1]'
              }`}
            >
              EXHALE
            </span>
            <span
              className={`mt-1 text-[9px] tracking-[0.34em] uppercase transition-colors duration-300 ${
                scrolled ? 'text-[#B8693A]' : 'text-[#E6D3BA]/80'
              }`}
            >
              Coffee Co
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 lg:flex xl:gap-9"
          >
            {SITE_CONFIG.navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.08em] uppercase transition-colors duration-200 ${
                    scrolled
                      ? isActive
                        ? 'text-[#1B1310]'
                        : 'text-[#3A261C]/75 hover:text-[#1B1310]'
                      : isActive
                        ? 'text-[#F5EDE1]'
                        : 'text-[#F5EDE1]/75 hover:text-[#F5EDE1]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[1.5px] bg-[#B8693A]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href="#visit"
              onClick={(e) => handleNavClick(e, 'visit')}
              className="hidden items-center gap-1.5 rounded-full bg-[#B8693A] px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#F5EDE1] transition-all duration-300 hover:bg-[#a35a30] hover:shadow-[0_6px_20px_rgba(184,105,58,0.3)] sm:inline-flex"
            >
              <span>Order / Visit</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                scrolled
                  ? 'border-[#1B1310]/15 text-[#1B1310] hover:bg-[#1B1310]/5'
                  : 'border-[#F5EDE1]/25 text-[#F5EDE1] hover:bg-[#F5EDE1]/10'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Full-Screen Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#1B1310] px-6 py-6 text-[#F5EDE1] lg:hidden"
          >
            {/* Header inside mobile menu */}
            <div className="flex items-center justify-between">
              <div className="flex flex-col leading-none">
                <span className="font-serif text-xl tracking-[0.22em] text-[#F5EDE1]">
                  EXHALE
                </span>
                <span className="mt-1 text-[9px] tracking-[0.34em] uppercase text-[#B8693A]">
                  Coffee Co
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EDE1]/20 text-[#F5EDE1]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Links */}
            <nav aria-label="Mobile Navigation" className="my-auto flex flex-col gap-5 py-8">
              {SITE_CONFIG.navLinks.map((link, idx) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => handleNavClick(e, link.id)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 + idx * 0.05, duration: 0.45 }}
                  className="group flex items-baseline justify-between border-b border-[#F5EDE1]/10 pb-3"
                >
                  <span className="font-serif text-3xl font-light text-[#F5EDE1] transition-colors group-hover:text-[#B8693A]">
                    {link.label}
                  </span>
                  <span className="text-xs tracking-[0.2em] text-[#B8693A]/80">
                    0{idx + 1}
                  </span>
                </motion.a>
              ))}
            </nav>

            {/* Footer details inside mobile menu */}
            <div className="space-y-4 border-t border-[#F5EDE1]/10 pt-5">
              <p className="text-xs leading-relaxed text-[#E6D3BA]/75">
                {SITE_CONFIG.location.fullAddress}
              </p>
              <a
                href="#visit"
                onClick={(e) => handleNavClick(e, 'visit')}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-[#B8693A] py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EDE1]"
              >
                Order / Visit Us
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
