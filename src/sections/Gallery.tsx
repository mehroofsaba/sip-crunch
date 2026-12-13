import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { GALLERY } from "../data/gallery";
import { photoUrl } from "../lib/utils";

// Every desktop row adds up to 12 columns, so the mosaic stays tightly aligned.
const TILE_LAYOUT = [
  { cols: 5, mobileCols: 2 },
  { cols: 2, mobileCols: 1 },
  { cols: 5, mobileCols: 1 },
  { cols: 4, mobileCols: 1 },
  { cols: 4, mobileCols: 1 },
  { cols: 4, mobileCols: 2 },
  { cols: 2, mobileCols: 1 },
  { cols: 4, mobileCols: 1 },
  { cols: 6, mobileCols: 2 },
  { cols: 3, mobileCols: 1 },
  { cols: 3, mobileCols: 1 },
  { cols: 6, mobileCols: 2 },
  { cols: 5, mobileCols: 1 },
  { cols: 7, mobileCols: 1 },
];

export default function Gallery() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="gallery"
      className="relative bg-vanilla px-5 py-24 sm:px-8 sm:py-32"
      aria-labelledby="gallery-title"
    >
      <div className="mx-auto max-w-[1300px]">
        <Reveal className="mb-12 sm:mb-16">
          <p className="eyebrow">Gallery</p>
          <h2
            id="gallery-title"
            className="mt-3 font-serif text-4xl font-semibold leading-[1.05] sm:text-6xl"
          >
            Little <span className="accent text-strawberry-deep">moments.</span>
          </h2>
        </Reveal>

        <ul className="gallery-mosaic">
          {GALLERY.map((p, i) => {
            const tile = TILE_LAYOUT[i % TILE_LAYOUT.length];
            return (
              <motion.li
                key={p.src}
                className="gallery-mosaic__item"
                style={{
                  "--tile-cols": tile.cols,
                  "--tile-mobile-cols": tile.mobileCols,
                } as React.CSSProperties}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{
                  duration: 0.45,
                  delay: (i % 3) * 0.035,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  type="button"
                  onClick={() => setOpen(i)}
                  aria-label={`Enlarge photo: ${p.alt}`}
                  className="gallery-mosaic__photo"
                >
                  <img
                    src={photoUrl(p.src)}
                    alt={p.alt}
                    width={p.w}
                    height={p.h}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                  />
                </button>
              </motion.li>
            );
          })}
        </ul>
      </div>
      <Lightbox photos={GALLERY} index={open} onChange={setOpen} />
    </section>
  );
}
