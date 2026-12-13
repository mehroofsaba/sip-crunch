/**
 * SIP&CRUNCH — menu data.
 * The liquid menu, the book, the favourites and the specials all read from here,
 * so a price or name is only ever changed in one place.
 *
 * Photos: a file called  public/photos/<item id>.jpg  replaces that item's illustration automatically.
 */

export type CategoryId = 'sip' | 'crunch' | 'sweet' | 'specials';

export type ArtKind =
  | 'pancakes' | 'waffle' | 'waffleberry' | 'toast' | 'burger' | 'sandwich' | 'wrap' | 'fries'
  | 'cheesecake' | 'tart' | 'brownie' | 'cookie' | 'shortcake' | 'croissant' | 'tiramisu'
  | 'latte' | 'matcha' | 'pistachio'
  | 'icedcoffee' | 'refresher' | 'blueberry' | 'lemonade' | 'icedtea' | 'strawberrymilk';

export interface Category {
  id: CategoryId;
  name: string;
  /** Pastel used for chips and, in the liquid menu, for the liquid itself */
  accent: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryId;
  price: number;
  description: string;
  art: ArtKind;
  favourite?: boolean;
}

export const CATEGORIES: Category[] = [
  { id: 'sip', name: 'The Sip Society', accent: '#CFE0B4' },
  { id: 'crunch', name: 'The Crunch Club', accent: '#F3DDAF' },
  { id: 'sweet', name: 'Sweet Tooth', accent: '#F6C6CF' },
  { id: 'specials', name: 'House Specials', accent: '#BCD6EA' },
];

export const MENU: MenuItem[] = [
  // The Sip Society
  { id: 'iced-matcha-latte', name: 'Iced Matcha Latte', category: 'sip', price: 6.5, art: 'matcha', favourite: true,
    description: 'Whisked matcha poured over cold milk and ice.' },
  { id: 'strawberry-milk', name: 'Strawberry Milk', category: 'sip', price: 6.5, art: 'strawberrymilk', favourite: true,
    description: 'Fresh strawberries folded into chilled milk.' },
  { id: 'iced-caramel-coffee', name: 'Iced Caramel Coffee', category: 'sip', price: 6, art: 'icedcoffee',
    description: 'Espresso, milk and a ribbon of caramel over ice.' },
  { id: 'cold-coffee', name: 'Cold Coffee', category: 'sip', price: 5.5, art: 'icedcoffee',
    description: 'Slow-steeped, smooth and served very cold.' },
  { id: 'blueberry-refresher', name: 'Blueberry Refresher', category: 'sip', price: 6.5, art: 'blueberry',
    description: 'Blueberry, lemon and mint with a little sparkle.' },
  { id: 'lemonade', name: 'Fresh Lemonade', category: 'sip', price: 5, art: 'lemonade',
    description: 'Squeezed to order, with a hint of mint.' },
  { id: 'peach-iced-tea', name: 'Peach Iced Tea', category: 'sip', price: 5, art: 'icedtea',
    description: 'Black tea, ripe peach and a slice of orange.' },
  { id: 'caramel-latte', name: 'Caramel Latte', category: 'sip', price: 5.5, art: 'latte',
    description: 'Silky steamed milk, espresso and a spoon of caramel.' },

  // The Crunch Club
  { id: 'butter-croissant', name: 'Butter Croissant', category: 'crunch', price: 4.5, art: 'croissant', favourite: true,
    description: 'Golden, flaky and baked fresh every morning.' },
  { id: 'strawberry-pancakes', name: 'Strawberry Pancakes', category: 'crunch', price: 12, art: 'pancakes', favourite: true,
    description: 'Fluffy stack with strawberries and whipped cream.' },
  { id: 'classic-waffles', name: 'Classic Waffles', category: 'crunch', price: 11, art: 'waffle',
    description: 'Crisp outside, soft inside, with maple and butter.' },
  { id: 'avocado-toast', name: 'Avocado Toast', category: 'crunch', price: 12.5, art: 'toast',
    description: 'Sourdough, smashed avocado, tomato and chilli.' },
  { id: 'grilled-sandwich', name: 'Grilled Sandwich', category: 'crunch', price: 11.5, art: 'sandwich',
    description: 'Toasted until golden, melted cheese and fresh greens.' },
  { id: 'crispy-chicken-burger', name: 'Crispy Chicken Burger', category: 'crunch', price: 13, art: 'burger',
    description: 'Crunchy chicken, lettuce and house sauce in a brioche bun.' },
  { id: 'falafel-wrap', name: 'Falafel Wrap', category: 'crunch', price: 10.5, art: 'wrap',
    description: 'Warm falafel, hummus and crunchy salad.' },
  { id: 'golden-fries', name: 'Golden Fries', category: 'crunch', price: 5.5, art: 'fries',
    description: 'Hot, salty and impossible to share.' },

  // Sweet Tooth
  { id: 'strawberry-tart', name: 'Strawberry Tart', category: 'sweet', price: 7, art: 'tart', favourite: true,
    description: 'Buttery shell, vanilla cream and glossy strawberries.' },
  { id: 'chocolate-brownie', name: 'Chocolate Brownie', category: 'sweet', price: 5.5, art: 'brownie',
    description: 'Dense, fudgy and finished with chocolate chunks.' },
  { id: 'choc-chip-cookie', name: 'Chocolate Chip Cookie', category: 'sweet', price: 3.5, art: 'cookie',
    description: 'Crisp edges, a soft middle and melting chocolate.' },
  { id: 'berry-cheesecake', name: 'Berry Cheesecake', category: 'sweet', price: 7.5, art: 'cheesecake',
    description: 'Creamy cheesecake on a biscuit base with berry sauce.' },
  { id: 'tiramisu', name: 'Tiramisu', category: 'sweet', price: 7.5, art: 'tiramisu',
    description: 'Espresso-soaked layers, mascarpone and cocoa.' },

  // House Specials
  { id: 'strawberry-cream-waffle', name: 'Strawberry Cream Waffle', category: 'specials', price: 13.5, art: 'waffleberry',
    description: 'Warm waffle, whipped cream and fresh strawberries.' },
  { id: 'pistachio-cream-latte', name: 'Pistachio Cream Latte', category: 'specials', price: 7, art: 'pistachio',
    description: 'Pistachio cream, espresso and silky milk.' },
  { id: 'berry-shortcake', name: 'Berry Shortcake', category: 'specials', price: 8, art: 'shortcake',
    description: 'Soft sponge, cream and the best of the season’s berries.' },
  { id: 'almond-croissant', name: 'Almond Croissant', category: 'specials', price: 5.5, art: 'croissant',
    description: 'Twice-baked with almond cream and toasted flakes.' },
];

/* ------------------------------ helpers ------------------------------ */

const BY_ID = new Map(MENU.map((m) => [m.id, m]));
export const getItem = (id: string): MenuItem | undefined => BY_ID.get(id);
export const getCategory = (id: CategoryId): Category => CATEGORIES.find((c) => c.id === id) ?? CATEGORIES[0];
export const itemsIn = (cat: CategoryId): MenuItem[] => MENU.filter((m) => m.category === cat);
export const FAVOURITES = MENU.filter((m) => m.favourite);
export const money = (n: number) => `$${n.toFixed(2)}`;
