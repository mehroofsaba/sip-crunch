import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  BlankPage,
  CategoryPage,
  ClosingPage,
  IntroPage,
  chunkItems,
  type PageDef,
} from "./pages";
import { ChevronLeft, ChevronRight } from "../Icons";
import { CATEGORIES, itemsIn, type CategoryId } from "../../data/menu";
import {
  OPEN_CATEGORY_EVENT,
  clamp,
  cn,
  useMediaQuery,
  useReducedMotion,
} from "../../lib/utils";

const EASE = [0.645, 0.045, 0.355, 1] as const;

/* ------------------------- one physical sheet of paper ------------------------- */

function Sheet({
  idx,
  total,
  flipped,
  delay,
  front,
  back,
  instant,
  frontLive,
  backLive,
}: {
  idx: number;
  total: number;
  flipped: boolean;
  delay: number;
  front: ReactNode;
  back: ReactNode;
  instant: boolean;
  frontLive: boolean;
  backLive: boolean;
}) {
  const rot = useMotionValue(flipped ? -180 : 0);
  // A sheet changes which pile it belongs to as it passes vertical, so stacking stays physical.
  const z = useTransform(rot, (v) => (v < -90 ? 10 + idx : 10 + total - idx));
  const curl = useTransform(rot, [-180, -90, 0], [0, 0.4, 0]);

  useEffect(() => {
    const controls = animate(rot, flipped ? -180 : 0, {
      duration: instant ? 0 : 1.05,
      delay: instant ? 0 : delay,
      ease: EASE,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flipped]);

  return (
    <motion.div
      className="absolute left-1/2 top-0 h-full w-1/2"
      style={{
        rotateY: rot,
        zIndex: z,
        transformOrigin: "left center",
        transformStyle: "preserve-3d",
      }}
    >
      <div
        className="absolute inset-0"
        style={{ backfaceVisibility: "hidden" }}
        inert={!frontLive}
      >
        {front}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-r from-espresso/60 to-transparent"
          style={{ opacity: curl }}
        />
      </div>
      <div
        className="absolute inset-0"
        style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
        inert={!backLive}
      >
        {back}
        <motion.div
          className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-l from-espresso/60 to-transparent"
          style={{ opacity: curl }}
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------ book ------------------------------------ */

export default function MenuBook() {
  const reduced = useReducedMotion();
  const single = useMediaQuery("(max-width: 819px)");

  const pages = useMemo<PageDef[]>(() => {
    const arr: PageDef[] = [{ kind: "intro" }];
    for (const cat of CATEGORIES) {
      const chunks = chunkItems(itemsIn(cat.id), 4);
      chunks.forEach((items, i) =>
        arr.push({
          kind: "cat",
          cat,
          items,
          part: i + 1,
          parts: chunks.length,
        }),
      );
    }
    if ((arr.length + 1) % 2) arr.push({ kind: "blank" });
    arr.push({ kind: "closing" });
    return arr;
  }, []);

  const lastPage = pages.length - 1;
  const lastSpread = pages.length / 2 - 1; // spread s shows pages[2s] | pages[2s+1]
  const sheetCount = lastSpread; // sheet j: front = pages[2j+1], back = pages[2j+2]

  const [spread, setSpread] = useState(0);
  const [page, setPage] = useState(0); // single-page mode
  const fromSpread = useRef(0);
  const dir = useRef(1);
  const bookRef = useRef<HTMLDivElement>(null);

  const goSpread = useCallback(
    (t: number) => {
      const target = clamp(Math.round(t), 0, lastSpread);
      setSpread((cur) => {
        fromSpread.current = cur;
        return target;
      });
    },
    [lastSpread],
  );

  const goPage = useCallback(
    (t: number) => {
      const target = clamp(Math.round(t), 0, lastPage);
      setPage((cur) => {
        dir.current = target >= cur ? 1 : -1;
        return target;
      });
    },
    [lastPage],
  );

  const next = () => (single ? goPage(page + 1) : goSpread(spread + 1));
  const prev = () => (single ? goPage(page - 1) : goSpread(spread - 1));
  const canPrev = single ? page > 0 : spread > 0;
  const canNext = single ? page < lastPage : spread < lastSpread;

  const pageOfCategory = useCallback(
    (id: CategoryId) =>
      pages.findIndex((p) => p.kind === "cat" && p.cat.id === id),
    [pages],
  );

  const openCategory = useCallback(
    (id: CategoryId) => {
      const p = pageOfCategory(id);
      if (p < 0) return;
      if (single) goPage(p);
      else goSpread(Math.floor(p / 2));
    },
    [pageOfCategory, single, goPage, goSpread],
  );

  // Navbar dropdown / search can ask the book to open a category.
  useEffect(() => {
    const h = (e: Event) =>
      openCategory(
        (e as CustomEvent<{ category: CategoryId }>).detail.category,
      );
    window.addEventListener(OPEN_CATEGORY_EVENT, h);
    return () => window.removeEventListener(OPEN_CATEGORY_EVENT, h);
  }, [openCategory]);

  // Keep both layouts consistent when the viewport crosses the breakpoint.
  useEffect(() => {
    if (single) setPage(spread * 2);
    else setSpread(Math.floor(page / 2));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [single]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      next();
    }
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      prev();
    }
  };

  // swipe / drag to turn
  const start = useRef<{ x: number; y: number } | null>(null);
  const onDown = (e: PointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const onUp = (e: PointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x,
      dy = e.clientY - s.y;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5)
      (dx < 0 ? next : prev)();
  };

  const renderPage = (def: PageDef, side: "left" | "right"): ReactNode => {
    const number = pages.indexOf(def) + 1;
    switch (def.kind) {
      case "intro":
        return <IntroPage />;
      case "cat":
        return <CategoryPage def={def} number={number} side={side} />;
      case "closing":
        return (
          <ClosingPage goFirst={() => (single ? goPage(0) : goSpread(0))} />
        );
      default:
        return <BlankPage side={side} />;
    }
  };

  const visiblePages = single ? [page] : [spread * 2, spread * 2 + 1];
  const activeCats = new Set(
    visiblePages.map((i) => {
      const p = pages[i];
      return p?.kind === "cat" ? p.cat.id : null;
    }),
  );

  const delayFor = (j: number) => {
    const from = fromSpread.current;
    const forward = spread > from;
    const d = forward ? j - from : from - 1 - j;
    return clamp(d, 0, 6) * 0.16;
  };

  return (
    <div className="w-full">
      {/* bookmark chips */}
      <div
        className="mx-auto mb-8 flex max-w-4xl flex-wrap justify-center gap-2 px-4"
        role="tablist"
        aria-label="Menu categories"
      >
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={activeCats.has(c.id)}
            onClick={() => openCategory(c.id)}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5",
              activeCats.has(c.id)
                ? "bg-espresso text-cream shadow-soft"
                : "bg-cream/85 text-espresso hover:bg-cream",
            )}
          >
            <span
              className="mr-2 inline-block h-2 w-2 rounded-full align-middle"
              style={{ background: c.accent }}
            />
            {c.name}
          </button>
        ))}
      </div>

      {/* the table + book */}
      <div
        ref={bookRef}
        tabIndex={0}
        role="region"
        aria-label="Menu book. Use the left and right arrow keys, the arrow buttons or swipe to turn pages."
        onKeyDown={onKey}
        onPointerDown={onDown}
        onPointerUp={onUp}
        className="relative mx-auto flex justify-center px-2 pb-10 outline-offset-8"
        style={
          {
            "--pw": single ? "min(86vw, 500px)" : "min(660px, 45.5vw)",
            fontSize: "calc(var(--pw) / 40)",
            touchAction: "pan-y",
          } as CSSProperties
        }
      >
        <div
          className="relative"
          style={{
            width: single ? "var(--pw)" : "calc(var(--pw) * 2)",
            height: "calc(var(--pw) * 1.16)",
            perspective: "2800px",
          }}
        >
          {/* leather cover + soft shadow on the table */}
          <div
            aria-hidden="true"
            className="absolute -inset-[1.3em] rounded-[1.2em] bg-gradient-to-b from-[#6a3f2b] to-[#4a2a1b]"
            style={{
              boxShadow:
                "0 3.5em 4em -1.5em rgba(40,20,10,0.6), inset 0 0 0 0.12em rgba(255,220,180,0.15)",
            }}
          />

          {single ? (
            <div
              className="absolute inset-0"
              style={{
                boxShadow:
                  "0.1em 0 0 #eadfc9, 0.2em 0.1em 0 #d8c9ac, 0.3em 0.2em 0 #eadfc9, 0.4em 0.3em 0 #d8c9ac",
              }}
            >
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={page}
                  className="absolute inset-0"
                  style={{ transformOrigin: "left center" }}
                  initial={
                    reduced
                      ? { opacity: 0 }
                      : {
                          rotateY: dir.current > 0 ? 70 : -70,
                          opacity: 0,
                          x: dir.current > 0 ? 30 : -30,
                        }
                  }
                  animate={{ rotateY: 0, opacity: 1, x: 0 }}
                  exit={
                    reduced
                      ? { opacity: 0 }
                      : {
                          rotateY: dir.current > 0 ? -70 : 70,
                          opacity: 0,
                          x: dir.current > 0 ? -30 : 30,
                        }
                  }
                  transition={{ duration: reduced ? 0 : 0.6, ease: EASE }}
                >
                  {renderPage(pages[page], page % 2 === 0 ? "left" : "right")}
                </motion.div>
              </AnimatePresence>
            </div>
          ) : (
            <div
              className="absolute inset-0"
              style={{ transformStyle: "preserve-3d" }}
            >
              {/* static left page + stacked edges */}
              <div
                className="absolute left-0 top-0 h-full w-1/2"
                inert={spread !== 0}
                style={{
                  zIndex: 1,
                  boxShadow:
                    "-0.1em 0 0 #eadfc9, -0.2em 0.1em 0 #d8c9ac, -0.3em 0.2em 0 #eadfc9, -0.4em 0.3em 0 #d8c9ac, -0.5em 0.4em 0 #eadfc9",
                }}
              >
                {renderPage(pages[0], "left")}
              </div>
              {/* static right page revealed after the last sheet turns */}
              <div
                className="absolute right-0 top-0 h-full w-1/2"
                inert={spread !== lastSpread}
                style={{
                  zIndex: 1,
                  boxShadow:
                    "0.1em 0 0 #eadfc9, 0.2em 0.1em 0 #d8c9ac, 0.3em 0.2em 0 #eadfc9, 0.4em 0.3em 0 #d8c9ac, 0.5em 0.4em 0 #eadfc9",
                }}
              >
                {renderPage(pages[lastPage], "right")}
              </div>

              {Array.from({ length: sheetCount }, (_, j) => (
                <Sheet
                  key={j}
                  idx={j}
                  total={sheetCount}
                  flipped={j < spread}
                  delay={delayFor(j)}
                  instant={reduced}
                  frontLive={j === spread}
                  backLive={j === spread - 1}
                  front={renderPage(pages[2 * j + 1], "right")}
                  back={renderPage(pages[2 * j + 2], "left")}
                />
              ))}

              {/* spine crease */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-0 h-full w-[1.6em] -translate-x-1/2"
                style={{
                  zIndex: 5,
                  background:
                    "linear-gradient(90deg, transparent, rgba(74,44,33,0.28) 45%, rgba(74,44,33,0.4) 50%, rgba(74,44,33,0.28) 55%, transparent)",
                }}
              />
            </div>
          )}

          {/* sticky-note hint on the very first spread (desktop) */}
          <AnimatePresence>
            {!single && spread === 0 && (
              <motion.button
                onClick={next}
                initial={{ opacity: 0, x: 20, rotate: 0 }}
                animate={{ opacity: 1, x: 0, rotate: -4 }}
                exit={{ opacity: 0, x: 20 }}
                transition={{ delay: 0.6 }}
                className="absolute -right-[2.2em] bottom-[18%] z-[60] rounded-[0.3em] bg-strawberry-light px-[1.2em] py-[0.7em] font-hand text-[length:max(16px,1.7em)] leading-tight shadow-soft hover:bg-strawberry"
              >
                Turn the page
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        {/* arrows */}
        <button
          onClick={prev}
          disabled={!canPrev}
          aria-label="Previous page"
          className="absolute left-0 top-1/2 z-[70] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/95 shadow-soft transition-all hover:scale-110 disabled:pointer-events-none disabled:opacity-0 xl:left-2"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          onClick={next}
          disabled={!canNext}
          aria-label="Next page"
          className="absolute right-0 top-1/2 z-[70] grid h-12 w-12 -translate-y-1/2 place-items-center rounded-full bg-cream/95 shadow-soft transition-all hover:scale-110 disabled:pointer-events-none disabled:opacity-0 xl:right-2"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* progress dots */}
      <div
        className="mt-2 flex items-center justify-center gap-2"
        aria-hidden="false"
      >
        {(single ? pages : Array.from({ length: lastSpread + 1 })).map(
          (_, i) => {
            const active = single ? i === page : i === spread;
            return (
              <button
                key={i}
                onClick={() => (single ? goPage(i) : goSpread(i))}
                aria-label={
                  single ? `Go to page ${i + 1}` : `Go to spread ${i + 1}`
                }
                aria-current={active}
                className="grid h-6 w-6 place-items-center"
              >
                <span
                  className={cn(
                    "block rounded-full transition-all duration-300",
                    active ? "h-3 w-3 bg-espresso" : "h-2 w-2 bg-espresso/35",
                  )}
                />
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}
