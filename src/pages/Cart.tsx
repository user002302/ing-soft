import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { getProductById, formatPrice } from "../data/products";
import ProductImage from "../components/ProductImage";
import { TrashIcon } from "../components/icons";

const FREE_SHIPPING_THRESHOLD = 30000;
const SHIPPING_COST = 3990;

export default function Cart() {
  const { lines, setQuantity, removeFromCart, subtotal } = useCart();
  const shipping = lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (lines.length === 0) {
    return (
      <main className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-ink">Tu carrito está vacío</h1>
        <p className="text-muted">Explora nuestro catálogo y encuentra lo que necesitas.</p>
        <Link
          to="/categoria/papeleria"
          className="mt-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white"
        >
          Ir a comprar
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-8 md:px-10">
      <h1 className="font-heading text-3xl font-bold text-ink">Tu Carrito de Compras</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-4">
          {lines.map((line) => {
            const product = getProductById(line.productId);
            if (!product) return null;
            return (
              <div
                key={line.productId}
                className="flex gap-4 rounded-xl border border-line bg-white p-4"
              >
                <Link
                  to={`/producto/${product.id}`}
                  className="size-24 shrink-0 overflow-hidden rounded-lg bg-[#f3f3f3] p-2"
                >
                  <ProductImage product={product} />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/producto/${product.id}`} className="font-medium text-ink">
                      {product.name}
                    </Link>
                    <p className="text-xs uppercase tracking-wide text-muted">{product.brand}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-md border border-line">
                      <button
                        onClick={() => setQuantity(product.id, line.quantity - 1)}
                        className="w-8 py-1 text-ink"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm">{line.quantity}</span>
                      <button
                        onClick={() => setQuantity(product.id, line.quantity + 1)}
                        className="w-8 py-1 text-ink"
                      >
                        +
                      </button>
                    </div>
                    <span className="font-heading font-semibold text-brand">
                      {formatPrice(product.price * line.quantity)}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => removeFromCart(product.id)}
                  className="self-start text-muted hover:text-pink"
                  aria-label="Eliminar"
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            );
          })}
        </div>

        <aside className="h-fit rounded-xl border border-line bg-white p-6">
          <h2 className="font-heading text-xl font-semibold text-ink">Resumen del Pedido</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm text-muted">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-ink">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span>
              <span className="text-ink">{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
            {shipping > 0 && (
              <p className="text-xs text-muted">
                Envío gratis en compras sobre {formatPrice(FREE_SHIPPING_THRESHOLD)}
              </p>
            )}
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4">
            <span className="font-heading text-lg font-semibold text-ink">Total</span>
            <span className="font-heading text-xl font-bold text-brand">{formatPrice(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="mt-6 flex w-full items-center justify-center rounded-lg bg-brand py-3 font-heading font-semibold text-white hover:bg-brand-dark"
          >
            Ir a Pagar
          </Link>
        </aside>
      </div>
    </main>
  );
}
