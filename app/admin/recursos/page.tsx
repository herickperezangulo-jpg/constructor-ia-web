import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { resources } from "@/data/catalog";

export const metadata = { title: "Gestión de recursos" };

export default function AdminRecursosPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de recursos"
        subtitle="Sube plantillas, prompts, PDFs y checklists"
        action={<button className="btn-primary"><Icon name="folder" className="h-4 w-4" /> Subir recurso</button>}
      />
      <AdminTable
        columns={["Recurso", "Tipo", "Acceso"]}
        rows={resources.map((r) => [
          <span key="t" className="flex items-center gap-2 font-medium"><Icon name={r.icon} className="h-4 w-4 text-cyan" /> {r.title}</span>,
          <span key="ty" className="text-muted">{r.type}</span>,
          r.access === "premium" ? <Badge key="a" tone="neon">Premium</Badge> : <Badge key="a" tone="ia">Gratis</Badge>,
        ])}
      />
    </div>
  );
}
