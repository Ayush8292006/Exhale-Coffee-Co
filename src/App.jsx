import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import OpeningIntro from './components/OpeningIntro';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeStrip from './components/MarqueeStrip';
import OurStory from './components/OurStory';
import SignatureMenu from './components/SignatureMenu';
import OurBeans from './components/OurBeans';
import BeanToCup from './components/BeanToCup';
import Wholesale from './components/Wholesale';
import StatsBand from './components/StatsBand';
import Gallery from './components/Gallery';
import Testimonials from './components/Testimonials';
import VisitUs from './components/VisitUs';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import CustomCursor from './components/ui/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [introDone, setIntroDone] = useState(false);
  const [enquiryPrefill, setEnquiryPrefill] = useState(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;
    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Refresh ScrollTrigger once fonts/layout settle
    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    return () => {
      clearTimeout(refreshTimer);
      gsap.ticker.remove(tick);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
    setTimeout(() => ScrollTrigger.refresh(), 120);
  }, []);

  const handleEnquire = useCallback((type, message) => {
    setEnquiryPrefill({ type, message, ts: Date.now() });
    const target = document.getElementById('visit');
    if (!target) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Subtle 3.5% film-grain overlay */}
      <div className="film-grain-overlay" aria-hidden="true" />

      {/* Desktop-only copper cursor follower */}
      <CustomCursor />

      {/* Once-per-session opening animation */}
      <OpeningIntro onComplete={handleIntroComplete} />

      {/* 1. Navbar */}
      <Navbar introDone={introDone} />

      <main className="relative overflow-x-clip">
        {/* 2. Hero */}
        <Hero introDone={introDone} />

        {/* 3. Marquee Strip */}
        <MarqueeStrip />

        {/* 4. Our Story */}
        <OurStory />

        {/* 5. Signature Menu */}
        <SignatureMenu />

        {/* 6. Our Beans (Pinned Horizontal on Desktop, Swipe-Snap on Mobile) */}
        <OurBeans onEnquire={handleEnquire} />

        {/* 7. From Bean to Cup (Pinned Scroll Story) */}
        <BeanToCup />

        {/* 8. Wholesale & Roastery */}
        <Wholesale onEnquire={handleEnquire} />

        {/* 9. Stats Band */}
        <StatsBand />

        {/* 10. Experience / Gallery with Lightbox */}
        <Gallery />

        {/* 11. Testimonials */}
        <Testimonials />

        {/* 12. Visit Us / Contact */}
        <VisitUs prefill={enquiryPrefill} />
      </main>

      {/* 13. Footer */}
      <Footer />

      {/* Floating WhatsApp & Sticky Mobile Call / Directions Bar */}
      <FloatingActions />
    </MotionConfig>
  );
}
