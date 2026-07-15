import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { ChevronDown, LogOut } from "lucide-react";
import { SearchIcon, UserIcon, CartIcon } from "./icons";

const NAV_LINKS = [
  { label: "Útiles Escolares", to: "/categoria/utiles-escolares" },
  { label: "Papelería", to: "/categoria/papeleria" },
  { label: "Regalos", to: "/categoria/regalos" },
  { label: "Oficina", to: "/categoria/oficina" },
];

export default function Header() {
  const { itemCount } = useCart();
  const { user, logout } = useAuth();
  const [query, setQuery] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/");
  };

  const onSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/categoria/papeleria${query ? `?q=${encodeURIComponent(query)}` : ""}`);
  };

  return (
    <header className="sticky top-0 z-30 bg-surface shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
      <div className="mx-auto max-w-[1280px] px-6 py-4 md:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to="/" className="font-heading text-2xl font-bold text-brand shrink-0">
            Entre Papeles y Regalos
          </Link>

          <form
            onSubmit={onSearch}
            className="order-3 flex w-full flex-1 items-center rounded-lg border border-line bg-white px-4 py-3 shadow-sm md:order-none md:max-w-[560px]"
          >
            <SearchIcon className="mr-2 size-[18px] text-muted-2 shrink-0" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Busca tus productos, marcas o útiles..."
              className="w-full text-[15px] text-ink placeholder:text-muted-2 outline-none"
            />
          </form>

          <div className="flex shrink-0 items-center gap-2">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setMenuOpen((o) => !o)}
                  className="flex items-center gap-1.5 rounded-full py-2 pl-2 pr-3 hover:bg-black/5"
                  title={`Hola, ${user.name}`}
                >
                  <UserIcon className="size-4" />
                  <span className="hidden text-sm font-medium sm:inline">{user.name}</span>
                  <ChevronDown className={`size-4 text-muted transition-transform ${menuOpen ? "rotate-180" : ""}`} />
                </button>
                {menuOpen && (
                  <>
                    <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} />
                    <div className="absolute right-0 z-20 mt-2 w-48 overflow-hidden rounded-lg border border-line bg-white py-1 shadow-lg">
                      <Link
                        to="/pedidos"
                        onClick={() => setMenuOpen(false)}
                        className="block px-4 py-2 text-sm text-ink hover:bg-black/5"
                      >
                        Mis pedidos
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm font-medium text-[#e53935] hover:bg-black/5"
                      >
                        <LogOut className="size-4" />
                        Cerrar sesión
                      </button>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-2 rounded-full p-2 hover:bg-black/5"
                title="Iniciar sesión"
              >
                <UserIcon className="size-4" />
              </Link>
            )}
            <Link to="/carrito" className="relative rounded-full p-2 hover:bg-black/5">
              <CartIcon className="size-5" />
              {itemCount > 0 && (
                <span className="absolute -right-0.5 -top-0.5 flex size-[18px] items-center justify-center rounded-full bg-pink text-[10px] font-semibold text-white">
                  {itemCount}
                </span>
              )}
            </Link>
          </div>
        </div>

        <nav className="mt-2 flex flex-wrap items-center justify-center gap-2 pt-2">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="rounded-md px-3 py-2 text-[15px] text-ink hover:bg-black/5"
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/listas-escolares"
            className="flex items-center gap-2 rounded-full bg-brand px-5 py-2 text-[15px] font-semibold text-white shadow-sm hover:bg-brand-dark"
          >
            Listas Escolares
          </Link>
        </nav>
      </div>
    </header>
  );
}
