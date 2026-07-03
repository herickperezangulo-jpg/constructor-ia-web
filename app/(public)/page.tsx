import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Badge, Eyebrow, SectionTitle, ProgressBar } from "@/components/ui/primitives";
import { roadmap } from "@/data/roadmap";
import { agents } from "@/data/agents";
import { skills } from "@/data/catalog";
import { events } from "@/data/catalog";
import { testimonials } from "@/data/catalog";
import { faqs } from "@/data/catalog";
import { publicAsset } from "@/lib/assets";

const ecosystem = [
  { icon: "cube", title: "IA para AEC", text: "Render, modelado, análisis y documentación con inteligencia artificial." },
  { icon: "chat", title: "Marketing y ventas", text: "Oferta, captación, guiones y cierres para conseguir clientes." },
  { icon: "chart", title: "Gestión y sistemas", text: "Finanzas, procesos, KPIs y control para ordenar tu empresa." },
  { icon: "spark", title: "Agentes IA", text: "Asistentes que crean propuestas, procesos y presentaciones por ti." },
  { icon: "users", title: "Comunidad", text: "Sesiones en vivo, networking y accountability semanal." },
  { icon: "route", title: "Roadmap 7 pasos", text: "Una ruta clara hacia una empresa AEC de 20K USD/mes." },
];

const stats = [
  { k: "7", v: "pasos hacia 20K USD/mes" },
  { k: "10", v: "agentes IA especializados" },
  { k: "4", v: "sesiones en vivo por semana" },
  { k: "15+", v: "skills de IA y negocio" },
];

export default function HomePage() {
  const heroImg = publicAsset("/brand/hero-main.png");
  return (
    <>
      {/* Announcement */}
      <div className="border-b border-line/60 bg-gradient-to-r from-cyan/10 via-transparent to-neon/10">
        <div className="container-x flex items-center justify-center gap-3 py-2.5 text-center text-xs sm:text-sm">
          <span className="h-2 w-2 animate-pulse-soft rounded-full bg-ia" />
          <span className="text-muted">
            Acceso fundador Constructor IA · desbloquea comunidad, sesiones y agentes IA
          </span>
          <Link href="/precios" className="hidden font-semibold text-cyan sm:inline">Ver planes →</Link>
        </div>
      </div>

      {/* HERO */}
      <section className="relative overflow-hidden">
        {heroImg && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={heroImg}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25 [mask-image:linear-gradient(to_left,black,transparent_70%)]"
          />
        )}
        <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
        <div className="pointer-events-none absolute inset-0 grid-bg opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
        <div className="container-x relative grid gap-12 py-20 lg:grid-cols-[1.1fr_.9fr] lg:py-28">
          <div className="animate-fade-up">
            <Badge tone="cyan"><Icon name="bolt" className="h-3.5 w-3.5" /> Ecosistema IA para el sector AEC</Badge>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl">
              Aprende IA, crea sistemas y{" "}
              <span className="title-gradient">escala tu empresa AEC</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted text-balance">
              Una plataforma para arquitectos, ingenieros y constructores que quieren usar
              inteligencia artificial, sistemas, marketing y gestión para construir una empresa
              rentable de alto impacto.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/register" className="btn-primary text-base">
                Unirme a Constructor IA <Icon name="arrow" className="h-4 w-4" />
              </Link>
              <Link href="/roadmap" className="btn-ghost text-base">Ver la ruta 7 pasos</Link>
            </div>
            <dl className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.v}>
                  <dt className="font-display text-3xl font-bold text-cyan">{s.k}</dt>
                  <dd className="mt-1 text-xs text-muted">{s.v}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Hero visual: dashboard mock */}
          <div className="relative animate-fade-up [animation-delay:.15s]">
            <div className="card overflow-hidden p-1">
              <div className="rounded-xl bg-base p-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-cyan to-neon text-[#04121a]">
                      <Icon name="logo" className="h-4 w-4" />
                    </span>
                    <span className="text-sm font-semibold">Campus Constructor IA</span>
                  </div>
                  <Badge tone="ia">En vivo</Badge>
                </div>
                <div className="mt-5 rounded-xl border border-line bg-surface/60 p-4">
                  <p className="text-xs text-muted">Tu progreso · Ruta 7 pasos</p>
                  <div className="mt-2 flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-ink">21%</span>
                    <span className="text-xs text-muted">hacia 20K USD/mes</span>
                  </div>
                  <div className="mt-3"><ProgressBar value={21} /></div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  {agents.slice(0, 4).map((a) => (
                    <div key={a.slug} className="rounded-lg border border-line bg-surface/50 p-3">
                      <span className="grid h-7 w-7 place-items-center rounded-md bg-cyan/10 text-cyan">
                        <Icon name={a.icon} className="h-4 w-4" />
                      </span>
                      <p className="mt-2 truncate text-xs font-medium">{a.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-xl glass px-4 py-3 shadow-glow sm:block">
              <p className="text-xs text-muted">Próxima sesión en vivo</p>
              <p className="text-sm font-semibold">Miércoles · 8:00 PM</p>
            </div>
          </div>
        </div>
      </section>

      {/* QUÉ ES */}
      <section className="container-x py-20">
        <SectionTitle
          center
          eyebrow="Qué es"
          title="Constructor IA no es un curso: es un ecosistema"
          subtitle="Todo lo que necesitas para pasar de profesional AEC a dueño de una empresa rentable con IA — en un solo lugar."
        />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ecosystem.map((e) => (
            <div key={e.title} className="card group p-6 transition-colors hover:border-cyan/40">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/10 text-cyan transition-transform group-hover:scale-105">
                <Icon name={e.icon} />
              </span>
              <h3 className="mt-4 font-semibold">{e.title}</h3>
              <p className="mt-1.5 text-sm text-muted">{e.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ROADMAP PREVIEW */}
      <section className="border-y border-line/60 bg-surface/30 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle
              eyebrow="Ruta central"
              title="Los 7 pasos hacia una empresa AEC de 20K USD/mes"
              subtitle="Una ruta clara y accionable. Cada paso trae clases, recursos, prompts, tareas y un agente IA."
            />
            <Link href="/roadmap" className="btn-ghost">Ver ruta completa</Link>
          </div>
          <ol className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((s) => (
              <li key={s.id} className="card p-5">
                <div className="flex items-center justify-between">
                  <span className="grid h-9 w-9 place-items-center rounded-lg border border-cyan/40 bg-cyan/10 font-display font-bold text-cyan">
                    {s.id}
                  </span>
                  {s.state === "completed" && <Badge tone="ia"><Icon name="check" className="h-3 w-3" /> Hecho</Badge>}
                  {s.state === "in_progress" && <Badge tone="cyan">En curso</Badge>}
                </div>
                <h3 className="mt-3 font-semibold leading-snug">{s.name}</h3>
                <p className="mt-1 text-xs text-muted">{s.short}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* SESIONES SEMANALES */}
      <section className="container-x py-20">
        <SectionTitle
          eyebrow="Sesiones en vivo"
          title="Cada semana, en directo contigo"
          subtitle="Cuatro rituales semanales para aprender, vender, gestionar y crecer en comunidad."
        />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {events.map((e) => (
            <div key={e.id} className="card flex flex-col p-6">
              <Badge tone="neon">{e.category}</Badge>
              <p className="mt-4 font-display text-lg font-bold text-cyan">{e.day}</p>
              <p className="text-sm text-muted">{e.time}</p>
              <h3 className="mt-3 font-semibold leading-snug">{e.name}</h3>
              <p className="mt-2 flex-1 text-sm text-muted">{e.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* AGENTES */}
      <section className="border-y border-line/60 bg-surface/30 py-20">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionTitle eyebrow="Agentes IA" title="Asistentes que trabajan por ti" subtitle="Conectados a IA y con el contexto de tu negocio AEC." />
            <Link href="/agentes" className="btn-ghost">Ver todos</Link>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agents.slice(0, 6).map((a) => (
              <div key={a.slug} className="card group flex gap-4 p-5 hover:border-cyan/40">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-cyan/20 to-neon/10 text-cyan">
                  <Icon name={a.icon} />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold">{a.name}</h3>
                  </div>
                  <p className="mt-1 text-sm text-muted">{a.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="container-x py-20">
        <SectionTitle center eyebrow="Skills" title="Las habilidades que dominarás" />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {skills.map((s) => (
            <span key={s.slug} className="chip gap-2 text-sm">
              <Icon name={s.icon} className="h-4 w-4 text-cyan" /> {s.name}
            </span>
          ))}
        </div>
      </section>

      {/* TESTIMONIOS */}
      <section className="border-y border-line/60 bg-surface/30 py-20">
        <div className="container-x">
          <SectionTitle center eyebrow="Comunidad" title="Profesionales AEC que ya están creciendo" />
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {testimonials.map((t) => (
              <figure key={t.name} className="card p-6">
                <div className="flex text-cyan">
                  {[...Array(5)].map((_, i) => <Icon key={i} name="star" className="h-4 w-4 fill-cyan" />)}
                </div>
                <blockquote className="mt-4 text-sm text-ink">“{t.quote}”</blockquote>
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

      {/* FAQ */}
      <section className="container-x py-20">
        <SectionTitle center eyebrow="Dudas" title="Preguntas frecuentes" />
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-line rounded-2xl border border-line bg-elevated/60">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {f.q}
                <Icon name="arrow" className="h-4 w-4 shrink-0 text-cyan transition-transform group-open:rotate-90" />
              </summary>
              <p className="mt-3 text-sm text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="container-x pb-24">
        <div className="relative overflow-hidden rounded-3xl border border-line bg-gradient-to-br from-elevated to-surface p-10 text-center sm:p-16">
          <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
          <div className="relative">
            <Eyebrow>Empieza hoy</Eyebrow>
            <h2 className="mx-auto mt-4 max-w-2xl font-display text-3xl font-bold text-balance sm:text-4xl">
              Construye tu empresa AEC con inteligencia artificial
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Únete a la comunidad, sigue la ruta de 7 pasos y usa los agentes IA para vender más,
              automatizar y escalar.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/register" className="btn-primary text-base">Unirme ahora</Link>
              <Link href="/contacto" className="btn-ghost text-base">
                <Icon name="wa" className="h-4 w-4" /> Hablar por WhatsApp
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
