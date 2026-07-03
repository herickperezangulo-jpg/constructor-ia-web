import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { Badge } from "@/components/ui/primitives";
import { AdminTable } from "@/components/admin/AdminTable";
import { lessons, getCourse } from "@/data/courses";

export const metadata = { title: "Gestión de clases" };

export default function AdminClasesPage() {
  return (
    <div>
      <DashHeading title="Gestión de clases" subtitle="Sube, edita y organiza el contenido del campus" />

      <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
        {/* Formulario de subida */}
        <form className="card h-fit p-6">
          <h2 className="flex items-center gap-2 font-semibold"><Icon name="play" className="h-4 w-4 text-cyan" /> Nueva clase</h2>

          <div className="mt-5 space-y-4">
            <Field label="Título" placeholder="Ej: Render arquitectónico con IA" />
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted">Descripción</label>
              <textarea rows={3} placeholder="De qué trata la clase..." className="input" />
            </div>

            {/* Zona de subida */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-muted">Video / archivo</label>
              <label className="flex cursor-pointer flex-col items-center gap-2 rounded-xl border border-dashed border-line bg-surface/40 px-4 py-8 text-center hover:border-cyan/50">
                <Icon name="arrow" className="h-6 w-6 rotate-[-90deg] text-cyan" />
                <span className="text-sm text-muted">Arrastra un video, PDF, imagen o plantilla</span>
                <span className="text-xs text-faint">o pega un enlace de Zoom / YouTube</span>
                <input type="file" className="hidden" />
              </label>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Select label="Módulo" options={["IA AEC", "Comercial", "Gestión", "Agentes"]} />
              <Select label="Ruta" options={["Ruta Inicio", "Ruta IA AEC", "Ruta Comercial", "Ruta Escala"]} />
              <Select label="Nivel" options={["inicial", "intermedio", "avanzado"]} />
              <Select label="Tipo" options={["gratis", "premium"]} />
              <Select label="Estado" options={["borrador", "publicado", "oculto"]} />
              <Field label="Duración" placeholder="22:40" />
            </div>

            <div className="flex gap-2 pt-2">
              <button type="button" className="btn-ghost flex-1">Guardar borrador</button>
              <button type="submit" className="btn-primary flex-1">Publicar</button>
            </div>
          </div>
        </form>

        {/* Tabla de clases */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-semibold">Clases publicadas</h2>
            <span className="text-sm text-muted">{lessons.length} clases</span>
          </div>
          <AdminTable
            columns={["Clase", "Curso", "Nivel", "Tipo", "Duración"]}
            rows={lessons.map((l) => [
              <span key="t" className="font-medium">{l.title}</span>,
              <span key="c" className="text-muted">{getCourse(l.courseId)?.tag ?? "—"}</span>,
              <span key="n" className="capitalize text-muted">{l.level}</span>,
              l.access === "premium" ? <Badge key="a" tone="neon">Premium</Badge> : <Badge key="a" tone="ia">Gratis</Badge>,
              <span key="d" className="text-muted">{l.duration}</span>,
            ])}
          />
        </div>
      </div>
    </div>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-muted">{label}</label>
      <input {...props} className="input" />
    </div>
  );
}
function Select({ label, options }: { label: string; options: string[] }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-muted">{label}</label>
      <select className="input capitalize">
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );
}
