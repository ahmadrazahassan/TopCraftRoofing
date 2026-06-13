interface LogoProps {
  size?: number;
  className?: string;
}

/** House + hammer mark in the brand yellow. Pure inline SVG (no icon library). */
export function Logo({ size = 24, className }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* roof + house */}
      <path d="M3 10.5 12 3l9 7.5" />
      <path d="M5 9.5V20h14V9.5" />
      {/* hammer */}
      <path d="M9.5 20v-4.5h5V20" />
      <path d="m13 12 2.5-2.5" />
      <path d="m14.5 8 3 3" />
    </svg>
  );
}
