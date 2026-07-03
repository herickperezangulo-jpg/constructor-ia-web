import fs from "node:fs";
import path from "node:path";

/**
 * Devuelve la ruta pública solo si el archivo existe en /public.
 * Cadena de reserva: .png (foto IA) → .svg (arte vectorial de marca) → nada
 * (la UI cae al degradado). Cuando se generen los PNG con Gemini,
 * reemplazan automáticamente a los SVG sin tocar código.
 * Solo para componentes de servidor.
 */
export function publicAsset(p?: string): string | undefined {
  if (!p) return undefined;
  try {
    const abs = path.join(process.cwd(), "public", p);
    if (fs.existsSync(abs)) return p;
    const svg = p.replace(/\.(png|jpg|jpeg|webp)$/i, ".svg");
    if (svg !== p && fs.existsSync(path.join(process.cwd(), "public", svg))) return svg;
    return undefined;
  } catch {
    return undefined;
  }
}
