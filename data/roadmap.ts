import { RoadmapStep } from "@/lib/types";

// Ruta central de 7 pasos hacia una empresa AEC de 20.000 USD/mes.
export const roadmap: RoadmapStep[] = [
  {
    id: 1,
    slug: "definir-servicio",
    name: "Definir servicio",
    objective:
      "Definir qué servicio AEC venderás, a quién, cuánto cobrarás y qué problema resuelves.",
    short: "Claridad de oferta, cliente ideal y precio.",
    lessons: ["Elige tu nicho AEC", "Diseña tu oferta irresistible", "Precio y posicionamiento"],
    resources: ["Checklist de diagnóstico AEC", "Plantilla de oferta"],
    prompts: ["Prompt: crear oferta irresistible", "Prompt: definir cliente ideal"],
    tasks: ["Escribe tu promesa en 1 frase", "Define 3 clientes ideales"],
    agentSlug: "diagnostico-empresarial",
    state: "completed",
    progress: 100,
  },
  {
    id: 2,
    slug: "activacion-comercial",
    name: "Activación comercial",
    objective:
      "Conseguir oportunidades, prospectos, conversaciones y primeras reuniones.",
    short: "Prospección, contenido y captación.",
    lessons: ["Scripts de WhatsApp", "Guiones de llamada", "Contenido que capta"],
    resources: ["Guion de WhatsApp", "Guion de llamada"],
    prompts: ["Prompt: mensaje de prospección", "Prompt: seguimiento sin ser pesado"],
    tasks: ["Contacta 10 prospectos", "Agenda 2 reuniones"],
    agentSlug: "ventas-aec",
    state: "in_progress",
    progress: 45,
  },
  {
    id: 3,
    slug: "apalancamiento-operativo",
    name: "Apalancamiento operativo",
    objective:
      "Usar IA para ahorrar tiempo: documentos, propuestas, presentaciones, análisis y procesos.",
    short: "Automatiza y produce más con menos.",
    lessons: ["Propuestas con IA", "Presentaciones en minutos", "Flujos y automatizaciones"],
    resources: ["Plantilla de propuesta comercial", "Biblioteca de prompts"],
    prompts: ["Prompt: propuesta técnica", "Prompt: presentación de proyecto"],
    tasks: ["Crea 1 propuesta con el agente", "Automatiza 1 tarea repetitiva"],
    agentSlug: "generador-propuestas",
    state: "pending",
    progress: 0,
  },
  {
    id: 4,
    slug: "validacion-primeros-clientes",
    name: "Validación y primeros clientes",
    objective:
      "Cerrar tus primeros clientes, entregar valor, generar casos y prueba social.",
    short: "Cierra, entrega y consigue testimonios.",
    lessons: ["Estrategia de cierre", "Entrega inicial", "Pide testimonios"],
    resources: ["Checklist de cierre de cliente"],
    prompts: ["Prompt: manejo de objeciones", "Prompt: pedir testimonio"],
    tasks: ["Cierra tu primer cliente", "Documenta 1 caso"],
    agentSlug: "ventas-aec",
    state: "pending",
    progress: 0,
  },
  {
    id: 5,
    slug: "control-empresarial",
    name: "Control empresarial",
    objective: "Medir, ordenar y controlar tu empresa: finanzas, CRM, procesos y KPIs.",
    short: "Tablero de control y orden interno.",
    lessons: ["Finanzas básicas AEC", "CRM y seguimiento", "KPIs y tablero"],
    resources: ["Dashboard de control", "Plantilla de KPIs"],
    prompts: ["Prompt: analiza mis números", "Prompt: diseña mi proceso"],
    tasks: ["Monta tu tablero", "Define 5 KPIs"],
    agentSlug: "gestion-empresarial",
    state: "pending",
    progress: 0,
  },
  {
    id: 6,
    slug: "liderazgo",
    name: "Liderazgo",
    objective:
      "Dirigir equipo, delegar, ordenar responsabilidades y construir cultura.",
    short: "Delega y crea equipo.",
    lessons: ["Roles y responsabilidades", "Reuniones efectivas", "Estándares de calidad"],
    resources: ["Plantilla de roles"],
    prompts: ["Prompt: define roles", "Prompt: agenda de reunión"],
    tasks: ["Define 3 roles clave", "Documenta 1 proceso"],
    agentSlug: "optimizador-procesos",
    state: "pending",
    progress: 0,
  },
  {
    id: 7,
    slug: "escalar",
    name: "Escalar",
    objective:
      "Construir sistemas, mejorar marca, crear activos digitales, subir tickets y escalar ingresos.",
    short: "Sistemas, marca y crecimiento.",
    lessons: ["Embudos AEC", "Activos digitales", "Alianzas y comunidad"],
    resources: ["Plantilla de ruta 7 pasos"],
    prompts: ["Prompt: embudo de captación", "Prompt: plan de contenido"],
    tasks: ["Diseña 1 embudo", "Sube tu ticket promedio"],
    agentSlug: "roadmap",
    state: "pending",
    progress: 0,
  },
];

export function getStep(slug: string) {
  return roadmap.find((s) => s.slug === slug);
}

export const roadmapProgress = Math.round(
  roadmap.reduce((a, s) => a + s.progress, 0) / roadmap.length,
);
