import { Link, useParams } from "react-router-dom";
import { getOrderById } from "../data/orders";
import { formatPrice } from "../data/products";
import { CheckCircleIcon } from "../components/icons";

const STEPS = ["Preparando", "Enviado", "Entregado"] as const;

export default function OrderConfirmation() {
  const { orderId = "" } = useParams();
  const order = getOrderById(orderId);

  if (!order) {
    return (
      <main className="mx-auto max-w-[640px] px-6 py-24 text-center">
        <p className="text-muted">No encontramos ese pedido.</p>
        <Link to="/" className="mt-4 inline-block font-semibold text-brand">
          Volver al inicio
        </Link>
      </main>
    );
  }

  const stepIndex = STEPS.indexOf(order.status);

  return (
    <main className="mx-auto flex max-w-[640px] flex-col items-center gap-6 px-6 py-16 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-brand/10 text-brand">
        <CheckCircleIcon className="size-10" />
      </span>
      <h1 className="font-heading text-3xl font-bold text-ink">¡Gracias por tu compra!</h1>
      <p className="text-muted">
        Tu pedido fue recibido y ya lo estamos preparando. Número de orden{" "}
        <span className="font-semibold text-ink">{order.id}</span>
      </p>

      <div className="w-full rounded-xl border border-line bg-white p-6 text-left">
        <h2 className="mb-4 font-heading text-lg font-semibold text-ink">Estado del Pedido</h2>
        <div className="flex items-center">
          {STEPS.map((step, i) => (
            <div key={step} className="flex flex-1 items-center last:flex-none">
              <div className="flex flex-col items-center gap-1">
                <span
                  className={`flex size-8 items-center justify-center rounded-full text-xs font-semibold ${
                    i <= stepIndex ? "bg-brand text-white" : "bg-[#e8e8e8] text-muted"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="text-xs text-muted">{step}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`mx-2 h-0.5 flex-1 ${i < stepIndex ? "bg-brand" : "bg-[#e8e8e8]"}`} />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-col gap-2 border-t border-line pt-4 text-sm text-muted">
          {order.lines.map((l) => (
            <div key={l.productId} className="flex justify-between">
              <span>
                {l.name} x{l.quantity}
              </span>
              <span className="text-ink">{formatPrice(l.unitPrice * l.quantity)}</span>
            </div>
          ))}
          <div className="mt-2 flex justify-between border-t border-line pt-2 font-semibold text-ink">
            <span>Total</span>
            <span>{formatPrice(order.total)}</span>
          </div>
        </div>
      </div>

      <div className="flex gap-4">
        <Link to="/pedidos" className="rounded-lg bg-brand px-6 py-3 font-semibold text-white">
          Ver Mis Pedidos
        </Link>
        <Link
          to="/"
          className="rounded-lg border border-line px-6 py-3 font-semibold text-ink hover:bg-black/5"
        >
          Seguir Comprando
        </Link>
      </div>
    </main>
  );
}
