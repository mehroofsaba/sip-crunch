import FoodImage from '../components/FoodImage';
import { ImageReveal, Reveal } from '../components/Reveal';
import { FAVOURITES, itemsIn, money, type MenuItem } from '../data/menu';
import { cn } from '../lib/utils';

const SHAPES = ['rounded-[46%_46%_4px_4px]', 'rounded-[4px_4px_46%_46%]', 'rounded-[4px]'];
// varied sizes and offsets rather than a repeating card grid
const SLOTS = [
  'lg:col-span-4 lg:mt-0',
  'lg:col-span-4 lg:mt-20',
  'lg:col-span-4 lg:mt-8',
  'lg:col-span-4 lg:col-start-3 lg:-mt-2',
  'lg:col-span-4 lg:mt-16',
];

function Favourite({ item, i }: { item: MenuItem; i: number }) {
  return (
    <Reveal delay={(i % 3) * 0.08} className={cn('group', SLOTS[i % SLOTS.length])}>
      <ImageReveal>
        <div className={cn('photo-editorial mx-auto aspect-[4/5] w-full max-w-[390px]', SHAPES[i % SHAPES.length])}>
          <FoodImage id={item.id} kind={item.art} alt={item.name} className="h-full w-full transition-transform duration-700 ease-out group-hover:scale-[1.06]" />
        </div>
      </ImageReveal>
      <div className="mt-5 text-left">
        <h3 className="font-serif text-[1.65rem] font-medium tracking-[-0.02em]">{item.name}</h3>
        <p className="mt-1 font-semibold text-espresso/80">{money(item.price)}</p>
      </div>
    </Reveal>
  );
}

export default function Favourites() {
  const specials = itemsIn('specials');
  return (
    <section id="favourites" className="relative bg-vanilla px-5 pb-24 pt-24 sm:px-8 sm:pt-32" aria-labelledby="fav-title">
      <div className="mx-auto max-w-[1300px]">
        <Reveal className="mb-14 text-center sm:mb-20">
          <h2 id="fav-title" className="relative inline-block font-serif text-4xl font-semibold sm:text-6xl">
            Our Favourites
            <svg viewBox="0 0 40 40" className="absolute -right-10 -top-2 hidden h-9 w-9 sm:block" aria-hidden="true">
              <path d="M6 14 L14 18 M22 4 L22 13 M34 12 L27 18" stroke="#E98A9B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
            </svg>
          </h2>
        </Reveal>

        <div className="grid gap-x-10 gap-y-16 sm:grid-cols-2 lg:grid-cols-12">
          {FAVOURITES.slice(0, 5).map((item, i) => (
            <Favourite key={item.id} item={item} i={i} />
          ))}
        </div>
      </div>

      {/* House specials: a calmer editorial list on a soft pink band */}
      <div className="relative mx-auto mt-28 max-w-[1380px] overflow-hidden rounded-[8px] bg-[#f5e3dc] px-6 py-14 sm:px-12 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Seasonal</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">House <span className="accent text-strawberry-deep">Specials</span></h2>
          </Reveal>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {specials.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06} y={16}>
                <li className="flex items-center gap-5">
                  <FoodImage id={s.id} kind={s.art} alt={s.name} className="h-24 w-24 shrink-0 rounded-[4px] shadow-soft" />
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-xl font-medium leading-tight">{s.name}</h3>
                      <span className="font-semibold">{money(s.price)}</span>
                    </div>
                    <p className="mt-1 text-sm leading-snug text-espresso/70">{s.description}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
