# Constructor IA — Plataforma

Ecosistema digital de inteligencia artificial para **Arquitectura, Ingeniería y Construcción (AEC)**.
Landing pública + campus privado + panel admin. Construido con **Next.js**, listo para **Supabase**, **Gemini API**, **GitHub** y **Google Cloud Run**.

> **Estado actual: Fase 1 — esqueleto visual completo con datos mock.**
> Todo funciona visualmente y los agentes responden en modo demo. Conectar Supabase y Gemini activa el backend real sin cambiar la estructura.

---

## 🚀 Arrancar en local

```bash
npm install
cp .env.example .env.local   # en Windows: copy .env.example .env.local
npm run dev
```

Abre http://localhost:3000

- **Landing pública:** `/`
- **Campus del alumno:** `/dashboard`
- **Panel admin:** `/admin`

> Con `USE_MOCK=true` (por defecto) la app funciona sin backend: datos de prueba y agentes en modo demo.

---

## 🧭 Mapa de la plataforma

**Público:** `/` · `/ai` · `/training` · `/roadmap` · `/agentes` · `/eventos` · `/comunidad` · `/recursos` · `/precios` · `/contacto` · `/login` · `/register`

**Campus (privado):** `/dashboard` · `/app/rutas` · `/app/ruta/7-pasos` · `/app/clases` · `/app/clases/[id]` · `/app/skills` · `/app/agentes` · `/app/agentes/[slug]` · `/app/recursos` · `/app/eventos` · `/app/replays` · `/app/comunidad` · `/app/perfil`

**Admin:** `/admin` · `/admin/cursos` · `/admin/clases` · `/admin/rutas` · `/admin/skills` · `/admin/agentes` · `/admin/recursos` · `/admin/eventos` · `/admin/usuarios` · `/admin/configuracion`

---

## 📁 Estructura

```
app/
  (public)/       landing y páginas comerciales
  (auth)/         login y registro
  (dashboard)/    campus del alumno (rutas /app/*)
  admin/          panel de control
  api/agents/     endpoint server-side de los agentes IA
components/        ui, layout, agents, admin
data/             datos mock (roadmap, agents, courses, catalog, user)
lib/              types, utils, supabase, gemini, access-provider, nav
supabase/         schema.sql (tablas + RLS)
docs/             guías de despliegue e integración
brand-ai-prompts/ prompts para generar imágenes de marca en ChatGPT
```

---

## 🔒 Seguridad (prioridad del proyecto)

Los usuarios inician sesión con el correo de su membresía. Principios aplicados:

1. **Las API keys secretas nunca llegan al navegador.** `GEMINI_API_KEY` y `SUPABASE_SERVICE_ROLE_KEY` solo se usan en el servidor (Route Handlers). El agente se llama vía `/api/agents/[slug]`, no directo a Gemini desde el cliente.
2. **Row Level Security (RLS) en Supabase.** Ver [`supabase/schema.sql`](supabase/schema.sql): cada usuario solo accede a su progreso, sus conversaciones y a las clases premium **solo si tiene membresía activa**.
3. **Validación de membresía desacoplada.** [`lib/access-provider.ts`](lib/access-provider.ts) valida el acceso contra **Skool** (activo/inactivo). Se puede cambiar a Hotmart/Stripe implementando la misma interfaz, sin tocar el resto.
4. **Cabeceras de seguridad** configuradas en `next.config.mjs` (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`).
5. **`.env*` en `.gitignore`.** Nunca se suben secretos al repo. En producción se leen desde **Secret Manager** de Google Cloud.

Ver [`docs/security.md`](docs/security.md).

---

## 🔌 Conectar servicios reales

| Servicio | Para qué | Guía |
|---|---|---|
| Supabase | Auth + base de datos + RLS | [docs/supabase-setup.md](docs/supabase-setup.md) |
| Gemini API | Motor de los agentes IA | [docs/gemini-agents.md](docs/gemini-agents.md) |
| Google Cloud | Hosting (Cloud Run) + dominio | [docs/deployment-google-cloud.md](docs/deployment-google-cloud.md) |
| GitHub | Versionado + CI/CD | `.github/workflows/deploy.yml` |

Guías de uso: [admin](docs/admin-guide.md) · [subir clases](docs/content-upload-guide.md).

---

## 📜 Scripts

```bash
npm run dev     # desarrollo
npm run build   # build de producción
npm run start   # servir build
npm run lint    # linter
```

---

## 🗺️ Roadmap del producto (fases)

- ✅ **Fase 1** — Esqueleto visual completo (público + campus + admin) con datos mock.
- ⬜ **Fase 2** — Conectar Supabase (auth, RLS, datos reales) + sincronización de membresías Skool.
- ⬜ **Fase 3** — Agentes con Gemini real + historial de conversaciones por usuario.
- ⬜ **Fase 4** — Panel admin operativo (subir clases/recursos, gestionar usuarios).
- ⬜ **Fase 5** — Deploy en Cloud Run + dominio propio + pasarela de pago.
