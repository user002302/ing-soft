import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const { login, register } = useAuth();
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (mode === "login") {
      const ok = login(email, password);
      if (!ok) {
        setError("Correo o contraseña incorrectos.");
        return;
      }
    } else {
      register(name || "Cliente", email || "cliente@ejemplo.com");
    }
    navigate("/");
  };

  return (
    <main className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-surface px-6 py-12">
      <div className="w-full max-w-[440px] rounded-[20px] border border-line bg-white p-10 shadow-[0_20px_25px_rgba(0,0,0,0.05)]">
        <div className="flex flex-col items-center gap-1 pb-8 text-center">
          <h1 className="font-heading text-2xl font-bold text-ink">Entre Papeles y Regalos</h1>
          <p className="text-sm text-muted">Tu mundo creativo comienza aquí</p>
        </div>

        <div className="mb-6 flex rounded-lg bg-surface p-1 text-sm font-semibold">
          <button
            onClick={() => {
              setMode("login");
              setError("");
            }}
            className={`flex-1 rounded-md py-2 ${mode === "login" ? "bg-white text-brand shadow-sm" : "text-muted"}`}
          >
            Iniciar Sesión
          </button>
          <button
            onClick={() => {
              setMode("register");
              setError("");
            }}
            className={`flex-1 rounded-md py-2 ${mode === "register" ? "bg-white text-brand shadow-sm" : "text-muted"}`}
          >
            Registrarse
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {error && (
            <p className="rounded-lg bg-[#fdecea] px-4 py-2 text-sm font-medium text-[#e53935]">{error}</p>
          )}
          {mode === "register" && (
            <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
              Nombre completo
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Tu nombre"
                className="rounded-xl border border-line px-4 py-3 text-base font-normal normal-case text-ink outline-none focus:border-brand"
              />
            </label>
          )}
          <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            Correo electrónico
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nombre@ejemplo.com"
              className="rounded-xl border border-line px-4 py-3 text-base font-normal normal-case text-ink outline-none focus:border-brand"
            />
          </label>
          <label className="flex flex-col gap-2 text-xs font-semibold uppercase tracking-wide text-muted">
            <div className="flex items-center justify-between normal-case">
              <span className="text-xs font-semibold uppercase tracking-wide text-muted">Contraseña</span>
              {mode === "login" && (
                <span className="text-xs font-semibold text-brand">¿Olvidaste tu contraseña?</span>
              )}
            </div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-xl border border-line px-4 py-3 text-base font-normal normal-case text-ink outline-none focus:border-brand"
            />
          </label>

          <button
            type="submit"
            className="mt-2 rounded-xl bg-brand py-3 font-heading font-semibold text-white shadow-sm hover:bg-brand-dark"
          >
            {mode === "login" ? "Iniciar Sesión" : "Crear Cuenta"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted">
          {mode === "login" ? (
            <>
              ¿No tienes cuenta?{" "}
              <button onClick={() => setMode("register")} className="font-semibold text-brand">
                Regístrate aquí
              </button>
            </>
          ) : (
            <>
              ¿Ya tienes cuenta?{" "}
              <button onClick={() => setMode("login")} className="font-semibold text-brand">
                Inicia sesión
              </button>
            </>
          )}
        </p>
      </div>
      <Link to="/" className="sr-only">
        Volver al inicio
      </Link>
    </main>
  );
}
