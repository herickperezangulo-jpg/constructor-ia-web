# Conectar un dominio propio

Ejemplos: `constructoria.com`, `app.constructoria.com`, `aec.constructoria.com`.

## Opción A — Mapeo en Cloud Run (rápido)
```bash
gcloud beta run domain-mappings create \
  --service constructor-ia --domain app.constructoria.com --region us-central1
```
Cloud Run te dará registros **DNS** (CNAME/A/AAAA). Añádelos en tu proveedor de dominio.
El certificado SSL se emite automáticamente (puede tardar minutos).

## Opción B — Load Balancer (producción a escala)
1. Reserva una IP global estática.
2. Crea un **Serverless NEG** apuntando al servicio de Cloud Run.
3. Configura HTTPS Load Balancer + certificado gestionado de Google.
4. Apunta el registro `A` de tu dominio a la IP del balanceador.

## DNS típico
| Tipo | Nombre | Valor |
|---|---|---|
| CNAME | `app` | `ghs.googlehosted.com.` (lo indica Cloud Run) |
| A / AAAA | `@` | IP del Load Balancer (opción B) |

## Recuerda
- Actualiza `NEXT_PUBLIC_APP_URL` al dominio final.
- Añade el dominio en Supabase → Auth → URL Configuration.
