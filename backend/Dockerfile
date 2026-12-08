# syntax=docker/dockerfile:1.7
# Clou Backend — Multi-stage Dockerfile
# Pinned images for reproducibility
FROM python:3.12-slim@sha256:1b9e63e4b0a7ee4c3d88f12540a6144661e10f47ae1a2f7ad0697e2876b69d42 AS builder

WORKDIR /build

# Build dependencies only
RUN apt-get update && apt-get install -y --no-install-recommends \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Install dependencies first (cache-friendly layer)
COPY requirements.txt .
RUN pip install --no-cache-dir --user -r requirements.txt

# ─── Runtime stage ────────────────────────────────────────────────────
FROM python:3.12-slim@sha256:1b9e63e4b0a7ee4c3d88f12540a6144661e10f47ae1a2f7ad0697e2876b69d42 AS runtime

# Create non-root user
RUN addgroup --system --gid 1001 app && \
    adduser --system --uid 1001 --ingroup app --no-create-home app

WORKDIR /app

# Copy only installed packages from builder (avoid build tooling)
COPY --from=builder /root/.local /root/.local
ENV PATH=/root/.local/bin:$PATH

# Copy application source (last — changes most often)
COPY --chown=app:app . .

# Security: drop root
USER app

EXPOSE 8000

# Health check for Render (marks instance as healthy)
HEALTHCHECK --interval=30s --timeout=10s --start-period=15s --retries=3 \
    CMD python3 -c "import urllib.request; urllib.request.urlopen('http://localhost:8000/health')"

# Start with production ASGI server
CMD uvicorn app.main:app --host 0.0.0.0 --port ${PORT:-8000} --workers 1 --limit-concurrency 64
