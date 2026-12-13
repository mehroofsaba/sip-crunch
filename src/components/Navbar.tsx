import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Logo from './Logo';
import { CloseIcon, MenuIcon } from './Icons';
import { cn, scrollToSection } from '../lib/utils';

const LINKS = [
  { id: 'menu', label: 'Menu' },
  { id: 'story', label: 'Our Story' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'find-us', label: 'Find Us' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 60);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    scrollToSection(id);
  };

  return (
    <header className={cn('fixed inset-x-0 top-0 z-50 transition-all duration-500', scrolled ? 'py-2' : 'py-4 sm:py-5')}>
      <div className={cn('absolute inset-0 -z-10 bg-vanilla/90 shadow-[0_10px_30px_-20px_rgba(74,44,33,0.5)] backdrop-blur-md transition-opacity duration-500', scrolled || open ? 'opacity-100' : 'opacity-0')} />
      <nav className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-4 sm:px-8" aria-label="Main">
        <a
          href="#top"
          onClick={(e) => { e.preventDefault(); go('top'); }}
          aria-label="SIP&CRUNCH, back to top"
          className={cn('rounded-2xl px-4 py-2.5 transition-colors duration-500', scrolled ? 'bg-transparent' : 'bg-vanilla/75 backdrop-blur-sm')}
        >
          <Logo className="text-[1.35rem] sm:text-[1.55rem]" />
        </a>

        <ul className={cn('hidden items-center gap-9 rounded-full px-8 py-3 text-[0.95rem] font-medium transition-colors duration-500 md:flex', scrolled ? 'bg-transparent' : 'bg-vanilla/70 backdrop-blur-sm')}>
          {LINKS.map((l) => (
            <li key={l.id}>
              <button className="group relative py-1 hover:text-strawberry-deep" onClick={() => go(l.id)}>
                {l.label}
                <span className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left scale-x-0 rounded bg-strawberry-deep transition-transform duration-300 group-hover:scale-x-100 group-focus-visible:scale-x-100" />
              </button>
            </li>
          ))}
        </ul>

        <button
          className="grid h-11 w-11 place-items-center rounded-full bg-vanilla/80 backdrop-blur-sm md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
        >
          {open ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden md:hidden"
          >
            <ul className="mx-5 flex flex-col py-3 font-serif text-2xl">
              {LINKS.map((l) => (
                <li key={l.id} className="border-b border-espresso/10 last:border-0">
                  <button className="w-full py-4 text-left" onClick={() => go(l.id)}>{l.label}</button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
