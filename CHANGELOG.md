# Changelog

All notable changes to this project are documented here.

Format: [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)-inspired.  
Spanish mirror: [CHANGELOG.es.md](CHANGELOG.es.md)

## [1.0.1] - 2026-12-17

### Added

- Mandatory release workflow Cursor rule (`.cursor/rules/release-workflow.mdc`): bilingual docs, dated changelog, unit tests, build, and push on every change.
- Bilingual changelogs (`CHANGELOG.md` / `CHANGELOG.es.md`).

### Changed

- README links to changelogs and documents the release cadence for contributors.

## [1.0.0] - 2026-12-17

### Added

- Local PSK Kanban flow metrics panel (Vite + React + Express Jira Cloud proxy).
- Tabs: Playbook, Daily Radar (Work Item Age), Cycle Time scatter, Monte Carlo When?/How many?, Settings.
- Metrics: WIP, Cycle Time, Throughput, Work Item Age, SLE (p85); Monte Carlo bootstrap 10,000 iterations.
- Dark UI, ES/EN toggle, sample dataset without Jira.
- Domain package (`shared/`), security hardening on the proxy, Vitest suite.
- User guides with screenshots: [docs/GUIA-USUARIO.md](docs/GUIA-USUARIO.md), [docs/USER-GUIDE.md](docs/USER-GUIDE.md).
- MIT license and public GitHub release.
