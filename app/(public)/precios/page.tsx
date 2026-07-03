import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { cn } from "@/lib/utils";

export const metadata = { title: "Precios" };

const plans = [
  {
    name: "Explorador",
    price: "Gratis",
    period: "",
    desc: "Conoce la comunidad y prueba recursos abiertos.",
    features: ["Recursos gratuitos", "Clases destacadas", "1 sesión de comunidad", "Acceso a la ruta (vista)"],
    cta: "Crear cuenta",
    href: "/register",
    featured: false,
  },
  {
    name: "Constructor",
    price: "$27",
    period: "/mes",
    desc: "Acceso completo al campus, agentes y sesiones en vivo.",
    features: [
      "Todas las clases premium",
      "Ruta 7 pasos interactiva",
      "10 agentes IA",
      "4 sesiones en vivo/semana",
      "Recursos y plantillas premium",
      "Comunidad y networking",
    ],
    cta: "Unirme ahora",
    href: "/register",
    featured: true,
  },
  {
    name: "Fundador",
    price: "$297",
    period: "único",
    desc: "Acceso de por vida con beneficios de fundador.",
    features: ["Todo lo de Constructor", "Acceso de por vida", "Sesiones privadas", "Prioridad en soporte", "Insignia de fundador"],
    cta: "Ser fundador",
    href: "/contacto",
    featured: false,
  },
];

export default function PreciosPage() {
  return (
    <>
      <PageHero
        eyebrow="Membresía"
        title="Un plan claro para escalar tu empresa AEC"
        subtitle="Sin permanencia. Acceso mientras tu membresía esté activa. Cancela cuando quieras."
      />
      <section className="container-x py-16">
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((p) => (
            <div
              key={p.name}
              className={cn(
                "card relative flex flex-col p-7",
                p.featured && "border-cyan/50 shadow-glow",
              )}
            >
              {p.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge tone="cyan">Más elegido</Badge>
                </span>
              )}
              <h3 className="font-display text-lg font-bold">{p.name}</h3>
              <p className="mt-1 text-sm text-muted">{p.desc}</p>
              <p className="mt-5 flex items-baseline gap-1">
                <span className="font-display text-4xl font-extrabold">{p.price}</span>
                <span className="text-sm text-muted">{p.period}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3 text-sm">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5">
                    <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-ia" />
                    <span className="text-ink/90">{f}</span>
                  </li>
                ))}
              </ul>
              <Link href={p.href} className={cn("mt-7", p.featured ? "btn-primary" : "btn-ghost")}>
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-8 text-center text-xs text-faint">
          Pagos y membresía gestionados de forma segura. El acceso se activa con el correo de tu compra.
        </p>
      </section>
    </>
  );
}
