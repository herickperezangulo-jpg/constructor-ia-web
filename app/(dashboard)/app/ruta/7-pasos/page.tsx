import Link from "next/link";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge, ProgressBar } from "@/components/ui/primitives";
import { roadmap, roadmapProgress } from "@/data/roadmap";
import { getAgent } from "@/data/agents";

export const metadata = { title: "Ruta 7 pasos" };

const stateBadge = {
  completed: <Badge tone="ia"><Icon name="check" className="h-3 w-3" /> Completado</Badge>,
  in_progress: <Badge tone="cyan">En progreso</Badge>,
  pending: <Badge>Pendiente</Badge>,
};

export default function CampusRoadmapPage() {
  return (
    <div>
      <DashHeading
        title="Ruta 7 pasos"
        subtitle="Tu camino hacia una empresa AEC de 20K USD/mes"
        action={<div className="text-right"><p className="font-display text-2xl font-bold text-cyan">{roadmapProgress}%</p><p className="text-xs text-muted">avance total</p></div>}
      />

      <div className="space-y-4">
        {roadmap.map((s) => {
          const agent = getAgent(s.agentSlug);
          return (
            <div key={s.id} className="card p-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl font-display text-lg font-bold ${s.state === "completed" ? "bg-ia/15 text-ia border border-ia/40" : "bg-cyan/10 text-cyan border border-cyan/40"}`}>
                  {s.state === "completed" ? <Icon name="check" /> : s.id}
                </span>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="font-semibold">{s.name}</h2>
                    {stateBadge[s.state]}
                  </div>
                  <p className="mt-0.5 text-sm text-muted">{s.short}</p>
                </div>
                <div className="w-full sm:w-40">
                  <ProgressBar value={s.progress} tone={s.state === "completed" ? "ia" : "cyan"} />
                  <p className="mt-1 text-right text-xs text-muted">{s.progress}%</p>
                </div>
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <Link href="/app/clases" className="btn-ghost">
                  <Icon name="play" className="h-4 w-4" /> {s.state === "pending" ? "Empezar" : "Continuar"}
                </Link>
                {agent && (
                  <Link href={`/app/agentes/${agent.slug}`} className="btn-ia">
                    <Icon name={agent.icon} className="h-4 w-4" /> Usar {agent.name}
                  </Link>
                )}
                <Link href="/app/recursos" className="btn-ghost">
                  <Icon name="folder" className="h-4 w-4" /> Recursos
                </Link>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
