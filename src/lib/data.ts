import { defaultData, type AppData, type SessionRecord } from './types';

/** Pure helpers over the stored document: no DOM, no bridge, easy to test. */

/** Merge saved data over defaults so new fields appear after an update. */
export function migrate(raw: unknown): AppData {
  const base = defaultData();
  if (!raw || typeof raw !== 'object') return base;
  const r = raw as Partial<AppData>;
  return {
    v: 1,
    onboardedAt: typeof r.onboardedAt === 'string' ? r.onboardedAt : null,
    clinicianAck: r.clinicianAck === true,
    safety: { ...base.safety, ...(r.safety ?? {}) },
    settings: {
      ...base.settings,
      ...(r.settings ?? {}),
      look: { ...base.settings.look, ...(r.settings?.look ?? {}) },
      guide: { ...base.settings.guide, ...(r.settings?.guide ?? {}) },
      freePlan: { ...base.settings.freePlan, ...(r.settings?.freePlan ?? {}) },
      clinicianPlan: { ...base.settings.clinicianPlan, ...(r.settings?.clinicianPlan ?? {}) },
    },
    resources: { ...base.resources, ...(r.resources ?? {}) },
    sessions: Array.isArray(r.sessions) ? r.sessions.filter((s) => s && typeof s.id === 'string') : [],
  };
}

/* ---------- summaries used by Home and Progress ---------- */

export interface Stats {
  count: number;
  minutes: number;
  /** mean drop in distress across sessions with both ratings; positive = calmer */
  avgDrop: number | null;
  rated: number;
  /** consecutive days up to today (or yesterday) with at least one session */
  streak: number;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

export function computeStats(sessions: SessionRecord[], now = new Date()): Stats {
  const rated = sessions.filter((s) => s.sudBefore !== null && s.sudAfter !== null);
  const avgDrop = rated.length
    ? rated.reduce((sum, s) => sum + ((s.sudBefore as number) - (s.sudAfter as number)), 0) / rated.length
    : null;

  const days = new Set(sessions.map((s) => dayKey(new Date(s.startedAt))));
  let streak = 0;
  const cursor = new Date(now);
  if (!days.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  while (days.has(dayKey(cursor))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return {
    count: sessions.length,
    // Each session counts for at least a minute, matching how the history table shows it.
    minutes: sessions.reduce((sum, s) => sum + Math.max(1, Math.round(s.durationSec / 60)), 0),
    avgDrop,
    rated: rated.length,
    streak,
  };
}

export function toCsv(sessions: SessionRecord[]): string {
  const esc = (v: unknown) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const head = ['started', 'exercise', 'minutes', 'distress_before', 'distress_after', 'sets', 'completed', 'note'];
  const rows = sessions.map((s) =>
    [
      s.startedAt,
      s.title,
      (s.durationSec / 60).toFixed(1),
      s.sudBefore ?? '',
      s.sudAfter ?? '',
      s.sets,
      s.completed ? 'yes' : 'no',
      s.note,
    ]
      .map(esc)
      .join(','),
  );
  return [head.join(','), ...rows].join('\n');
}
