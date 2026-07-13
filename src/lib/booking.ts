export const MIN_BOOKING_TIME = "10:00";
export const MAX_BOOKING_TIME = "20:00";

/** Local (not UTC) today in "yyyy-mm-dd", matching `<input type="date">`'s value format. */
export function getTodayIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function isDateValid(date: string): boolean {
  return date >= getTodayIso();
}

export function isTimeValid(time: string): boolean {
  return time >= MIN_BOOKING_TIME && time <= MAX_BOOKING_TIME;
}

export function toIsoDate(year: number, month: number, day: number): string {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

export interface IsoDateParts {
  year: number;
  month: number;
  day: number;
}

export function parseIsoDate(iso: string): IsoDateParts | null {
  if (!iso) return null;
  const [year, month, day] = iso.split("-").map(Number);
  return { year, month: month - 1, day };
}

const TIME_STEP_MINUTES = 30;

/** Bookable time slots between `min` and `max` (inclusive), in "HH:mm", every 30 minutes. */
export function buildTimeSlots(
  min: string = MIN_BOOKING_TIME,
  max: string = MAX_BOOKING_TIME,
): string[] {
  const [minH, minM] = min.split(":").map(Number);
  const [maxH, maxM] = max.split(":").map(Number);

  const slots: string[] = [];
  let h = minH;
  let m = minM;
  while (h < maxH || (h === maxH && m <= maxM)) {
    slots.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    m += TIME_STEP_MINUTES;
    if (m >= 60) {
      m -= 60;
      h += 1;
    }
  }
  return slots;
}
