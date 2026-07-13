import type { PricedItem } from "@/lib/content/types";

export const BARBER_SERVICES: PricedItem[] = [
  {
    id: "corte",
    name: "Corte",
    description: "Tradicional ou degradê",
    price: 35,
  },
  {
    id: "barba",
    name: "Barba",
    description: "Toalha quente e navalha",
    price: 25,
  },
  {
    id: "corte-barba",
    name: "Corte + Barba",
    description: "Combo completo",
    price: 55,
  },
  {
    id: "sobrancelha",
    name: "Sobrancelha",
    description: "Design com navalha",
    price: 15,
  },
  {
    id: "pigmentacao",
    name: "Pigmentação de Barba",
    description: "Preenchimento de falhas",
    price: 40,
  },
  {
    id: "platinado",
    name: "Platinado / Coloração",
    description: "Descoloração ou coloração completa",
    price: 80,
  },
];
