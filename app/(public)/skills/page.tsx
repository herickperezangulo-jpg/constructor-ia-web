import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { cn, levelColor } from "@/lib/utils";
import { skills } from "@/data/catalog";

export const metadata = { title: "Skills" };

export default function SkillsPage() {
  return (
    <>
      <PageHero
        eyebrow="Skills"
        title="Habilidades de IA y negocio AEC"
        subtitle="15+ habilidades que te convierten en un profesional AEC potenciado con IA. Cada skill trae clases, recursos y un agente relacionado."
      />
      <section className="container-x py-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.slug} className="card group flex items-center gap-4 p-5 hover:border-cyan/40">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-cyan/10 text-cyan">
                <Icon name={s.icon} />
              </span>
              <div className="flex-1">
                <h3 className="font-semibold">{s.name}</h3>
                <p className="mt-1 flex items-center gap-2 text-xs text-muted">
                  <span className={cn("rounded-full border px-2 py-0.5 font-semibold capitalize", levelColor(s.level))}>{s.level}</span>
                  {s.lessons} clases
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
