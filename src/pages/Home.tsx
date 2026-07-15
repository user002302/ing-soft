import { Link } from "react-router-dom";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { CATEGORY_ICONS } from "../data/categoryIcons";
import heroImg from "../assets/hero.jpg";

const CATEGORIES = [
  { slug: "cuadernos", label: "Cuadernos" },
  { slug: "lapices", label: "Lápices" },
  { slug: "regalos", label: "Regalos" },
  { slug: "oficina", label: "Oficina" },
  { slug: "mochilas", label: "Mochilas" },
] as const;

const FEATURED_IDS = [
  "cuaderno-college-matematica",
  "set-lapices-tiralineas",
  "organizador-escritorio-rosa",
  "calculadora-cientifica-fx82ms",
];

export default function Home() {
  const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id)!).filter(Boolean);

  return (
    <main className="mx-auto flex max-w-[1280px] flex-col gap-16 px-6 py-8 md:px-10">
      <section className="relative flex h-[400px] items-center overflow-hidden rounded-xl shadow-[0_2px_4px_rgba(76,175,80,0.08)]">
        <img src={heroImg} alt="" className="absolute inset-0 size-full object-cover opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent" />
        <div className="relative flex max-w-[576px] flex-col items-start gap-4 p-12">
          <span className="rounded-full bg-[#ffeb3b] px-3 py-1 text-xs font-semibold tracking-wide text-ink shadow-sm">
            ¡NUEVO CATÁLOGO!
          </span>
          <h1 className="font-heading text-4xl font-bold tracking-tight text-ink">
            Temporada Escolar 2026
          </h1>
          <p className="text-lg text-muted">
            Todo lo que necesitas para un regreso a clases organizado, colorido y lleno de inspiración.
          </p>
          <Link
            to="/categoria/utiles-escolares"
            className="flex items-center gap-2 rounded-lg bg-accent px-8 py-3 text-xs font-semibold tracking-wide text-accent-dark shadow-sm hover:brightness-95"
          >
            Ver Útiles →
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <h2 className="font-heading text-2xl font-semibold text-ink">Explora por Categorías</h2>
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-5">
          {CATEGORIES.map((c) => {
            const Icon = CATEGORY_ICONS[c.slug];
            return (
              <Link
                key={c.slug}
                to={`/categoria/${c.slug}`}
                className="flex flex-col items-center gap-3 rounded-xl border border-line bg-white p-4 shadow-[0_2px_2px_rgba(76,175,80,0.08)] hover:shadow-md"
              >
                <span className="flex size-16 items-center justify-center rounded-full bg-[#f3f3f3]">
                  <Icon className="size-7 text-brand" />
                </span>
                <span className="font-medium text-ink">{c.label}</span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <h2 className="font-heading text-2xl font-semibold text-ink">Productos Destacados</h2>
          <Link to="/categoria/papeleria" className="text-xs font-semibold tracking-wide text-brand">
            Ver todos
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </main>
  );
}
