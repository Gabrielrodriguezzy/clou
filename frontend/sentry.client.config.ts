// This file configures the initialization of Sentry on the client side.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0.2,
    replaysSessionSampleRate: 0.1,
    replaysOnErrorSampleRate: 1.0,
    environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
    ignoreErrors: [
      /top\._obs/,
      /ResizeObserver loop/,
      /NetworkError/,
    ],
  } as Sentry.BrowserOptions);
}