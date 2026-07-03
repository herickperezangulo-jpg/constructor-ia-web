import Link from "next/link";
import { Logo } from "@/components/ui/primitives";
import { Icon } from "@/components/ui/Icon";
import { publicNav } from "@/lib/nav";

export function PublicFooter() {
  return (
    <footer className="border-t border-line/70 bg-surface/40">
      <div className="container-x grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted">
            Aprende IA, crea sistemas y escala tu empresa AEC. La comunidad para arquitectos,
            ingenieros y constructores que construyen negocios rentables con inteligencia artificial.
          </p>
          <a
            href="https://wa.me/000000000"
            className="btn-ia mt-5"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="wa" className="h-4 w-4" /> Escríbenos por WhatsApp
          </a>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Plataforma</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            {publicNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="link-muted">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-ink">Acceso</h4>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><Link href="/login" className="link-muted">Iniciar sesión</Link></li>
            <li><Link href="/register" className="link-muted">Crear cuenta</Link></li>
            <li><Link href="/dashboard" className="link-muted">Campus</Link></li>
            <li><Link href="/contacto" className="link-muted">Contacto</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-line/70">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-6 text-xs text-faint sm:flex-row">
          <p>© {new Date().getFullYear()} Constructor IA. Todos los derechos reservados.</p>
          <p className="flex items-center gap-2">
            <Icon name="shield" className="h-4 w-4 text-ia" /> Acceso seguro · Datos protegidos
          </p>
        </div>
      </div>
    </footer>
  );
}
