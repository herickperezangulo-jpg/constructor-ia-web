// ============================================================
// Servicio Gemini — SOLO SERVIDOR. La API key nunca llega al frontend.
// En fase mock (USE_MOCK=true o sin GEMINI_API_KEY) devuelve una
// respuesta simulada, para que el chat de agentes funcione sin backend.
// ============================================================

export type ChatMessage = { role: "user" | "assistant"; content: string };

const CONTEXT =
  "Contexto: Constructor IA es una comunidad para profesionales de arquitectura, ingeniería y construcción (AEC) que usan IA, sistemas, marketing y gestión para escalar su empresa. Responde en español, práctico y accionable.";

export async function runAgent(
  systemPrompt: string,
  history: ChatMessage[],
  userMessage: string,
): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";

  // --- Fase mock ---
  if (process.env.USE_MOCK === "true" || !apiKey) {
    return mockReply(userMessage);
  }

  // --- Producción: llamada real a Gemini ---
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
  const contents = [
    ...history.map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }],
    })),
    { role: "user", parts: [{ text: userMessage }] },
  ];

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      systemInstruction: { parts: [{ text: `${systemPrompt}\n\n${CONTEXT}` }] },
      contents,
      generationConfig: { temperature: 0.7, maxOutputTokens: 1024 },
    }),
  });

  if (!res.ok) throw new Error(`Gemini error ${res.status}`);
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text ?? "No pude generar una respuesta.";
}

function mockReply(userMessage: string): string {
  return [
    `Buena pregunta. Sobre "${userMessage.slice(0, 80)}" — aquí tienes un plan claro:`,
    "",
    "1. Define el objetivo concreto y el resultado que buscas.",
    "2. Identifica al cliente/proyecto AEC involucrado y su contexto.",
    "3. Estructura la entrega en pasos accionables.",
    "",
    "💡 Esta es una respuesta de ejemplo (modo demo). Al conectar tu GEMINI_API_KEY, este agente responderá con IA real y el contexto de tu negocio.",
  ].join("\n");
}
