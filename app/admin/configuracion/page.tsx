import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";

export const metadata = { title: "Configuración" };

const integrations = [
  { name: "Supabase", desc: "Base de datos y autenticación", icon: "shield", status: "Por conectar" },
  { name: "Gemini API", desc: "Motor de los agentes IA", icon: "spark", status: "Por conectar" },
  { name: "Skool", desc: "Sincronización de membresías", icon: "users", status: "Por conectar" },
  { name: "GitHub", desc: "Control de versiones y deploy", icon: "grid", status: "Conectado" },
  { name: "Google Cloud", desc: "Hosting (Cloud Run) y dominio", icon: "cube", status: "Por conectar" },
];

export default function AdminConfigPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <DashHeading title="Configuración general" subtitle="Integraciones y ajustes de la plataforma" />

      <div className="card p-6">
        <h2 className="font-semibold">Integraciones</h2>
        <div className="mt-4 space-y-2">
          {integrations.map((i) => (
            <div key={i.name} className="flex items-center gap-4 rounded-xl border border-line bg-surface/40 p-4">
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-cyan/10 text-cyan"><Icon name={i.icon} /></span>
              <div className="flex-1">
                <p className="text-sm font-semibold">{i.name}</p>
                <p className="text-xs text-muted">{i.desc}</p>
              </div>
              <Badge tone={i.status === "Conectado" ? "ia" : "muted"}>{i.status}</Badge>
              <button className="btn-ghost !px-3">Configurar</button>
            </div>
          ))}
        </div>
      </div>

      <div className="card mt-6 p-6">
        <h2 className="font-semibold">Textos de la landing</h2>
        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted">Promesa principal</label>
            <input className="input" defaultValue="Aprende IA, crea sistemas y escala tu empresa AEC." />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-medium text-muted">WhatsApp de contacto</label>
            <input className="input" placeholder="+51 ..." />
          </div>
          <button className="btn-primary">Guardar cambios</button>
        </div>
      </div>
    </div>
  );
}
