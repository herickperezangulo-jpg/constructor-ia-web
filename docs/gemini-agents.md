# Agentes IA con Gemini

Los 10 agentes viven en [`data/agents.ts`](../data/agents.ts). Cada uno tiene un `systemPrompt` que define su especialidad.

## Cómo funciona (arquitectura segura)
```
Cliente (chat)  →  POST /api/agents/[slug]  →  lib/gemini.ts  →  Gemini API
   (navegador)        (servidor Next.js)         (server)         (Google)
```
La **API key nunca sale del servidor**. El navegador solo habla con `/api/agents/[slug]`.

## Activar Gemini real
1. Consigue una API key en [Google AI Studio](https://aistudio.google.com/app/apikey).
2. En `.env.local`:
   ```
   GEMINI_API_KEY=tu_api_key
   GEMINI_MODEL=gemini-2.0-flash
   USE_MOCK=false
   ```
3. Listo: [`lib/gemini.ts`](../lib/gemini.ts) hará la llamada real. Si no hay key o `USE_MOCK=true`, responde en modo demo.

## Personalizar un agente
Edita su `systemPrompt` en `data/agents.ts`. Se combina con el contexto global de Constructor IA definido en `lib/gemini.ts` (`CONTEXT`).

## Guardar conversaciones
Las tablas `agent_conversations` y `agent_messages` (ver `supabase/schema.sql`) ya están listas, con RLS para que cada usuario vea solo las suyas. Conéctalas en el Route Handler cuando actives Supabase.

## Buenas prácticas
- Valida sesión + membresía activa dentro de `route.ts` antes de responder (hay un `TODO` marcado).
- Limita el historial enviado (ya se recorta a los últimos 8 mensajes).
- Considera *rate limiting* por usuario para controlar costos.
