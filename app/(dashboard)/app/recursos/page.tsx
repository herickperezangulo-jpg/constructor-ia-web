import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { resources } from "@/data/catalog";

export const metadata = { title: "Recursos" };

export default function CampusRecursosPage() {
  return (
    <div>
      <DashHeading title="Biblioteca de recursos" subtitle="Plantillas, prompts y checklists para acelerar tu trabajo" />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {resources.map((r) => (
          <div key={r.id} className="card flex items-center gap-4 p-5">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon name={r.icon} /></span>
            <div className="flex-1">
              <h3 className="text-sm font-semibold leading-snug">{r.title}</h3>
              <p className="mt-0.5 text-xs text-muted">{r.type}</p>
            </div>
            <button className="btn-ghost !px-3" title="Descargar"><Icon name="arrow" className="h-4 w-4 rotate-90" /></button>
          </div>
        ))}
      </div>
    </div>
  );
}
