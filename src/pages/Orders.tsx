import { Link } from "react-router-dom";
import { getOrders } from "../data/orders";
import { formatPrice } from "../data/products";
import { ClipboardIcon } from "../components/icons";

export default function Orders() {
  const orders = getOrders();

  if (orders.length === 0) {
    return (
      <main className="mx-auto flex max-w-[640px] flex-col items-center gap-4 px-6 py-24 text-center">
        <ClipboardIcon className="size-10 text-muted" />
        <h1 className="font-heading text-2xl font-bold text-ink">Aún no tienes pedidos</h1>
        <p className="text-muted">Cuando realices una compra, aparecerá aquí.</p>
        <Link to="/categoria/papeleria" className="mt-2 rounded-lg bg-brand px-6 py-3 font-semibold text-white">
          Ir a comprar
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto flex max-w-[900px] flex-col gap-6 px-6 py-8 md:px-10">
      <h1 className="font-heading text-3xl font-bold text-ink">Mis Pedidos</h1>
      <div className="flex flex-col gap-4">
        {orders.map((order) => (
          <div key={order.id} className="rounded-xl border border-line bg-white p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-ink">Pedido #{order.id}</p>
                <p className="text-xs text-muted">
                  {new Date(order.createdAt).toLocaleDateString("es-CL", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </p>
              </div>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-semibold text-brand">
                {order.status}
              </span>
            </div>
            <div className="mt-3 flex flex-col gap-1 border-t border-line pt-3 text-sm text-muted">
              {order.lines.map((l) => (
                <div key={l.productId} className="flex justify-between">
                  <span>
                    {l.name} x{l.quantity}
                  </span>
                  <span className="text-ink">{formatPrice(l.unitPrice * l.quantity)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
              <Link to={`/confirmacion/${order.id}`} className="text-sm font-semibold text-brand">
                Ver detalle
              </Link>
              <span className="font-heading font-bold text-ink">{formatPrice(order.total)}</span>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
