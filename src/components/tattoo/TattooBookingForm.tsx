"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { TATTOO_OPTIONS } from "@/lib/content/tattoo";
import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/lib/constants";
import { formatDateBr, formatPrice } from "@/lib/format";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import {
  MAX_BOOKING_TIME,
  MIN_BOOKING_TIME,
  getTodayIso,
  isDateValid,
  isTimeValid,
} from "@/lib/booking";
import DatePicker from "@/components/ui/DatePicker";
import TimePicker from "@/components/ui/TimePicker";
import { useCartSummary, type CartLineItem } from "@/components/cart/CartProvider";

const inputClassName =
  "w-full border border-gold/40 bg-transparent px-3 py-2 font-body text-sm text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none";

const labelClassName =
  "mb-1 block text-xs uppercase tracking-[0.15em] text-cream/60";

const errorTextClassName = "mt-1 text-xs text-rust";

function buildMessage(params: {
  name: string;
  date: string;
  time: string;
  options: typeof TATTOO_OPTIONS;
  productItems: CartLineItem[];
}): string {
  const { name, date, time, options, productItems } = params;
  const optionsTotal = options.reduce((sum, option) => sum + option.price, 0);
  const productsTotal = productItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const hasProducts = productItems.length > 0;

  const lines = [
    `Olá! Gostaria de agendar uma tatuagem na ${BUSINESS_NAME}.`,
    "",
    `Cliente: ${name}`,
    "",
    "Opções de interesse:",
    ...options.map((o) => `- ${o.name} (a partir de ${formatPrice(o.price)})`),
  ];

  if (hasProducts) {
    lines.push(
      "",
      "Produtos:",
      ...productItems.map(
        (item) =>
          `- ${item.quantity}x ${item.product.name} (${formatPrice(item.product.price * item.quantity)})`,
      ),
    );
  }

  lines.push(
    "",
    hasProducts
      ? `Valor estimado (tatuagem): a partir de ${formatPrice(optionsTotal)}`
      : `Valor estimado: a partir de ${formatPrice(optionsTotal)}`,
  );

  if (hasProducts) {
    lines.push(
      `Total produtos: ${formatPrice(productsTotal)}`,
      `Total geral estimado: a partir de ${formatPrice(optionsTotal + productsTotal)}`,
    );
  }

  lines.push(
    `Data desejada: ${date ? formatDateBr(date) : "A combinar"}`,
    `Horário desejado: ${time || "A combinar"}`,
  );

  return lines.join("\n");
}

/** Step 2: booking details for the chosen tattoo options, submitted straight to WhatsApp. */
export default function TattooBookingForm() {
  const searchParams = useSearchParams();
  const selectedIds = useMemo(
    () => searchParams.get("services")?.split(",").filter(Boolean) ?? [],
    [searchParams],
  );
  const selectedOptions = useMemo(
    () => TATTOO_OPTIONS.filter((o) => selectedIds.includes(o.id)),
    [selectedIds],
  );

  const { items: cartItems, total: cartTotal } = useCartSummary();

  const [name, setName] = useState(() => searchParams.get("name") ?? "");
  const [date, setDate] = useState(() => searchParams.get("date") ?? "");
  const [time, setTime] = useState(() => searchParams.get("time") ?? "");
  const [showHint, setShowHint] = useState(false);

  const dateInvalid = date.length > 0 && !isDateValid(date);
  const timeInvalid = time.length > 0 && !isTimeValid(time);

  const isValid =
    name.trim().length > 0 &&
    selectedOptions.length > 0 &&
    date.length > 0 &&
    isDateValid(date) &&
    time.length > 0 &&
    isTimeValid(time);

  const dateError = dateInvalid
    ? "Escolha uma data a partir de hoje."
    : showHint && !date
      ? "Escolha uma data."
      : "";

  const timeError = timeInvalid
    ? `O horário deve ser entre ${MIN_BOOKING_TIME} e ${MAX_BOOKING_TIME}.`
    : showHint && !time
      ? "Escolha um horário."
      : "";

  const whatsappUrl = buildWhatsappUrl(
    WHATSAPP_NUMBER,
    buildMessage({
      name: name.trim(),
      date,
      time,
      options: selectedOptions,
      productItems: cartItems,
    }),
  );

  const continueShoppingHref = `/produtos?returnTo=${encodeURIComponent(
    `/tattoo/agendar?${new URLSearchParams({
      services: selectedIds.join(","),
      name,
      date,
      time,
    }).toString()}`,
  )}`;

  function handleSubmitClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!isValid) {
      event.preventDefault();
      setShowHint(true);
    }
  }

  if (selectedOptions.length === 0) {
    return (
      <div className="w-full text-center text-cream/70">
        <p>Nenhuma opção selecionada.</p>
        <Link
          href="/tattoo"
          className="mt-4 inline-block text-sm text-gold-light underline underline-offset-4"
        >
          Voltar e escolher opções
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="booking-name" className={labelClassName}>
            Nome
          </label>
          <input
            id="booking-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome"
            className={inputClassName}
          />
        </div>

        <div>
          <label htmlFor="booking-date" className={labelClassName}>
            Data desejada
          </label>
          <DatePicker
            id="booking-date"
            value={date}
            onChange={setDate}
            min={getTodayIso()}
            invalid={!!dateError}
          />
          {dateError && <p className={errorTextClassName}>{dateError}</p>}
        </div>

        <div>
          <label htmlFor="booking-time" className={labelClassName}>
            Horário
          </label>
          <TimePicker
            id="booking-time"
            value={time}
            onChange={setTime}
            min={MIN_BOOKING_TIME}
            max={MAX_BOOKING_TIME}
            invalid={!!timeError}
          />
          {timeError && <p className={errorTextClassName}>{timeError}</p>}
          <p className="mt-1 text-xs text-cream/40">
            Horário de atendimento: {MIN_BOOKING_TIME} às {MAX_BOOKING_TIME}.
          </p>
        </div>

        {cartItems.length > 0 && (
          <p className="text-center text-xs text-cream/50">
            Produtos no carrinho: {cartItems.length} • {formatPrice(cartTotal)}
          </p>
        )}

        <Link
          href={continueShoppingHref}
          className="clip-diagonal flex min-h-[44px] w-full items-center justify-center border border-gold/30 bg-transparent py-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-cream/70 transition-colors hover:border-gold/60 hover:text-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          Continuar comprando
        </Link>

        <a
          href={whatsappUrl}
          onClick={handleSubmitClick}
          target="_blank"
          rel="noopener noreferrer"
          className="clip-diagonal flex min-h-[44px] w-full items-center justify-center border border-gold/60 bg-gold/10 py-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-gold-light transition-colors hover:border-gold hover:bg-gold/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
        >
          Enviar via WhatsApp
        </a>

        <p
          role="status"
          aria-live="polite"
          className={`text-center text-xs text-rust ${showHint && !isValid ? "" : "sr-only"}`}
        >
          Preencha seu nome, data e horário para continuar.
        </p>

        <Link
          href="/tattoo"
          className="text-center text-xs text-cream/40 underline underline-offset-4"
        >
          ← Alterar opções
        </Link>
      </form>
    </div>
  );
}
