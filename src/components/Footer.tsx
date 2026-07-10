export default function Footer() {
  return (
    <footer className="bg-[#eee]">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-10 px-6 py-12 md:px-10">
        <div className="max-w-[384px]">
          <h3 className="font-heading text-xl font-bold text-ink">Entre Papeles y Regalos</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            Tu tienda de confianza para útiles escolares, artículos de oficina y regalos especiales. Todo
            lo que necesitas en un solo lugar.
          </p>
          <p className="mt-6 text-sm text-muted opacity-80">
            © 2026 Entre Papeles y Regalos. Todos los derechos reservados.
          </p>
        </div>
        <div>
          <h4 className="text-xs font-semibold tracking-wide text-ink uppercase">Enlaces Útiles</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted">
            <li>Privacidad</li>
            <li>Términos</li>
            <li>Envíos</li>
            <li>Contacto</li>
          </ul>
        </div>
        <div>
          <h4 className="text-xs font-semibold tracking-wide text-ink uppercase">Medios de Pago</h4>
          <div className="mt-4 flex gap-3">
            {["VISA", "MC", "WP"].map((m) => (
              <div
                key={m}
                className="flex h-8 w-12 items-center justify-center rounded border border-line bg-white text-[10px] font-semibold text-muted shadow-sm"
              >
                {m}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
