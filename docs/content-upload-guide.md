# Subir clases y recursos

Desde `/admin/clases` puedes crear una clase con estos campos:

| Campo | Descripción |
|---|---|
| Título | Nombre de la clase |
| Descripción | De qué trata |
| Video / archivo | Sube video, PDF, imagen, plantilla, Excel; o pega enlace de Zoom/YouTube |
| Miniatura | Imagen de portada |
| Módulo | Curso al que pertenece |
| Ruta | Ruta relacionada (7 pasos) |
| Skill | Habilidad relacionada |
| Agente | Agente IA recomendado |
| Duración | Ej. `22:40` |
| Nivel | inicial / intermedio / avanzado |
| Tipo | gratis / premium |
| Estado | borrador / publicado / oculto |
| Orden | Posición dentro del curso |

## Dónde se guardan los archivos (producción)
- **Videos y PDFs:** Supabase Storage (o Google Cloud Storage). Guarda la URL en `lessons.video_url`.
- **Metadatos:** tabla `lessons` (ver `supabase/schema.sql`).

## Flujo recomendado
1. Sube el archivo al bucket de Storage.
2. Crea la clase en `/admin/clases` con la URL y sus metadatos.
3. Asígnala a una ruta y (opcional) a un agente.
4. Marca **premium** o **gratis** y **publica**.

> El control gratis/premium se respeta automáticamente por la política RLS `lessons: read by access`: las clases premium solo se sirven a usuarios con membresía activa.
