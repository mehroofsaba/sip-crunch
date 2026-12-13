/**
 * Gallery photos. Add a file to public/photos and one line here.
 * `w` / `h` are the real pixel size so the browser reserves the space before the image loads
 * (no layout jumps). The masonry layout follows each photo's own proportions.
 */
export interface GalleryPhoto {
  src: string; // file name inside /public/photos, without extension
  alt: string;
  w: number;
  h: number;
}

export const GALLERY: GalleryPhoto[] = [
  { src: 'gallery-storefront', alt: 'The café storefront with a blush-pink striped awning and flowering vines', w: 705, h: 626 },
  { src: 'iced-matcha-latte', alt: 'Iced matcha latte swirling green into milk', w: 305, h: 346 },
  { src: 'gallery-patio', alt: 'Outdoor bistro table and folding chairs in dappled sunlight', w: 470, h: 480 },
  { src: 'butter-croissant', alt: 'A butter croissant on a floral plate', w: 305, h: 218 },
  { src: 'strawberry-milk', alt: 'Strawberry milk with fresh strawberry slices', w: 292, h: 346 },
  { src: 'gallery-counter', alt: 'The coffee counter and espresso machine seen through the open doors', w: 300, h: 440 },
  { src: 'strawberry-tart', alt: 'A strawberry tart on a fluted plate', w: 305, h: 355 },
  { src: 'gallery-signage', alt: 'The SIP&CRUNCH sign above the striped awning', w: 620, h: 340 },
  { src: 'strawberry-pancakes', alt: 'Strawberry pancakes with whipped cream', w: 292, h: 218 },
  { src: 'caramel-latte', alt: 'A latte with heart-shaped art in a speckled cup', w: 292, h: 355 },
  { src: 'gallery-blossom', alt: 'Pink blossoms framing the café awning', w: 430, h: 430 },
  { src: 'cafe-interior', alt: 'Café interior with a vase of pink flowers on a wooden table', w: 350, h: 237 },
  { src: 'chocolate-brownie', alt: 'Chocolate brownies on a vintage plate', w: 348, h: 237 },
  { src: 'gallery-menu-book', alt: 'The oversized café menu book open on a wooden table', w: 705, h: 326 },
];
