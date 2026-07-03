import Link from "next/link";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { cn, levelColor } from "@/lib/utils";
import { lessons } from "@/data/courses";

export const metadata = { title: "Mis clases" };

export default function ClasesPage() {
  return (
    <div>
      <DashHeading title="Mis clases" subtitle="Todo tu contenido de aprendizaje en un solo lugar" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {lessons.map((l) => (
          <Link key={l.id} href={`/app/clases/${l.id}`} className="card group overflow-hidden hover:border-cyan/40">
            <div className={cn("relative flex h-28 items-center justify-center bg-gradient-to-br", l.cover)}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <span className="grid h-11 w-11 place-items-center rounded-full bg-black/30 text-white backdrop-blur">
                <Icon name="play" className="h-5 w-5" />
              </span>
              <span className="absolute right-2 top-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] text-white">{l.duration}</span>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-2">
                <span className={cn("rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize", levelColor(l.level))}>{l.level}</span>
                {l.access === "premium" ? <Badge tone="neon"><Icon name="lock" className="h-3 w-3" /></Badge> : <Badge tone="ia">Gratis</Badge>}
              </div>
              <h3 className="mt-2.5 text-sm font-semibold leading-snug">{l.title}</h3>
              <p className="mt-1 text-xs text-muted line-clamp-2">{l.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
