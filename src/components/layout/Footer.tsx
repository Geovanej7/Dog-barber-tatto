import { MapPinIcon } from "@/components/ui/icons";

const ADDRESS = "Muribeca dos Guararapes, Jaboatão dos Guararapes - PE, 54350-272";
const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`;

/** Discreet footer with a link to the establishment's location on Google Maps. */
export default function Footer() {
  return (
    <footer className="w-full max-w-[420px] px-6 pb-8 pt-4 text-center">
      <a
        href={MAPS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-cream/40 underline decoration-cream/20 underline-offset-4 transition-colors hover:text-gold-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
      >
        Localização
        <MapPinIcon className="h-3.5 w-3.5" />
      </a>
    </footer>
  );
}
