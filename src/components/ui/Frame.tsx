import type { ReactNode } from "react";

interface FrameProps {
  children: ReactNode;
}

/** Centered container that wraps the header/hero area on every page. */
export default function Frame({ children }: FrameProps) {
  return (
    <div className="mx-auto w-full max-w-[420px] px-6 pb-10 pt-8">
      {children}
    </div>
  );
}
