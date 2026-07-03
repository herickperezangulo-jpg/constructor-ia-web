// ============================================================
// Capa de proveedor de acceso / membresía.
// Hoy validamos contra SKOOL (activo/inactivo). Mañana se puede
// cambiar a Hotmart / Stripe sin tocar el resto de la app: solo
// implementar la misma interfaz.
// ============================================================

export type AccessResult = {
  active: boolean;
  plan: "free" | "monthly" | "lifetime" | "premium";
  source: "skool" | "hotmart" | "stripe" | "mock";
};

export interface AccessProvider {
  /** Verifica si el correo tiene membresía activa. */
  checkAccess(email: string): Promise<AccessResult>;
}

/** Proveedor mock para la fase de esqueleto visual. */
class MockAccessProvider implements AccessProvider {
  async checkAccess(email: string): Promise<AccessResult> {
    return { active: Boolean(email), plan: "premium", source: "mock" };
  }
}

/**
 * Proveedor Skool (esqueleto). Skool no ofrece OAuth público de compradores,
 * así que en producción esto se resuelve con:
 *  - un webhook de Skool (o Zapier) que sincroniza miembros activos a Supabase, o
 *  - un job que consulta la membresía del grupo.
 * Aquí queda la firma lista para conectar.
 */
class SkoolAccessProvider implements AccessProvider {
  async checkAccess(email: string): Promise<AccessResult> {
    // TODO: consultar tabla `memberships` en Supabase, sincronizada desde Skool.
    // const { data } = await supabase.from("memberships").select("status,plan").eq("email", email).single();
    return { active: Boolean(email), plan: "premium", source: "skool" };
  }
}

export function getAccessProvider(): AccessProvider {
  if (process.env.USE_MOCK === "true") return new MockAccessProvider();
  switch (process.env.ACCESS_PROVIDER) {
    case "skool":
      return new SkoolAccessProvider();
    default:
      return new MockAccessProvider();
  }
}
