import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "../components/Lightbox";
import { Reveal } from "../components/Reveal";
import { GALLERY } from "../data/gallery";
import { photoUrl } from "../lib/utils";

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

        {/* A deliberate, aligned photo grid — the original photographs stay untouched. */}
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-5 lg:grid-cols-4">
          {GALLERY.map((p, i) => (
            <motion.li
              key={p.src}
              className="min-w-0"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{
                duration: 0.6,
                delay: (i % 4) * 0.05,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <button
                onClick={() => setOpen(i)}
                aria-label={`Enlarge photo: ${p.alt}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-paper shadow-[0_14px_30px_-22px_rgba(74,44,33,0.7)]"
              >
                <img
                  src={photoUrl(p.src)}
                  alt={p.alt}
                  width={p.w}
                  height={p.h}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-espresso/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                <span
                  className="pointer-events-none absolute bottom-3 right-3 grid h-9 w-9 translate-y-2 place-items-center rounded-full bg-cream/90 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
                  aria-hidden="true"
                >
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
          ))}
        </ul>
      </div>
      <Lightbox photos={GALLERY} index={open} onChange={setOpen} />
    </section>
  );
}
