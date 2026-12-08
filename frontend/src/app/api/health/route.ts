import { NextResponse } from "next/server";

/**
 * Healthcheck endpoint para o frontend.
 * Verifica conectividade com o backend e retorna diagnóstico.
 *
 * GET /api/health
 * GET /api/health?full=true  — diagnóstico completo
 */
export const dynamic = "force-dynamic"; // nunca cachear healthcheck

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const full = searchParams.get("full") === "true";

  const backendUrl =
    process.env.API_INTERNAL_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    "http://localhost:8000/api";

  const checks: Record<string, string> = {};

  // Check 1: Backend reachable?
  let backendOk = false;
  try {
    const start = Date.now();
    const res = await fetch(`${backendUrl.replace(/\/+$/, "")}/health`, {
      signal: AbortSignal.timeout(5000),
    });
    const elapsed = Date.now() - start;
    if (res.ok) {
      const data = await res.json();
      backendOk = data.status === "ok";
      checks.backend = `healthy (${elapsed}ms)`;
      if (full) checks.backend_detail = JSON.stringify(data);
    } else {
      checks.backend = `unhealthy (HTTP ${res.status}, ${elapsed}ms)`;
    }
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "unknown error";
    checks.backend = `unreachable (${msg})`;
  }

  // Check 2: Build info
  const buildInfo = {
    vercelEnv: process.env.VERCEL_ENV || "local",
    nodeVersion: process.version,
    timestamp: new Date().toISOString(),
  };

  const status = backendOk ? "ok" : "degraded";

  return NextResponse.json(
    {
      status,
      app: "clou-frontend",
      version: "0.1.0",
      environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
      checks,
      ...(full ? { build: buildInfo } : {}),
    },
    {
      headers: {
        "Cache-Control": "no-cache, no-store, must-revalidate",
      },
    }
  );
}