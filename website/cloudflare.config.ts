import { defineConfig, bindings } from "@cloudflare/config";

export default defineConfig({
  worker: {
    name: "shopshield",
    entrypoint: "./worker/index.ts",
    compatibilityDate: "2026-12-19",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      notFoundHandling: "single-page-application",
      runWorkerFirst: [
        "/api/*",
        "/googlea85382d71e7322b6.html",
        "/privacy/googlea85382d71e7322b6.html",
      ],
    },
    env: {
      DB: bindings.d1({
        id: "f4e24e67-3b95-4128-a749-c072308de716",
        name: "shopshield-db",
      }),
    },
    observability: {
      enabled: true,
      headSamplingRate: 1,
      logs: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
        invocationLogs: true,
      },
      traces: {
        enabled: true,
        headSamplingRate: 1,
        persist: true,
      },
    },
  },
});
