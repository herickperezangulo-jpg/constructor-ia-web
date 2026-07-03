import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";
import { events } from "@/data/catalog";

export const metadata = { title: "Replays" };

// Replays simulados a partir de las sesiones semanales.
const replays = events.flatMap((e, i) =>
  [1, 2].map((n) => ({
    id: `${e.id}-${n}`,
    title: `${e.name} — Semana ${n}`,
    category: e.category,
    duration: `${58 + i * 3}:12`,
    cover: ["from-cyan/30 to-neon/20", "from-ia/30 to-cyan/20", "from-neon/25 to-ia/20"][i % 3],
  })),
);

export default function ReplaysPage() {
  return (
    <div>
      <DashHeading title="Replays" subtitle="Todas las sesiones en vivo, grabadas para ver cuando quieras" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {replays.map((r) => (
          <div key={r.id} className="card group overflow-hidden hover:border-cyan/40">
            <div className={cn("relative flex h-28 items-center justify-center bg-gradient-to-br", r.cover)}>
              <div className="absolute inset-0 grid-bg opacity-40" />
              <span className="grid h-11 w-11 place-items-center rounded-full bg-black/30 text-white backdrop-blur"><Icon name="play" className="h-5 w-5" /></span>
              <span className="absolute right-2 top-2 rounded-md bg-black/50 px-1.5 py-0.5 text-[11px] text-white">{r.duration}</span>
            </div>
            <div className="p-4">
              <Badge tone="neon">{r.category}</Badge>
              <h3 className="mt-2 text-sm font-semibold leading-snug">{r.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
