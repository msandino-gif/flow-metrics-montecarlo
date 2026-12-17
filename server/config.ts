export const serverConfig = {
  port: Number(process.env.PORT ?? 3001),
  /** Only allow local Vite/dev origins by default. */
  corsOrigins: (
    process.env.CORS_ORIGINS ??
    'http://localhost:5173,http://127.0.0.1:5173'
  )
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  jsonLimit: '1mb' as const,
  rateLimit: {
    windowMs: 60_000,
    max: 60,
  },
  jira: {
    fieldCacheTtlMs: 10 * 60_000,
    requestTimeoutMs: 60_000,
    maxSearchPages: 40,
    pageSize: 50,
  },
} as const;
