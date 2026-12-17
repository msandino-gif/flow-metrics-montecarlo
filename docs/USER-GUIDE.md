# User guide — Flow Metrics · Monte Carlo

Practical documentation for teams and Scrum Masters: **what it is for**, **how to get started**, and **how to use it with examples** (PSK / Scrum.org).

Screenshots were taken with the built-in sample dataset (**Load sample data**). The UI supports **ES/EN** (toggle top-right); screenshots may show the Spanish labels—switch to EN in the app for English UI copy.

[Spanish version / Versión en español](GUIA-USUARIO.md)

---

## 1. What is it for?

A **local** Kanban flow-metrics panel aligned with PSK:

| Team question | Where it is answered |
|---|---|
| What work is aging today? | **Daily Radar** (Work Item Age) |
| How long do we really take to finish? | **Cycle Time** + SLE (p85) |
| At what rate do items leave the system? | **Throughput** KPI + 8-week series |
| When will we finish N PBIs? | **Monte Carlo · When?** |
| How many PBIs fit before a date? | **Monte Carlo · How many?** |
| Is there a problem, and what should we do? | **Playbook** (signals + cadence) |

**Not for:** comparing people, or dating work with averages / Story Points.

**For:** flow conversations, WIP limits, a realistic SLE, and commitments with percentiles (typically 85%).

---

## 2. Getting started (5 minutes)

### 2.1 Start the app

```bash
cd Montecarlo
npm install
npm run dev
```

- UI: http://localhost:5173  
- Jira proxy: http://localhost:3001  

### 2.2 Option A — Explore without Jira (best first time)

1. Open **Settings**.
2. Click **Load sample data**.
3. Walk through **Playbook → Daily Radar → Cycle Time → MC**.

![Settings and sample-data button](images/01-ajustes.png)

### 2.3 Option B — Connect Jira Cloud (real team)

1. In **Settings**, enter:
   - **URL** (`https://your-org.atlassian.net`)
   - **Email**
   - **API token** ([Atlassian API tokens](https://id.atlassian.com/manage-profile/security/api-tokens))
   - **AssignedTeam** (exact name, e.g. `rhel-edge`)
2. **Test connection** → **Sync items**.
3. Wait for the progress overlay (can take a while with large changelogs).

Credentials stay in browser `localStorage` only. The local proxy calls Jira; the token is not sent from the browser straight to Atlassian.

---

## 3. Tool map

Header KPIs (always visible):

- **WIP** — items in active columns with Age (Radar)
- **Throughput 1w** — finished in the last completed week
- **SLE (p85)** — 85th percentile of historical Cycle Time

Tabs:

1. **Playbook** — signals and improvement guide  
2. **Daily Radar** — age of in-flow work  
3. **Cycle Time** — history and percentiles  
4. **MC · When?** — likely date for N PBIs  
5. **MC · How many?** — likely scope by a date  
6. **Settings** — Jira / demo  

**ES/EN** toggle is at the top right.

---

## 4. Playbook — how to improve and spot problems

![Playbook with live signals](images/02-playbook.png)

### What to look at

- **Alert / Watch / OK** computed from your synced data.
- Cadence: daily (Radar), weekly (Cycle Time), planning (Monte Carlo).
- Anti-patterns: do not compare people, do not commit at 50%, do not “raise the SLE” just to show fewer reds.

### Example (demo dataset from the screenshots)

- Alert: **3 items > 75% of SLE** (warning ≈ 7.5 d with SLE = 10 d).
- Watch: **uneven throughput** (several weeks at 0).

**Daily action:** open Radar, talk only about reds: blocker, handoff, scope?

---

## 5. Daily Radar — aging work

![Daily Radar Work Item Age](images/03-daily-radar.png)

### What you are looking at

- Each dot = Story / Bug / Vulnerability / Task / Sub-task in **In Progress, Code Review, Integration, or In Review**.
- **Age** = today − start_date + 1 (calendar days).
- Blue line = **SLE (p85)**.
- Amber line = **75% of SLE** (early warning).
- **Red** = Age > 75% SLE → intervene today.
- Click the **key** (tooltip or table) → opens the issue in Jira.

### What does not appear

- Backlog / To Do (even if they once started): not “today’s flow”.
- Epics and other containers.

### Reading example

With SLE = 10 d:

| Age | Color | Meaning |
|---|---|---|
| 4 d | Blue | Within threshold |
| 9 d | Red | Past the warning (7.5 d) |
| 18 d | Red | Well past SLE → flow priority |

**Daily rule:** “What stops this red item from finishing?” — not individual status theater.

---

## 6. Cycle Time — real predictability

![Cycle Time scatterplot](images/04-cycle-time.png)

### What you are looking at

- Dots = **finished** items (start and end dates).
- Cycle Time = end − start + 1.
- Lines **p50 / p85 / p95** (no averages).

### Example (demo)

- p50 ≈ 8 d, p85 / SLE ≈ 10 d, p95 ≈ 13 d.
- If p95 ≫ p50 → fat tail: outliers, dependencies, oversized items.

**Weekly use:** is p85 rising week over week? If yes, the system is less predictable → policies (WIP, size, waits in review/integration).

---

## 7. Monte Carlo · When?

![Monte Carlo When simulator](images/05-mc-cuando.png)

### Question

> We have **N** PBIs left. When is a reasonable finish date?

### How

1. Enter remaining PBIs and start date.
2. **Run 10,000 simulations** (bootstrap from the last **8 weeks** of throughput).
3. Read dates at **50 / 70 / 85 / 95%**. Higher confidence = later date.

### Example (demo, 10 PBIs from 2026-12-17)

| Confidence | Date (approx. in screenshot) | Use |
|---|---|---|
| 50% | ~2027-02-25 | Optimistic / “best likely case” — **not** a hard commitment |
| 70% | ~2027-03-11 | Intermediate |
| **85%** | ~2027-03-25 | **Recommended commitment** with stakeholders |
| 95% | ~2027-04-08 | Very conservative / buffer |

If the business date is earlier than the 85% date, **cut scope** — do not squeeze the flow.

---

## 8. Monte Carlo · How many?

![Monte Carlo How many simulator](images/06-mc-cuantos.png)

### Question

> By date **D**, how many PBIs is it reasonable to commit to?

### Example (demo, ~8-week target)

| Confidence | PBIs (approx.) | Reading |
|---|---|---|
| 50% | 8 | Half of sims completed at least 8 |
| 70% | 6 | Safer |
| **85%** | 5 | Typical commitment |
| 95% | 4 | Very conservative |

Each level = “you will complete **at least** this many PBIs at that confidence”.

---

## 9. Recommended team workflow

```mermaid
flowchart TD
  sync[Sync Jira or Demo] --> playbook[Playbook: signals]
  playbook --> daily[Daily: Radar reds]
  daily --> week[Weekly: Cycle Time + throughput]
  week --> plan[Plan: Monte Carlo 85pct]
  plan --> policies[Adjust WIP size waits]
  policies --> sync
```

1. **Sync** at the start of the day / week.  
2. **Playbook** → alert or watch?  
3. **Daily** → Radar, only at-risk items.  
4. **Weekly** → scatter + policies.  
5. **Planning** → Monte Carlo at 85%.  

---

## 10. Quick PSK definitions

| Term | Definition in this app |
|---|---|
| start_date | First time in IN PROGRESS (fallback: Code Review / Integration / In Review) |
| end_date | First time in Done / Closed / **Release Pending** |
| Cycle Time | end − start + 1 (calendar days) |
| Work Item Age | Active WIP without end only: today − start + 1 |
| SLE | p85 of historical Cycle Time |
| Monte Carlo | 10,000 sims, **with-replacement** sampling of real weekly throughput |

Agent/code rules: [`.cursor/rules/psk-rules.mdc`](../.cursor/rules/psk-rules.mdc).

---

## 11. Troubleshooting

| Symptom | Check |
|---|---|
| Radar WIP ≠ sprint board columns | Radar = active columns with Age only; To Do does not count |
| One board item missing | Sub-task? Different status name? See “outside the Radar” |
| Long sync | Normal with large changelogs; use the countdown overlay |
| Monte Carlo disabled | Last 8 weeks throughput all 0 → no historical base |
| Token / 401 | HTTPS URL, email + API token, exact AssignedTeam |

---

## 12. Useful commands

```bash
npm run dev       # UI + proxy
npm test          # domain tests
npm run typecheck
```

More technical detail: [project README](../README.md).

## Changelog

Dated release history: [CHANGELOG.md](../CHANGELOG.md) · [CHANGELOG.es.md](../CHANGELOG.es.md) (ES).
