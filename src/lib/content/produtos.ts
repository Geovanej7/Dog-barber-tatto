import type { PricedItem } from "@/lib/content/types";

export type Product = PricedItem;

export interface ProductCategory {
  id: string;
  name: string;
  products: Product[];
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  {
    id: "pomadas",
    name: "Pomadas",
    products: [
      {
        id: "pomada-matte",
        name: "Pomada Matte",
        description: "Fixação forte, efeito seco",
        price: 45,
      },
      {
        id: "pomada-brilho",
        name: "Pomada Brilho",
        description: "Fixação média, acabamento brilhante",
        price: 42,
      },
      {
        id: "pomada-agua",
        name: "Pomada à Água",
        description: "Fácil de remover, fixação leve",
        price: 38,
      },
    ],
  },
  {
    id: "barba",
    name: "Cuidados com a Barba",
    products: [
      {
        id: "oleo-barba",
        name: "Óleo para Barba",
        description: "Hidrata e amacia os fios",
        price: 40,
      },
      {
        id: "balm-barba",
        name: "Balm para Barba",
        description: "Modela e fixa sem ressecar",
        price: 44,
      },
      {
        id: "shampoo-barba",
        name: "Shampoo para Barba",
        description: "Limpeza suave diária",
        price: 36,
      },
    ],
  },
  {
    id: "cabelo",
    name: "Cuidados com o Cabelo",
    products: [
      {
        id: "shampoo-cabelo",
        name: "Shampoo Anticaspa",
        description: "Limpeza e controle de oleosidade",
        price: 39,
      },
      {
        id: "condicionador",
        name: "Condicionador",
        description: "Hidratação e maciez",
        price: 39,
      },
      {
        id: "tonico-capilar",
        name: "Tônico Capilar",
        description: "Estimula o couro cabeludo",
        price: 48,
      },
    ],
  },
  {
    id: "acessorios",
    name: "Acessórios",
    products: [
      {
        id: "pente-madeira",
        name: "Pente de Madeira",
        description: "Antiestático, uso diário",
        price: 25,
      },
      {
        id: "escova-barba",
        name: "Escova para Barba",
        description: "Cerdas de javali",
        price: 30,
      },
      {
        id: "necessaire",
        name: "Necessaire DOG",
        description: "Estojo para levar seus produtos",
        price: 55,
      },
    ],
  },
];

export const ALL_PRODUCTS: Product[] = PRODUCT_CATEGORIES.flatMap(
  (category) => category.products,
);
