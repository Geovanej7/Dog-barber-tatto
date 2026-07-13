import type { PricedItem } from "@/lib/content/types";
import { formatPrice } from "@/lib/format";

interface ServiceTableProps {
  services: PricedItem[];
  selectedIds: string[];
  onToggle: (id: string) => void;
  renderPrice?: (price: number) => string;
}

/** Pricing table where each row doubles as a checkbox — the "cart" source list. */
export default function ServiceTable({
  services,
  selectedIds,
  onToggle,
  renderPrice = formatPrice,
}: ServiceTableProps) {
  return (
    <table className="w-full border-collapse text-sm">
      <caption className="sr-only">Tabela de serviços e valores</caption>
      <tbody>
        {services.map((service) => {
          const checked = selectedIds.includes(service.id);
          const inputId = `service-${service.id}`;
          return (
            <tr
              key={service.id}
              className={`border-b border-gold/15 transition-colors ${
                checked ? "bg-gold/5" : ""
              }`}
            >
              <td className="w-11 py-2 pl-1 align-middle">
                <input
                  id={inputId}
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggle(service.id)}
                  className="h-5 w-5 cursor-pointer appearance-none border border-gold/50 bg-transparent align-middle accent-gold checked:bg-gold checked:accent-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
                />
              </td>
              <td className="py-2 align-middle">
                <label
                  htmlFor={inputId}
                  className="flex min-h-[44px] cursor-pointer flex-col justify-center pr-2"
                >
                  <span className="font-body text-sm font-semibold uppercase tracking-wide text-cream">
                    {service.name}
                  </span>
                  <span className="text-xs text-cream/50">
                    {service.description}
                  </span>
                </label>
              </td>
              <td className="whitespace-nowrap py-2 pr-1 text-right align-middle font-body text-gold-light">
                {renderPrice(service.price)}
              </td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
