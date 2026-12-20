const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https://clou-backend.onrender.com https://cloustore.online https://www.googletagmanager.com https://www.google-analytics.com https://o4508629049999360.ingest.us.sentry.io",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ─── Performance ────────────────────────────────────────────────
  swcMinify: true,
  poweredByHeader: false,
  reactStrictMode: true,
  compress: true,
  generateEtags: true,

  // ─── Standalone output (Docker multi-stage) ─────────────────────
  output: "standalone",

  // ─── Proxy de API ──────────────────────────────────────────────
    async rewrites() {
      return [
        {
          source: "/api/:path*",
          destination: "https://clou-backend.onrender.com/api/:path*",
        },
      ];
    },

    // ─── SEO Redirects (URLs amigáveis → páginas de serviço) ─────
    async redirects() {
      return [
        { source: "/comprar-seguidores-instagram", destination: "/servico/seguidores-brasileiros-", permanent: true },
        { source: "/comprar-curtidas-instagram", destination: "/servico/curtidas-brasileiras-", permanent: true },
        { source: "/comprar-seguidores-tiktok", destination: "/servico/tiktok-seguidores--rapido", permanent: true },
        { source: "/comprar-visualizacoes-reels", destination: "/servico/visualizaes-em-reels-", permanent: true },
        { source: "/comprar-visualizacoes-instagram", destination: "/servico/visualizaes-em-vdeo-", permanent: true },
        { source: "/comprar-comentarios-instagram", destination: "/servico/comentrios-personalizados-", permanent: true },
        { source: "/comprar-curtidas-tiktok", destination: "/servico/tiktok-curtidas--rapido", permanent: true },
        { source: "/comprar-seguidores-brasileiros", destination: "/servico/seguidores-brasileiros-", permanent: true },
      ];
    },

  // ─── Imagens ────────────────────────────────────────────────────
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 1080, 1200],
  },

  // ─── Polyfills mínimos ──────────────────────────────────────────
  // Next.js já inclui polyfills mínimos; não adicionar mais

  // ─── Caching e Headers ──────────────────────────────────────────
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Access-Control-Allow-Origin", value: "https://cloustore.online" },
          { key: "Access-Control-Allow-Methods", value: "GET, POST, PUT, PATCH, DELETE, OPTIONS" },
          { key: "Access-Control-Allow-Headers", value: "Authorization, Content-Type" },
        ],
      },
      // Cache agressivo para assets estáticos com hash
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
      // Cache médio para imagens
      {
        source: "/:path*.png",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/:path*.jpg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      {
        source: "/:path*.svg",
        headers: [
          { key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" },
        ],
      },
      // ── Páginas HTML (Client Components / SSR) ────────────────
            // Antes: s-maxage=60 causava Age=4.5h stale no CDN.
            // Agora: s-maxage=0 → Vercel Edge nunca serve stale.
            // O conteúdo real é carregado via client-side (useEffect/fetch).
            // Server Components com fetch({ next: { revalidate }}) fazem
            // ISR independentemente deste header.
            {
              source: "/((?!api|_next/static).*)",
              headers: [
                { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
              ],
            },

            // ── Healthcheck — nunca cacheado ──────────────────────────
            {
              source: "/api/health",
              headers: [
                { key: "Cache-Control", value: "no-cache, no-store, must-revalidate" },
              ],
            },
          ];
  },
};

module.exports = nextConfig;