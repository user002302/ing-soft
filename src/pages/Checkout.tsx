import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { getProductById, formatPrice } from "../data/products";
import { saveOrder } from "../data/orders";
import type { Order } from "../data/types";

const SHIPPING_COST = 3990;
const FREE_SHIPPING_THRESHOLD = 30000;
const PAYMENT_METHODS = [
  { id: "webpay", label: "Tarjeta / Webpay" },
  { id: "transferencia", label: "Transferencia Bancaria" },
];

export default function Checkout() {
  const { lines, subtotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState(user?.name ?? "");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [phone, setPhone] = useState("");
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id);

  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  if (lines.length === 0) {
    return (
      <main className="mx-auto flex max-w-[1280px] flex-col items-center gap-4 px-6 py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-ink">No hay nada que pagar</h1>
        <Link to="/categoria/papeleria" className="text-brand font-semibold">
          Ir a comprar
        </Link>
      </main>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order: Order = {
      id: `EP-${Date.now().toString().slice(-8)}`,
      createdAt: new Date().toISOString(),
      lines: lines.map((l) => {
        const product = getProductById(l.productId)!;
        return { productId: l.productId, quantity: l.quantity, unitPrice: product.price, name: product.name };
      }),
      subtotal,
      shippingCost: shipping,
      total,
      shipping: { fullName, address, city, phone },
      paymentMethod: PAYMENT_METHODS.find((m) => m.id === payment)!.label,
      status: "Preparando",
    };
    saveOrder(order);
    clearCart();
    navigate(`/confirmacion/${order.id}`);
  };

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-8 md:px-10">
      <h1 className="font-heading text-3xl font-bold text-ink">Checkout</h1>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px]">
        <div className="flex flex-col gap-6">
          <section className="rounded-xl border border-line bg-white p-6">
            <h2 className="font-heading text-xl font-semibold text-ink">Datos Personales y Envío</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="flex flex-col gap-1 text-sm text-muted">
                Nombre completo
                <input
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="rounded-md border border-line px-3 py-2 text-ink outline-none focus:border-brand"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-muted">
                Teléfono
                <input
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="rounded-md border border-line px-3 py-2 text-ink outline-none focus:border-brand"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-muted sm:col-span-2">
                Dirección
                <input
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="rounded-md border border-line px-3 py-2 text-ink outline-none focus:border-brand"
                />
              </label>
              <label className="flex flex-col gap-1 text-sm text-muted">
                Ciudad
                <input
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="rounded-md border border-line px-3 py-2 text-ink outline-none focus:border-brand"
                />
              </label>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-white p-6">
            <h2 className="font-heading text-xl font-semibold text-ink">Método de Pago</h2>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PAYMENT_METHODS.map((m) => (
                <label
                  key={m.id}
                  className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 text-sm font-medium ${
                    payment === m.id ? "border-brand bg-brand/5 text-brand" : "border-line text-muted"
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.id}
                    checked={payment === m.id}
                    onChange={() => setPayment(m.id)}
                    className="accent-brand"
                  />
                  {m.label}
                </label>
              ))}
            </div>
          </section>
        </div>

        <aside className="h-fit rounded-xl border border-line bg-white p-6">
          <h2 className="font-heading text-xl font-semibold text-ink">Resumen de tu Orden</h2>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            {lines.map((l) => {
              const product = getProductById(l.productId);
              if (!product) return null;
              return (
                <div key={l.productId} className="flex justify-between text-muted">
                  <span>
                    {product.name} <span className="text-xs">x{l.quantity}</span>
                  </span>
                  <span className="text-ink">{formatPrice(product.price * l.quantity)}</span>
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex flex-col gap-2 border-t border-line pt-4 text-sm text-muted">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="text-ink">{formatPrice(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Envío</span>
              <span className="text-ink">{shipping === 0 ? "Gratis" : formatPrice(shipping)}</span>
            </div>
          </div>
          <div className="mt-4 flex justify-between border-t border-line pt-4">
            <span className="font-heading text-lg font-semibold text-ink">Total</span>
            <span className="font-heading text-xl font-bold text-brand">{formatPrice(total)}</span>
          </div>
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-brand py-3 font-heading font-semibold text-white hover:bg-brand-dark"
          >
            Confirmar Pedido
          </button>
        </aside>
      </form>
    </main>
  );
}
