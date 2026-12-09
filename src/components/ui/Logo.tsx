/** PP monogram inside a "job running" ring — same artwork as src/app/icon.svg, without the tile. */
export function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="8 8 48 48" aria-hidden="true" className={className}>
      <circle cx="32" cy="32" r="22" fill="none" stroke="currentColor" strokeOpacity="0.18" strokeWidth="3.5" />
      <path d="M32 10a22 22 0 1 1 -20.67 14.48" fill="none" stroke="var(--accent)" strokeWidth="3.5" strokeLinecap="round" />
      <path
        d="M20.5 40V24h4a4.5 4.5 0 0 1 0 9h-4M33.5 40V24h4a4.5 4.5 0 0 1 0 9h-4"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
