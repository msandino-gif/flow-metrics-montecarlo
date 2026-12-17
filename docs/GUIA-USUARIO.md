# Guía de usuario — Flow Metrics · Monte Carlo

Documentación práctica para equipos y Scrum Masters: **para qué sirve**, **cómo empezar** y **cómo usarla con ejemplos** (PSK / Scrum.org).

Capturas tomadas con el dataset de ejemplo incluido en la app (`Cargar datos de ejemplo`).

[English version](USER-GUIDE.md)

---

## 1. ¿Para qué sirve?

Es un panel **local** de métricas de flujo Kanban alineado a PSK:

| Pregunta del equipo | Dónde se responde |
|---|---|
| ¿Qué trabajo se está envejeciendo hoy? | **Daily Radar** (Work Item Age) |
| ¿Cuánto tardamos de verdad en terminar? | **Cycle Time** + SLE (p85) |
| ¿A qué ritmo salimos ítems? | KPI **Throughput** + serie 8 semanas |
| ¿Cuándo acabamos N PBIs? | **Monte Carlo · ¿Cuándo?** |
| ¿Cuántos PBIs caben antes de una fecha? | **Monte Carlo · ¿Cuántos?** |
| ¿Hay un problema y qué hacemos? | **Playbook** (señales + cadencia) |

**No sirve para:** comparar personas, ni para fechas basadas en medias o Story Points.

**Sí sirve para:** conversaciones de flujo, límites de WIP, SLE realista y compromisos con percentiles (típicamente 85 %).

---

## 2. Cómo empezar (5 minutos)

### 2.1 Arrancar

```bash
cd Montecarlo
npm install
npm run dev
```

- UI: http://localhost:5173  
- Proxy Jira: http://localhost:3001  

### 2.2 Opción A — Explorar sin Jira (recomendado la primera vez)

1. Abre **Ajustes**.
2. Pulsa **Cargar datos de ejemplo**.
3. Recorre **Playbook → Daily Radar → Cycle Time → MC**.

![Ajustes y botón de datos de ejemplo](images/01-ajustes.png)

### 2.3 Opción B — Conectar Jira Cloud (equipo real)

1. En **Ajustes**, introduce:
   - **URL** (`https://tu-org.atlassian.net`)
   - **Email**
   - **API token** ([Atlassian API tokens](https://id.atlassian.com/manage-profile/security/api-tokens))
   - **AssignedTeam** (nombre exacto, p. ej. `rhel-edge`)
2. **Probar conexión** → **Sincronizar ítems**.
3. Espera el overlay de progreso (puede tardar si hay mucho changelog).

Credenciales solo en `localStorage` del navegador. El proxy local llama a Jira; el token no se envía desde el browser directo a Atlassian.

---

## 3. Mapa de la herramienta

Cabecero siempre visible:

- **WIP** — ítems en columnas activas con Age (Radar)
- **Throughput 1s** — terminados la última semana completa
- **SLE (p85)** — percentil 85 del Cycle Time histórico

Pestañas:

1. **Playbook** — señales y guía de mejora  
2. **Daily Radar** — Age del trabajo en curso  
3. **Cycle Time** — histórico y percentiles  
4. **MC · ¿Cuándo?** — fecha probable para N PBIs  
5. **MC · ¿Cuántos?** — alcance probable a una fecha  
6. **Ajustes** — Jira / demo  

Toggle **ES/EN** arriba a la derecha.

---

## 4. Playbook — cómo mejorar y detectar problemas

![Playbook con señales en vivo](images/02-playbook.png)

### Qué mirar

- **Alerta / Vigilancia / OK** calculados con tus datos sync.
- Cadencia: daily (Radar), semanal (Cycle Time), planificación (Monte Carlo).
- Anti-patrones: no comparar personas, no comprometer al 50 %, no “subir el SLE” para salir menos en rojo.

### Ejemplo (dataset demo de las capturas)

- Alerta: **3 ítems > 75 % del SLE** (aviso ≈ 7.5 d con SLE = 10 d).
- Vigilancia: **throughput irregular** (varias semanas a 0).

**Acción de daily:** abrir Radar, hablar solo de los rojos: ¿bloqueo, handoff, scope?

---

## 5. Daily Radar — trabajo que envejece

![Daily Radar Work Item Age](images/03-daily-radar.png)

### Qué estás viendo

- Cada punto = Story / Bug / Vulnerability / Task / Sub-task en **In Progress, Code Review, Integration o In Review**.
- **Age** = hoy − fecha_inicio + 1 (días naturales).
- Línea azul = **SLE (p85)**.
- Línea ámbar = **75 % del SLE** (aviso temprano).
- **Rojo** = Age > 75 % SLE → conviene intervenir hoy.
- Click en el **key** (tooltip o tabla) → abre el ítem en Jira.

### Qué NO entra

- Backlog / To Do (aunque alguna vez hubieran empezado): no son “flujo de hoy”.
- Épicas u otros contenedores.

### Ejemplo de lectura

Con SLE = 10 d:

| Age | Color | Mensaje |
|---|---|---|
| 4 d | Azul | Dentro del umbral |
| 9 d | Rojo | Pasó el aviso (7.5 d) |
| 18 d | Rojo | Muy por encima del SLE → prioridad de flujo |

**Regla de daily:** “¿Qué impide terminar este ítem rojo?” — no status individual.

---

## 6. Cycle Time — previsibilidad real

![Cycle Time scatterplot](images/04-cycle-time.png)

### Qué estás viendo

- Puntos = ítems **terminados** (tienen inicio y fin).
- Cycle Time = fin − inicio + 1.
- Líneas **p50 / p85 / p95** (sin medias).

### Ejemplo (demo)

- p50 ≈ 8 d, p85 / SLE ≈ 10 d, p95 ≈ 13 d.
- Si p95 ≫ p50 → cola larga: outliers, dependencias, ítems demasiado grandes.

**Uso semanal:** ¿el p85 sube semana a semana? Si sí, el sistema es menos predecible → políticas (WIP, tamaño, esperas en review/integration).

---

## 7. Monte Carlo · ¿Cuándo?

![Simulador Monte Carlo Cuándo](images/05-mc-cuando.png)

### Pregunta

> Nos quedan **N** PBIs. ¿Para cuándo es razonable terminar?

### Cómo

1. Indica PBIs restantes y fecha de inicio.
2. **Ejecutar 10.000 simulaciones** (bootstrap del throughput de las **últimas 8 semanas**).
3. Lee fechas al **50 / 70 / 85 / 95 %**. Más confianza = fecha más tarde.

### Ejemplo (demo, 10 PBIs desde 2026-12-17)

| Confianza | Fecha (aprox. en la captura) | Uso |
|---|---|---|
| 50 % | ~2027-02-25 | Optimistic / “mejor caso probable” — **no** compromiso firme |
| 70 % | ~2027-03-11 | Intermedio |
| **85 %** | ~2027-03-25 | **Compromiso recomendado** con stakeholders |
| 95 % | ~2027-04-08 | Muy conservador / buffer |

Si la fecha de negocio es anterior al 85 %, **recorta alcance** — no “apretéis” el flujo.

---

## 8. Monte Carlo · ¿Cuántos?

![Simulador Monte Carlo Cuántos](images/06-mc-cuantos.png)

### Pregunta

> Para la fecha **D**, ¿cuántos PBIs es razonable comprometer?

### Ejemplo (demo, objetivo ~8 semanas)

| Confianza | PBIs (aprox.) | Lectura |
|---|---|---|
| 50 % | 8 | Mitad de las sims completó al menos 8 |
| 70 % | 6 | Más seguro |
| **85 %** | 5 | Compromiso típico |
| 95 % | 4 | Muy conservador |

Cada nivel = “completarás **al menos** estos PBIs con esa confianza”.

---

## 9. Flujo de trabajo recomendado (equipo)

```mermaid
flowchart TD
  sync[Sync Jira o Demo] --> playbook[Playbook: señales]
  playbook --> daily[Daily: Radar rojos]
  daily --> week[Semanal: Cycle Time + throughput]
  week --> plan[Plan: Monte Carlo 85pct]
  plan --> policies[Ajustar WIP tamano esperas]
  policies --> sync
```

1. **Sync** al empezar el día / la semana.  
2. **Playbook** → ¿alerta o vigilancia?  
3. **Daily** → Radar, solo ítems en riesgo.  
4. **Semanal** → scatter + políticas.  
5. **Planificación** → Monte Carlo al 85 %.  

---

## 10. Definiciones rápidas (PSK)

| Término | Definición en esta app |
|---|---|
| fecha_inicio | Primera vez en IN PROGRESS (fallback: Code Review / Integration / In Review) |
| fecha_fin | Primera vez en Done / Closed / **Release Pending** |
| Cycle Time | fin − inicio + 1 (días naturales) |
| Work Item Age | Solo WIP activo sin fin: hoy − inicio + 1 |
| SLE | p85 del Cycle Time histórico |
| Monte Carlo | 10.000 sims, muestreo **con reemplazo** del throughput semanal real |

Reglas del agente/código: [`.cursor/rules/psk-rules.mdc`](../.cursor/rules/psk-rules.mdc).

---

## 11. Solución de problemas

| Síntoma | Qué comprobar |
|---|---|
| WIP del Radar ≠ columnas del sprint | Radar = solo activas con Age; To Do no cuenta |
| Falta 1 ítem del tablero | ¿Sub-task? ¿estado con otro nombre? Mira “fuera del Radar” |
| Sync larga | Normal con mucho changelog; usa el overlay de cuenta atrás |
| Monte Carlo deshabilitado | Throughput 8 semanas todo a 0 → no hay base histórica |
| Token / 401 | URL https, email + API token, AssignedTeam exacto |

---

## 12. Comandos útiles

```bash
npm run dev       # UI + proxy
npm test          # tests del dominio
npm run typecheck
```

Más detalle técnico: [README del proyecto](../README.md).

## Changelog

Historial de cambios con fecha: [CHANGELOG.es.md](../CHANGELOG.es.md) · [CHANGELOG.md](../CHANGELOG.md) (EN).
