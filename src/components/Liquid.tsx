import { useEffect, useRef, type CSSProperties, type ReactNode, type RefObject } from 'react';
import { gsap, ScrollTrigger } from '../lib/gsap';

/**
 * The page-as-a-glass effect.
 *
 * Two sticky, full-viewport layers sit inside the menu wrapper: one BEHIND the content (deep liquid,
 * bubbles) and one IN FRONT of the photographs (a translucent surface layer with highlights), so
 * the liquid appears to pass over the pictures while the text stays above it all and stays readable.
 *
 * The level and colour are driven by scroll progress through the wrapper (scrubbed + eased), so
 * scrolling back up drains it again. Nothing is pinned: the page scrolls normally.
 */

interface Props {
  /** The element whose scroll progress drives the liquid */
  wrapRef: RefObject<HTMLElement | null>;
  /** Colour stops, spread evenly over the scroll range */
  colors: string[];
  lite?: boolean;
}

const CREST = 140;

function crest(amp: number) {
  const a = amp, y = 70;
  const curve = `M0 ${y} C 200 ${y - a}, 600 ${y + a}, 800 ${y} C 1000 ${y - a}, 1400 ${y + a}, 1600 ${y}`;
  return { fill: `${curve} V${CREST} H0 Z`, edge: curve };
}

function Layer({
  innerRef, amp, speed, reverse, fill, opacity, highlight, children,
}: {
  innerRef: RefObject<HTMLDivElement | null>;
  amp: number; speed: number; reverse?: boolean; fill: string; opacity: number; highlight?: boolean;
  children?: ReactNode;
}) {
  const { fill: fillPath, edge } = crest(amp);
  return (
    <div ref={innerRef} className="absolute inset-x-0 top-0 will-change-transform" style={{ height: `calc(100% + ${CREST}px)`, opacity, transform: 'translateY(100%)' }}>
      <div className="relative overflow-hidden" style={{ height: CREST }}>
        <svg
          className="liq-wave absolute left-0 top-0 h-full"
          style={{ width: '200%', animationDuration: `${speed}s`, animationDirection: reverse ? 'reverse' : 'normal' }}
          viewBox={`0 0 1600 ${CREST}`}
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d={fillPath} style={{ fill }} />
          {highlight && <path d={edge} fill="none" stroke="rgba(255,255,255,0.75)" strokeWidth="3" strokeLinecap="round" transform="translate(0 -1)" />}
        </svg>
      </div>
      <div style={{ height: `calc(100% - ${CREST - 1}px)`, background: fill }} />
      {children}
    </div>
  );
}

// deterministic bubbles so server/client markup never differs
const BUBBLES = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37 + 11) % 96,
  top: 18 + ((i * 53) % 70),
  size: 5 + ((i * 7) % 11),
  d: 5 + ((i * 3) % 6),
  delay: -((i * 1.7) % 7),
  dx: (i % 2 ? 1 : -1) * (6 + (i % 4) * 4),
}));

export default function Liquid({ wrapRef, colors, lite }: Props) {
  const back = useRef<HTMLDivElement>(null);
  const mid = useRef<HTMLDivElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !back.current || !mid.current || !front.current) return;

    const state = { target: 0, current: 0, active: false };
    const H = () => stage.current?.clientHeight || window.innerHeight;

    const paint = (time: number) => {
      if (!state.active) return;
      state.current += (state.target - state.current) * 0.085; // liquid inertia
      const p = state.current;
      const level = 0.08 + 1.08 * p; // ends above the top edge so the last chapter is fully submerged
      const h = H();
      const slosh = Math.sin(time * 1.3) * 4;
      gsap.set(back.current, { y: (1 - level) * h - 30 + slosh });
      gsap.set(mid.current, { y: (1 - level) * h - slosh * 0.6 });
      gsap.set(front.current, { y: (1 - level) * h + 22 + slosh * 0.8 });
      wrap.style.setProperty('--liq', gsap.utils.interpolate(colors, p) as string);
    };

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => { state.target = self.progress; },
        onToggle: (self) => { state.active = self.isActive; },
        onRefresh: (self) => { state.target = self.progress; state.current = self.progress; },
      });
      // Keep painting a little beyond the wrapper edges so entering/leaving is seamless.
      ScrollTrigger.create({
        trigger: wrap,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: (self) => { state.active = self.isActive; },
      });
    }, wrap);

    gsap.ticker.add(paint);
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    return () => {
      gsap.ticker.remove(paint);
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [colors.join('|')]);

  const bubbles = lite ? BUBBLES.slice(0, 7) : BUBBLES;

  return (
    <>
      {/* behind the photographs */}
      <div ref={stage} className="pointer-events-none sticky top-0 z-0 -mb-[100svh] h-[100svh] overflow-hidden" aria-hidden="true">
        <Layer innerRef={back} amp={26} speed={26} reverse fill="color-mix(in srgb, var(--liq) 82%, #4a2c21)" opacity={0.55} />
        <Layer innerRef={mid} amp={20} speed={17} fill="var(--liq)" opacity={0.92} highlight>
          {bubbles.map((b, i) => (
            <span
              key={i}
              className="liq-bubble absolute rounded-full border border-white/70 bg-white/25"
              style={{ left: `${b.left}%`, top: `calc(${CREST}px + ${b.top}vh)`, width: b.size, height: b.size, '--d': `${b.d}s`, '--delay': `${b.delay}s`, '--dx': `${b.dx}px` } as CSSProperties}
            />
          ))}
        </Layer>
      </div>

      {/* in front of the photographs, behind the text */}
      <div className="pointer-events-none sticky top-0 z-20 -mb-[100svh] h-[100svh] overflow-hidden" aria-hidden="true">
        <Layer innerRef={front} amp={14} speed={11} reverse fill="color-mix(in srgb, var(--liq) 45%, white)" opacity={0.2} highlight={!lite} />
      </div>
    </>
  );
}
