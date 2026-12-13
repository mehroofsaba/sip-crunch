import { motion, type HTMLMotionProps } from 'framer-motion';
import type { ReactNode } from 'react';
import { cn } from '../lib/utils';

type Variant = 'primary' | 'ghost' | 'pink' | 'light';

interface Props extends Omit<HTMLMotionProps<'button'>, 'children'> {
  variant?: Variant;
  arrow?: boolean;
  children: ReactNode;
}

export const Arrow = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 20 20" className={cn('h-4 w-4', className)} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 10h12M11 5l5 5-5 5" />
  </svg>
);

export default function Button({ variant = 'primary', arrow, className, children, ...rest }: Props) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 24 }}
      className={cn('btn group', variant === 'primary' && 'btn-primary', variant === 'ghost' && 'btn-ghost', variant === 'pink' && 'btn-pink', variant === 'light' && 'bg-cream text-espresso hover:bg-white shadow-soft', 'disabled:cursor-not-allowed disabled:opacity-50', className)}
      {...rest}
    >
      {children}
      {arrow && <Arrow className="transition-transform duration-200 group-hover:translate-x-1" />}
    </motion.button>
  );
}
