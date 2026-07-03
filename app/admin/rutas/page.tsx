import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { roadmap } from "@/data/roadmap";
import { getAgent } from "@/data/agents";

export const metadata = { title: "Gestión de rutas" };

export default function AdminRutasPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de rutas"
        subtitle="Ordena pasos, clases y agentes de la ruta 7 pasos"
        action={<button className="btn-primary"><Icon name="route" className="h-4 w-4" /> Nueva ruta</button>}
      />
      <AdminTable
        columns={["#", "Paso", "Clases", "Agente", "Estado"]}
        rows={roadmap.map((s) => [
          <span key="n" className="font-bold text-cyan">{s.id}</span>,
          <span key="t" className="font-medium">{s.name}</span>,
          <span key="l" className="text-muted">{s.lessons.length}</span>,
          <span key="a" className="text-muted">{getAgent(s.agentSlug)?.name ?? "—"}</span>,
          <Badge key="e" tone={s.state === "completed" ? "ia" : s.state === "in_progress" ? "cyan" : "muted"}>{s.state}</Badge>,
        ])}
      />
    </div>
  );
}
