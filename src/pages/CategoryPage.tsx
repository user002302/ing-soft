import { useEffect, useMemo, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import { products, CATEGORY_LABELS } from "../data/products";
import type { Category } from "../data/types";
import ProductCard from "../components/ProductCard";

const ALL_CATEGORIES = Object.keys(CATEGORY_LABELS) as Category[];

const SLUG_META: Record<string, { title: string; subtitle: string; categories: Category[] | null }> = {
  "utiles-escolares": {
    title: "Útiles Escolares",
    subtitle: "Todo para el regreso a clases",
    categories: ["cuadernos", "lapices", "mochilas"],
  },
  papeleria: {
    title: "Papelería",
    subtitle: "Nuestro catálogo completo",
    categories: null,
  },
  regalos: {
    title: "Regalos Perfectos",
    subtitle: "Detalles para sorprender",
    categories: ["regalos"],
  },
  oficina: {
    title: "Oficina",
    subtitle: "Equipa tu espacio de trabajo",
    categories: ["oficina"],
  },
  cuadernos: { title: "Cuadernos", subtitle: "", categories: ["cuadernos"] },
  lapices: { title: "Lápices", subtitle: "", categories: ["lapices"] },
  mochilas: { title: "Mochilas", subtitle: "", categories: ["mochilas"] },
};

const PRICE_MAX = 100000;

export default function CategoryPage() {
  const { slug = "papeleria" } = useParams();
  const [searchParams] = useSearchParams();
  const q = searchParams.get("q")?.toLowerCase() ?? "";
  const meta = SLUG_META[slug] ?? SLUG_META.papeleria;

  const [selected, setSelected] = useState<Category[]>(meta.categories ?? []);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [sort, setSort] = useState<"relevancia" | "menor" | "mayor">("relevancia");

  useEffect(() => {
    setSelected(meta.categories ?? []);
    setMaxPrice(PRICE_MAX);
  }, [slug]);

  const toggleCategory = (cat: Category) => {
    setSelected((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      const matchesCategory = selected.length === 0 || selected.includes(p.category);
      const matchesPrice = p.price <= maxPrice;
      const matchesQuery =
        !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q);
      return matchesCategory && matchesPrice && matchesQuery;
    });
    if (sort === "menor") list = [...list].sort((a, b) => a.price - b.price);
    if (sort === "mayor") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selected, maxPrice, q, sort]);

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-8 px-6 py-8 md:px-10">
      <div>
        <h1 className="font-heading text-3xl font-bold text-ink">{meta.title}</h1>
        {q && <p className="mt-1 text-sm text-muted">Resultados para "{q}"</p>}
        {!q && meta.subtitle && <p className="mt-1 text-sm text-muted">{meta.subtitle}</p>}
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[220px_1fr]">
        <aside className="flex flex-col gap-6 self-start rounded-xl border border-line bg-white p-5">
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Categorías</h3>
            <div className="flex flex-col gap-2">
              {ALL_CATEGORIES.map((cat) => (
                <label key={cat} className="flex items-center gap-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={selected.includes(cat)}
                    onChange={() => toggleCategory(cat)}
                    className="size-4 accent-brand"
                  />
                  {CATEGORY_LABELS[cat]}
                </label>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">
              Precio máx: ${maxPrice.toLocaleString("es-CL")}
            </h3>
            <input
              type="range"
              min={1000}
              max={PRICE_MAX}
              step={1000}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-brand"
            />
          </div>
          <div>
            <h3 className="mb-3 text-xs font-semibold uppercase tracking-wide text-ink">Ordenar por</h3>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as typeof sort)}
              className="w-full rounded-md border border-line px-2 py-2 text-sm"
            >
              <option value="relevancia">Relevancia</option>
              <option value="menor">Menor precio</option>
              <option value="mayor">Mayor precio</option>
            </select>
          </div>
        </aside>

        <section>
          {filtered.length === 0 ? (
            <p className="py-16 text-center text-muted">No encontramos productos con esos filtros.</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
