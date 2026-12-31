/**
 * Brand mark: a "K" built from a node and two routed branches,
 * the same visual language as the hero routing schematic.
 */
export function Monogram({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden focusable="false">
      <rect width="32" height="32" rx="7" fill="var(--ink)" />
      <path d="M10 7v18" stroke="var(--paper)" strokeWidth="2.6" strokeLinecap="round" />
      <path
        d="M10.5 16 L16 16 L22 9"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 16 L22 23"
        fill="none"
        stroke="var(--paper)"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.6" fill="var(--signal)" stroke="var(--ink)" strokeWidth="1" />
    </svg>
  );
}
