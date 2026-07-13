import Image from "next/image";
import type { Product } from "@/lib/content/produtos";
import { useCart } from "@/components/cart/CartProvider";
import { formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: Product;
}

/** Fixed-width card in a horizontally scrolling category row, with a +/- quantity stepper. */
export default function ProductCard({ product }: ProductCardProps) {
  const { quantities, increment, decrement } = useCart();
  const quantity = quantities[product.id] ?? 0;

  return (
    <div className="w-40 shrink-0 snap-start border border-gold/30 bg-gradient-to-b from-gold/5 to-transparent">
      <div className="relative h-28 w-full overflow-hidden border-b border-gold/20">
        <Image
          src={`/products/${product.id}.jpg`}
          alt={product.name}
          fill
          sizes="160px"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col p-3">
        <span className="font-body text-sm font-semibold uppercase tracking-wide text-cream">
          {product.name}
        </span>
        <span className="mt-1 line-clamp-2 text-xs text-cream/50">
          {product.description}
        </span>
        <span className="mt-2 font-body text-sm text-gold-light">
          {formatPrice(product.price)}
        </span>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => decrement(product.id)}
            disabled={quantity === 0}
            aria-label={`Diminuir quantidade de ${product.name}`}
            className="flex h-8 w-8 items-center justify-center border border-gold/40 text-gold-light transition-colors hover:border-gold disabled:cursor-not-allowed disabled:border-cream/15 disabled:text-cream/15"
          >
            −
          </button>
          <span className="font-body text-sm text-cream" aria-live="polite">
            {quantity}
          </span>
          <button
            type="button"
            onClick={() => increment(product.id)}
            aria-label={`Aumentar quantidade de ${product.name}`}
            className="flex h-8 w-8 items-center justify-center border border-gold/40 text-gold-light transition-colors hover:border-gold"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
