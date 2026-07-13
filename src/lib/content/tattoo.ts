import type { PricedItem } from "@/lib/content/types";

export const TATTOO_OPTIONS: PricedItem[] = [
  {
    id: "flash",
    name: "Flash Tattoo",
    description: "Desenhos prontos, tamanho pequeno",
    price: 150,
  },
  {
    id: "sessao-pequena",
    name: "Sessão Pequena",
    description: "Até 2h, autoral pequeno/médio",
    price: 250,
  },
  {
    id: "sessao-media",
    name: "Sessão Média",
    description: "Meio período, tamanho médio/grande",
    price: 500,
  },
  {
    id: "sessao-grande",
    name: "Sessão Grande / Fechamento",
    description: "Dia inteiro, projetos grandes",
    price: 900,
  },
  {
    id: "retoque",
    name: "Retoque",
    description: "Retoque de tatuagem feita no estúdio",
    price: 80,
  },
];
