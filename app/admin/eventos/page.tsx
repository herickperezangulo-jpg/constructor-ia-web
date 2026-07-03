import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { events } from "@/data/catalog";

export const metadata = { title: "Gestión de eventos" };

export default function AdminEventosPage() {
  return (
    <div>
      <DashHeading
        title="Gestión de eventos"
        subtitle="Programa sesiones en vivo y sus replays"
        action={<button className="btn-primary"><Icon name="calendar" className="h-4 w-4" /> Nuevo evento</button>}
      />
      <AdminTable
        columns={["Evento", "Día", "Hora", "Categoría", "Recurrencia"]}
        rows={events.map((e) => [
          <span key="t" className="font-medium">{e.name}</span>,
          <span key="d" className="text-muted">{e.day}</span>,
          <span key="h" className="text-muted">{e.time}</span>,
          <Badge key="c" tone="neon">{e.category}</Badge>,
          <span key="r" className="text-muted">{e.recurring ? "Semanal" : "Único"}</span>,
        ])}
      />
    </div>
  );
}
