# SIP&CRUNCH :- "A little sip, a little crunch."

A front-end-only café website: immersive storefront hero, a page-as-glass liquid scroll
experience, a 3D flip-book menu, favourites, story, masonry gallery and Find Us.
No cart, checkout, accounts or backend (by design).

**Stack:** React 19 · Vite · TypeScript · Tailwind CSS · GSAP + ScrollTrigger · Framer Motion

## Run
```
npm install
npm run dev      # development
npm run build    # production build -> dist/
npm run preview
```

## Where things live
- `src/data/menu.ts` - all dishes, prices, descriptions, categories, favourites
- `src/data/gallery.ts` - gallery photos (src, alt, width, height)
- `src/data/cafe.ts` - address, hours, phone, email, socials (empty = shows "Coming soon")
- `src/sections/` - Hero, Intro, LiquidMenu, BookSection, Favourites, OurStory, Gallery, FindUs, Footer
- `src/components/Liquid.tsx` - scroll-driven liquid (waves, bubbles, colour shift; reverses on scroll up)
- `src/components/MenuBook/` - 3D flip-book (two-page spread on desktop, single page on mobile; swipe, arrow keys)

## Adding a dish / photo
Add an entry to `src/data/menu.ts`. To show a real photo, drop `public/photos/<item-id>.jpg`;
it automatically replaces the illustration. Gallery images are listed in `gallery.ts`.

## Fonts
Fraunces, DM Sans and Caveat load from Google Fonts. Bold Geagu is licensed, so it is not bundled:
put `BoldGeagu.woff2` (or .otf/.ttf) in `public/fonts/` and it is picked up automatically.

## Accessibility
Reduced-motion is respected (liquid is replaced by tinted sections), keyboard-operable menu book
and lightbox, skip link, reserved image dimensions.

## Notes
The photos in `public/photos/` are crops from the reference images supplied; several are low
resolution - replace them with originals. Dishes without a photo use built-in SVG illustrations.
