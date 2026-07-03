import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { resources } from "@/data/catalog";

export const metadata = { title: "Recursos" };

export default function RecursosPage() {
  return (
    <>
      <PageHero
        eyebrow="Recursos"
        title="Plantillas, prompts y checklists listos para usar"
        subtitle="Descarga recursos que aceleran tu trabajo AEC. Algunos son gratuitos; los premium se desbloquean con tu membresía."
      />
      <section className="container-x py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {resources.map((r) => (
            <div key={r.id} className="card group flex items-center gap-4 p-5 hover:border-cyan/40">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                <Icon name={r.icon} />
              </span>
              <div className="flex-1">
                <h3 className="text-sm font-semibold leading-snug">{r.title}</h3>
                <p className="mt-1 text-xs text-muted">{r.type}</p>
              </div>
              {r.access === "premium"
                ? <Badge tone="neon"><Icon name="lock" className="h-3 w-3" /></Badge>
                : <Badge tone="ia">Gratis</Badge>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
