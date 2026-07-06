"use client";

import { useState } from "react";

/* ══════════════════════════════════════════════════════════════════
   ROADMAP CONSTRUCTOR IA — App interactiva para alumnos
   Estructura real F0-F6 de Skool. Los agentes IA se muestran como
   espacios reservados (Herick los está construyendo).
   ══════════════════════════════════════════════════════════════════ */

type Fase = {
  num: string;
  nombre: string;
  subtitulo: string;
  lema: string;
  objetivo: string;
  profundidad: 1 | 2 | 3 | 4 | 5;
  nivelTexto: string;
  tiempo: string;
  herramientas: string[];
  entregable: string;
  reto: string;
  agentesSlots: number;
  acento: string;      // color del nodo y borde activo
  chip: string;        // color de chips
};

const fases: Fase[] = [
  {
    num: "0",
    nombre: "PROTOCOLO CERO",
    subtitulo: "Onboarding AEC",
    lema: "Sin control, no hay progreso.",
    objetivo: "Entiendes el sistema, haces tu diagnóstico por perfil (arquitecto, ingeniero, constructor o estudiante) y marcas tu ruta de 30 días.",
    profundidad: 1,
    nivelTexto: "Inicial",
    tiempo: "72 horas",
    herramientas: ["Skool + Classroom", "Tu primer prompt AEC", "Ruta 30 días (PDF)"],
    entregable: "Post de presentación + diagnóstico completado + ruta marcada",
    reto: "Activación AEC — 72 horas",
    agentesSlots: 2,
    acento: "border-cyan-400 text-cyan-300",
    chip: "bg-cyan-400/10 text-cyan-200 border-cyan-400/30",
  },
  {
    num: "1",
    nombre: "NÚCLEO OPERATIVO",
    subtitulo: "Constructor Inteligente",
    lema: "Aquí se activa la ventaja competitiva.",
    objetivo: "Producción aumentada con IA: diseño, render, ingeniería, obra y documentos. Tu equipo entrega en horas lo que hoy toma días.",
    profundidad: 2,
    nivelTexto: "Inicial → Intermedio",
    tiempo: "Reto: 7 días",
    herramientas: ["Veras", "Redraw", "Rerender", "Prai", "Whisk AI", "D5 + IA", "Google Veo", "Prompts AEC"],
    entregable: "Tu primer entregable real con IA publicado en el feed (render, metrado, cronograma o reporte)",
    reto: "Tu Primer Entregable con IA — 7 días",
    agentesSlots: 2,
    acento: "border-sky-400 text-sky-300",
    chip: "bg-sky-400/10 text-sky-200 border-sky-400/30",
  },
  {
    num: "2",
    nombre: "SISTEMA ESTRUCTURAL",
    subtitulo: "Empresa AEC",
    lema: "Dejas de improvisar. Empiezas a operar.",
    objetivo: "Estructuras tu empresa en 3 sistemas — comercial, técnico y administrativo — y aplicas tu primera mejora con IA.",
    profundidad: 3,
    nivelTexto: "Intermedio",
    tiempo: "Reto: 5 días",
    herramientas: ["Mapa de procesos", "Checklists con IA", "Automatización simple"],
    entregable: "Tu “antes y después” operativo + 1 regla nueva para tu negocio",
    reto: "Ordenar tu Operación AEC — 5 días",
    agentesSlots: 1,
    acento: "border-blue-400 text-blue-300",
    chip: "bg-blue-400/10 text-blue-200 border-blue-400/30",
  },
  {
    num: "3",
    nombre: "CONTROL DE INGRESOS",
    subtitulo: "Ventas AEC",
    lema: "La técnica sin ventas no escala.",
    objetivo: "Construyes una oferta que se vende, con precio, guiones de WhatsApp / reunión / llamada y manejo de objeciones. High ticket incluido.",
    profundidad: 3,
    nivelTexto: "Intermedio",
    tiempo: "Reto: 7 días",
    herramientas: ["Guiones con IA", "Pricing con criterio", "Simulador de objeciones"],
    entregable: "Oferta clara publicada + 1 guion corto + 1 objeción respondida",
    reto: "Tu Oferta AEC Clara — 7 días",
    agentesSlots: 2,
    acento: "border-indigo-400 text-indigo-300",
    chip: "bg-indigo-400/10 text-indigo-200 border-indigo-400/30",
  },
  {
    num: "4",
    nombre: "SISTEMA DE EJECUCIÓN",
    subtitulo: "Constructora IA",
    lema: "Aquí se separa el discurso de la ejecución.",
    objetivo: "Bajas el sistema a la obra real: presupuestos, metrados, utilidad, compras, subcontratos y control sin caos.",
    profundidad: 4,
    nivelTexto: "Avanzado",
    tiempo: "Reto: 10 días",
    herramientas: ["Prompts de presupuestos", "Prompts de cronogramas", "IA asistente de obra"],
    entregable: "Caso de obra publicado: presupuesto o cronograma + 1 mejora concreta",
    reto: "Control de Obra sin Caos — 10 días",
    agentesSlots: 1,
    acento: "border-violet-400 text-violet-300",
    chip: "bg-violet-400/10 text-violet-200 border-violet-400/30",
  },
  {
    num: "5",
    nombre: "CRITERIO PROFESIONAL",
    subtitulo: "Dominio AEC",
    lema: "No decides por intuición. Decides con criterio.",
    objetivo: "Licencias sin errores (proceso completo), análisis de planos con IA, errores que cuestan dinero y casos de edificios emblemáticos.",
    profundidad: 4,
    nivelTexto: "Avanzado",
    tiempo: "Continuo",
    herramientas: ["Análisis de planos con IA", "Checklists de licencias", "Casos reales"],
    entregable: "Análisis de una decisión de alto impacto publicado",
    reto: "Decisión de Alto Impacto AEC",
    agentesSlots: 1,
    acento: "border-emerald-400 text-emerald-300",
    chip: "bg-emerald-400/10 text-emerald-200 border-emerald-400/30",
  },
  {
    num: "6",
    nombre: "LABORATORIOS MAESTROS",
    subtitulo: "Nivel Élite AEC",
    lema: "No es contenido. Es permanencia en la élite.",
    objetivo: "Recorridos de obras maestras de Perú y LatAm: planos, materiales y decisiones clave. Contenido vivo que se libera cada mes.",
    profundidad: 5,
    nivelTexto: "Élite",
    tiempo: "Mensual",
    herramientas: ["Capas de análisis IA", "Recorridos de obra", "Invitados expertos"],
    entregable: "Mini-análisis maestro presentado a la comunidad",
    reto: "Análisis Maestro de Obra",
    agentesSlots: 1,
    acento: "border-amber-400 text-amber-300",
    chip: "bg-amber-400/10 text-amber-200 border-amber-400/30",
  },
];

function Profundidad({ nivel, activo }: { nivel: number; activo: string }) {
  return (
    <span className="inline-flex items-center gap-1" title={`Profundidad ${nivel}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span
          key={n}
          className={`h-1.5 w-4 rounded-full ${n <= nivel ? activo.replace("border-", "bg-").split(" ")[0] : "bg-white/10"}`}
        />
      ))}
    </span>
  );
}

export default function RoadmapAlumnos() {
  const [abierta, setAbierta] = useState<string | null>("0");

  return (
    <div className="min-h-screen pb-24 pt-28">
      {/* ── Encabezado ── */}
      <header className="container-x mb-12 text-center">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
          Ruta oficial de la comunidad
        </p>
        <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold text-white md:text-5xl">
          Tu Roadmap Constructor IA
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
          7 fases, cada una con su reto, su tiempo y su entregable.
          Ninguna fase se termina viendo videos: se termina <span className="text-cyan-300 font-semibold">publicando tu resultado</span>.
        </p>

        {/* Resumen rápido */}
        <div className="mx-auto mt-8 grid max-w-2xl grid-cols-3 gap-3 text-center">
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-2xl font-bold text-white">7</p>
            <p className="text-xs text-slate-400">fases</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-2xl font-bold text-white">7</p>
            <p className="text-xs text-slate-400">retos con entregable</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-2xl font-bold text-white">72h</p>
            <p className="text-xs text-slate-400">para activarte</p>
          </div>
        </div>
      </header>

      {/* ── Línea de tiempo ── */}
      <main className="container-x mx-auto max-w-3xl">
        <ol className="relative space-y-5 before:absolute before:left-[26px] before:top-2 before:h-[calc(100%-1rem)] before:w-px before:bg-white/10">
          {fases.map((f) => {
            const open = abierta === f.num;
            return (
              <li key={f.num} className="relative pl-16">
                {/* Nodo */}
                <button
                  onClick={() => setAbierta(open ? null : f.num)}
                  className={`absolute left-0 top-1 grid h-[52px] w-[52px] place-items-center rounded-2xl border-2 bg-[#0a0e1a] font-display text-lg font-bold transition-transform hover:scale-105 ${f.acento}`}
                  aria-label={`Fase ${f.num}`}
                >
                  {f.num}
                </button>

                {/* Tarjeta */}
                <div
                  onClick={() => setAbierta(open ? null : f.num)}
                  className={`cursor-pointer rounded-2xl border bg-white/[0.03] p-5 transition-colors hover:bg-white/[0.06] ${open ? f.acento.split(" ")[0] : "border-white/10"}`}
                >
                  {/* Cabecera de tarjeta */}
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="font-display text-xl font-bold text-white md:text-2xl">
                        {f.nombre}
                      </h2>
                      <p className={`text-sm font-medium ${f.acento.split(" ")[1]}`}>{f.subtitulo}</p>
                    </div>
                    <span className={`mt-1 text-lg transition-transform ${open ? "rotate-180" : ""} ${f.acento.split(" ")[1]}`}>
                      ▾
                    </span>
                  </div>

                  <p className="mt-2 text-sm italic text-slate-400">“{f.lema}”</p>

                  {/* Chips siempre visibles */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                    <span className={`rounded-full border px-3 py-1 ${f.chip}`}>⏱ {f.tiempo}</span>
                    <span className={`rounded-full border px-3 py-1 ${f.chip}`}>📊 {f.nivelTexto}</span>
                    <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-slate-300">
                      Profundidad <Profundidad nivel={f.profundidad} activo={f.acento} />
                    </span>
                  </div>

                  {/* Contenido expandido */}
                  {open && (
                    <div className="mt-5 space-y-5 border-t border-white/10 pt-5">
                      {/* Objetivo */}
                      <div>
                        <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Qué logras aquí
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-200">{f.objetivo}</p>
                      </div>

                      {/* Herramientas IA */}
                      <div>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          IAs y herramientas que usas
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {f.herramientas.map((h) => (
                            <span key={h} className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${f.chip}`}>
                              {h}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Agentes IA — espacios reservados */}
                      <div>
                        <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                          Agentes IA de esta fase
                        </h3>
                        <div className="grid gap-2 sm:grid-cols-2">
                          {Array.from({ length: f.agentesSlots }).map((_, i) => (
                            <div
                              key={i}
                              className="flex items-center gap-3 rounded-xl border border-dashed border-white/20 bg-white/[0.02] px-4 py-3"
                            >
                              <span className="grid h-9 w-9 place-items-center rounded-lg border border-dashed border-white/20 text-lg">
                                🤖
                              </span>
                              <div>
                                <p className="text-sm font-medium text-slate-300">Espacio reservado</p>
                                <p className="text-xs text-slate-500">Agente en construcción — muy pronto</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Entregable + Reto */}
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 p-4">
                          <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-emerald-300">
                            ✅ Entregable (tu prueba)
                          </h3>
                          <p className="text-sm text-slate-200">{f.entregable}</p>
                        </div>
                        <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 p-4">
                          <h3 className="mb-1 text-xs font-bold uppercase tracking-wider text-amber-300">
                            🔥 Reto de la fase
                          </h3>
                          <p className="text-sm text-slate-200">{f.reto}</p>
                        </div>
                      </div>

                      <p className="text-center text-xs text-slate-500">
                        Publica tu entregable en el feed de la comunidad para conquistar esta fase.
                      </p>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>

        {/* ── Cierre ── */}
        <div className="mt-14 rounded-2xl border border-cyan-400/30 bg-gradient-to-r from-cyan-400/10 to-blue-500/10 p-8 text-center">
          <h3 className="font-display text-2xl font-bold text-white">
            Tu fase la decide tu diagnóstico
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-300">
            Completa el Protocolo 0 en la comunidad: en 72 horas sabrás exactamente en qué
            fase estás y cuál es tu siguiente acción.
          </p>
          <a
            href="https://www.skool.com"
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-3 font-semibold text-slate-950 transition-transform hover:scale-105"
          >
            Ir a la comunidad →
          </a>
        </div>
      </main>
    </div>
  );
}
