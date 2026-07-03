# Seguridad de Constructor IA

Los alumnos inician sesión con el correo de su membresía, así que la seguridad es prioritaria.

## Principios
1. **Secretos solo en el servidor.** `GEMINI_API_KEY`, `SUPABASE_SERVICE_ROLE_KEY` y `SKOOL_WEBHOOK_SECRET` nunca se exponen al navegador. Solo la `NEXT_PUBLIC_SUPABASE_ANON_KEY` es pública (y es segura por diseño, protegida por RLS).
2. **RLS en toda la base de datos.** Ver `supabase/schema.sql`. Cada usuario solo lee su progreso, sus conversaciones y el contenido premium **si su membresía está activa**.
3. **Acceso desacoplado.** `lib/access-provider.ts` valida contra Skool. Cambiar de proveedor (Hotmart/Stripe) no afecta al resto del código.
4. **Cabeceras de seguridad** en `next.config.mjs`.
5. **`.env*` fuera del repo.** En producción, secretos en **Secret Manager**.

## Checklist antes de producción
- [ ] Middleware que protege `/admin` (solo `role = 'admin'`) y `/app/*` (sesión válida).
- [ ] Validar sesión + membresía dentro de `app/api/agents/[slug]/route.ts`.
- [ ] Verificar la firma del webhook de Skool (`SKOOL_WEBHOOK_SECRET`).
- [ ] Rate limiting en los endpoints de IA.
- [ ] Content Security Policy (CSP) estricta.
- [ ] 2FA disponible para cuentas admin (Supabase Auth MFA).
- [ ] Rotación periódica de claves y del `service_role`.
- [ ] Backups automáticos de la base de datos.
