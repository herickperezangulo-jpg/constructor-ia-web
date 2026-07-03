import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/primitives";
import { publicAsset } from "@/lib/assets";

export const metadata = { title: "IA aplicada al sector AEC" };

const applications = [
  { icon: "cube", title: "Arquitectura", image: "/ai/arquitectura.png", items: ["Render y visualización IA", "Iteración de conceptos", "Documentación automática", "Análisis de referencias"] },
  { icon: "chart", title: "Ingeniería", image: "/ai/ingenieria.png", items: ["Cálculos y verificación", "Reportes técnicos", "Análisis de datos", "Optimización de procesos"] },
  { icon: "flow", title: "Construcción", image: "/ai/construccion.png", items: ["Planificación y cronogramas", "Control de obra", "Presupuestos y costos", "Gestión documental"] },
];

export default function AiPage() {
  return (
    <>
      <PageHero
        eyebrow="IA aplicada"
        title="Inteligencia artificial para arquitectura, ingeniería y construcción"
        subtitle="No teoría: aplicaciones concretas de IA que te ahorran horas y elevan la calidad de tu trabajo en cada etapa del proyecto AEC."
      >
        <Link href="/training" className="btn-primary">Ver programas</Link>
      </PageHero>

      <section className="container-x py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {applications.map((a) => {
            const banner = publicAsset(a.image);
            return (
            <div key={a.title} className="card overflow-hidden">
              <div className="relative h-36 bg-gradient-to-br from-neon/25 to-cyan/15">
                {banner && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={banner} alt={a.title} className="absolute inset-0 h-full w-full object-cover" />
                )}
                <div className="absolute inset-0 grid-bg opacity-40" />
              </div>
              <div className="p-6">
                <h3 className="flex items-center gap-3 font-display text-lg font-bold">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-to-br from-cyan/20 to-neon/10 text-cyan"><Icon name={a.icon} className="h-4 w-4" /></span>
                  {a.title}
                </h3>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {a.items.map((i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ia" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            );
          })}
        </div>

        <div className="mt-16 rounded-3xl border border-line bg-surface/40 p-10 text-center">
          <SectionTitle center title="Del proyecto a la empresa" subtitle="La IA no solo mejora tu trabajo: es la base para automatizar, vender más y escalar un negocio AEC completo." />
          <Link href="/roadmap" className="btn-primary mt-8">Ver la ruta 7 pasos</Link>
        </div>
      </section>
    </>
  );
}
