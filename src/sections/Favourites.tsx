import FoodImage from "../components/FoodImage";
import { ImageReveal, Reveal } from "../components/Reveal";
import { FAVOURITES, itemsIn, money, type MenuItem } from "../data/menu";
import { cn } from "../lib/utils";

const NOTES: Record<string, string> = {
  "iced-matcha-latte": "Whisked smooth to order, then poured over cold milk and ice.",
  "strawberry-milk": "Fresh strawberries are folded into chilled milk for a soft, fruity finish.",
  "butter-croissant": "Baked until deeply golden, with delicate, buttery layers.",
  "strawberry-pancakes": "A fluffy stack finished with fresh strawberries and whipped cream.",
  "strawberry-tart": "A crisp buttery shell filled with vanilla cream and glossy berries.",
};

const PLACEMENT = [
  "lg:col-start-1",
  "lg:col-start-3",
  "lg:col-start-5",
  "lg:col-start-2",
  "lg:col-start-4",
];

function Favourite({ item, i }: { item: MenuItem; i: number }) {
  return (
    <Reveal
      delay={(i % 3) * 0.07}
      className={cn("group lg:col-span-2", PLACEMENT[i])}
    >
      <ImageReveal>
        <div className="photo-editorial aspect-[4/5] w-full">
          <FoodImage
            id={item.id}
            kind={item.art}
            alt={item.name}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
          />
        </div>
      </ImageReveal>
      <div className="mt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[1.45rem] font-medium tracking-[-0.02em]">
            {item.name}
          </h3>
          <span className="shrink-0 text-sm font-semibold text-espresso/80">
            {money(item.price)}
          </span>
        </div>
        <p className="mt-2 max-w-sm text-sm leading-relaxed text-espresso/70">
          {NOTES[item.id] ?? item.description}
        </p>
      </div>
    </Reveal>
  );
}

export default function Favourites() {
  const specials = itemsIn("specials");
  return (
    <section
      id="favourites"
      className="relative bg-vanilla px-5 pb-24 pt-24 sm:px-8 sm:pt-32"
      aria-labelledby="fav-title"
    >
      <div className="mx-auto max-w-[1300px]">
        <Reveal className="mb-12 text-center sm:mb-16">
          <p className="eyebrow">Made with love</p>
          <h2
            id="fav-title"
            className="mt-3 font-serif text-4xl font-semibold sm:text-6xl"
          >
            Our Favourites
          </h2>
        </Reveal>

        <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-6 lg:gap-x-10 lg:gap-y-16">
          {FAVOURITES.slice(0, 5).map((item, i) => (
            <Favourite key={item.id} item={item} i={i} />
          ))}
        </div>
      </div>

      <div className="relative mx-auto mt-24 max-w-[1380px] overflow-hidden rounded-[6px] bg-[#f5e3dc] px-6 py-12 sm:mt-28 sm:px-12 sm:py-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-4">
            <p className="eyebrow">Seasonal</p>
            <h2 className="mt-3 font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl">
              House <span className="accent text-strawberry-deep">Specials</span>
            </h2>
          </Reveal>
          <ul className="grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {specials.map((s, i) => (
              <Reveal key={s.id} delay={i * 0.06} y={16}>
                <li className="flex items-center gap-5">
                  <FoodImage
                    id={s.id}
                    kind={s.art}
                    alt={s.name}
                    className="h-24 w-24 shrink-0 rounded-[4px] shadow-soft"
                  />
                  <div>
                    <div className="flex items-baseline gap-3">
                      <h3 className="font-serif text-xl font-medium leading-tight">
                        {s.name}
                      </h3>
                      <span className="font-semibold">{money(s.price)}</span>
                    </div>
                    <p className="mt-1 text-sm leading-snug text-espresso/70">
                      {s.description}
                    </p>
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
