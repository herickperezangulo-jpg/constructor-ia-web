import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { events } from "@/data/catalog";

export const metadata = { title: "Eventos" };

export default function EventosPage() {
  return (
    <>
      <PageHero
        image="/sections/eventos.png"
        eyebrow="Eventos"
        title="Sesiones en vivo, workshops y rituales"
        subtitle="Cada semana nos encontramos en directo para aprender, vender, gestionar y crecer en comunidad. Todo queda grabado como replay."
      />
      <section className="container-x py-16">
        <div className="grid gap-4 lg:grid-cols-2">
          {events.map((e) => (
            <div key={e.id} className="card flex gap-5 p-6">
              <div className="grid h-20 w-20 shrink-0 place-items-center rounded-2xl border border-cyan/30 bg-surface text-center">
                <div>
                  <p className="font-display text-lg font-bold text-cyan">{e.day.slice(0, 3)}</p>
                  <p className="text-[11px] text-muted">{e.time}</p>
                </div>
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Badge tone="neon">{e.category}</Badge>
                  {e.recurring && <span className="chip text-[11px]"><Icon name="calendar" className="h-3.5 w-3.5" /> Semanal</span>}
                </div>
                <h3 className="mt-3 font-semibold">{e.name}</h3>
                <p className="mt-1.5 text-sm text-muted">{e.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
