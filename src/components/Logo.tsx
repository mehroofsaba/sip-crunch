/** Illustrated SIP&CRUNCH wordmark, cropped to its lettering for compact brand placements. */
export default function Logo({ className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <span className={`relative inline-block shrink-0 overflow-hidden ${className ?? 'h-12 w-48'}`}>
      <img
        src="/photos/sip-crunch-logo.webp"
        alt="SIP&CRUNCH Café"
        draggable={false}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: 'center 78%' }}
      />
    </span>
  );
}
