"use client";

import { useRef, useState } from "react";
import { ClockIcon } from "@/components/ui/icons";
import { buildTimeSlots, MAX_BOOKING_TIME, MIN_BOOKING_TIME } from "@/lib/booking";
import { usePopoverDismiss } from "@/hooks/usePopoverDismiss";

interface TimePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  max?: string;
  invalid?: boolean;
  placeholder?: string;
}

/** Custom time dropdown matching the site's brand, replacing the unstylable native time picker. */
export default function TimePicker({
  id,
  value,
  onChange,
  min = MIN_BOOKING_TIME,
  max = MAX_BOOKING_TIME,
  invalid,
  placeholder = "Selecionar horário",
}: TimePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  usePopoverDismiss(isOpen, containerRef, () => setIsOpen(false));

  const slots = buildTimeSlots(min, max);

  function selectSlot(slot: string) {
    onChange(slot);
    setIsOpen(false);
  }

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={`flex w-full items-center justify-between border bg-transparent px-3 py-2 font-body text-sm focus:outline-none ${
          invalid ? "border-rust focus:border-rust" : "border-gold/40 focus:border-gold-light"
        } ${value ? "text-cream" : "text-cream/30"}`}
      >
        {value || placeholder}
        <ClockIcon className="h-4 w-4 text-gold-light" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Selecionar horário"
          className="absolute left-0 top-full z-50 mt-2 w-[19rem] border border-gold/40 bg-bg-0 p-3 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        >
          <div className="grid max-h-56 grid-cols-3 gap-1.5 overflow-y-auto">
            {slots.map((slot) => {
              const isSelected = slot === value;
              return (
                <button
                  key={slot}
                  type="button"
                  onClick={() => selectSlot(slot)}
                  aria-pressed={isSelected}
                  className={`flex h-9 items-center justify-center text-xs transition-colors ${
                    isSelected
                      ? "bg-gold font-semibold text-bg-0"
                      : "text-cream hover:bg-gold/15"
                  }`}
                >
                  {slot}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
