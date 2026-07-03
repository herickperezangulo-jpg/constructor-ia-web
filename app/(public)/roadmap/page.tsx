import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { roadmap } from "@/data/roadmap";
import { getAgent } from "@/data/agents";

export const metadata = { title: "Ruta 7 pasos" };

export default function RoadmapPage() {
  return (
    <>
      <PageHero
        image="/modulos/roadmap-20k.png"
        eyebrow="Ruta central"
        title="7 pasos hacia una empresa AEC de 20.000 USD/mes"
        subtitle="Cada paso combina clases, recursos descargables, prompts, tareas y un agente IA recomendado. Avanza en orden y construye tu negocio sobre bases sólidas."
      >
        <Link href="/register" className="btn-primary">Empezar la ruta</Link>
      </PageHero>

      <section className="container-x py-16">
        <div className="relative space-y-6 before:absolute before:left-[27px] before:top-4 before:h-[calc(100%-2rem)] before:w-px before:bg-line md:before:left-9">
          {roadmap.map((s) => {
            const agent = getAgent(s.agentSlug);
            return (
              <article key={s.id} className="relative pl-16 md:pl-24">
                <span className="absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-2xl border border-cyan/40 bg-surface font-display text-xl font-bold text-cyan shadow-glow md:h-[72px] md:w-[72px]">
                  {s.id}
                </span>
                <div className="card p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="font-display text-xl font-bold">{s.name}</h2>
                    <Badge tone="cyan">Paso {s.id} de 7</Badge>
                  </div>
                  <p className="mt-2 text-sm text-muted">{s.objective}</p>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    <Block icon="play" title="Clases" items={s.lessons} />
                    <Block icon="folder" title="Recursos" items={s.resources} />
                    <Block icon="spark" title="Prompts" items={s.prompts} />
                    <Block icon="check" title="Tareas" items={s.tasks} />
                  </div>

                  {agent && (
                    <div className="mt-5 flex flex-wrap items-center gap-3 rounded-xl border border-line bg-surface/50 p-4">
                      <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan/10 text-cyan">
                        <Icon name={agent.icon} />
                      </span>
                      <div className="flex-1">
                        <p className="text-xs text-muted">Agente recomendado</p>
                        <p className="text-sm font-semibold">{agent.name}</p>
                      </div>
                      <Link href="/register" className="btn-ia">Usar agente</Link>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}

function Block({ icon, title, items }: { icon: string; title: string; items: string[] }) {
  return (
    <div className="rounded-xl border border-line bg-surface/40 p-4">
      <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-cyan">
        <Icon name={icon} className="h-4 w-4" /> {title}
      </p>
      <ul className="mt-2 space-y-1.5 text-sm text-muted">
        {items.map((i) => <li key={i} className="leading-snug">{i}</li>)}
      </ul>
    </div>
  );
}
