# ──────────────────────────────────────────────────────────────────────────────
# Configuração: cron-job.org (ou qualquer cron grátis)
# ──────────────────────────────────────────────────────────────────────────────
#
# 1. Acesse https://cron-job.org
# 2. Crie conta gratuita
# 3. Crie um cron job com:
#
#    Nome:           Clou Keep-Alive
#    URL:            https://clou-backend.onrender.com/api/health
#    Intervalo:      Every 5 minutes
#    Método:         GET
#    Timeout:        30s
#
# 4. Ative e salve
#
# ──────────────────────────────────────────────────────────────────────────────
# Alternativa: WSL cron (se o WSL ficar ligado 24h)
# ──────────────────────────────────────────────────────────────────────────────
#
# 1. Editar crontab:
#    crontab -e
#
# 2. Adicionar linha:
#    */5 * * * * /home/<user>/clou/backend/keepalive.sh
#
# 3. Verificar:
#    crontab -l
#    tail -f /tmp/clou-keepalive.log
