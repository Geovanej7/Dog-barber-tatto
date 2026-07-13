const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

export function formatPrice(value: number): string {
  return currencyFormatter.format(value);
}

/** Converts a native `<input type="date">` value ("yyyy-mm-dd") to "dd/mm/aaaa" without going through `Date` (avoids timezone shifting the day). */
export function formatDateBr(isoDate: string): string {
  const [year, month, day] = isoDate.split("-");
  return `${day}/${month}/${year}`;
}
