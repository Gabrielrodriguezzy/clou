// This file registers Sentry instrumentation hooks (server-side error tracking).
// It is loaded by Next.js automatically when present in the project root.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/manual-setup/

export async function register() {
  const { init } = await import("@sentry/nextjs");

  const dsn = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (dsn) {
    init({
      dsn,
      tracesSampleRate: 0.5,
      environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any);
  }
}