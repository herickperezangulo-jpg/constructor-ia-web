import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { currentUser } from "@/data/user";
import { roadmapProgress } from "@/data/roadmap";

export const metadata = { title: "Perfil" };

export default function PerfilPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <DashHeading title="Mi perfil" subtitle="Tu cuenta y membresía" />

      <div className="card p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className={cn("grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-2xl font-bold text-[#04121a]", currentUser.avatarColor)}>
            {currentUser.name[0]}
          </span>
          <div className="flex-1">
            <h2 className="font-display text-xl font-bold">{currentUser.name}</h2>
            <p className="text-sm text-muted">{currentUser.email}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <Badge tone="ia"><span className="h-2 w-2 rounded-full bg-ia" /> Membresía {currentUser.membership}</Badge>
            <Badge tone="cyan">Plan {currentUser.plan}</Badge>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-line bg-surface/40 p-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted">Progreso de la ruta 7 pasos</span>
            <span className="font-bold text-cyan">{roadmapProgress}%</span>
          </div>
          <div className="mt-2"><ProgressBar value={roadmapProgress} /></div>
        </div>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div className="card p-6">
          <h3 className="flex items-center gap-2 font-semibold"><Icon name="settings" className="h-4 w-4 text-cyan" /> Datos de cuenta</h3>
          <div className="mt-4 space-y-3">
            <Row label="Nombre" value={currentUser.name} />
            <Row label="Correo" value={currentUser.email} />
            <Row label="Rol" value={currentUser.role} />
          </div>
          <button className="btn-ghost mt-5 w-full">Editar perfil</button>
        </div>
        <div className="card p-6">
          <h3 className="flex items-center gap-2 font-semibold"><Icon name="shield" className="h-4 w-4 text-ia" /> Seguridad</h3>
          <div className="mt-4 space-y-3 text-sm">
            <button className="btn-ghost w-full justify-between">Cambiar contraseña <Icon name="arrow" className="h-4 w-4" /></button>
            <button className="btn-ghost w-full justify-between">Verificación en dos pasos <Icon name="arrow" className="h-4 w-4" /></button>
            <button className="btn-ghost w-full justify-between !text-neon">Cerrar sesión <Icon name="arrow" className="h-4 w-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-line/60 pb-2 text-sm last:border-0">
      <span className="text-muted">{label}</span>
      <span className="font-medium capitalize">{value}</span>
    </div>
  );
}
