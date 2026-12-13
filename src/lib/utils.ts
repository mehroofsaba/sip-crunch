import { useEffect, useState } from 'react';
import type { CategoryId } from '../data/menu';

export function useMediaQuery(query: string): boolean {
  const get = () => (typeof window !== 'undefined' ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setMatches(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery('(prefers-reduced-motion: reduce)');

export function useEscape(active: boolean, onEscape: () => void) {
  useEffect(() => {
    if (!active) return;
    const h = (e: KeyboardEvent) => e.key === 'Escape' && onEscape();
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [active, onEscape]);
}

export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.documentElement.style.overflow = prev;
    };
  }, [locked]);
}

const smooth = (): ScrollBehavior =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

export function scrollToSection(id: string) {
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: smooth() });
    return;
  }
  document.getElementById(id)?.scrollIntoView({ behavior: smooth(), block: 'start' });
}

/** Lets other sections ask the book to open on a category. */
export const OPEN_CATEGORY_EVENT = 'sc:open-category';
export function openMenuCategory(category: CategoryId) {
  scrollToSection('book');
  window.setTimeout(() => window.dispatchEvent(new CustomEvent(OPEN_CATEGORY_EVENT, { detail: { category } })), 300);
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));
export const smoothstep = (a: number, b: number, v: number) => {
  const t = clamp((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
export const cn = (...parts: Array<string | false | null | undefined>) => parts.filter(Boolean).join(' ');

export const photoUrl = (name: string, ext = 'jpg') => `${import.meta.env.BASE_URL}photos/${name}.${ext}`;
