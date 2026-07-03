import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export const metadata = { title: "Iniciar sesión" };

export default function LoginPage() {
  return (
    <div className="card p-8">
      <h1 className="font-display text-2xl font-bold">Bienvenido de vuelta</h1>
      <p className="mt-1.5 text-sm text-muted">
        Ingresa con el correo de tu membresía Constructor IA.
      </p>

      {/* En producción: Supabase Auth (magic link o contraseña). El acceso se
          valida contra la membresía activa (Skool) vía la capa access-provider. */}
      <form action="/dashboard" className="mt-6 space-y-4">
        <div>
          <label className="mb-1.5 block text-sm font-medium text-muted">Correo</label>
          <input type="email" required placeholder="tu@correo.com"
            className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label className="block text-sm font-medium text-muted">Contraseña</label>
            <a href="#" className="text-xs text-cyan">¿Olvidaste?</a>
          </div>
          <input type="password" required placeholder="••••••••"
            className="w-full rounded-xl border border-line bg-surface/60 px-4 py-2.5 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
        </div>
        <button type="submit" className="btn-primary w-full">Entrar al campus</button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-faint">
        <span className="h-px flex-1 bg-line" /> o <span className="h-px flex-1 bg-line" />
      </div>
      <button className="btn-ghost w-full">
        <Icon name="spark" className="h-4 w-4 text-cyan" /> Enviarme un enlace mágico
      </button>

      <p className="mt-6 text-center text-sm text-muted">
        ¿Aún no tienes cuenta? <Link href="/register" className="font-semibold text-cyan">Únete</Link>
      </p>
    </div>
  );
}
