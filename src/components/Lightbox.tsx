import { useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, CloseIcon } from './Icons';
import type { GalleryPhoto } from '../data/gallery';
import { photoUrl, useEscape, useScrollLock } from '../lib/utils';

interface Props {
  photos: GalleryPhoto[];
  index: number | null;
  onChange: (i: number | null) => void;
}

export default function Lightbox({ photos, index, onChange }: Props) {
  const open = index !== null;
  const closeBtn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => onChange(null), [onChange]);
  const step = useCallback(
    (d: number) => onChange(index === null ? null : (index + d + photos.length) % photos.length),
    [index, onChange, photos.length],
  );

  useEscape(open, close);
  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const h = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, step]);

  const photo = index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-center justify-center bg-espresso/90 p-4 backdrop-blur-sm sm:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && close()}
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
        >
          <button ref={closeBtn} onClick={close} aria-label="Close" className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/30 sm:right-8 sm:top-8">
            <CloseIcon className="h-5 w-5" />
          </button>
          <button onClick={() => step(-1)} aria-label="Previous photo" className="absolute left-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/30 sm:left-8">
            <ChevronLeft className="h-6 w-6" />
          </button>
          <button onClick={() => step(1)} aria-label="Next photo" className="absolute right-3 top-1/2 grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/15 text-cream hover:bg-cream/30 sm:right-8">
            <ChevronRight className="h-6 w-6" />
          </button>

          <AnimatePresence mode="wait">
            <motion.figure
              key={photo.src}
              initial={{ opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.25 }}
              className="max-h-full max-w-full"
            >
              <img
                src={photoUrl(photo.src)}
                alt={photo.alt}
                width={photo.w}
                height={photo.h}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-lift"
                style={{ minWidth: 'min(80vw, 520px)' }}
              />
              <figcaption className="mt-4 text-center text-sm text-cream/80">
                {photo.alt}
                <span className="ml-3 text-cream/50">{(index ?? 0) + 1} / {photos.length}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
