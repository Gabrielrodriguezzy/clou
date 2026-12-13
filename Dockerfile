# ===== BUILD STAGE =====
FROM python:3.12-slim AS builder

WORKDIR /build

RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    && rm -rf /var/lib/apt/lists/*

COPY backend/requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# ===== RUNTIME STAGE =====
FROM python:3.12-slim AS runner

# Segurança: não rodar como root
RUN addgroup --system --gid 1001 app && \
    adduser --system --uid 1001 app && \
    mkdir -p /home/app/.local

WORKDIR /app

# Copiar pacotes Python instalados do builder
COPY --from=builder --chown=app:app /root/.local /home/app/.local

# Código da aplicação
COPY --chown=app:app backend/app/ app/
COPY --chown=app:app backend/requirements.txt .

# PATH + PYTHONPATH para encontrar pacotes instalados com --user
ENV PATH=/home/app/.local/bin:$PATH \
    PYTHONPATH=/home/app/.local/lib/python3.12/site-packages:/app \
    PYTHONUNBUFFERED=1

USER app

EXPOSE 8000

CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --proxy-headers --forwarded-allow-ips='*'