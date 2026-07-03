import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/primitives";
import { cn, levelColor } from "@/lib/utils";
import { skills } from "@/data/catalog";

export const metadata = { title: "Mis skills" };

export default function CampusSkillsPage() {
  return (
    <div>
      <DashHeading title="Mis skills" subtitle="Tu progreso en cada habilidad de IA y negocio AEC" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.slug} className="card p-5">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon name={s.icon} /></span>
              <div className="flex-1">
                <h3 className="text-sm font-semibold">{s.name}</h3>
                <span className={cn("mt-0.5 inline-block rounded-full border px-2 py-0.5 text-[11px] font-semibold capitalize", levelColor(s.level))}>{s.level}</span>
              </div>
              <span className="text-sm font-bold text-cyan">{s.progress}%</span>
            </div>
            <div className="mt-4"><ProgressBar value={s.progress} /></div>
          </div>
        ))}
      </div>
    </div>
  );
}
