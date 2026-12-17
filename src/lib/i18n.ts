export type Locale = 'es' | 'en';

const LANG_KEY = 'flow-metrics-locale';

export function loadLocale(): Locale {
  try {
    const v = localStorage.getItem(LANG_KEY);
    return v === 'en' ? 'en' : 'es';
  } catch {
    return 'es';
  }
}

export function saveLocale(locale: Locale): void {
  localStorage.setItem(LANG_KEY, locale);
}

const dict = {
  appTitle: {
    es: 'Flow Metrics · Monte Carlo',
    en: 'Flow Metrics · Monte Carlo',
  },
  appSubtitle: {
    es: 'Métricas de flujo Kanban (PSK) — WIP, Cycle Time, Throughput y Work Item Age',
    en: 'Kanban flow metrics (PSK) — WIP, Cycle Time, Throughput and Work Item Age',
  },
  tabRadar: { es: 'Daily Radar', en: 'Daily Radar' },
  tabCycle: { es: 'Cycle Time', en: 'Cycle Time' },
  tabWhen: { es: 'MC · ¿Cuándo?', en: 'MC · When?' },
  tabHowMany: { es: 'MC · ¿Cuántos?', en: 'MC · How many?' },
  tabPlaybook: { es: 'Playbook', en: 'Playbook' },
  tabSettings: { es: 'Ajustes', en: 'Settings' },
  navAria: { es: 'Secciones', en: 'Sections' },
  kpiWip: { es: 'WIP', en: 'WIP' },
  kpiThroughput: { es: 'Throughput 1s', en: 'Throughput 1w' },
  kpiSle: { es: 'SLE (p85)', en: 'SLE (p85)' },
  langEs: { es: 'ES', en: 'ES' },
  langEn: { es: 'EN', en: 'EN' },
  langToggleAria: {
    es: 'Cambiar idioma',
    en: 'Switch language',
  },
  needSync: {
    es: 'Configura Jira en Ajustes y sincroniza un AssignedTeam para ver métricas.',
    en: 'Configure Jira in Settings and sync an AssignedTeam to see metrics.',
  },

  // Settings
  settingsTitle: { es: 'Ajustes · Jira Cloud', en: 'Settings · Jira Cloud' },
  settingsPurpose: {
    es: 'Conecta tu instancia de Jira Cloud para traer el trabajo del equipo. Las credenciales se guardan solo en este navegador.',
    en: 'Connect your Jira Cloud instance to pull the team’s work. Credentials stay only in this browser.',
  },
  settingsHint: {
    es: 'Escribe el AssignedTeam exacto (o elige una sugerencia si cargaste equipos). El proxy local llama a Jira; el token no sale del equipo hacia Atlassian desde el navegador.',
    en: 'Type the exact AssignedTeam (or pick a suggestion if you loaded teams). The local proxy calls Jira; the token is not sent from the browser straight to Atlassian.',
  },
  labelUrl: { es: 'URL de Jira', en: 'Jira URL' },
  labelEmail: { es: 'Email / usuario', en: 'Email / user' },
  labelToken: { es: 'API token', en: 'API token' },
  labelTeam: { es: 'AssignedTeam', en: 'AssignedTeam' },
  placeholderTeam: {
    es: 'Escribe el nombre exacto del equipo',
    en: 'Type the exact team name',
  },
  btnTest: { es: 'Probar conexión', en: 'Test connection' },
  btnLoadTeams: { es: 'Cargar equipos', en: 'Load teams' },
  btnSync: { es: 'Sincronizar ítems', en: 'Sync items' },
  btnClear: { es: 'Limpiar', en: 'Clear' },
  btnDemo: {
    es: 'Cargar datos de ejemplo',
    en: 'Load sample data',
  },
  demoHint: {
    es: 'Sin Jira: carga un dataset sintético para explorar Radar, Cycle Time, Monte Carlo y Playbook.',
    en: 'Without Jira: load a synthetic dataset to explore Radar, Cycle Time, Monte Carlo and Playbook.',
  },
  lastSync: { es: 'Última sync', en: 'Last sync' },
  connectedAs: { es: 'Conectado como', en: 'Connected as' },
  teamsFound: { es: 'equipos encontrados', en: 'teams found' },
  itemsSynced: { es: 'ítems sincronizados para', en: 'items synced for' },
  needTeam: {
    es: 'Indica un AssignedTeam',
    en: 'Enter an AssignedTeam',
  },
  connectionError: { es: 'Error de conexión', en: 'Connection error' },
  teamsError: { es: 'Error al cargar equipos', en: 'Error loading teams' },
  syncError: { es: 'Error al sincronizar', en: 'Sync error' },
  syncOverlayTitle: {
    es: 'Sincronizando con Jira…',
    en: 'Syncing with Jira…',
  },
  syncOverlayBody: {
    es: 'Estamos trayendo el changelog del equipo. Puede tardar un poco; no cierres esta pestaña.',
    en: 'Fetching the team changelog. This can take a bit — don’t close this tab.',
  },
  syncCountdown: {
    es: 'Tiempo estimado restante',
    en: 'Estimated time remaining',
  },
  syncStillWorking: {
    es: 'Sigue en curso… gracias por la paciencia',
    en: 'Still working… thanks for your patience',
  },
  syncElapsed: { es: 'Tiempo transcurrido', en: 'Elapsed time' },
  openInJira: { es: 'Abrir en Jira', en: 'Open in Jira' },
  tooltipStatus: { es: 'Estado', en: 'Status' },
  tooltipAge: { es: 'Age', en: 'Age' },
  tooltipType: { es: 'Tipo', en: 'Type' },

  // Daily Radar
  radarTitle: {
    es: 'Daily Radar · Work Item Age',
    en: 'Daily Radar · Work Item Age',
  },
  radarPurpose: {
    es: 'El Daily Radar solo mira el trabajo que está fluyendo HOY: In Progress, Code Review, Integration / In Review. Backlog y To Do no salen aquí. La sync sí trae histórico terminado porque Cycle Time, SLE y Monte Carlo lo necesitan — no para pintar el Radar.',
    en: 'Daily Radar only looks at work flowing TODAY: In Progress, Code Review, Integration / In Review. Backlog and To Do stay out. Sync still pulls finished history because Cycle Time, SLE and Monte Carlo need it — not to draw the Radar.',
  },
  radarHow: {
    es: 'Cada punto = un ítem activo envejeciendo. Age = días desde que empezó (hoy − inicio + 1). El SLE (línea azul) es el p85 del Cycle Time histórico: “el 85 % de lo terminado acabó en ≤ X días”. La línea ámbar es el 75 % de ese SLE: aviso temprano. Rojo = ya superó ese aviso (riesgo de incumplir el SLE si no se interviene).',
    en: 'Each dot = an active item aging. Age = days since it started (today − start + 1). The SLE (blue line) is the p85 of historical Cycle Time: “85% of finished work ended in ≤ X days”. The amber line is 75% of that SLE: an early warning. Red = past that warning (at risk of missing the SLE unless you intervene).',
  },
  radarSleExplain: {
    es: 'Ejemplo: si SLE (p85) = 20 días, el aviso al 75 % es 15 días. Un punto rojo lleva más de 15 días desde que empezó — conviene hablarlo en el daily.',
    en: 'Example: if SLE (p85) = 20 days, the 75% warning is 15 days. A red dot has been aging more than 15 days since start — worth raising in the daily.',
  },
  radarStatusBreakdown: {
    es: 'Desglose por estado actual (solo Radar)',
    en: 'Breakdown by current status (Radar only)',
  },
  radarNotOnBoard: {
    es: 'WIP del cabecero = nº de puntos del gráfico (solo columnas activas).',
    en: 'Header WIP = number of chart dots (active columns only).',
  },
  radarSkippedTitle: {
    es: 'Activos en tablero / rarezas fuera del Radar',
    en: 'Board-active / oddities outside the Radar',
  },
  radarSkippedNoStart: {
    es: 'Sin fecha de inicio detectada',
    en: 'No start date detected',
  },
  radarSkippedType: {
    es: 'Tipo no contado como unidad de trabajo',
    en: 'Type not counted as a work item',
  },
  radarSkippedNotActive: {
    es: 'No está en columna activa (p. ej. volvió a Backlog/To Do)',
    en: 'Not in an active column (e.g. moved back to Backlog/To Do)',
  },
  radarSkippedNone: {
    es: 'Ninguno omitido en columnas activas.',
    en: 'None skipped in active columns.',
  },
  radarEmpty: {
    es: 'No hay ítems en curso (sin fecha_fin).',
    en: 'No in-progress items (no end date).',
  },
  radarX: { es: 'Work Item Age (días)', en: 'Work Item Age (days)' },
  radarY: { es: 'Ítems en curso', en: 'Items in progress' },
  radarLegendOk: { es: 'Dentro del umbral', en: 'Within threshold' },
  radarLegendAlert: { es: '> 75 % SLE', en: '> 75% SLE' },
  radarLegendSle: { es: 'SLE (p85)', en: 'SLE (p85)' },
  colKey: { es: 'Key', en: 'Key' },
  colType: { es: 'Tipo', en: 'Type' },
  colStatus: { es: 'Estado', en: 'Status' },
  colStart: { es: 'Inicio', en: 'Start' },
  colEnd: { es: 'Fin', en: 'End' },
  colAge: { es: 'Age', en: 'Age' },
  days: { es: 'días', en: 'days' },
  dayUnit: { es: 'd', en: 'd' },

  // Cycle Time
  cycleTitle: {
    es: 'Cycle Time Scatterplot',
    en: 'Cycle Time Scatterplot',
  },
  cyclePurpose: {
    es: 'Muestra cuánto tardáis de verdad en terminar el trabajo ya cerrado. Sirve para entender la previsibilidad del flujo y definir el SLE con datos, no con intuición.',
    en: 'Shows how long finished work actually took. Use it to understand flow predictability and set the SLE from data, not gut feel.',
  },
  cycleHow: {
    es: 'Cada punto es un ítem terminado. Eje X = fecha de fin; eje Y = Cycle Time (fin − inicio + 1 días naturales). Las líneas horizontales son los percentiles 50, 85 y 95 (sin medias ni Story Points).',
    en: 'Each point is a finished item. X = end date; Y = Cycle Time (end − start + 1 calendar days). Horizontal lines are the 50th, 85th and 95th percentiles (no averages or Story Points).',
  },
  cycleEmpty: {
    es: 'No hay ítems cerrados con fecha_inicio y fecha_fin.',
    en: 'No finished items with start and end dates.',
  },
  cycleY: { es: 'Cycle Time (días)', en: 'Cycle Time (days)' },

  // Monte Carlo When
  whenTitle: {
    es: 'Simulador Monte Carlo · ¿Cuándo?',
    en: 'Monte Carlo Simulator · When?',
  },
  whenPurpose: {
    es: 'Responde: “Si nos quedan N ítems, ¿para cuándo es razonable terminar?” Usa vuestro throughput real reciente, no estimaciones subjetivas.',
    en: 'Answers: “If N items remain, when is a reasonable finish date?” It uses your recent real throughput, not subjective estimates.',
  },
  whenHow: {
    es: 'Hace 10.000 simulaciones muestreando con reemplazo el throughput semanal de las últimas 8 semanas. Devuelve fechas a distintos niveles de confianza (50 / 70 / 85 / 95 %). Más confianza = fecha más conservadora (más tarde).',
    en: 'Runs 10,000 simulations by sampling with replacement from the last 8 weeks of weekly throughput. Returns dates at confidence levels 50 / 70 / 85 / 95%. Higher confidence = more conservative (later) date.',
  },
  whenRemaining: {
    es: 'PBIs restantes en alcance',
    en: 'Remaining PBIs in scope',
  },
  whenStart: { es: 'Fecha de inicio', en: 'Start date' },
  whenThroughput: {
    es: 'Throughput 8 semanas (ítems/semana)',
    en: '8-week throughput (items/week)',
  },
  whenRun: {
    es: 'Ejecutar 10.000 simulaciones',
    en: 'Run 10,000 simulations',
  },
  whenNoThroughput: {
    es: 'No hay throughput histórico en las últimas 8 semanas para simular.',
    en: 'No historical throughput in the last 8 weeks to simulate.',
  },
  whenEmpty: {
    es: 'Ejecuta la simulación para ver fechas de llegada.',
    en: 'Run the simulation to see arrival dates.',
  },
  confidence: { es: 'confianza', en: 'confidence' },

  // Monte Carlo How many
  howTitle: {
    es: 'Simulador Monte Carlo · ¿Cuántos?',
    en: 'Monte Carlo Simulator · How many?',
  },
  howPurpose: {
    es: 'Responde: “Para una fecha concreta, ¿cuántos ítems es razonable comprometer?” Ideal para fijar alcance de un release o un sprint de calendario.',
    en: 'Answers: “By a given date, how many items is it reasonable to commit to?” Useful for release or calendar-bound scope.',
  },
  howHow: {
    es: 'Misma simulación bootstrap (10.000 iteraciones). Cada nivel indica cuántos PBIs completarás al menos con esa confianza (lectura conservadora de la distribución).',
    en: 'Same bootstrap simulation (10,000 iterations). Each level shows how many PBIs you will complete at least at that confidence (conservative reading of the distribution).',
  },
  howStart: { es: 'Fecha de inicio', en: 'Start date' },
  howTarget: { es: 'Fecha objetivo', en: 'Target date' },
  howEmpty: {
    es: 'Ejecuta la simulación para ver el alcance probable.',
    en: 'Run the simulation to see the likely scope.',
  },
  pbis: { es: 'PBIs', en: 'PBIs' },

  // Playbook
  playbookTitle: {
    es: 'Playbook · Cómo mejorar con estos datos',
    en: 'Playbook · How to improve with this data',
  },
  playbookIntro: {
    es: 'Las métricas no son un ranking de personas: son señales del sistema de flujo. Úsalas para decidir qué conversar hoy, qué política cambiar y qué compromiso es realista.',
    en: 'Metrics are not a people ranking: they are flow-system signals. Use them to decide what to talk about today, which policy to change, and what commitment is realistic.',
  },
  playbookHow: {
    es: 'Arriba: señales automáticas con tus datos. Abajo: cadencia, síntomas de problema, palancas de mejora y anti-patrones PSK.',
    en: 'Above: automatic signals from your data. Below: cadence, problem symptoms, improvement levers, and PSK anti-patterns.',
  },
  playbookLiveTitle: {
    es: 'Señales ahora (con tus datos sync)',
    en: 'Signals now (from your synced data)',
  },
  playbookLiveEmpty: {
    es: 'Sincroniza un equipo para ver señales en vivo. Mientras tanto, usa la guía de abajo.',
    en: 'Sync a team to see live signals. Until then, use the guide below.',
  },
  playbookLevelOk: { es: 'OK', en: 'OK' },
  playbookLevelWatch: { es: 'Vigilancia', en: 'Watch' },
  playbookLevelAlert: { es: 'Alerta', en: 'Alert' },

  playbookSignalNoWipTitle: {
    es: 'No hay WIP activo en el Radar',
    en: 'No active WIP on the Radar',
  },
  playbookSignalNoWipDetail: {
    es: 'O no hay trabajo fluyendo, o los estados activos no coinciden con In Progress / Code Review / Integration. Revisa el desglose del Radar.',
    en: 'Either nothing is flowing, or active statuses do not match In Progress / Code Review / Integration. Check the Radar breakdown.',
  },
  playbookSignalAgingTitle: {
    es: '{red} ítem(s) por encima del 75 % del SLE',
    en: '{red} item(s) past 75% of the SLE',
  },
  playbookSignalAgingDetail: {
    es: 'Umbral de aviso ≈ {threshold} días (con WIP={wip}). En el daily: ¿bloqueos, handoffs, scope creep? Acaba o divide antes de empezar más.',
    en: 'Warning threshold ≈ {threshold} days (WIP={wip}). In the daily: blockers, handoffs, scope creep? Finish or split before starting more.',
  },
  playbookSignalAgingOkTitle: {
    es: 'Ningún ítem activo supera el 75 % del SLE',
    en: 'No active item is past 75% of the SLE',
  },
  playbookSignalAgingOkDetail: {
    es: 'Buen signo de control del envejecimiento. Mantén el foco en terminar, no en abrir más trabajo.',
    en: 'Good aging control. Keep focus on finishing, not opening more work.',
  },
  playbookSignalStallTitle: {
    es: 'Hay WIP pero throughput de la última semana = 0',
    en: 'There is WIP but last-week throughput = 0',
  },
  playbookSignalStallDetail: {
    es: 'El sistema está cargado (WIP={wip}) y no ha terminado nada esta semana. Busca cuellos de botella (review, integration, esperas).',
    en: 'The system is loaded (WIP={wip}) and finished nothing this week. Hunt bottlenecks (review, integration, waits).',
  },
  playbookSignalWipHighTitle: {
    es: 'WIP alto frente al ritmo de salida',
    en: 'WIP high vs exit rate',
  },
  playbookSignalWipHighDetail: {
    es: 'WIP={wip}, throughput 1s={thr} → ~{weeks} semanas de cola si no cambia el ritmo. Considera límite de WIP y “parar de empezar / empezar a terminar”.',
    en: 'WIP={wip}, 1w throughput={thr} → ~{weeks} weeks of queue if pace stays flat. Consider a WIP limit and “stop starting / start finishing”.',
  },
  playbookSignalSparseTitle: {
    es: 'Throughput irregular ({zeroWeeks}/8 semanas en cero)',
    en: 'Uneven throughput ({zeroWeeks}/8 weeks at zero)',
  },
  playbookSignalSparseDetail: {
    es: 'La previsibilidad baja. Revisa lotes grandes, dependencias externas o trabajo que se queda atascado fuera de Done.',
    en: 'Predictability drops. Check large batches, external deps, or work stuck short of Done.',
  },
  playbookSignalFatTailTitle: {
    es: 'Cola larga de Cycle Time (p95 ≫ p50)',
    en: 'Fat Cycle Time tail (p95 ≫ p50)',
  },
  playbookSignalFatTailDetail: {
    es: 'p50={p50}d, p85={p85}d, p95={p95}d. Hay outliers que rompen el SLE. Analiza qué tipo de ítems se alargan (bugs urgentes, épicas disfrazadas, esperas).',
    en: 'p50={p50}d, p85={p85}d, p95={p95}d. Outliers break the SLE. Study which item types stretch (urgent bugs, disguised epics, waits).',
  },
  playbookSignalHealthyTitle: {
    es: 'Sin alertas fuertes en este snapshot',
    en: 'No strong alerts in this snapshot',
  },
  playbookSignalHealthyDetail: {
    es: 'Sigue mirando el Radar en el daily y el scatter semanalmente: la mejora es tendencia, no una foto.',
    en: 'Keep using the Radar in the daily and the scatter weekly: improvement is a trend, not a snapshot.',
  },

  playbookCadenceTitle: {
    es: 'Cadencia recomendada',
    en: 'Recommended cadence',
  },
  playbookCadenceDailyTitle: { es: 'Daily (10–15 min)', en: 'Daily (10–15 min)' },
  playbookCadenceDailyBody: {
    es: 'Abre Daily Radar. Pregunta solo por ítems rojos o cerca del aviso: ¿qué impide terminar? Evita status por persona; habla del flujo.',
    en: 'Open Daily Radar. Ask only about red or near-warning items: what blocks finishing? Avoid per-person status; talk about flow.',
  },
  playbookCadenceWeekTitle: {
    es: 'Semanal / refinement de flujo',
    en: 'Weekly / flow refinement',
  },
  playbookCadenceWeekBody: {
    es: 'Cycle Time scatter + throughput 8 semanas. ¿Sube el p85? ¿Hay cola gorda? Ajustad políticas: WIP limit, Definition of Workflow, tamaño de ítems, criterios de “empezado/terminado”.',
    en: 'Cycle Time scatter + 8-week throughput. Is p85 rising? Fat tail? Adjust policies: WIP limit, Definition of Workflow, item size, started/finished criteria.',
  },
  playbookCadencePlanTitle: {
    es: 'Planificación / stakeholders',
    en: 'Planning / stakeholders',
  },
  playbookCadencePlanBody: {
    es: 'Monte Carlo ¿Cuándo? / ¿Cuántos? Comprometeos al 85 % (conservador), no al 50 %. Si la fecha fija no cabe, recortad alcance — no “apretéis” el flujo.',
    en: 'Monte Carlo When? / How many? Commit at 85% (conservative), not 50%. If a fixed date does not fit, cut scope — do not squeeze the flow.',
  },

  playbookProblemsTitle: {
    es: 'Cómo detectar un problema',
    en: 'How to spot a problem',
  },
  playbookProblem1Title: {
    es: 'Ítems rojos en el Radar',
    en: 'Red items on the Radar',
  },
  playbookProblem1Body: {
    es: 'El trabajo lleva más del 75 % del tiempo histórico típico (SLE). Problema de envejecimiento: bloqueo, espera o exceso de WIP.',
    en: 'Work has aged past 75% of typical historical time (SLE). Aging problem: blocker, wait, or too much WIP.',
  },
  playbookProblem2Title: {
    es: 'WIP sube y throughput no',
    en: 'WIP rises and throughput does not',
  },
  playbookProblem2Body: {
    es: 'Estáis acumulando cola. Empezáis más de lo que termináis. Acción: límite de WIP y terminar lo abierto.',
    en: 'You are building a queue. Starting more than finishing. Action: WIP limit and finish what is open.',
  },
  playbookProblem3Title: {
    es: 'p85 / p95 se disparan',
    en: 'p85 / p95 spike',
  },
  playbookProblem3Body: {
    es: 'El sistema es menos predecible. Buscad outliers y tipologías (bugs, dependencias, “casi épicas”).',
    en: 'The system is less predictable. Find outliers and types (bugs, deps, “almost epics”).',
  },
  playbookProblem4Title: {
    es: 'Monte Carlo empeora de una semana a otra',
    en: 'Monte Carlo worsens week over week',
  },
  playbookProblem4Body: {
    es: 'El throughput reciente cayó. No es “mala suerte”: el sistema entrega menos. Revisad políticas antes de prometer la misma fecha.',
    en: 'Recent throughput dropped. Not “bad luck”: the system delivers less. Review policies before promising the same date.',
  },

  playbookImproveTitle: {
    es: 'Palancas de mejora (qué cambiar)',
    en: 'Improvement levers (what to change)',
  },
  playbookImprove1: {
    es: 'Limitar WIP: menos trabajo a la vez → Age y Cycle Time bajan.',
    en: 'Limit WIP: less work at once → Age and Cycle Time fall.',
  },
  playbookImprove2: {
    es: 'Hacer ítems más pequeños y con DoR clara → menos cola en p95.',
    en: 'Make items smaller with a clear DoR → less p95 tail.',
  },
  playbookImprove3: {
    es: 'Acortar esperas (review, integration, approvals) → mejora Age de Code Review / Integration.',
    en: 'Shorten waits (review, integration, approvals) → Age in Code Review / Integration improves.',
  },
  playbookImprove4: {
    es: 'Acordar SLE con el p85 real y usarlo como contrato de servicio interno — no como castigo.',
    en: 'Agree an SLE from real p85 and use it as an internal service contract — not a punishment.',
  },
  playbookImprove5: {
    es: 'Planificar con percentiles (85 %), nunca con medias ni Story Points para fechas.',
    en: 'Plan with percentiles (85%), never means or Story Points for dates.',
  },

  playbookAntiTitle: {
    es: 'Anti-patrones (no hagáis esto)',
    en: 'Anti-patterns (do not do this)',
  },
  playbookAnti1: {
    es: 'Comparar personas con Cycle Time o Age (viola PSK y genera juego local).',
    en: 'Comparing people with Cycle Time or Age (breaks PSK and creates local gaming).',
  },
  playbookAnti2: {
    es: 'Usar el 50 % de Monte Carlo como “compromiso firme”.',
    en: 'Using the 50% Monte Carlo date as a hard commitment.',
  },
  playbookAnti3: {
    es: 'Ignorar rojos del Radar porque “el sprint aún no acaba”.',
    en: 'Ignoring Radar reds because “the sprint is not over yet”.',
  },
  playbookAnti4: {
    es: 'Subir el SLE porque “así salimos menos en rojo” en lugar de mejorar el flujo.',
    en: 'Raising the SLE so “fewer items look red” instead of improving flow.',
  },
} as const;

export type MessageKey = keyof typeof dict;

export function t(key: MessageKey, locale: Locale): string {
  return dict[key][locale];
}
