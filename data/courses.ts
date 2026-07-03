import { Course, Lesson } from "@/lib/types";

export const courses: Course[] = [
  { id: "c0", image: "/modulos/protocolo-0.png", title: "Protocolo 0: Inicio Constructor IA", description: "Configura tu entorno, mentalidad y primer objetivo dentro de la comunidad.", cover: "from-cyan/30 to-neon/20", lessons: 6, level: "inicial", access: "free", tag: "Inicio" },
  { id: "c1", image: "/modulos/ia-aec.png", title: "IA para Arquitectura, Ingeniería y Construcción", description: "Workflows, render IA, análisis, documentación y modelado con inteligencia artificial.", cover: "from-neon/30 to-cyan/20", lessons: 18, level: "intermedio", access: "premium", tag: "IA AEC" },
  { id: "c2", image: "/modulos/marketing-ventas.png", title: "Marketing y Ventas AEC", description: "Contenido, oferta, captación, guiones, CRM, cierres y seguimiento comercial.", cover: "from-ia/30 to-cyan/20", lessons: 14, level: "intermedio", access: "premium", tag: "Comercial" },
  { id: "c3", image: "/modulos/gestion-sistemas.png", title: "Gestión Empresarial y Sistemas", description: "Procesos, finanzas, control, equipo, automatización y escalabilidad.", cover: "from-neon/25 to-ia/20", lessons: 12, level: "avanzado", access: "premium", tag: "Gestión" },
  { id: "c4", image: "/modulos/agentes-ia.png", title: "Automatizaciones y Agentes IA", description: "Construye agentes, flujos y automatizaciones que trabajan por ti.", cover: "from-cyan/30 to-ia/20", lessons: 10, level: "avanzado", access: "premium", tag: "Agentes" },
  { id: "c5", image: "/modulos/expedientes.png", title: "Expedientes, licencias y documentación", description: "Organiza requisitos, entregables y flujos de trámites técnicos.", cover: "from-neon/20 to-cyan/25", lessons: 8, level: "intermedio", access: "premium", tag: "Técnico" },
  { id: "c6", image: "/modulos/roadmap-20k.png", title: "Roadmap empresa AEC 20K USD/mes", description: "La ruta completa para construir una empresa AEC rentable de alto impacto.", cover: "from-ia/30 to-neon/25", lessons: 21, level: "avanzado", access: "premium", tag: "Roadmap" },
];

export const lessons: Lesson[] = [
  { id: "l1", title: "Bienvenida y visión Constructor IA", description: "Qué es la comunidad y cómo aprovecharla al máximo.", duration: "08:12", level: "inicial", access: "free", courseId: "c0", cover: "from-cyan/30 to-neon/20" },
  { id: "l2", title: "Render arquitectónico con IA", description: "De boceto a imagen fotorrealista en minutos.", duration: "22:40", level: "intermedio", access: "premium", courseId: "c1", skillSlug: "ia-proyectos", cover: "from-neon/30 to-cyan/20" },
  { id: "l3", title: "Oferta irresistible AEC", description: "Diseña una oferta que se vende sola.", duration: "18:05", level: "intermedio", access: "premium", courseId: "c2", skillSlug: "ventas", agentSlug: "generador-propuestas", cover: "from-ia/30 to-cyan/20" },
  { id: "l4", title: "Tablero de control financiero", description: "Mide y ordena los números de tu empresa.", duration: "26:30", level: "avanzado", access: "premium", courseId: "c3", skillSlug: "finanzas", cover: "from-neon/25 to-ia/20" },
  { id: "l5", title: "Tu primer agente IA", description: "Crea un agente que responde por ti con contexto.", duration: "19:48", level: "avanzado", access: "premium", courseId: "c4", skillSlug: "automatizacion", agentSlug: "optimizador-procesos", cover: "from-cyan/30 to-ia/20" },
  { id: "l6", title: "Prompting para AEC", description: "Fundamentos de prompts efectivos para tu trabajo.", duration: "14:20", level: "inicial", access: "free", courseId: "c1", skillSlug: "prompting", cover: "from-cyan/30 to-neon/20" },
  { id: "l7", title: "Guion de WhatsApp que agenda", description: "El mensaje exacto para conseguir reuniones.", duration: "11:55", level: "inicial", access: "premium", courseId: "c2", skillSlug: "ventas", agentSlug: "ventas-aec", cover: "from-ia/30 to-cyan/20" },
  { id: "l8", title: "Checklist de expediente técnico", description: "No vuelvas a perder un documento clave.", duration: "16:10", level: "intermedio", access: "premium", courseId: "c5", cover: "from-neon/20 to-cyan/25" },
];

export function getCourse(id: string) {
  return courses.find((c) => c.id === id);
}
export function getLesson(id: string) {
  return lessons.find((l) => l.id === id);
}
