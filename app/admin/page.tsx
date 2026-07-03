import Link from "next/link";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { courses } from "@/data/courses";
import { agents } from "@/data/agents";

export const metadata = { title: "Panel admin" };

const metrics = [
  { label: "Usuarios registrados", value: "1,284", delta: "+42 esta semana", icon: "users" },
  { label: "Alumnos activos", value: "612", delta: "+18", icon: "check" },
  { label: "Leads", value: "672", delta: "+24", icon: "spark" },
  { label: "Clases vistas", value: "8,940", delta: "+310", icon: "play" },
];

export default function AdminDashboard() {
  return (
    <div>
      <DashHeading
        title="Dashboard general"
        subtitle="Control total de Constructor IA"
        action={<Link href="/admin/clases" className="btn-primary"><Icon name="play" className="h-4 w-4" /> Subir clase</Link>}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map((m) => (
          <div key={m.label} className="card p-5">
            <div className="flex items-center justify-between">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon name={m.icon} className="h-[18px] w-[18px]" /></span>
              <Badge tone="ia">{m.delta}</Badge>
            </div>
            <p className="mt-3 font-display text-2xl font-bold">{m.value}</p>
            <p className="mt-0.5 text-xs text-muted">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card p-6 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Cursos recientes</h2>
            <Link href="/admin/cursos" className="text-sm text-cyan">Gestionar →</Link>
          </div>
          <div className="mt-4 space-y-2">
            {courses.slice(0, 5).map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-lg border border-line bg-surface/40 p-3">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon name="cube" className="h-4 w-4" /></span>
                <span className="flex-1 truncate text-sm font-medium">{c.title}</span>
                <Badge>{c.lessons} clases</Badge>
                {c.access === "premium" ? <Badge tone="neon">Premium</Badge> : <Badge tone="ia">Gratis</Badge>}
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h2 className="font-semibold">Accesos rápidos</h2>
          <div className="mt-4 grid grid-cols-2 gap-2">
            {[
              { href: "/admin/clases", label: "Clases", icon: "play" },
              { href: "/admin/rutas", label: "Rutas", icon: "route" },
              { href: "/admin/agentes", label: "Agentes", icon: "spark" },
              { href: "/admin/usuarios", label: "Usuarios", icon: "users" },
              { href: "/admin/eventos", label: "Eventos", icon: "calendar" },
              { href: "/admin/configuracion", label: "Config", icon: "settings" },
            ].map((q) => (
              <Link key={q.href} href={q.href} className="flex flex-col items-center gap-2 rounded-xl border border-line bg-surface/40 p-4 text-center hover:border-cyan/40">
                <Icon name={q.icon} className="h-5 w-5 text-cyan" />
                <span className="text-xs font-medium">{q.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-6 card p-6">
        <h2 className="font-semibold">Agentes IA · estado</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {agents.map((a) => (
            <span key={a.slug} className="chip"><span className="h-2 w-2 rounded-full bg-ia" /> {a.name}</span>
          ))}
        </div>
      </div>
    </div>
  );
}
