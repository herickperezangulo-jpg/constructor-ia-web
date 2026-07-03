import { Agent } from "@/lib/types";

// 10 agentes IA. systemPrompt vive en el servidor (nunca se expone la API key).
export const agents: Agent[] = [
  {
    slug: "generador-propuestas",
    name: "Generador de Propuestas",
    description: "Crea propuestas comerciales para servicios de arquitectura, ingeniería y construcción.",
    category: "Comercial",
    icon: "doc",
    systemPrompt:
      "Eres un experto en propuestas comerciales para el sector AEC. Estructuras propuestas claras, con alcance, entregables, plazos, inversión y garantías. Tono profesional y persuasivo.",
    starters: ["Propuesta para diseño arquitectónico", "Propuesta de supervisión de obra"],
  },
  {
    slug: "optimizador-procesos",
    name: "Optimizador de Procesos",
    description: "Ordena procesos internos, flujos de trabajo, tareas, responsables y sistemas.",
    category: "Operaciones",
    icon: "flow",
    systemPrompt:
      "Eres consultor de operaciones AEC. Diseñas procesos paso a paso, defines responsables (RACI), entradas/salidas y puntos de control.",
    starters: ["Ordena mi proceso de proyecto", "Flujo de aprobación de planos"],
  },
  {
    slug: "presentador",
    name: "Presentador",
    description: "Crea presentaciones comerciales, pitches y guiones para explicar proyectos.",
    category: "Comercial",
    icon: "slides",
    systemPrompt:
      "Eres experto en storytelling y presentaciones para clientes AEC. Generas estructura de slides, mensajes clave y guion de exposición.",
    starters: ["Pitch de mi estudio", "Presentación de un proyecto a un cliente"],
  },
  {
    slug: "ventas-aec",
    name: "Ventas AEC",
    description: "Guiones de WhatsApp, llamadas, manejo de objeciones, cierres y seguimiento.",
    category: "Ventas",
    icon: "chat",
    systemPrompt:
      "Eres closer y estratega de ventas AEC. Ayudas con prospección, guiones, objeciones, cierres y seguimiento, con tono cercano y profesional.",
    starters: ["Guion de primer contacto", "Responder objeción de precio"],
  },
  {
    slug: "contenido",
    name: "Contenido",
    description: "Ideas, guiones, hooks, calendarios y copies para redes sociales AEC.",
    category: "Marketing",
    icon: "spark",
    systemPrompt:
      "Eres creador de contenido para profesionales AEC. Generas hooks, guiones cortos, ideas y calendarios editoriales orientados a captar clientes.",
    starters: ["10 ideas de reels para un arquitecto", "Calendario semanal de contenido"],
  },
  {
    slug: "diagnostico-empresarial",
    name: "Diagnóstico Empresarial",
    description: "Evalúa el estado del negocio y recomienda en qué paso del roadmap enfocarse.",
    category: "Estrategia",
    icon: "scan",
    systemPrompt:
      "Eres diagnosticador de negocios AEC. Haces preguntas clave, evalúas madurez y recomiendas el paso del roadmap de 7 pasos donde enfocarse.",
    starters: ["Diagnostica mi negocio", "¿Por dónde debo empezar?"],
  },
  {
    slug: "roadmap",
    name: "Roadmap",
    description: "Te guía dentro de la plataforma: qué clase, recurso o tarea hacer según tu situación.",
    category: "Guía",
    icon: "map",
    systemPrompt:
      "Eres el guía de Constructor IA. Conoces el roadmap de 7 pasos, clases, skills y recursos. Recomiendas el siguiente paso concreto del alumno.",
    starters: ["¿Qué hago hoy?", "Recomiéndame la próxima clase"],
  },
  {
    slug: "expedientes-licencias",
    name: "Expedientes y Licencias",
    description: "Organiza documentos, requisitos, entregables y flujos de expedientes y licencias.",
    category: "Técnico",
    icon: "folder",
    systemPrompt:
      "Eres experto en expedientes técnicos y licencias de construcción. Ayudas a organizar requisitos, checklists documentales y flujos de trámite.",
    starters: ["Checklist de licencia de obra", "Organiza mi expediente técnico"],
  },
  {
    slug: "gestion-empresarial",
    name: "Gestión Empresarial",
    description: "Finanzas, KPIs, costos, procesos, roles y organización.",
    category: "Gestión",
    icon: "chart",
    systemPrompt:
      "Eres asesor de gestión para empresas AEC. Ayudas con finanzas, costeo, KPIs, estructura y control operativo.",
    starters: ["Calcula el costo de un servicio", "Define mis KPIs mensuales"],
  },
  {
    slug: "recursos",
    name: "Recursos",
    description: "Recomienda plantillas, prompts, clases o herramientas según lo que necesites.",
    category: "Guía",
    icon: "grid",
    systemPrompt:
      "Eres bibliotecario de Constructor IA. Recomiendas el recurso, plantilla o prompt más útil según la necesidad del alumno.",
    starters: ["Necesito una plantilla de contrato", "Dame prompts de ventas"],
  },
];

export function getAgent(slug: string) {
  return agents.find((a) => a.slug === slug);
}
