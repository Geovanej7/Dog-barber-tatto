"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import CategoryRow from "@/components/produtos/CategoryRow";
import Divider from "@/components/ui/Divider";
import { PRODUCT_CATEGORIES } from "@/lib/content/produtos";
import { useCartSummary, type CartLineItem } from "@/components/cart/CartProvider";
import { BUSINESS_NAME, WHATSAPP_NUMBER } from "@/lib/constants";
import { formatPrice } from "@/lib/format";
import { buildWhatsappUrl } from "@/lib/whatsapp";

const inputClassName =
  "w-full border border-gold/40 bg-transparent px-3 py-2 font-body text-sm text-cream placeholder:text-cream/30 focus:border-gold-light focus:outline-none";

const labelClassName =
  "mb-1 block text-xs uppercase tracking-[0.15em] text-cream/60";

function buildProductsMessage(name: string, items: CartLineItem[]): string {
  const total = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const lines = [
    `Olá! Gostaria de fazer um pedido na ${BUSINESS_NAME}.`,
    "",
    `Cliente: ${name}`,
    "",
    "Produtos:",
    ...items.map(
      (item) =>
        `- ${item.quantity}x ${item.product.name} (${formatPrice(item.product.price * item.quantity)})`,
    ),
    "",
    `Total: ${formatPrice(total)}`,
  ];

  return lines.join("\n");
}

/** Category carousels + cart summary, with either a "back to booking" CTA or a standalone WhatsApp checkout. */
export default function ProdutosCheckout() {
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo");

  const { items, total } = useCartSummary();
  const [name, setName] = useState("");
  const [showHint, setShowHint] = useState(false);

  const isValid = name.trim().length > 0 && items.length > 0;
  const whatsappUrl = buildWhatsappUrl(
    WHATSAPP_NUMBER,
    buildProductsMessage(name.trim(), items),
  );

  function handleSubmitClick(event: React.MouseEvent<HTMLAnchorElement>) {
    if (!isValid) {
      event.preventDefault();
      setShowHint(true);
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-col gap-8">
        {PRODUCT_CATEGORIES.map((category) => (
          <CategoryRow key={category.id} category={category} />
        ))}
      </div>

      {items.length > 0 && (
        <>
          <Divider />

          <ul className="flex flex-col gap-2">
            {items.map(({ product, quantity }) => (
              <li
                key={product.id}
                className="flex items-center justify-between text-sm text-cream/80"
              >
                <span>
                  {quantity}x {product.name}
                </span>
                <span className="text-gold-light">
                  {formatPrice(product.price * quantity)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-3 flex items-baseline justify-between font-body">
            <span className="text-sm uppercase tracking-[0.15em] text-cream/70">
              Subtotal
            </span>
            <span className="text-xl font-semibold text-gold-light">
              {formatPrice(total)}
            </span>
          </div>

          {returnTo ? (
            <Link
              href={returnTo}
              className="clip-diagonal mt-6 flex min-h-[44px] w-full items-center justify-center border border-gold/60 bg-gold/10 py-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-gold-light transition-colors hover:border-gold hover:bg-gold/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-light"
            >
              Voltar e finalizar pedido
            </Link>
          ) : (
            <form
              className="mt-6 flex flex-col gap-4"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <label htmlFor="products-name" className={labelClassName}>
                  Nome
                </label>
                <input
                  id="products-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Seu nome"
                  className={inputClassName}
                />
              </div>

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
                Preencha seu nome para continuar.
              </p>
            </form>
          )}
        </>
      )}

      <Link
        href="/"
        className="mt-6 block text-center text-xs text-cream/40 underline underline-offset-4"
      >
        ← Voltar
      </Link>
    </div>
  );
}
