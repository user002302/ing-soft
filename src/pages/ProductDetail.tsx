import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getProductById, formatPrice, CATEGORY_LABELS, getReplacement } from "../data/products";
import { useCart } from "../context/CartContext";
import ProductImage from "../components/ProductImage";
import { ChevronRightIcon } from "../components/icons";

export default function ProductDetail() {
  const { id = "" } = useParams();
  const product = getProductById(id);
  const { addToCart } = useCart();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"descripcion" | "especificaciones">("descripcion");
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <main className="mx-auto max-w-[1280px] px-6 py-16 text-center">
        <p className="text-muted">No encontramos ese producto.</p>
        <Link to="/" className="mt-4 inline-block text-brand font-semibold">
          Volver al inicio
        </Link>
      </main>
    );
  }

  const gallery = product.gallery?.length ? product.gallery : product.image ? [product.image] : [];
  const replacement = !product.stock ? getReplacement(product) : undefined;

  const handleAdd = () => {
    addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-8 md:px-10">
      <nav className="flex items-center gap-1 text-sm text-muted">
        <Link to="/">Inicio</Link>
        <ChevronRightIcon className="size-3" />
        <Link to={`/categoria/${product.category}`}>{CATEGORY_LABELS[product.category]}</Link>
        <ChevronRightIcon className="size-3" />
        <span className="font-semibold text-ink">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <div className="aspect-square rounded-lg bg-white p-8 shadow-[0_2px_4px_rgba(76,175,80,0.08)]">
            {gallery.length > 0 ? (
              <img
                src={gallery[activeImage]}
                alt={product.name}
                className="size-full object-contain mix-blend-multiply"
              />
            ) : (
              <ProductImage product={product} />
            )}
          </div>
          {gallery.length > 1 && (
            <div className="flex gap-4 overflow-auto pb-2">
              {gallery.map((src, i) => (
                <button
                  key={src}
                  onClick={() => setActiveImage(i)}
                  className={`size-24 shrink-0 overflow-hidden rounded-md border-2 bg-white p-0.5 shadow-sm ${
                    activeImage === i ? "border-brand" : "border-transparent opacity-70"
                  }`}
                >
                  <img src={src} alt="" className="size-full object-contain" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4">
          <div className="flex gap-2">
            {product.badge === "nuevo" && (
              <span className="rounded-full bg-[rgba(76,175,80,0.2)] px-3 py-0.5 text-xs font-semibold text-ink">
                Nuevo
              </span>
            )}
            <span className="rounded-full bg-[#e8e8e8] px-3 py-0.5 text-xs font-semibold text-muted">
              {product.brand}
            </span>
          </div>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink">{product.name}</h1>

          <div className="flex items-end gap-4">
            <span className="font-heading text-3xl font-semibold text-brand">
              {formatPrice(product.price)}
            </span>
            {product.oldPrice && (
              <span className="pb-1 text-base text-muted line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          {product.stock ? (
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand">
              <span className="size-2.5 rounded-full bg-brand" />
              Stock disponible
            </div>
          ) : (
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-[#e53935]">
              <span className="size-2.5 rounded-full bg-[#e53935]" />
              Agotado
            </div>
          )}

          <p className="text-lg leading-relaxed text-muted">{product.description}</p>

          {!product.stock && replacement && (
            <Link
              to={`/producto/${replacement.id}`}
              className="flex items-center gap-4 rounded-lg border border-line bg-white p-4 shadow-[0_2px_2px_rgba(76,175,80,0.08)] hover:border-brand"
            >
              <div className="size-16 shrink-0 rounded-md bg-[#f3f3f3] p-2">
                <ProductImage product={replacement} />
              </div>
              <div className="flex flex-col">
                <span className="text-xs font-semibold uppercase tracking-wide text-muted">
                  Te sugerimos esta alternativa
                </span>
                <span className="font-medium text-ink">{replacement.name}</span>
                <span className="font-heading font-semibold text-brand">
                  {formatPrice(replacement.price)}
                </span>
              </div>
            </Link>
          )}

          <div className="rounded-lg bg-white p-6 shadow-[0_2px_2px_rgba(76,175,80,0.08)]">
            <div className="flex items-end gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs font-semibold tracking-wide text-muted">Cantidad</label>
                <div className="flex h-12 w-32 items-center rounded-md border border-[#becab9] bg-surface">
                  <button
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    className="flex h-full w-10 items-center justify-center text-lg text-ink"
                    aria-label="Disminuir cantidad"
                  >
                    −
                  </button>
                  <span className="flex-1 text-center text-ink">{qty}</span>
                  <button
                    onClick={() => setQty((q) => q + 1)}
                    className="flex h-full w-10 items-center justify-center text-lg text-ink"
                    aria-label="Aumentar cantidad"
                  >
                    +
                  </button>
                </div>
              </div>
              <button
                onClick={handleAdd}
                disabled={!product.stock}
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-accent font-heading text-lg font-semibold text-accent-dark shadow-sm hover:brightness-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {!product.stock ? "Sin stock" : added ? "¡Añadido!" : "Añadir al Carrito"}
              </button>
            </div>
          </div>

          {added && (
            <button
              onClick={() => navigate("/carrito")}
              className="self-start text-sm font-semibold text-brand underline"
            >
              Ver carrito →
            </button>
          )}

          <ul className="flex flex-col gap-3 border-t border-line pt-6 text-sm text-muted">
            {product.features.map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="size-1.5 rounded-full bg-brand" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-6 pt-4">
        <div className="flex gap-8 border-b border-line">
          {(["descripcion", "especificaciones"] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`pb-3 font-heading text-lg font-semibold capitalize ${
                tab === t ? "border-b-2 border-brand text-brand" : "text-muted"
              }`}
            >
              {t === "descripcion" ? "Descripción" : "Especificaciones"}
            </button>
          ))}
        </div>
        <div className="text-base leading-relaxed text-muted">
          {tab === "descripcion" ? (
            product.longDescription.map((p) => <p key={p} className="mb-3">{p}</p>)
          ) : (
            <ul className="list-disc space-y-2 pl-5">
              {product.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </main>
  );
}
