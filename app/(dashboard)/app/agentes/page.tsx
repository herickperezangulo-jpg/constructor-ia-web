import Link from "next/link";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { agents } from "@/data/agents";

export const metadata = { title: "Agentes IA" };

export default function CampusAgentesPage() {
  return (
    <div>
      <DashHeading title="Agentes IA" subtitle="Tus asistentes especializados, conectados a IA con el contexto de tu negocio" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((a) => (
          <Link key={a.slug} href={`/app/agentes/${a.slug}`} className="card group flex flex-col p-6 hover:border-cyan/40">
            <div className="flex items-center justify-between">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-neon/10 text-cyan"><Icon name={a.icon} /></span>
              <Badge>{a.category}</Badge>
            </div>
            <h2 className="mt-4 font-semibold">{a.name}</h2>
            <p className="mt-1.5 flex-1 text-sm text-muted">{a.description}</p>
            <span className="btn-ia mt-4 group-hover:brightness-110"><Icon name="chat" className="h-4 w-4" /> Usar agente</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
