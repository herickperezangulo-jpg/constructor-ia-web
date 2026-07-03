# Configurar Supabase

## 1. Crear el proyecto
1. Entra a [supabase.com](https://supabase.com) → **New project**.
2. Guarda la contraseña de la base de datos.
3. En **Project Settings → API** copia:
   - `Project URL` → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon public` → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` → `SUPABASE_SERVICE_ROLE_KEY` (⚠️ **secreto, solo servidor**)

## 2. Crear las tablas y la seguridad
En **SQL Editor**, pega y ejecuta [`../supabase/schema.sql`](../supabase/schema.sql).
Esto crea todas las tablas y activa **Row Level Security (RLS)**.

## 3. Configurar autenticación
- **Authentication → Providers → Email**: activa Email (y "magic link" si lo quieres).
- **Authentication → URL Configuration**: añade tu dominio y `http://localhost:3000`.

## 4. Instalar el SDK y activar los clientes
```bash
npm install @supabase/supabase-js @supabase/ssr
```
Descomenta el código en [`lib/supabase.ts`](../lib/supabase.ts).

## 5. Sincronizar membresías desde Skool
El acceso se valida contra la tabla `memberships`. Para llenarla desde Skool:
- **Opción A (recomendada):** un webhook (Skool → Zapier/Make → función que hace `upsert` en `memberships` con `status='active'` al unirse, `inactive` al salir).
- **Opción B:** un job periódico que consulta la membresía del grupo y actualiza la tabla.

Con eso, la política RLS `has_active_membership()` desbloquea automáticamente el contenido premium.

## 6. Apagar el modo mock
En `.env.local` pon `USE_MOCK=false`.
