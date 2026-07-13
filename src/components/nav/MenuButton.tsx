import type { ComponentType, SVGProps } from "react";
import Link from "next/link";

export interface MenuButtonProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  subtitle: string;
  href: string;
}

/**
 * Full-width nav card with a diagonally clipped gold border, echoing the
 * cut-corner motif of the brand crest. Min height 44px+ for touch targets.
 */
export default function MenuButton({
  icon: Icon,
  label,
  subtitle,
  href,
}: MenuButtonProps) {
  return (
    <Link
      href={href}
      className="clip-diagonal group flex min-h-[64px] w-full items-center gap-4 border border-gold/40 bg-gradient-to-b from-gold/5 to-transparent px-5 py-4 transition-colors hover:border-gold hover:bg-gold/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
    >
      <Icon className="h-7 w-7 shrink-0 text-gold-light transition-transform group-hover:scale-110" />
      <span className="flex flex-col text-left">
        <span className="font-body text-base font-semibold uppercase tracking-[0.15em] text-cream">
          {label}
        </span>
        <span className="mt-0.5 text-xs tracking-wide text-cream/60">
          {subtitle}
        </span>
      </span>
    </Link>
  );
}
