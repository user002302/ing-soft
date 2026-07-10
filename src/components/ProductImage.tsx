import type { Product } from "../data/types";

const CATEGORY_EMOJI: Record<Product["category"], string> = {
  cuadernos: "📓",
  lapices: "✏️",
  mochilas: "🎒",
  oficina: "🖇️",
  regalos: "🎁",
  papeleria: "📎",
};

export default function ProductImage({
  product,
  className = "",
}: {
  product: Product;
  className?: string;
}) {
  if (product.image) {
    return (
      <img
        src={product.image}
        alt={product.name}
        className={`size-full object-contain mix-blend-multiply ${className}`}
      />
    );
  }
  return (
    <div className={`flex size-full items-center justify-center bg-[#f3f3f3] text-5xl ${className}`}>
      {CATEGORY_EMOJI[product.category]}
    </div>
  );
}
