import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { GALLERY } from "../data/gallery";
import { photoUrl } from "../lib/utils";

// An art-directed mosaic: varied tile sizes, but shared edges and gutters.
// The image itself uses contain, so the original photograph is never cropped.
const TILE_LAYOUT = [
  { cols: 6, rows: 2, mobileCols: 2, mobileRows: 2 },
  { cols: 3, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 3, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 4, rows: 2, mobileCols: 1, mobileRows: 1 },
  { cols: 4, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 4, rows: 2, mobileCols: 2, mobileRows: 2 },
  { cols: 3, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 3, rows: 2, mobileCols: 1, mobileRows: 1 },
  { cols: 6, rows: 2, mobileCols: 2, mobileRows: 1 },
  { cols: 4, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 4, rows: 2, mobileCols: 1, mobileRows: 2 },
  { cols: 4, rows: 2, mobileCols: 2, mobileRows: 1 },
  { cols: 5, rows: 2, mobileCols: 1, mobileRows: 1 },
  { cols: 7, rows: 2, mobileCols: 2, mobileRows: 1 },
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
            const layout = TILE_LAYOUT[i % TILE_LAYOUT.length];
            return (
              <motion.li
                key={p.src}
                className="gallery-mosaic__item"
                style={{
                  "--tile-cols": layout.cols,
                  "--tile-rows": layout.rows,
                  "--tile-mobile-cols": layout.mobileCols,
                  "--tile-mobile-rows": layout.mobileRows,
                } as React.CSSProperties}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{
                  duration: 0.55,
                  delay: (i % 4) * 0.045,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <button
                  onClick={() => setOpen(i)}
                  aria-label={`Enlarge photo: ${p.alt}`}
                  className="gallery-mosaic__photo group"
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
                  <span className="gallery-mosaic__zoom" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <path d="M14 4h6v6M10 20H4v-6M20 4l-7 7M4 20l7-7" />
                    </svg>
                  </span>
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
