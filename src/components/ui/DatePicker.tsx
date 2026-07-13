"use client";

import { useRef, useState } from "react";
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/icons";
import { formatDateBr } from "@/lib/format";
import { getTodayIso, parseIsoDate, toIsoDate } from "@/lib/booking";
import { usePopoverDismiss } from "@/hooks/usePopoverDismiss";

interface DatePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  min?: string;
  invalid?: boolean;
  placeholder?: string;
}

const WEEKDAY_LABELS = ["D", "S", "T", "Q", "Q", "S", "S"];

const monthFormatter = new Intl.DateTimeFormat("pt-BR", {
  month: "long",
  year: "numeric",
});

function getMonthLabel(year: number, month: number): string {
  const label = monthFormatter.format(new Date(year, month, 1));
  return label.charAt(0).toUpperCase() + label.slice(1);
}

function buildMonthCells(year: number, month: number): (number | null)[] {
  const firstWeekday = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = Array(firstWeekday).fill(null);
  for (let day = 1; day <= daysInMonth; day++) cells.push(day);
  return cells;
}

/** Custom calendar dropdown matching the site's brand, replacing the unstylable native date picker. */
export default function DatePicker({
  id,
  value,
  onChange,
  min,
  invalid,
  placeholder = "Selecionar data",
}: DatePickerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const today = parseIsoDate(getTodayIso())!;
  const selected = parseIsoDate(value);
  const minParts = min ? parseIsoDate(min) : null;

  const [viewYear, setViewYear] = useState(selected?.year ?? today.year);
  const [viewMonth, setViewMonth] = useState(selected?.month ?? today.month);

  usePopoverDismiss(isOpen, containerRef, () => setIsOpen(false));

  const viewIndex = viewYear * 12 + viewMonth;
  const minIndex = minParts ? minParts.year * 12 + minParts.month : -Infinity;
  const isPrevDisabled = viewIndex <= minIndex;

  function goToPrevMonth() {
    if (isPrevDisabled) return;
    const newIndex = viewIndex - 1;
    setViewYear(Math.floor(newIndex / 12));
    setViewMonth(((newIndex % 12) + 12) % 12);
  }

  function goToNextMonth() {
    const newIndex = viewIndex + 1;
    setViewYear(Math.floor(newIndex / 12));
    setViewMonth(((newIndex % 12) + 12) % 12);
  }

  function selectDay(day: number) {
    onChange(toIsoDate(viewYear, viewMonth, day));
    setIsOpen(false);
  }

  const cells = buildMonthCells(viewYear, viewMonth);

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
        {value ? formatDateBr(value) : placeholder}
        <CalendarIcon className="h-4 w-4 text-gold-light" />
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Selecionar data"
          className="absolute left-0 top-full z-50 mt-2 w-[19rem] border border-gold/40 bg-bg-0 p-3 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
        >
          <div className="mb-2 flex items-center justify-between">
            <button
              type="button"
              onClick={goToPrevMonth}
              disabled={isPrevDisabled}
              aria-label="Mês anterior"
              className="flex h-8 w-8 items-center justify-center text-gold-light transition-colors hover:text-gold-light disabled:text-cream/15 disabled:hover:text-cream/15"
            >
              <ChevronLeftIcon className="h-4 w-4" />
            </button>
            <span className="font-body text-xs uppercase tracking-[0.1em] text-cream">
              {getMonthLabel(viewYear, viewMonth)}
            </span>
            <button
              type="button"
              onClick={goToNextMonth}
              aria-label="Próximo mês"
              className="flex h-8 w-8 items-center justify-center text-gold-light transition-colors hover:text-gold-light"
            >
              <ChevronRightIcon className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {WEEKDAY_LABELS.map((label, i) => (
              <span
                key={i}
                className="flex h-6 items-center justify-center text-[10px] text-cream/40"
              >
                {label}
              </span>
            ))}

            {cells.map((day, i) => {
              if (day === null) return <span key={`blank-${i}`} />;

              const iso = toIsoDate(viewYear, viewMonth, day);
              const isSelected = iso === value;
              const isToday = iso === getTodayIso();
              const isDisabled = min ? iso < min : false;

              return (
                <button
                  key={iso}
                  type="button"
                  disabled={isDisabled}
                  onClick={() => selectDay(day)}
                  aria-current={isToday ? "date" : undefined}
                  aria-pressed={isSelected}
                  className={`flex aspect-square w-full items-center justify-center text-xs transition-colors ${
                    isSelected
                      ? "bg-gold font-semibold text-bg-0"
                      : isDisabled
                        ? "cursor-not-allowed text-cream/15"
                        : `text-cream hover:bg-gold/15 ${isToday ? "border border-gold/50" : ""}`
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
