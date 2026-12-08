#!/usr/bin/env bash
# ──────────────────────────────────────────────────────────────────────────────
# keepalive.sh — Keep Render backend awake by pinging health endpoint
# Use: cron-job.org, WSL cron, or any UNIX cron
# ──────────────────────────────────────────────────────────────────────────────

HEALTH_URL="${1:-https://clou-backend.onrender.com/api/health}"
LOG_FILE="${2:-/tmp/clou-keepalive.log}"
TIMEOUT=15

log() {
    echo "[$(date '+%Y-%m-%d %H:%M:%S')] $*" >> "$LOG_FILE"
}

log "Pinging ${HEALTH_URL} ..."

HTTP_CODE=$(curl -s -o /dev/null -w "%{http_code}" --max-time "$TIMEOUT" "$HEALTH_URL" 2>/dev/null)
CURL_EXIT=$?

if [ "$CURL_EXIT" -ne 0 ]; then
    log "ERROR: curl exit code ${CURL_EXIT} (network/DNS failure?)"
elif [ "$HTTP_CODE" = "200" ]; then
    log "OK — HTTP ${HTTP_CODE}"
else
    log "WARN — HTTP ${HTTP_CODE} (expected 200)"
fi
