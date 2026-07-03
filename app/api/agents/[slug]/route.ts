import { NextRequest, NextResponse } from "next/server";
import { getAgent } from "@/data/agents";
import { runAgent, type ChatMessage } from "@/lib/gemini";

// POST /api/agents/[slug] — ejecuta un agente IA (server-side).
export async function POST(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const agent = getAgent(slug);
  if (!agent) {
    return NextResponse.json({ error: "Agente no encontrado" }, { status: 404 });
  }

  // TODO producción: validar sesión Supabase + membresía activa antes de responder.
  let body: { message?: string; history?: ChatMessage[] };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido" }, { status: 400 });
  }

  const message = (body.message ?? "").toString().slice(0, 4000).trim();
  if (!message) {
    return NextResponse.json({ error: "Mensaje vacío" }, { status: 400 });
  }
  const history = (body.history ?? []).slice(-8);

  try {
    const reply = await runAgent(agent.systemPrompt, history, message);
    return NextResponse.json({ reply });
  } catch (err) {
    console.error("agent error", err);
    return NextResponse.json({ error: "Error al generar la respuesta" }, { status: 500 });
  }
}
