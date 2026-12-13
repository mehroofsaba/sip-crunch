/** Soft window-light patches that drift slowly across a section. Purely decorative. */
export default function Dapple({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <div className="dapple" style={{ left: '-4%', top: '-6%', width: '34%', height: '70%', animationDuration: '16s' }} />
      <div className="dapple" style={{ left: '22%', top: '-10%', width: '22%', height: '55%', animationDuration: '19s', animationDelay: '-4s', opacity: 0.7 }} />
      <div className="dapple" style={{ left: '60%', top: '-8%', width: '26%', height: '48%', animationDuration: '22s', animationDelay: '-9s', opacity: 0.6 }} />
    </div>
  );
}
