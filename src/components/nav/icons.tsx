import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export function ScissorsIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <circle cx="6" cy="6" r="2.5" />
      <circle cx="6" cy="18" r="2.5" />
      <path d="M8.5 7.5 20 18M20 6 8.5 16.5" />
    </svg>
  );
}

export function TattooNeedleIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M15 3l6 6-9.5 9.5a2.5 2.5 0 0 1-3.5 0L6.5 17a2.5 2.5 0 0 1 0-3.5L15 3z" />
      <path d="M13.5 4.5 4 14a3 3 0 0 0 0 4l1.5 1.5" />
      <path d="M17 7l1.5-1.5" />
    </svg>
  );
}

export function ProductsIcon(props: IconProps) {
  return (
    <svg {...base} aria-hidden="true" {...props}>
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
      <rect x="5" y="8" width="14" height="12" rx="1.5" />
      <path d="M9 12v2M15 12v2" />
    </svg>
  );
}
