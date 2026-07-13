"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Divider from "@/components/ui/Divider";
import ServiceTable from "@/components/booking/ServiceTable";
import { BARBER_SERVICES } from "@/lib/content/barbearia";
import { formatPrice } from "@/lib/format";

/** Step 1: pricing table where the client picks services, then advances to the booking step. */
export default function ServiceSelector() {
  const router = useRouter();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const total = BARBER_SERVICES.filter((s) => selectedIds.includes(s.id)).reduce(
    (sum, s) => sum + s.price,
    0,
  );

  function toggleService(id: string) {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  }

  function handleAdvance() {
    if (selectedIds.length === 0) {
      setShowHint(true);
      return;
    }
    router.push(`/barbearia/agendar?services=${encodeURIComponent(selectedIds.join(","))}`);
  }

  return (
    <div className="w-full">
      <ServiceTable
        services={BARBER_SERVICES}
        selectedIds={selectedIds}
        onToggle={toggleService}
      />

      <Divider />

      <div className="flex items-baseline justify-between font-body">
        <span className="text-sm uppercase tracking-[0.15em] text-cream/70">
          Total
        </span>
        <span className="text-xl font-semibold text-gold-light">
          {formatPrice(total)}
        </span>
      </div>

      <button
        type="button"
        onClick={handleAdvance}
        className="clip-diagonal mt-6 flex min-h-[44px] w-full items-center justify-center border border-gold/60 bg-gold/10 py-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-gold-light transition-colors hover:border-gold hover:bg-gold/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
      >
        Avançar
      </button>

      <Link
        href="/"
        className="mt-3 block text-center text-xs text-cream/40 underline underline-offset-4"
      >
        ← Voltar
      </Link>

      <p
        role="status"
        aria-live="polite"
        className={`mt-2 text-center text-xs text-rust ${showHint ? "" : "sr-only"}`}
      >
        Selecione ao menos um serviço para continuar.
      </p>
    </div>
  );
}
