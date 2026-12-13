import { cn } from '../lib/utils';

/** Editorial wordmark: a tight bold serif with a playful ampersand. */
export default function Logo({ tone = 'dark', className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span
      className={cn('select-none whitespace-nowrap font-serif text-[1.55rem] font-extrabold uppercase leading-none tracking-[-0.045em]', tone === 'dark' ? 'text-espresso' : 'text-cream', className)}
      aria-label="SIP&CRUNCH"
    >
      Sip<span className="accent mx-[0.03em] text-[1.05em] normal-case not-italic text-strawberry-deep">&amp;</span>Crunch
    </span>
  );
}
