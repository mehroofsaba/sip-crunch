import type { ReactNode } from 'react';
import FoodImage from '../FoodImage';
import Logo from '../Logo';
import Button from '../Button';
import { photoUrl, cn, scrollToSection } from '../../lib/utils';
import { money, type Category, type MenuItem } from '../../data/menu';

export type PageDef =
  | { kind: 'intro' }
  | { kind: 'cat'; cat: Category; items: MenuItem[]; part: number; parts: number }
  | { kind: 'blank' }
  | { kind: 'closing' };

type Side = 'left' | 'right';

/** Split a category over as few pages as possible (max 4 per page), keeping the pages balanced. */
export function chunkItems<T>(items: T[], max = 4): T[][] {
  const pages = Math.max(1, Math.ceil(items.length / max));
  const base = Math.floor(items.length / pages);
  const extra = items.length % pages;
  const out: T[][] = [];
  let i = 0;
  for (let p = 0; p < pages; p++) {
    const n = base + (p < extra ? 1 : 0);
    out.push(items.slice(i, i + n));
    i += n;
  }
  return out;
}

/** Soft shadow where the page curves into the spine. */
function SpineShade({ side }: { side: Side }) {
  return (
    <div
      aria-hidden="true"
      className={cn('pointer-events-none absolute inset-y-0 z-10 w-[4.5em] from-espresso/20 via-espresso/5 to-transparent', side === 'left' ? 'right-0 bg-gradient-to-l' : 'left-0 bg-gradient-to-r')}
    />
  );
}

function PageFrame({ side, children }: { side: Side; children: ReactNode }) {
  return (
    <div className={cn('paper relative h-full w-full overflow-hidden', side === 'left' ? 'rounded-l-[0.5em]' : 'rounded-r-[0.5em]')}>
      {children}
      <SpineShade side={side} />
    </div>
  );
}

/* ---------------------------------- tiles ---------------------------------- */

function Tile({ item, wide, tilt }: { item: MenuItem; wide: boolean; tilt: number }) {
  return (
    <li className={cn('flex min-h-0', wide ? 'col-span-2 flex-row items-stretch gap-[1.4em]' : 'flex-col')}>
      <div className={cn('min-h-0', wide ? 'w-[46%]' : 'flex-1')} style={{ transform: `rotate(${tilt}deg)` }}>
        <FoodImage
          id={item.id}
          kind={item.art}
          alt={item.name}
          className="h-full w-full rounded-[0.4em] shadow-[0_0.5em_1.2em_-0.6em_rgba(74,44,33,0.55)] ring-[0.35em] ring-[#fffaf0]"
        />
      </div>
      <div className={cn(wide ? 'flex flex-1 flex-col justify-center' : 'mt-[0.9em]')}>
        <div className="flex items-baseline justify-between gap-[0.8em]">
          <p className="font-serif text-[length:max(12px,1.2em)] font-medium leading-[1.15]">{item.name}</p>
          <span className="shrink-0 text-[length:max(11px,1.05em)] font-semibold">{money(item.price)}</span>
        </div>
        <p className="mt-[0.3em] line-clamp-2 text-[length:max(10.5px,0.86em)] leading-snug text-espresso/70">{item.description}</p>
      </div>
    </li>
  );
}

/* ---------------------------------- pages ---------------------------------- */

export function CategoryPage({ def, side, number }: { def: Extract<PageDef, { kind: 'cat' }>; side: Side; number: number }) {
  const tilts = [-1.2, 1, 0.8, -0.9];
  const { cat, items, part, parts } = def;
  return (
    <PageFrame side={side}>
      <div className={cn('flex h-full flex-col pb-[1.6em] pt-[2.2em]', side === 'left' ? 'pl-[2.4em] pr-[3.4em]' : 'pl-[3.4em] pr-[2.4em]')}>
        <header className="mb-[1.5em] flex items-end justify-between gap-[1em] border-b border-espresso/15 pb-[0.9em]">
          <div>
            <p className="text-[0.7em] font-semibold uppercase tracking-[0.24em] text-espresso/55">
              {cat.id === 'specials' ? 'Seasonal' : 'Menu'}{parts > 1 ? ` · ${part} of ${parts}` : ''}
            </p>
            <h3 className="mt-[0.2em] font-serif text-[length:max(20px,2.2em)] font-semibold leading-none">{cat.name}</h3>
          </div>
          <span className="mb-[0.2em] h-[1.1em] w-[3.6em] shrink-0 rounded-[0.2em]" style={{ background: cat.accent }} aria-hidden="true" />
        </header>

        <ul className="grid min-h-0 flex-1 grid-cols-2 auto-rows-fr gap-x-[1.8em] gap-y-[1.6em] px-[0.4em] pb-[0.6em] pt-[0.4em]">
          {items.map((it, i) => (
            <Tile key={it.id} item={it} wide={items.length % 2 === 1 && i === items.length - 1} tilt={tilts[i % tilts.length]} />
          ))}
        </ul>

        <footer className="mt-[0.2em] text-right font-serif text-[0.8em] text-espresso/55">{number}</footer>
      </div>
    </PageFrame>
  );
}

export function IntroPage() {
  return (
    <PageFrame side="left">
      <div className="flex h-full flex-col items-center justify-between px-[3em] pb-[2.6em] pt-[3.2em] text-center">
        <div>
          <Logo className="origin-top scale-[1.5]" />
          <p className="mt-[3.2em] font-hand text-[length:max(18px,2em)] leading-none text-espresso/80">a little sip, a little crunch.</p>
        </div>
        <div className="w-full flex-1 pt-[2em]">
          <div className="relative mx-auto h-full max-h-[22em] w-[88%] -rotate-1 overflow-hidden rounded-[0.5em] ring-[0.4em] ring-[#fffaf0] shadow-[0_0.6em_1.4em_-0.8em_rgba(74,44,33,0.6)]">
            <img src={photoUrl('gallery-storefront')} alt="The SIP&CRUNCH storefront" className="h-full w-full object-cover" draggable={false} />
          </div>
        </div>
      </div>
    </PageFrame>
  );
}

export function BlankPage({ side }: { side: Side }) {
  return <PageFrame side={side}>{null}</PageFrame>;
}

export function ClosingPage({ goFirst }: { goFirst: () => void }) {
  return (
    <PageFrame side="right">
      <div className="flex h-full flex-col items-center justify-center gap-[1.6em] px-[3.4em] text-center">
        <svg viewBox="0 0 100 100" className="h-[7em] w-[7em]" aria-hidden="true">
          <path d="M20 40h52v26a18 18 0 0 1-18 18H38a18 18 0 0 1-18-18V40Z" fill="#FBD5DB" stroke="#4A2C21" strokeWidth="4" strokeLinejoin="round" />
          <path d="M72 46h6a10 10 0 0 1 0 20h-8" fill="none" stroke="#4A2C21" strokeWidth="4" strokeLinecap="round" />
          <path d="M34 28q-4-6 0-12M46 28q-4-6 0-12M58 28q-4-6 0-12" fill="none" stroke="#4A2C21" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
        <h3 className="font-serif text-[length:max(22px,2.5em)] font-semibold leading-tight">Come and taste it.</h3>
        <div className="text-[length:max(13px,1.1em)]">
          <Button arrow onClick={() => scrollToSection('find-us')}>Find us</Button>
        </div>
        <button onClick={goFirst} className="text-[length:max(12px,1em)] underline decoration-espresso/30 underline-offset-4 hover:decoration-espresso">
          Back to the first page
        </button>
      </div>
    </PageFrame>
  );
}
