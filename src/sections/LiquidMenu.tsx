import { useRef, type CSSProperties } from "react";
import FoodImage from "../components/FoodImage";
import Liquid from "../components/Liquid";
import { ImageReveal, Reveal } from "../components/Reveal";
import {
  MENU,
  getCategory,
  itemsIn,
  money,
  type CategoryId,
} from "../data/menu";
import {
  cn,
  openMenuCategory,
  useMediaQuery,
  useReducedMotion,
} from "../lib/utils";

/** Which photographs lead each chapter. Everything else comes straight from data/menu.ts */
const CHAPTERS: {
  cat: CategoryId;
  flip: boolean;
  big: string;
  bigRatio: string;
  smalls: [string, string];
}[] = [
  {
    cat: "sip",
    flip: false,
    big: "iced-matcha-latte",
    bigRatio: "aspect-[305/346]",
    smalls: ["strawberry-milk", "caramel-latte"],
  },
  {
    cat: "crunch",
    flip: true,
    big: "strawberry-pancakes",
    bigRatio: "aspect-[4/3]",
    smalls: ["butter-croissant", "classic-waffles"],
  },
  {
    cat: "sweet",
    flip: false,
    big: "strawberry-tart",
    bigRatio: "aspect-[305/355]",
    smalls: ["chocolate-brownie", "choc-chip-cookie"],
  },
];

// pistachio → butter → strawberry, matching the three chapters
const LIQUID_COLORS = [
  "#BFD8A0",
  "#BFD8A0",
  "#F1D79C",
  "#F1D79C",
  "#F5BECA",
  "#F5BECA",
];

function Photo({
  id,
  className,
  ratio,
  tilt = 0,
}: {
  id: string;
  className?: string;
  ratio?: string;
  tilt?: number;
}) {
  const item = CHAPTER_ITEMS[id];
  if (!item) return null;
  return (
    <ImageReveal className={cn("z-10", className)}>
      <div
        className="rounded-[3px] bg-[#fffaf0] p-2 shadow-lift sm:p-2.5"
        style={{ transform: `rotate(${tilt}deg)` }}
      >
        <FoodImage
          id={item.id}
          kind={item.art}
          alt={item.name}
          className={cn("w-full", ratio ?? "aspect-square")}
        />
      </div>
    </ImageReveal>
  );
}

const CHAPTER_ITEMS = Object.fromEntries(MENU.map((m) => [m.id, m]));

function Chapter({
  index,
  cfg,
  tinted,
}: {
  index: number;
  cfg: (typeof CHAPTERS)[number];
  tinted: boolean;
}) {
  const cat = getCategory(cfg.cat);
  const items = itemsIn(cfg.cat);
  return (
    <section
      id={`menu-${cat.id}`}
      className={cn(
        "relative px-5 py-20 sm:px-8 sm:py-28 lg:min-h-[110svh] lg:py-32",
        tinted && "bg-[var(--tint)]",
      )}
      style={{ "--tint": cat.accent + "88" } as CSSProperties}
      aria-labelledby={`title-${cat.id}`}
    >
      <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-12 lg:gap-10">
        {/* photographs */}
        <div
          className={cn(
            "relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none",
            cfg.flip ? "lg:order-2 lg:col-start-8" : "lg:col-start-1",
          )}
        >
          <Photo
            id={cfg.big}
            ratio={cfg.bigRatio}
            tilt={cfg.flip ? 1 : -1}
            className="relative lg:max-w-[460px]"
          />
          <Photo
            id={cfg.smalls[0]}
            ratio="aspect-[4/3]"
            tilt={cfg.flip ? -3 : 3}
            className={cn(
              "absolute -bottom-8 w-[46%]",
              cfg.flip ? "-left-4 sm:-left-10" : "-right-4 sm:-right-10",
            )}
          />
          <Photo
            id={cfg.smalls[1]}
            ratio="aspect-square"
            tilt={cfg.flip ? 4 : -4}
            className={cn(
              "absolute -top-8 hidden w-[30%] sm:block",
              cfg.flip ? "-right-8" : "-left-8",
            )}
          />
        </div>

        {/* the list: always above the liquid */}
        <div
          className={cn(
            "relative z-30 lg:col-span-6",
            cfg.flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-7",
          )}
        >
          <Reveal>
            <p className="eyebrow">0{index + 1}</p>
            <h2
              id={`title-${cat.id}`}
              className="mt-3 font-serif text-[length:clamp(2.4rem,5vw,4.4rem)] font-semibold leading-[1.02]"
            >
              {cat.name}
            </h2>
          </Reveal>
          <ul className="mt-8 divide-y divide-espresso/15 border-y border-espresso/15">
            {items.map((it, i) => (
              <Reveal key={it.id} delay={Math.min(i, 5) * 0.04} y={14}>
                <li className="flex items-center gap-4 py-3.5">
                  <FoodImage
                    id={it.id}
                    kind={it.art}
                    alt=""
                    className="h-14 w-14 shrink-0 rounded-full ring-2 ring-[#fffaf0]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <p className="font-serif text-[1.2rem] font-medium leading-tight">
                        {it.name}
                      </p>
                      <span className="shrink-0 font-semibold">
                        {money(it.price)}
                      </span>
                    </div>
                    <p className="mt-0.5 text-sm leading-snug text-espresso/70">
                      {it.description}
                    </p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
          <button
            onClick={() => openMenuCategory(cat.id)}
            className="mt-6 text-sm font-semibold underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso"
          >
            See it in the menu book
          </button>
        </div>
      </div>
    </section>
  );
}

export default function LiquidMenu() {
  const wrap = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();
  const lite = useMediaQuery("(max-width: 767px)");

  return (
    <section
      id="menu"
      ref={wrap}
      className="relative isolate bg-vanilla"
      aria-label="Menu"
    >
      {!reduced && <Liquid wrapRef={wrap} colors={LIQUID_COLORS} lite={lite} />}
      {CHAPTERS.map((cfg, i) => (
        <Chapter key={cfg.cat} index={i} cfg={cfg} tinted={reduced} />
      ))}
    </section>
  );
}
