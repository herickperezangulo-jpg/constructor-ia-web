# Desplegar en Google Cloud Run

## Requisitos
- Proyecto de Google Cloud con facturación activa.
- `gcloud` CLI instalado y autenticado (`gcloud auth login`).
- APIs habilitadas: Cloud Run, Cloud Build, Artifact Registry, Secret Manager.

```bash
gcloud services enable run.googleapis.com cloudbuild.googleapis.com \
  artifactregistry.googleapis.com secretmanager.googleapis.com
```

## 1. Crear el repositorio de imágenes
```bash
gcloud artifacts repositories create constructor-ia \
  --repository-format=docker --location=us-central1
```

## 2. Guardar los secretos en Secret Manager
```bash
printf "TU_GEMINI_KEY"        | gcloud secrets create GEMINI_API_KEY --data-file=-
printf "TU_SERVICE_ROLE_KEY"  | gcloud secrets create SUPABASE_SERVICE_ROLE_KEY --data-file=-
printf "TU_SUPABASE_URL"      | gcloud secrets create SUPABASE_URL --data-file=-
printf "TU_SUPABASE_ANON_KEY" | gcloud secrets create SUPABASE_ANON_KEY --data-file=-
```

## 3. Build + deploy manual (primera vez)
```bash
gcloud builds submit --tag us-central1-docker.pkg.dev/PROJECT_ID/constructor-ia/app:latest

gcloud run deploy constructor-ia \
  --image us-central1-docker.pkg.dev/PROJECT_ID/constructor-ia/app:latest \
  --region us-central1 --platform managed --allow-unauthenticated --port 3000 \
  --set-env-vars "USE_MOCK=false,NEXT_PUBLIC_APP_URL=https://tudominio.com" \
  --set-secrets "GEMINI_API_KEY=GEMINI_API_KEY:latest,SUPABASE_SERVICE_ROLE_KEY=SUPABASE_SERVICE_ROLE_KEY:latest,NEXT_PUBLIC_SUPABASE_URL=SUPABASE_URL:latest,NEXT_PUBLIC_SUPABASE_ANON_KEY=SUPABASE_ANON_KEY:latest"
```

## 4. Deploy automático (CI/CD)
El workflow [`.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) despliega en cada push a `main`.
Configura estos **secrets** en GitHub (Settings → Secrets → Actions):
`GCP_PROJECT_ID`, `GCP_WIF_PROVIDER`, `GCP_SERVICE_ACCOUNT`, `APP_URL`.

> Recomendado: **Workload Identity Federation** (sin claves JSON). Alternativa: `GCP_SA_KEY` con `google-github-actions/auth`.

## Dominio propio
Ver [google-cloud-domain.md](google-cloud-domain.md).
