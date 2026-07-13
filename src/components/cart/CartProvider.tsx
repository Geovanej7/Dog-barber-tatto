"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ALL_PRODUCTS, type Product } from "@/lib/content/produtos";

const STORAGE_KEY = "dog-cart-v1";

type Quantities = Record<string, number>;

interface CartContextValue {
  quantities: Quantities;
  increment: (productId: string) => void;
  decrement: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setQuantities(JSON.parse(stored) as Quantities);
      } catch {
        // ignore malformed/corrupted stored cart
      }
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
  }, [quantities, hydrated]);

  function setQuantity(productId: string, quantity: number) {
    const next = Math.max(0, quantity);
    setQuantities((prev) => {
      if (next === 0) {
        const rest = { ...prev };
        delete rest[productId];
        return rest;
      }
      return { ...prev, [productId]: next };
    });
  }

  function increment(productId: string) {
    setQuantity(productId, (quantities[productId] ?? 0) + 1);
  }

  function decrement(productId: string) {
    setQuantity(productId, (quantities[productId] ?? 0) - 1);
  }

  return (
    <CartContext.Provider value={{ quantities, increment, decrement, setQuantity }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
}

export interface CartLineItem {
  product: Product;
  quantity: number;
}

/** Resolves the raw quantities map against the product catalog, ready to render or send. */
export function useCartSummary(): { items: CartLineItem[]; total: number } {
  const { quantities } = useCart();

  return useMemo(() => {
    const items = ALL_PRODUCTS.filter((product) => (quantities[product.id] ?? 0) > 0).map(
      (product) => ({ product, quantity: quantities[product.id] }),
    );
    const total = items.reduce(
      (sum, item) => sum + item.product.price * item.quantity,
      0,
    );
    return { items, total };
  }, [quantities]);
}
