# ===== BUILD STAGE =====
FROM node:20-alpine AS builder

WORKDIR /app

# Cache de dependências
COPY package.json package-lock.json* ./
RUN npm ci

# Código fonte
COPY tsconfig.json next.config.js next-env.d.ts postcss.config.js tailwind.config.js ./
COPY src/ src/
COPY public/ public/
COPY instrumentation.ts sentry*.config.ts ./

# Build
RUN npm run build

# ===== RUNTIME STAGE =====
FROM node:20-alpine AS runner

# Segurança: não rodar como root
RUN addgroup --system --gid 1001 app && \
    adduser --system --uid 1001 app

WORKDIR /app

# Apenas o necessário para runtime
COPY --from=builder --chown=app:app /app/public ./public
COPY --from=builder --chown=app:app /app/.next/standalone ./
COPY --from=builder --chown=app:app /app/.next/static ./.next/static

# Se usar node_modules completos (non-standalone), copiar também
# COPY --from=builder --chown=app:app /app/node_modules ./node_modules

USER app

EXPOSE 3000

ENV NODE_ENV=production \
    PORT=3000 \
    HOSTNAME=0.0.0.0

# next start (modo standalone)
CMD ["node", "server.js"]