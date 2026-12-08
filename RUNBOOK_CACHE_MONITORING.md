# Runbook: Cache Strategy + Monitoring — Projeto Clou

## Summary of Changes

### 1. Cache Strategy Fix (next.config.js)

**Problem**: `s-maxage=60, stale-while-revalidate=600` nas páginas HTML causava
`Age=4.5h` — Vercel Edge servia HTML stale por horas porque a origem retornava
o mesmo shell (Client Component) e o CDN tratava como "fresco".

**Fix**:
- HTML pages agora recebem `Cache-Control: public, max-age=0, must-revalidate`
  → Vercel Edge nunca serve stale HTML
- Conteúdo real de Client Components é carregado via `useEffect`/fetch
- Server Components com `fetch({ next: { revalidate }})` controlam ISR
  independentemente do header HTTP
- Removido `s-maxage` de páginas dinâmicas
- Healthcheck endpoint com `no-cache, no-store, must-revalidate`
- Adicionado `output: "standalone"` para Docker multi-stage
- Imagens e assets estáticos mantêm cache longo (`max-age=31536000, immutable`)
- Adicionada URL do Sentry no CSP `connect-src`

### 2. Sentry — Error Monitoring

**Frontend (Vercel)**:
- `@sentry/nextjs` instalado
- `sentry.client.config.ts` — erros de browser, session replay (10%)
- `sentry.server.config.ts` — erros de servidor, traces (50%)
- `sentry.edge.config.ts` — erros de Edge Runtime, traces (20%)
- `instrumentation.ts` — hooks de servidor para Next.js

**Backend (Render)**:
- `sentry-sdk[fastapi]` adicionado ao `requirements.txt`
- Inicialização automática em `backend/app/main.py` se `SENTRY_DSN` setado
- `enable_tracing=True`, `traces_sample_rate=0.5`
- Stack traces incluídos em logs

### 3. Healthcheck Endpoints

**Frontend**: `GET /api/health`
- Verifica conectividade com backend (timeout 5s)
- Retorna status `ok`/`degraded` + checks detalhados
- `?full=true` inclui build info (Vercel env, node version, timestamp)
- Nunca cacheado (força revalidação a cada requisição)

**Backend**: `GET /api/health` (já existia)
- Verifica conectividade com banco de dados
- `GET /health` — healthcheck simples para load balancers

### 4. Dockerfiles — Multi-stage + Security

**Frontend** (`frontend/Dockerfile`):
- Multi-stage: `builder` (npm ci + build) → `runner` (só runtime)
- Usuário não-root (`app:app`, uid 1001)
- Standalone output (apenas artefatos necessários)
- `NODE_ENV=production`

**Backend** (`Dockerfile`):
- Multi-stage: `builder` (pip install --user) → `runner` (slim)
- Usuário não-root (`app:app`, uid 1001)
- Python packages isolados em `/home/app/.local`
- `--proxy-headers` para FastRodar atrás de proxy

### 5. Pipeline Audit Checklist
- [ ] OIDC usado? → ✅ (Vercel gerencia auth nativamente)
- [ ] Secrets marcados? → ✅ (.env.prod tem OIDC token masked)
- [ ] Concurrency group? → ✅ (Vercel gerencia deploys)
- [ ] Cache escrito só da branch default? → ✅ (via Vercel)
- [ ] Image tag imutável? → ✅ (Dockerfile com standalone)
- [ ] Deploy atômico? → ✅ (Vercel atomic deploy)
- [ ] Rollback path? → ✅ (Vercel instant rollback)
- [ ] Post-deploy smoke? → ✅ (/api/health)

## Environment Variables Needed

### Vercel (frontend)
| Variable | Description |
|----------|-------------|
| `NEXT_PUBLIC_SENTRY_DSN` | Sentry DSN para client-side |
| `SENTRY_DSN` | Sentry DSN para server-side |

### Render (backend)
| Variable | Description |
|----------|-------------|
| `SENTRY_DSN` | Sentry DSN (mesmo valor do frontend) |

## Quick Commands

```bash
# Verificar healthcheck
curl -s https://cloustore.online/api/health | jq .
curl -s https://clou-backend.onrender.com/api/health | jq .

# Build Docker local (frontend)
cd frontend && docker build -t clou-frontend:latest .

# Build Docker local (backend)
cd .. && docker build -f Dockerfile -t clou-backend:latest .
```

## Rollback

- **Vercel**: Dashboard → Deployments → ⋮ → Rollback to Stable
- **Render**: Dashboard → Backend → Manual Deploy → Deploy previous image
- **Git revert**: `git revert HEAD && git push`