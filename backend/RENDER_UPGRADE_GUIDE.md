# Render Upgrade Guide — Clou Backend

## Problema
Render free tier dorme após **15 minutos de inatividade**. Cold start leva **5-30 segundos**, retornando 503 para o frontend.

## Opção A (Recomendada): Upgrade para Render Starter — US$ 7/mês

### Passo a passo

1. **Acessar** https://dashboard.render.com
2. **Selecionar** o Web Service `clou-backend`
3. Ir em **Settings** → **Instance Type**
4. Clicar **Change Plan** → selecionar **Starter** (US$ 7/mês)
5. Confirmar upgrade

### Benefícios do Starter
| Característica | Free | Starter |
|---------------|------|---------|
| Sleep after idle | 15 min | ❌ **Nunca dorme** |
| CPU | 0.1 vCPU | 0.5 vCPU |
| RAM | 512 MB | 1 GB |
| Cold start | 5-30s | 0s |
| Bandwidth/mês | 100 GB | 200 GB |
| Preço | Grátis | **US$ 7/mês** |

### Pós-upgrade
- O serviço reinicia automaticamente sem downtime visível
- Health endpoint `GET /api/health` já está preparado com diagnóstico
- A partir desse momento, nenhum keep-alive é necessário

---

## Opção B: Keep-Alive (gratuito, paliativo)

### B1. cron-job.org (recomendado para keep-alive)
Serviço gratuito que pinga sua URL a cada 5 minutos.

1. Acesse https://cron-job.org
2. Crie conta
3. Adicione cron job:
   - **URL:** `https://clou-backend.onrender.com/api/health`
   - **Intervalo:** Every 5 minutes
   - **Método:** GET
4. Ative

**Limitação:** Se o cron-job.org ficar fora, o backend dorme. Ainda há delay de ~5s no primeiro request após o ping.

### B2. WSL cron (seu computador)
Execute o script `keepalive.sh` via cron do WSL (exige WSL ligado 24h).

```bash
crontab -e
# Adicionar:
*/5 * * * * /caminho/para/keepalive.sh
```

---

## Opção C: Migrar para VPS (Hetzner / DigitalOcean)

### Prós
- Controle total da infraestrutura
- US$ 4-6/mês (Hetzner CX22) com mais recursos que Render Starter
- Sem limite de sleep

### Contras
- Setup manual: Docker, PostgreSQL, Redis, SSL, domínio
- Manutenção contínua (updates, backups, monitoramento)
- Mais complexo para escalar

### Setup rápido com Docker Compose
```bash
# No VPS com Docker instalado
git clone <repo>
cd clou
docker compose -f docker-compose.prod.yml up -d
```

---

## Recomendação Final

**1º** — Upgrade para **Render Starter** (US$ 7/mês)
- Solução definitiva, sem sleep, sem 503
- 0 manutenção adicional
- Cobre o custo do café ☕

**2º** — Enquanto não faz upgrade, configure **cron-job.org** como paliativo imediato

**3º** — Se o custo mensal for preocupação, migre para **Hetzner VPS** (US$ 4/mês) com Docker

---

## Rollback

Se o upgrade para Starter não resolver ou surgir problema:

1. Dashboard Render → Settings → Change Plan → Free
2. Reativar keep-alive via cron-job.org
3. Ou seguir para Opção C (VPS)
