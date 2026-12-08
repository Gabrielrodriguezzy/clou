// This file configures the initialization of Sentry on the server side.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";

const dsn = process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN;
if (dsn) {
  Sentry.init({
    dsn,
    tracesSampleRate: 0.5,
    environment: process.env.VERCEL_ENV || process.env.NODE_ENV || "development",
  } as Sentry.NodeOptions);
}