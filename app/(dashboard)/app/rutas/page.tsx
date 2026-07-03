import Link from "next/link";
import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { ProgressBar } from "@/components/ui/primitives";

export const metadata = { title: "Mis rutas" };

const rutas = [
  { name: "Ruta Inicio", desc: "Configura tu base y define tu servicio.", progress: 100, icon: "home" },
  { name: "Ruta IA AEC", desc: "IA aplicada a arquitectura, ingeniería y construcción.", progress: 40, icon: "cube" },
  { name: "Ruta Comercial", desc: "Captación, oferta, guiones y cierres.", progress: 45, icon: "chat" },
  { name: "Ruta Operativa", desc: "Automatiza y produce más con menos.", progress: 20, icon: "flow" },
  { name: "Ruta Gestión", desc: "Finanzas, KPIs y control empresarial.", progress: 10, icon: "chart" },
  { name: "Ruta Agentes IA", desc: "Construye y usa agentes que trabajan por ti.", progress: 15, icon: "spark" },
  { name: "Ruta Escala", desc: "Sistemas, marca y crecimiento a 20K USD/mes.", progress: 0, icon: "route" },
];

export default function MisRutasPage() {
  return (
    <div>
      <DashHeading
        title="Mis rutas"
        subtitle="Rutas de aprendizaje según tu objetivo"
        action={<Link href="/app/ruta/7-pasos" className="btn-primary"><Icon name="route" className="h-4 w-4" /> Ruta 7 pasos</Link>}
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {rutas.map((r) => (
          <div key={r.name} className="card p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/10 text-cyan"><Icon name={r.icon} /></span>
            <h3 className="mt-4 font-semibold">{r.name}</h3>
            <p className="mt-1 text-sm text-muted">{r.desc}</p>
            <div className="mt-4 flex items-center gap-3">
              <ProgressBar value={r.progress} />
              <span className="text-xs font-semibold text-cyan">{r.progress}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
