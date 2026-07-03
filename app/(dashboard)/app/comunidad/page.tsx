import { DashHeading } from "@/components/ui/DashHeading";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils";

export const metadata = { title: "Comunidad" };

const posts = [
  { author: "Andrea R.", color: "from-cyan/40 to-neon/30", time: "hace 2 h", text: "¡Cerré mi primer cliente usando el guion de WhatsApp! El agente de ventas me ayudó a responder la objeción de precio 🙌", likes: 24, comments: 8 },
  { author: "Diego M.", color: "from-ia/40 to-cyan/30", time: "hace 5 h", text: "Comparto mi tablero de control financiero ya montado con la plantilla del paso 5. Cambió cómo veo mi negocio.", likes: 18, comments: 5 },
  { author: "Lucía T.", color: "from-neon/40 to-ia/30", time: "ayer", text: "¿Alguien tiene tips para el render IA de fachadas? Estoy en la clase de IA para arquitectura y quiero afinar prompts.", likes: 12, comments: 11 },
];

export default function CampusComunidadPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <DashHeading title="Comunidad" subtitle="Comparte avances, resuelve dudas y haz networking" />

      <div className="card mb-6 p-5">
        <textarea rows={3} placeholder="Comparte un avance con la comunidad..." className="w-full resize-none rounded-xl border border-line bg-surface/60 px-4 py-3 text-sm outline-none placeholder:text-faint focus:border-cyan/60" />
        <div className="mt-3 flex justify-end"><button className="btn-primary">Publicar</button></div>
      </div>

      <div className="space-y-4">
        {posts.map((p, i) => (
          <div key={i} className="card p-5">
            <div className="flex items-center gap-3">
              <span className={cn("grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br text-sm font-bold text-[#04121a]", p.color)}>{p.author[0]}</span>
              <div>
                <p className="text-sm font-semibold">{p.author}</p>
                <p className="text-xs text-muted">{p.time}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink/90">{p.text}</p>
            <div className="mt-4 flex gap-5 text-xs text-muted">
              <button className="flex items-center gap-1.5 hover:text-cyan"><Icon name="star" className="h-4 w-4" /> {p.likes}</button>
              <button className="flex items-center gap-1.5 hover:text-cyan"><Icon name="chat" className="h-4 w-4" /> {p.comments}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
