import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Crear cuenta" };

export default function RegisterPage() {
  return (
    <div className="card p-8">
      <h1 className="font-display text-2xl font-bold">Únete a Constructor IA</h1>
      <p className="mt-1.5 text-sm text-muted">
        Crea tu cuenta y empieza la ruta hacia una empresa AEC rentable.
      </p>

      <form action="/dashboard" className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Nombre</label>
          <input type="text" required placeholder="Tu nombre"
            className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Correo</label>
          <input type="email" required placeholder="tu@correo.com"
            className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
          <p className="mt-1.5 text-xs text-faint">Usa el mismo correo de tu membresía para desbloquear el campus.</p>
        </div>
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Contraseña</label>
          <input type="password" required placeholder="Mínimo 8 caracteres"
            className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
        </div>
        <label className="flex items-start gap-2.5 text-xs text-muted">
          <input type="checkbox" required className="mt-0.5 accent-cyan" />
          Acepto los términos y la política de privacidad de Constructor IA.
        </label>
        <button type="submit" className="btn-primary w-full">Crear mi cuenta</button>
      </form>

      <p className="mt-6 text-center text-sm text-muted">
        ¿Ya tienes cuenta? <Link href="/login" className="font-semibold text-cyan">Inicia sesión</Link>
      </p>
    </div>
  );
}
