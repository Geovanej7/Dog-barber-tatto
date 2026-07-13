import Image from "next/image";

interface LogoProps {
  size?: number;
}

/** Centered brand mark; falls back to blackletter wordmark if /public/logo.png is missing. */
export default function Logo({ size = 160 }: LogoProps) {
  return (
    <div className="flex flex-col items-center">
      <Image
        src="/logo.png"
        alt="DOG Barber & Tattoo"
        width={size}
        height={size}
        priority
        className="h-auto w-full max-w-[160px] drop-shadow-[0_0_18px_rgba(212,160,23,0.15)]"
      />
    </div>
  );
}
