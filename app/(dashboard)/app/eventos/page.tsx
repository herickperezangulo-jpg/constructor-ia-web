import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { events } from "@/data/catalog";

export const metadata = { title: "Eventos" };

export default function CampusEventosPage() {
  return (
    <div>
      <DashHeading title="Calendario y sesiones" subtitle="Tus sesiones en vivo de la semana" />
      <div className="grid gap-4 lg:grid-cols-2">
        {events.map((e) => (
          <div key={e.id} className="card flex items-center gap-4 p-5">
            <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl border border-cyan/30 bg-surface text-center">
              <div>
                <p className="font-display text-sm font-bold text-cyan">{e.day.slice(0, 3)}</p>
                <p className="text-[10px] text-muted">{e.time}</p>
              </div>
            </div>
            <div className="flex-1">
              <Badge tone="neon">{e.category}</Badge>
              <h3 className="mt-2 text-sm font-semibold">{e.name}</h3>
            </div>
            <button className="btn-ia">Unirme</button>
          </div>
        ))}
      </div>
    </div>
  );
}
