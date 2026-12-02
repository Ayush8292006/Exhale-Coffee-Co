import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export default function SplitTextReveal({
  lines,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  immediate = false,
}) {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const lineArray = Array.isArray(lines) ? lines : [lines];

  const shouldReveal = immediate || isInView;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lineArray.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  return (
    <Tag ref={containerRef} className={className}>
      {lineArray.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.1em]">
          <motion.span
            className="block will-change-transform"
            initial={{ y: '105%', opacity: 0 }}
            animate={
              shouldReveal ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }
            }
            transition={{
              duration: 0.8,
              delay: delay + index * 0.11,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
