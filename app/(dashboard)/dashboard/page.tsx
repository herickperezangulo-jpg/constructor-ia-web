import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { currentUser } from "@/data/user";
import { roadmap, roadmapProgress } from "@/data/roadmap";
import { agents } from "@/data/agents";
import { events } from "@/data/catalog";
import { lessons } from "@/data/courses";

export const metadata = { title: "Dashboard" };

export default function DashboardPage() {
  const nextStep = roadmap.find((s) => s.state !== "completed") ?? roadmap[0];
  const lastLesson = lessons[1];
  const nextEvent = events[0];

  return (
    <div className="space-y-6">
      {/* Welcome */}
      <div className="relative overflow-hidden rounded-2xl border border-line bg-gradient-to-br from-elevated to-surface p-6 sm:p-8">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-60" />
        <div className="relative">
          <p className="text-sm text-muted">Hola de nuevo,</p>
          <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">{currentUser.name} 👋</h1>
          <p className="mt-2 max-w-lg text-sm text-muted">
            Vas por buen camino hacia tu empresa AEC de 20K USD/mes. Continúa donde lo dejaste.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/app/ruta/7-pasos" className="btn-primary">Continuar mi ruta</Link>
            <Link href="/app/agentes" className="btn-ghost">Usar un agente IA</Link>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Progreso ruta" value={`${roadmapProgress}%`} icon="route" />
        <Stat label="Paso actual" value={`${nextStep.id}. ${nextStep.name}`} icon="check" small />
        <Stat label="Clases vistas" value="12" icon="play" />
        <Stat label="Racha" value="5 días" icon="bolt" />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Left: progress + continue */}
        <div className="space-y-6 lg:col-span-2">
          <div className="card p-6">
            <div className="flex items-center justify-between">
              <h2 className="font-semibold">Tu ruta de 7 pasos</h2>
              <Link href="/app/ruta/7-pasos" className="text-sm text-cyan">Ver ruta →</Link>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="font-display text-3xl font-bold">{roadmapProgress}%</span>
              <span className="text-sm text-muted">completado</span>
            </div>
            <div className="mt-3"><ProgressBar value={roadmapProgress} /></div>
            <div className="mt-5 grid grid-cols-7 gap-1.5">
              {roadmap.map((s) => (
                <div key={s.id} title={s.name}
                  className={`h-1.5 rounded-full ${s.state === "completed" ? "bg-ia" : s.state === "in_progress" ? "bg-cyan" : "bg-line"}`} />
              ))}
            </div>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold">Continúa donde lo dejaste</h2>
            <Link href={`/app/clases/${lastLesson.id}`} className="mt-4 flex items-center gap-4 rounded-xl border border-line bg-surface/50 p-4 hover:border-cyan/40">
              <span className={`grid h-14 w-20 place-items-center rounded-lg bg-gradient-to-br ${lastLesson.cover}`}>
                <Icon name="play" className="h-6 w-6 text-white/80" />
              </span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{lastLesson.title}</p>
                <p className="mt-0.5 text-xs text-muted">{lastLesson.duration} · {lastLesson.level}</p>
              </div>
              <Icon name="arrow" className="h-5 w-5 text-cyan" />
            </Link>
          </div>
        </div>

        {/* Right: next event + agents */}
        <div className="space-y-6">
          <div className="card p-6">
            <h2 className="font-semibold">Próxima sesión en vivo</h2>
            <div className="mt-4 rounded-xl border border-cyan/30 bg-cyan/5 p-4">
              <Badge tone="cyan">{nextEvent.day} · {nextEvent.time}</Badge>
              <p className="mt-3 text-sm font-semibold">{nextEvent.name}</p>
              <p className="mt-1 text-xs text-muted line-clamp-2">{nextEvent.description}</p>
            </div>
            <Link href="/app/eventos" className="btn-ghost mt-4 w-full">Ver calendario</Link>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold">Agentes rápidos</h2>
            <div className="mt-4 space-y-2">
              {agents.slice(0, 4).map((a) => (
                <Link key={a.slug} href={`/app/agentes/${a.slug}`} className="flex items-center gap-3 rounded-lg border border-line bg-surface/40 p-2.5 hover:border-cyan/40">
                  <span className="grid h-8 w-8 place-items-center rounded-md bg-cyan/10 text-cyan"><Icon name={a.icon} className="h-4 w-4" /></span>
                  <span className="flex-1 truncate text-sm font-medium">{a.name}</span>
                  <Icon name="arrow" className="h-4 w-4 text-muted" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon, small }: { label: string; value: string; icon: string; small?: boolean }) {
  return (
    <div className="card p-5">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon name={icon} className="h-[18px] w-[18px]" /></span>
      <p className={`mt-3 font-display font-bold ${small ? "text-base leading-snug" : "text-2xl"}`}>{value}</p>
      <p className="mt-0.5 text-xs text-muted">{label}</p>
    </div>
  );
}
