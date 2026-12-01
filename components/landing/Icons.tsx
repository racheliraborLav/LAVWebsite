// Small line icons used across the Home page (from the design).

const base = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

export const ArrowUpRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" strokeWidth={1.5} {...base}>
    <path d="M4 12 12 4M5.5 4H12v6.5" />
  </svg>
);

export const ArrowDown = () => (
  <svg width={16} height={16} viewBox="0 0 16 16" strokeWidth={1.5} {...base}>
    <path d="M8 3v10M3.5 8.5 8 13l4.5-4.5" />
  </svg>
);

export const ArrowLeft = ({ size = 18, stroke = 1.5 }: { size?: number; stroke?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" strokeWidth={stroke} {...base}>
    <path d="M15 9H3M8 4 3 9l5 5" />
  </svg>
);

export const ArrowRight = ({ size = 18, stroke = 1.5 }: { size?: number; stroke?: number }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" strokeWidth={stroke} {...base}>
    <path d="M3 9h12M10 4l5 5-5 5" />
  </svg>
);
