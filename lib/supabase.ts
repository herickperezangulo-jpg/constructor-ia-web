// ============================================================
// Clientes de Supabase. En fase mock no se usan, pero dejan la
// integración lista. Instala el paquete cuando conectes Supabase:
//   npm install @supabase/supabase-js @supabase/ssr
// ============================================================

// import { createBrowserClient, createServerClient } from "@supabase/ssr";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(url && anonKey);

/**
 * Cliente para el navegador (usa la anon key — segura de exponer).
 * Descomenta cuando instales @supabase/ssr.
 */
export function getBrowserClient() {
  if (!supabaseConfigured) {
    throw new Error("Supabase no configurado. Añade las variables en .env.local");
  }
  // return createBrowserClient(url!, anonKey!);
  return null;
}

/**
 * Cliente de servidor. NUNCA usar la service role key en el navegador.
 * Solo en Route Handlers / Server Actions / server components.
 */
export function getServerClient() {
  // return createServerClient(url!, anonKey!, { cookies: {...} });
  return null;
}
