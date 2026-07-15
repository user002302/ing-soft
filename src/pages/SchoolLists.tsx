import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getProductById, formatPrice } from "../data/products";
import { SCHOOLS, GRADES, getSchoolList } from "../data/schoolLists";
import { useCart } from "../context/CartContext";

export default function SchoolLists() {
  const [school, setSchool] = useState("");
  const [grade, setGrade] = useState("");
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const showResults = Boolean(school && grade);
  const listItems = useMemo(() => (showResults ? getSchoolList(school, grade) : []), [school, grade, showResults]);

  useEffect(() => {
    setChecked(new Set(listItems.map((i) => i.productId)));
  }, [listItems]);

  const toggle = (id: string) => {
    setChecked((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const total = useMemo(
    () =>
      listItems
        .filter((i) => checked.has(i.productId))
        .reduce((sum, i) => {
          const p = getProductById(i.productId);
          return p ? sum + p.price * i.quantity : sum;
        }, 0),
    [checked, listItems]
  );

  const handleAddAll = () => {
    listItems.filter((i) => checked.has(i.productId)).forEach((i) => addToCart(i.productId, i.quantity));
    navigate("/carrito");
  };

  return (
    <main className="mx-auto flex max-w-[900px] flex-col items-center gap-8 px-6 py-12 text-center">
      <div>
        <h1 className="font-heading text-3xl font-bold text-ink">Encuentra tu Lista Escolar</h1>
        <p className="mt-2 text-muted">
          Selecciona el colegio y curso, y prepararemos la lista completa por ti.
        </p>
      </div>

      <div className="grid w-full grid-cols-1 gap-4 rounded-xl border border-line bg-white p-6 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-left text-sm text-muted">
          Colegio
          <select
            value={school}
            onChange={(e) => setSchool(e.target.value)}
            className="rounded-md border border-line px-3 py-2 text-ink"
          >
            <option value="">Selecciona un colegio</option>
            {SCHOOLS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-left text-sm text-muted">
          Curso
          <select
            value={grade}
            onChange={(e) => setGrade(e.target.value)}
            className="rounded-md border border-line px-3 py-2 text-ink"
          >
            <option value="">Selecciona un curso</option>
            {GRADES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      </div>

      {showResults && (
        <div className="w-full rounded-xl border border-line bg-white p-6 text-left">
          <h2 className="font-heading text-xl font-semibold text-ink">
            {school} — {grade}
          </h2>
          <label className="mt-4 flex items-center gap-2 border-b border-line pb-3 text-sm font-semibold text-ink">
            <input
              type="checkbox"
              checked={checked.size === listItems.length}
              onChange={() =>
                setChecked(
                  checked.size === listItems.length ? new Set() : new Set(listItems.map((i) => i.productId))
                )
              }
              className="size-4 accent-brand"
            />
            Seleccionar todo
          </label>
          <div className="mt-3 flex flex-col divide-y divide-line">
            {listItems.map((item) => {
              const product = getProductById(item.productId);
              if (!product) return null;
              const original = item.substituted ? getProductById(item.originalProductId!) : undefined;
              return (
                <div key={item.productId} className="flex flex-col gap-1 py-3">
                  <label className="flex items-center gap-3">
                    <input
                      type="checkbox"
                      checked={checked.has(item.productId)}
                      onChange={() => toggle(item.productId)}
                      className="size-4 accent-brand"
                    />
                    <span className="flex-1 text-sm text-ink">
                      {product.name} <span className="text-muted">x{item.quantity}</span>
                    </span>
                    <span className="font-semibold text-brand">
                      {formatPrice(product.price * item.quantity)}
                    </span>
                  </label>
                  {item.substituted && original && (
                    <p className="ml-7 text-xs text-muted">
                      Sustituido por falta de stock: <span className="line-through">{original.name}</span>
                    </p>
                  )}
                </div>
              );
            })}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-line pt-4">
            <span className="font-heading text-lg font-semibold text-ink">Total</span>
            <span className="font-heading text-xl font-bold text-brand">{formatPrice(total)}</span>
          </div>
          <button
            onClick={handleAddAll}
            disabled={checked.size === 0}
            className="mt-4 w-full rounded-lg bg-brand py-3 font-heading font-semibold text-white disabled:opacity-40"
          >
            Añadir Selección al Carrito
          </button>
        </div>
      )}
    </main>
  );
}
