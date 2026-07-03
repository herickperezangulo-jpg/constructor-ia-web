import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { SectionTitle } from "@/components/ui/primitives";
import { testimonials } from "@/data/catalog";

export const metadata = { title: "Comunidad" };

const pillars = [
  { icon: "users", title: "Networking real", text: "Conecta con arquitectos, ingenieros y constructores que también usan IA." },
  { icon: "check", title: "Accountability", text: "Comparte avances cada semana y mantén el ritmo con el ritual de comunidad." },
  { icon: "spark", title: "Retos y casos", text: "Aprende de casos reales de otros alumnos y participa en retos prácticos." },
];

export default function ComunidadPage() {
  return (
    <>
      <PageHero
        image="/sections/comunidad.png"
        eyebrow="Comunidad"
        title="No creces solo: creces en comunidad"
        subtitle="Constructor IA es una comunidad de profesionales AEC que comparten avances, resuelven dudas y se impulsan mutuamente hacia empresas rentables."
      >
        <Link href="/register" className="btn-primary">Unirme a la comunidad</Link>
      </PageHero>

      <section className="container-x py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {pillars.map((p) => (
            <div key={p.title} className="card p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon name={p.icon} /></span>
              <h3 className="mt-4 font-semibold">{p.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{p.text}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <SectionTitle center eyebrow="Historias" title="Lo que dicen nuestros miembros" />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card p-6">
                <blockquote className="text-sm text-ink">“{t.quote}”</blockquote>
                <figcaption className="mt-5 flex items-center gap-3">
                  <span className={`h-9 w-9 rounded-full bg-gradient-to-br ${t.color}`} />
                  <span>
                    <span className="block text-sm font-semibold">{t.name}</span>
                    <span className="block text-xs text-muted">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
