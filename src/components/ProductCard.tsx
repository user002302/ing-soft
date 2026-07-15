import { Link } from "react-router-dom";
import type { Product } from "../data/types";
import { formatPrice, getReplacement } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductImage from "./ProductImage";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const replacement = !product.stock ? getReplacement(product) : undefined;

  return (
    <div className="flex flex-col overflow-hidden rounded-xl border border-line bg-white shadow-[0_2px_4px_rgba(76,175,80,0.08)]">
      <Link to={`/producto/${product.id}`} className="relative block aspect-square bg-[#f3f3f3] p-4">
        <ProductImage product={product} />
        {!product.stock ? (
          <span className="absolute left-2 top-2 rounded-full bg-[#e53935] px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
            Agotado
          </span>
        ) : product.badge === "descuento" ? (
          <span className="absolute left-2 top-2 rounded-full bg-pink px-2 py-0.5 text-[10px] font-medium uppercase tracking-wide text-white">
            -20%
          </span>
        ) : product.badge === "nuevo" ? (
          <span className="absolute left-2 top-2 rounded-full bg-new px-2 py-0.5 text-[10px] uppercase tracking-wide text-[#003c0b]">
            Nuevo
          </span>
        ) : null}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <span className="text-[10px] uppercase tracking-wide text-muted">{product.brand}</span>
        <Link to={`/producto/${product.id}`}>
          <h3 className="text-[16px] leading-tight text-ink line-clamp-2 min-h-[40px]">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 pt-1">
          <span className="font-heading text-[22px] font-bold text-brand">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs text-muted line-through">{formatPrice(product.oldPrice)}</span>
          )}
        </div>
        {!product.stock && replacement && (
          <Link
            to={`/producto/${replacement.id}`}
            className="text-xs font-semibold text-brand underline"
          >
            Ver alternativa: {replacement.name}
          </Link>
        )}
        <button
          onClick={() => addToCart(product.id)}
          disabled={!product.stock}
          className={
            !product.stock
              ? "mt-2 rounded-lg border border-line py-2 text-xs font-semibold tracking-wide text-muted opacity-60"
              : product.badge === "descuento"
                ? "mt-2 rounded-lg bg-accent py-2 text-xs font-semibold tracking-wide text-accent-dark hover:brightness-95"
                : "mt-2 rounded-lg border border-accent py-2 text-xs font-semibold tracking-wide text-accent hover:bg-accent/5"
          }
        >
          {product.stock ? "Añadir al carrito" : "Sin stock"}
        </button>
      </div>
    </div>
  );
}
