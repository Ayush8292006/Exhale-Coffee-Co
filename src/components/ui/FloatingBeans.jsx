import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';

function BeanSvg({ className = '' }) {
  return (
    <svg
      viewBox="0 0 48 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <ellipse
        cx="24"
        cy="32"
        rx="18"
        ry="26"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M24 7C20 18 28 32 24 57"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function FloatingBeans({ variant = 'hero' }) {
  const containerRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const ySlow = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [28, -44]);
  const yMed = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-20, 48]);
  const rotA = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-12, 18]);
  const rotB = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [18, -14]);

  if (variant === 'cta') {
    return (
      <div
        ref={containerRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <motion.div
          style={{ y: ySlow, rotate: rotA }}
          className="absolute top-12 left-[6%] text-[#B8693A]/20"
        >
          <BeanSvg className="h-14 w-10 sm:h-16 sm:w-12" />
        </motion.div>
        <motion.div
          style={{ y: yMed, rotate: rotB }}
          className="absolute right-[8%] bottom-16 text-[#F5EDE1]/12"
        >
          <BeanSvg className="h-20 w-14 sm:h-24 sm:w-16" />
        </motion.div>
        <motion.div
          style={{ y: ySlow, rotate: rotB }}
          className="hidden lg:block absolute top-1/2 right-[22%] text-[#B8693A]/15"
        >
          <BeanSvg className="h-11 w-8" />
        </motion.div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <motion.div
        style={{ y: ySlow, rotate: rotA }}
        className="absolute top-[22%] right-[10%] text-[#F5EDE1]/16"
      >
        <BeanSvg className="h-12 w-9 sm:h-16 sm:w-12" />
      </motion.div>
      <motion.div
        style={{ y: yMed, rotate: rotB }}
        className="hidden md:block absolute bottom-[22%] left-[7%] text-[#B8693A]/22"
      >
        <BeanSvg className="h-16 w-11" />
      </motion.div>
      <motion.div
        style={{ y: ySlow, rotate: rotB }}
        className="hidden lg:block absolute top-[58%] right-[24%] text-[#F5EDE1]/10"
      >
        <BeanSvg className="h-10 w-7" />
      </motion.div>
    </div>
  );
}
