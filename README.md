# Flow Metrics · Monte Carlo (PSK)

Panel local de métricas de flujo Kanban con simulación Monte Carlo, alineado a PSK (Scrum.org).

**User guides (screenshots + examples):**
- Español: [docs/GUIA-USUARIO.md](docs/GUIA-USUARIO.md)
- English: [docs/USER-GUIDE.md](docs/USER-GUIDE.md)

**Changelog:**
- English: [CHANGELOG.md](CHANGELOG.md)
- Español: [CHANGELOG.es.md](CHANGELOG.es.md)

Every product change should update docs (ES+EN when user-facing), add a dated changelog entry, run `npm test` + `npm run build`, commit, and push (see `.cursor/rules/release-workflow.mdc`).

## Arranque

```bash
npm install
npm run dev
```

- UI: http://localhost:5173  
- Proxy Jira: http://localhost:3001  

```bash
npm test        # dominio + seguridad
npm run typecheck
```

## Arquitectura

```
shared/     Dominio puro (métricas, fechas, Monte Carlo, workflow, validación)
server/     Proxy Express a Jira Cloud (CORS local, rate limit, timeouts, cache)
src/        UI React (dark mode, i18n ES/EN)
tests/      Vitest sobre shared/
```

El dominio vive en `shared/` para ser **testeable** sin Jira ni React. El servidor solo autentica, valida y traduce changelog → `FlowIssue`.

## Seguridad (proxy local)

- Solo HTTPS hacia Jira; URL normalizada a host
- CORS limitado a localhost Vite
- Rate limit en `/api`
- Timeouts en llamadas Jira
- Errores sanitizados (sin Basic/token)
- Credenciales solo en `localStorage` del navegador (nunca en disco del server)

## Métricas PSK

| Métrica | Regla |
|---|---|
| Cycle Time | `fecha_fin − fecha_inicio + 1` |
| Work Item Age | Solo columnas activas sin fin: `hoy − inicio + 1` |
| Inicio | IN PROGRESS (fallback Code Review / Integration / In Review) |
| Fin | Done / Closed / Release Pending |
| Pronósticos | Percentiles 50/70/85/95 — sin medias ni Story Points |
| Monte Carlo | Bootstrap con reemplazo, 10.000 iteraciones |

Reglas del agente: `.cursor/rules/psk-rules.mdc`.
