import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { agents } from "@/data/agents";

export const metadata = { title: "Agentes IA" };

export default function AgentesPage() {
  return (
    <>
      <PageHero
        image="/sections/agentes.png"
        eyebrow="Agentes IA"
        title="10 asistentes IA que trabajan por ti"
        subtitle="Cada agente está especializado en una parte de tu negocio AEC y conectado a IA (Gemini) con el contexto de Constructor IA. Crean propuestas, guiones, procesos y presentaciones en minutos."
      />
      <section className="container-x py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {agents.map((a) => (
            <div key={a.slug} className="card group flex flex-col p-6 hover:border-cyan/40">
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-neon/10 text-cyan">
                  <Icon name={a.icon} />
                </span>
                <Badge>{a.category}</Badge>
              </div>
              <h2 className="mt-4 font-semibold">{a.name}</h2>
              <p className="mt-1.5 flex-1 text-sm text-muted">{a.description}</p>
              <Link href="/register" className="btn-ghost mt-4 group-hover:border-cyan/50">
                <Icon name="lock" className="h-4 w-4" /> Desbloquear agente
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
