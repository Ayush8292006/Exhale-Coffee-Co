import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { IMAGES } from '../config/images';
import SplitTextReveal from './ui/SplitTextReveal';
import SmartImage from './ui/SmartImage';

const ASPECT_MAP = {
  tall: 'aspect-[4/5] sm:aspect-[3/4]',
  wide: 'aspect-[4/5] sm:aspect-[16/10]',
  square: 'aspect-[4/5] sm:aspect-square',
};

export default function Gallery() {
  const photos = IMAGES.gallery;
  const [selectedIndex, setSelectedIndex] = useState(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(
    () =>
      setSelectedIndex((i) =>
        i === null ? null : (i - 1 + photos.length) % photos.length
      ),
    [photos.length]
  );
  const next = useCallback(
    () =>
      setSelectedIndex((i) => (i === null ? null : (i + 1) % photos.length)),
    [photos.length]
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [selectedIndex, close, prev, next]);

  return (
    <section
      id="gallery"
      className="relative bg-[#F5EDE1] py-24 text-[#1B1310] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#B8693A]" />
              <span className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8693A]">
                The Experience
              </span>
            </div>
            <SplitTextReveal
              as="h2"
              lines={['Inside the roastery', '& café floor.']}
              className="font-serif text-4xl leading-[1.1] font-light tracking-[-0.02em] text-[#1B1310] sm:text-5xl"
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#3A261C]/80">
            Warm timber, fresh drum roasts, and the quiet rhythm of espresso
            pours. Select any frame to view up close.
          </p>
        </div>

        {/* Mobile Swipe Cue */}
        <div className="mt-8 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase text-[#3A261C]/70 sm:hidden">
          <span>Tap any frame to zoom</span>
          <span className="text-[#B8693A]">Swipe →</span>
        </div>

        {/* Horizontal swipe strip on mobile, Masonry Grid on sm+ */}
        <div className="no-scrollbar -mx-5 mt-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:mx-0 sm:mt-12 sm:block sm:columns-2 sm:gap-5 sm:space-y-5 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3">
          {photos.map((photo, idx) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (idx % 3) * 0.08 }}
              data-cursor="expand"
              className="group relative block w-[78vw] max-w-[300px] shrink-0 snap-center break-inside-avoid overflow-hidden rounded-2xl bg-[#E6D3BA] text-left focus:outline-none sm:w-full sm:max-w-none"
            >
              <SmartImage
                src={photo.src}
                alt={photo.alt}
                aspectClass={ASPECT_MAP[photo.aspect] || 'aspect-[4/5] sm:aspect-[4/3]'}
                imgClassName="transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-[#1B1310]/80 via-[#1B1310]/10 to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="ml-auto flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EDE1]/90 text-[#1B1310]">
                  <Maximize2 className="h-4 w-4" />
                </span>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#F5EDE1]">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="fixed inset-0 z-[92] flex items-center justify-center bg-[#1B1310]/94 p-4 backdrop-blur-md sm:p-8"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close lightbox"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EDE1]/20 bg-[#1B1310]/70 text-[#F5EDE1] transition-colors hover:border-[#B8693A] hover:text-[#B8693A]"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Prev button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Previous image"
              className="absolute left-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EDE1]/20 bg-[#1B1310]/70 text-[#F5EDE1] transition-colors hover:border-[#B8693A] hover:text-[#B8693A] sm:left-6"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Next button */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Next image"
              className="absolute right-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#F5EDE1]/20 bg-[#1B1310]/70 text-[#F5EDE1] transition-colors hover:border-[#B8693A] hover:text-[#B8693A] sm:right-6"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Image Container */}
            <motion.div
              key={photos[selectedIndex].id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] w-full max-w-4xl flex-col items-center"
            >
              <img
                src={photos[selectedIndex].src}
                alt={photos[selectedIndex].alt}
                className="max-h-[72vh] w-auto rounded-2xl object-contain shadow-2xl"
              />
              <div className="mt-4 flex w-full items-center justify-between gap-4 px-2 text-xs text-[#E6D3BA]">
                <p className="font-medium tracking-[0.1em] uppercase">
                  {photos[selectedIndex].caption}
                </p>
                <span className="shrink-0 tabular-nums text-[#E6D3BA]/60">
                  {selectedIndex + 1} / {photos.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
