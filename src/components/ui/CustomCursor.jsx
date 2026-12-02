import { useEffect, useRef, useState } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const mediaPointer = window.matchMedia('(pointer: fine) and (min-width: 1024px)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const check = () => setEnabled(mediaPointer.matches && !mediaMotion.matches);
    check();
    mediaPointer.addEventListener('change', check);
    mediaMotion.addEventListener('change', check);

    return () => {
      mediaPointer.removeEventListener('change', check);
      mediaMotion.removeEventListener('change', check);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let visible = false;
    let expanded = false;
    let rafId = null;

    const onMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        ringX = mouseX;
        ringY = mouseY;
      }
      const target = e.target;
      const interactive = target?.closest?.(
        'a, button, input, textarea, select, [role="button"], [data-cursor="expand"]'
      );
      expanded = Boolean(interactive);
    };

    const onLeave = () => {
      visible = false;
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      if (dotRef.current) {
        dotRef.current.style.opacity = visible ? '1' : '0';
        dotRef.current.style.transform = `translate3d(${mouseX - 3}px, ${mouseY - 3}px, 0)`;
      }
      if (ringRef.current) {
        ringRef.current.style.opacity = visible ? (expanded ? '0.85' : '0.45') : '0';
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0) scale(${
          expanded ? 1.55 : 1
        })`;
      }
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[95] h-9 w-9 rounded-full border border-[#B8693A] bg-[#B8693A]/10 opacity-0 transition-[opacity] duration-200 will-change-transform"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[96] h-1.5 w-1.5 rounded-full bg-[#B8693A] opacity-0 transition-[opacity] duration-200 will-change-transform"
      />
    </>
  );
}
