import Logo from '../components/Logo';
import { CAFE } from '../data/cafe';
import { scrollToSection } from '../lib/utils';
import { SOCIALS } from './FindUs';

export default function Footer() {
  const link = 'text-cream/80 transition-colors hover:text-strawberry';
  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto flex max-w-[1300px] flex-col gap-8 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Logo tone="light" />
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-7 gap-y-2 text-sm">
          <button className={link} onClick={() => scrollToSection('menu')}>Menu</button>
          <button className={link} onClick={() => scrollToSection('story')}>Our Story</button>
          <button className={link} onClick={() => scrollToSection('gallery')}>Gallery</button>
          <button className={link} onClick={() => scrollToSection('find-us')}>Find Us</button>
        </nav>
        <div className="flex items-center gap-3">
          {SOCIALS.map(({ key, label, Icon }) => {
            const href = CAFE.socials[key];
            return href ? (
              <a key={key} href={href} target="_blank" rel="noreferrer" aria-label={label} className="grid h-10 w-10 place-items-center rounded-full text-cream/85 transition-colors hover:bg-cream/10 hover:text-strawberry">
                <Icon className="h-5 w-5" />
              </a>
            ) : (
              <span key={key} aria-label={`${label} (coming soon)`} title="Coming soon" className="grid h-10 w-10 place-items-center rounded-full text-cream/30">
                <Icon className="h-5 w-5" />
              </span>
            );
          })}
        </div>
      </div>
      <div className="border-t border-cream/10 px-5 py-4 text-center text-xs text-cream/50 sm:px-8">
        {CAFE.address ? `${CAFE.address} · ` : ''}© {new Date().getFullYear()} SIP&amp;CRUNCH
      </div>
    </footer>
  );
}
