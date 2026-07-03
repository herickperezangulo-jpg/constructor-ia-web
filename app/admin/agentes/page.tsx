import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { agents } from "@/data/agents";

export const metadata = { title: "Gestión de agentes" };

export default function AdminAgentesPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de agentes IA"
        subtitle="Configura prompts, categorías y disponibilidad de los agentes"
        action={<button className="btn-primary"><Icon name="spark" className="h-4 w-4" /> Nuevo agente</button>}
      />
      <AdminTable
        columns={["Agente", "Categoría", "Prompt base", "Estado"]}
        rows={agents.map((a) => [
          <span key="t" className="flex items-center gap-2 font-medium"><Icon name={a.icon} className="h-4 w-4 text-cyan" /> {a.name}</span>,
          <span key="c" className="text-muted">{a.category}</span>,
          <span key="p" className="block max-w-xs truncate text-muted">{a.systemPrompt}</span>,
          <Badge key="e" tone="ia"><span className="h-2 w-2 rounded-full bg-ia" /> Activo</Badge>,
        ])}
      />
    </div>
  );
}
