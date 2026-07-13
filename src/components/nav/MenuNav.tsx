import MenuButton from "./MenuButton";
import { ScissorsIcon, TattooNeedleIcon, ProductsIcon } from "./icons";

const items = [
  {
    icon: ScissorsIcon,
    label: "Barbearia",
    subtitle: "Cortes, barba e químicas",
    href: "/barbearia",
  },
  {
    icon: TattooNeedleIcon,
    label: "Tattoo",
    subtitle: "Estúdio e artistas residentes",
    href: "/tattoo",
  },
  {
    icon: ProductsIcon,
    label: "Produtos",
    subtitle: "Conheça nossa Loja Oficial",
    href: "/produtos",
  },
] as const;

/** Stacked, full-width menu of the three main site sections. */
export default function MenuNav() {
  return (
    <nav aria-label="Navegação principal" className="w-full">
      <ul className="flex flex-col gap-4">
        {items.map((item) => (
          <li key={item.href}>
            <MenuButton {...item} />
          </li>
        ))}
      </ul>
    </nav>
  );
}
