export function HoustonMap({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 600 420"
      className={className}
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <g stroke="currentColor" strokeWidth="2">
        <path d="M40 300 C 140 260, 210 230, 300 210 S 470 190, 560 120" />
        <path d="M80 90 C 170 140, 230 190, 300 210 S 420 260, 520 330" />
        <path d="M300 40 C 300 120, 300 170, 300 210 S 300 320, 300 390" />
        <path d="M60 210 L 540 210" />
        <path d="M120 340 C 190 300, 250 260, 300 210 S 400 120, 480 70" />
      </g>
      <g fill="currentColor">
        <circle cx="300" cy="210" r="7" />
        <circle cx="170" cy="150" r="4" />
        <circle cx="430" cy="260" r="4" />
        <circle cx="380" cy="110" r="4" />
        <circle cx="210" cy="300" r="4" />
        <circle cx="500" cy="190" r="4" />
      </g>
    </svg>
  );
}
