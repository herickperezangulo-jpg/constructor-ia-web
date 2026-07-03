import Link from "next/link";
import { Icon } from "./Icon";

export function LockedNotice({
  title = "Contenido exclusivo para miembros",
  message = "Esta clase es exclusiva para miembros de Constructor IA. Inicia sesión o únete para desbloquear el contenido.",
}: {
  title?: string;
  message?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-elevated/70 p-8 text-center">
      <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
      <div className="relative mx-auto max-w-md">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-cyan/10 text-cyan shadow-glow">
          <Icon name="lock" className="h-6 w-6" />
        </span>
        <h3 className="mt-5 font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 text-sm text-muted">{message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/register" className="btn-primary">Unirme</Link>
          <Link href="/login" className="btn-ghost">Iniciar sesión</Link>
        </div>
      </div>
    </div>
  );
}
