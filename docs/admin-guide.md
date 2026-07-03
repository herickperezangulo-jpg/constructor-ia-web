# Guía del administrador (Herick)

Como **controlador principal** entras en `/admin`. Para ver el panel en modo demo, en
[`data/user.ts`](../data/user.ts) cambia `role: "student"` por `role: "admin"`.
En producción, el rol `admin` se asigna en la tabla `profiles` de Supabase.

## Qué puedes hacer
- **Dashboard** (`/admin`): métricas de alumnos, leads, clases vistas, estado de agentes.
- **Cursos** (`/admin/cursos`): crear y organizar cursos.
- **Clases** (`/admin/clases`): subir clases (video, PDF, plantillas), asignarlas a módulo/ruta/skill/agente, marcar gratis/premium y publicar. Ver [content-upload-guide.md](content-upload-guide.md).
- **Rutas** (`/admin/rutas`): ordenar los 7 pasos, sus clases y agentes.
- **Skills / Agentes / Recursos / Eventos**: gestión de cada catálogo.
- **Usuarios** (`/admin/usuarios`): ver roles y estado de membresía (sincronizado con Skool), activar/desactivar, cambiar rol.
- **Configuración** (`/admin/configuracion`): integraciones (Supabase, Gemini, Skool, GitHub, Cloud) y textos de la landing.

## Seguridad del panel
El acceso a `/admin` debe protegerse con middleware que valide `role = 'admin'` (hay un `TODO` en `app/admin/layout.tsx`). Las políticas RLS de Supabase ya restringen la escritura de contenido a admins.
