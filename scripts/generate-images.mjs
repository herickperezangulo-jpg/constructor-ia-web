// ============================================================
// Genera las imágenes de marca de Constructor IA con Gemini.
// Uso:  node --env-file=.env.local scripts/generate-images.mjs
// Guarda PNGs en /public. Mantiene una tonalidad consistente.
// ============================================================
import { writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

const KEY = process.env.GEMINI_API_KEY;
if (!KEY) {
  console.error("Falta GEMINI_API_KEY (usa --env-file=.env.local)");
  process.exit(1);
}

const MODEL = "gemini-3.1-flash-image";

// Bloque de estilo compartido: LA tonalidad de la marca.
const STYLE = `Cinematic premium visual for an AEC (architecture, engineering, construction) AI education brand.
Color palette strictly: deep navy blue and near-black background (#05070d, #0a0e1a), neon cyan (#22d3ee), electric blue (#3b82f6), subtle emerald green accents (#34d399), white highlights.
Futuristic holographic HUD overlays: thin glowing cyan wireframe lines, faint blueprint grid, small data readouts, soft particles, volumetric light, gentle haze.
Photorealistic cinematic lighting, high detail, sharp focus, premium minimalist composition, dark moody atmosphere.
No text, no letters, no words, no logos, no watermark.`;

const IMAGES = [
  // --- Marca ---
  {
    file: "brand/logo-mark.png",
    aspect: "1:1",
    prompt: `${STYLE}\nSubject: emblem brand mark, centered: a futuristic robotic arm assembling a glowing blue holographic wireframe skyscraper that rises from a circuit-board blueprint platform, enclosed inside a luminous neon circular ring. Dark starfield background. Clean, iconic, perfectly centered.`,
  },
  {
    file: "brand/hero-main.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: wide hero scene: a professional architect seen from behind at a dark desk, interacting with a large glowing holographic 3D building model floating above blueprints, a sleek AI robotic assistant arm beside it, city skyline bokeh through a window at night. Negative space on the left side.`,
  },
  // --- Portadas de cursos/módulos (secuencia visual) ---
  {
    file: "modulos/protocolo-0.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, phase 0 "setup": a quiet architect studio desk at night before work begins — rolled blueprints, a hard hat, a glowing laptop with a holographic checklist hovering, calm foundational mood. Consistent series style.`,
  },
  {
    file: "modulos/ia-aec.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, AI for architecture-engineering-construction: an engineer with hard hat studying a holographic 3D structural wireframe of a modern building, beams and columns rendered in glowing cyan, render-generation interface floating. Consistent series style.`,
  },
  {
    file: "modulos/marketing-ventas.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, marketing and sales for construction professionals: glowing holographic sales funnel and ascending revenue charts floating over a dark desk with a smartphone showing chat bubbles, construction site bokeh in background. Consistent series style.`,
  },
  {
    file: "modulos/gestion-sistemas.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, business management and systems: a holographic KPI control dashboard with gauges, org-chart nodes and process flow diagrams floating above a boardroom table at night, sense of order and control. Consistent series style.`,
  },
  {
    file: "modulos/agentes-ia.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, AI agents and automation: a network of glowing AI agent nodes connected by neon lines, one central humanoid-robot silhouette made of light, automation gears and workflow arrows, dark tech environment. Consistent series style.`,
  },
  {
    file: "modulos/expedientes.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, technical files licenses and documentation: holographic document stacks, official seals and checklist panels floating over architectural blueprints, organized digital archive feel. Consistent series style.`,
  },
  {
    file: "modulos/roadmap-20k.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: module cover, business growth roadmap: a glowing ascending path of 7 illuminated milestone nodes climbing across a dark holographic city skyline toward a bright summit, growth and scale energy. Consistent series style.`,
  },
  // --- Página /ai: 3 disciplinas ---
  {
    file: "ai/arquitectura.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: banner, AI for architecture: a modern building facade emerging as a glowing holographic render from a hand-drawn sketch, transformation from sketch lines to photoreal render, elegant. Consistent series style.`,
  },
  {
    file: "ai/ingenieria.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: banner, AI for engineering: a cable-stayed bridge with holographic structural analysis overlays — force vectors, stress heat lines in cyan and blue, calculation readouts floating. Consistent series style.`,
  },
  {
    file: "ai/construccion.png",
    aspect: "16:9",
    prompt: `${STYLE}\nSubject: banner, AI for construction: an active construction site with cranes at blue dusk, a holographic project timeline and budget dashboard floating mid-air, drone lights. Consistent series style.`,
  },
  // --- Secciones ---
  {
    file: "sections/agentes.png",
    aspect: "21:9",
    prompt: `${STYLE}\nSubject: wide section background, AI agents: abstract constellation of glowing assistant nodes connected in a neural network over a dark grid horizon, subtle, works as a background behind text. Extra dark, low contrast subject.`,
  },
  {
    file: "sections/comunidad.png",
    aspect: "21:9",
    prompt: `${STYLE}\nSubject: wide section background, professional community: silhouettes of diverse professionals connected by glowing light threads forming a network over a dark holographic city, collective growth feeling. Extra dark, low contrast subject, background-friendly.`,
  },
  {
    file: "sections/eventos.png",
    aspect: "21:9",
    prompt: `${STYLE}\nSubject: wide section background, live sessions and events: a dark auditorium with a glowing holographic presentation stage, floating calendar and clock holograms, cinematic depth. Extra dark, low contrast subject, background-friendly.`,
  },
];

async function generate(item, attempt = 1) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`;
  const body = {
    contents: [{ parts: [{ text: item.prompt }] }],
    generationConfig: {
      responseModalities: ["IMAGE"],
      imageConfig: { aspectRatio: item.aspect },
    },
  };
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": KEY },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const errText = (await res.text()).slice(0, 300);
    if (attempt < 3) {
      console.log(`  reintento ${attempt + 1} (${res.status})...`);
      await new Promise((r) => setTimeout(r, 4000 * attempt));
      return generate(item, attempt + 1);
    }
    throw new Error(`HTTP ${res.status}: ${errText}`);
  }
  const data = await res.json();
  const part = data?.candidates?.[0]?.content?.parts?.find((p) => p.inlineData);
  if (!part) throw new Error("Sin imagen en la respuesta");
  return Buffer.from(part.inlineData.data, "base64");
}

const outRoot = path.resolve("public");
let ok = 0, fail = 0;
for (const item of IMAGES) {
  const dest = path.join(outRoot, item.file);
  process.stdout.write(`Generando ${item.file} ... `);
  try {
    const buf = await generate(item);
    await mkdir(path.dirname(dest), { recursive: true });
    await writeFile(dest, buf);
    ok++;
    console.log(`OK (${Math.round(buf.length / 1024)} KB)`);
  } catch (e) {
    fail++;
    console.log(`ERROR: ${e.message}`);
  }
  await new Promise((r) => setTimeout(r, 1500));
}
console.log(`\nListo: ${ok} generadas, ${fail} fallidas.`);
