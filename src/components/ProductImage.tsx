import type { Product } from "../data/types";
import { CATEGORY_ICONS } from "../data/categoryIcons";
import { getAutoImage } from "../data/productImages";

export default function ProductImage({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  const src = product.image ?? getAutoImage(product.id);
  if (src) {
    return (
      <img
        src={src}
        alt={product.name}
        className={`size-full object-contain mix-blend-multiply ${className}`}
      />
    );
  }
  const Icon = CATEGORY_ICONS[product.category];
  return (
    <div className={`flex size-full items-center justify-center bg-[#f3f3f3] ${className}`}>
      <Icon className="size-1/2 text-brand" />
    </div>
  );
}
