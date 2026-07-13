import type { ProductCategory } from "@/lib/content/produtos";
import ProductCard from "@/components/produtos/ProductCard";

interface CategoryRowProps {
  category: ProductCategory;
}

/** Category heading + its products scrolling horizontally underneath. */
export default function CategoryRow({ category }: CategoryRowProps) {
  return (
    <div>
      <h2 className="mb-3 font-body text-sm font-semibold uppercase tracking-[0.15em] text-cream">
        {category.name}
      </h2>
      <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1 snap-x snap-mandatory">
        {category.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
