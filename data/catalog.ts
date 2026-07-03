import { Skill, CommunityEvent, Resource, Faq, Testimonial } from "@/lib/types";

export const skills: Skill[] = [
  { slug: "prompting", name: "Prompting", level: "inicial", icon: "spark", lessons: 5, progress: 80, agentSlug: "recursos" },
  { slug: "automatizacion", name: "Automatización", level: "avanzado", icon: "flow", lessons: 7, progress: 30, agentSlug: "optimizador-procesos" },
  { slug: "marketing", name: "Marketing", level: "intermedio", icon: "spark", lessons: 6, progress: 50, agentSlug: "contenido" },
  { slug: "ventas", name: "Ventas", level: "intermedio", icon: "chat", lessons: 8, progress: 45, agentSlug: "ventas-aec" },
  { slug: "crm", name: "CRM", level: "intermedio", icon: "grid", lessons: 4, progress: 20 },
  { slug: "diseno-aec", name: "Diseño AEC", level: "avanzado", icon: "cube", lessons: 9, progress: 60 },
  { slug: "gestion", name: "Gestión empresarial", level: "avanzado", icon: "chart", lessons: 6, progress: 15, agentSlug: "gestion-empresarial" },
  { slug: "sistemas", name: "Sistemas", level: "avanzado", icon: "flow", lessons: 5, progress: 10 },
  { slug: "productividad", name: "Productividad", level: "inicial", icon: "bolt", lessons: 4, progress: 70 },
  { slug: "presentaciones", name: "Presentaciones", level: "intermedio", icon: "slides", lessons: 5, progress: 40, agentSlug: "presentador" },
  { slug: "finanzas", name: "Finanzas", level: "intermedio", icon: "chart", lessons: 6, progress: 25, agentSlug: "gestion-empresarial" },
  { slug: "procesos", name: "Procesos", level: "avanzado", icon: "flow", lessons: 5, progress: 20, agentSlug: "optimizador-procesos" },
  { slug: "contenido", name: "Contenido", level: "inicial", icon: "spark", lessons: 6, progress: 55, agentSlug: "contenido" },
  { slug: "ia-proyectos", name: "IA aplicada a proyectos", level: "avanzado", icon: "cube", lessons: 10, progress: 35 },
  { slug: "documentacion", name: "Documentación técnica", level: "intermedio", icon: "doc", lessons: 5, progress: 30, agentSlug: "expedientes-licencias" },
];

export const events: CommunityEvent[] = [
  { id: "e1", name: "IA para Arquitectura, Ingeniería y Construcción", day: "Miércoles", time: "8:00 PM", description: "Herramientas, workflows, render IA, análisis, documentación, modelado y casos reales AEC.", category: "IA AEC", recurring: true },
  { id: "e2", name: "Marketing y Ventas AEC", day: "Jueves", time: "8:00 PM", description: "Contenido, oferta, captación, guiones, CRM, cierres, seguimiento y ventas.", category: "Comercial", recurring: true },
  { id: "e3", name: "Ritual de Comunidad", day: "Viernes", time: "8:00 PM", description: "Comparte avances, accountability, networking, feedback y crecimiento colectivo.", category: "Comunidad", recurring: true },
  { id: "e4", name: "Gestión Empresarial y Sistemas", day: "Domingo", time: "8:00 PM", description: "Procesos, finanzas, control, equipo, automatización, organización y escalabilidad.", category: "Gestión", recurring: true },
];

export const resources: Resource[] = [
  { id: "r1", title: "Checklist de diagnóstico AEC", type: "PDF", access: "free", icon: "doc" },
  { id: "r2", title: "Plantilla de propuesta comercial", type: "DOCX", access: "premium", icon: "doc" },
  { id: "r3", title: "Prompt para crear oferta irresistible", type: "Prompt", access: "free", icon: "spark" },
  { id: "r4", title: "Guion de WhatsApp", type: "PDF", access: "premium", icon: "chat" },
  { id: "r5", title: "Guion de llamada", type: "PDF", access: "premium", icon: "chat" },
  { id: "r6", title: "Dashboard de control", type: "XLSX", access: "premium", icon: "chart" },
  { id: "r7", title: "Plantilla de ruta 7 pasos", type: "PDF", access: "premium", icon: "map" },
  { id: "r8", title: "Biblioteca de prompts", type: "Notion", access: "premium", icon: "grid" },
  { id: "r9", title: "Checklist de clase en vivo", type: "PDF", access: "free", icon: "doc" },
  { id: "r10", title: "Checklist de cierre de cliente", type: "PDF", access: "premium", icon: "doc" },
];

export const faqs: Faq[] = [
  { q: "¿Qué es Constructor IA?", a: "Un ecosistema digital para profesionales de arquitectura, ingeniería y construcción que quieren usar inteligencia artificial, sistemas, marketing y gestión para construir una empresa rentable." },
  { q: "¿Necesito saber de tecnología?", a: "No. Empezamos desde cero con el Protocolo 0 y avanzamos paso a paso con la ruta de 7 pasos, clases prácticas y agentes que hacen el trabajo contigo." },
  { q: "¿Cómo accedo al campus?", a: "Ingresas con el correo de tu membresía. Si tu membresía está activa, desbloqueas todas las clases, agentes y recursos premium." },
  { q: "¿Las clases son en vivo o grabadas?", a: "Ambas. Tenemos sesiones semanales en vivo (miércoles, jueves, viernes y domingo) y todas quedan grabadas como replays." },
  { q: "¿Qué son los agentes IA?", a: "Asistentes especializados conectados a IA que crean propuestas, guiones, presentaciones, procesos y más, con el contexto de tu negocio AEC." },
  { q: "¿Puedo cancelar cuando quiera?", a: "Sí. Gestionas tu membresía sin permanencia; mantienes acceso mientras esté activa." },
];

export const testimonials: Testimonial[] = [
  { name: "Andrea R.", role: "Arquitecta · Estudio propio", quote: "Pasé de hacer todo a mano a entregar propuestas en una tarde. La ruta de 7 pasos me dio orden.", color: "from-cyan/40 to-neon/30" },
  { name: "Diego M.", role: "Ingeniero civil", quote: "Los agentes IA me ahorran horas en documentación y presentaciones. Cerré 3 clientes en un mes.", color: "from-ia/40 to-cyan/30" },
  { name: "Lucía T.", role: "Constructora", quote: "La comunidad y las sesiones en vivo son oro. Por fin entiendo cómo escalar mi empresa.", color: "from-neon/40 to-ia/30" },
];

export const weeklySessions = events;
