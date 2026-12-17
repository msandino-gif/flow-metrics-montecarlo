# Changelog

Cambios relevantes del proyecto, con fecha.

Formato inspirado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/).  
Versión en inglés: [CHANGELOG.md](CHANGELOG.md)

## [1.0.1] - 2026-12-17

### Añadido

- Regla Cursor de cadencia de release (`.cursor/rules/release-workflow.mdc`): docs bilingües, changelog con fecha, tests, build y push en cada cambio.
- Changelogs bilingües (`CHANGELOG.md` / `CHANGELOG.es.md`).

### Cambiado

- El README enlaza los changelogs y documenta la cadencia para contribuidores.

## [1.0.0] - 2026-12-17

### Añadido

- Panel local de métricas de flujo Kanban PSK (Vite + React + proxy Express a Jira Cloud).
- Pestañas: Playbook, Daily Radar (Work Item Age), Cycle Time, Monte Carlo ¿Cuándo?/¿Cuántos?, Ajustes.
- Métricas: WIP, Cycle Time, Throughput, Work Item Age, SLE (p85); Monte Carlo bootstrap 10.000 iteraciones.
- UI oscura, toggle ES/EN, datos de ejemplo sin Jira.
- Paquete de dominio (`shared/`), endurecimiento del proxy, suite Vitest.
- Guías de usuario con capturas: [docs/GUIA-USUARIO.md](docs/GUIA-USUARIO.md), [docs/USER-GUIDE.md](docs/USER-GUIDE.md).
- Licencia MIT y publicación en GitHub público.
