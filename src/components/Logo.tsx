/** The illustrated SIP&CRUNCH wordmark, cropped to its lettering for the navigation. */
export default function Logo({ className }: { tone?: 'dark' | 'light'; className?: string }) {
  return (
    <img
      src="/photos/sip-crunch-logo.webp"
      alt="SIP&CRUNCH Café"
      className={className}
      style={{ objectFit: 'cover', objectPosition: 'center 78%' }}
      draggable={false}
    />
  );
}
