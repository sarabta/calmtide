import { Icon } from '../components/Icon';
import { bridge } from '../lib/bridge';
import { computeStats, toCsv, update, useData } from '../lib/store';
import type { SessionRecord } from '../lib/types';
import { dateLocale, t } from '../lib/i18n';

/** Before → after distress for each rated session, oldest on the left. */
function Chart({ sessions }: { sessions: SessionRecord[] }) {
  const rated = sessions.filter((s) => s.sudBefore !== null && s.sudAfter !== null).slice(-30);
  if (rated.length === 0) {
    return <p className="hint">{t('Rate your distress before and after a session and the change will show up here.')}</p>;
  }
  const W = 720;
  const H = 220;
  const pad = { l: 34, r: 12, t: 12, b: 26 };
  const x = (i: number) => pad.l + ((i + 0.5) * (W - pad.l - pad.r)) / rated.length;
  const y = (v: number) => pad.t + ((10 - v) * (H - pad.t - pad.b)) / 10;

  return (
    <figure className="chart">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={t('Distress before and after each session')}>
        {[0, 5, 10].map((v) => (
          <g key={v}>
            <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} className="chart-grid" />
            <text x={pad.l - 8} y={y(v) + 4} textAnchor="end" className="chart-label">
              {v}
            </text>
          </g>
        ))}
        {rated.map((s, i) => {
          const b = s.sudBefore as number;
          const a = s.sudAfter as number;
          return (
            <g key={s.id}>
              <title>{`${new Date(s.startedAt).toLocaleDateString(dateLocale())} · ${s.title}: ${b} → ${a}`}</title>
              <line x1={x(i)} x2={x(i)} y1={y(b)} y2={y(a)} className={a <= b ? 'chart-drop' : 'chart-rise'} />
              <circle cx={x(i)} cy={y(b)} r="5" className="chart-before" />
              <circle cx={x(i)} cy={y(a)} r="5" className={a <= b ? 'chart-after' : 'chart-after rise'} />
            </g>
          );
        })}
      </svg>
      <figcaption>
        <span>
          <i className="key before" />{' '}{t('before')}
        </span>
        <span>
          <i className="key after" />{' '}{t('after')}
        </span>
        <span>{rated.length === 1 ? t('Last rated session') : t('Last {n} rated sessions', { n: rated.length })}</span>
      </figcaption>
    </figure>
  );
}

export function Progress() {
  const data = useData();
  const sessions = data.sessions;
  const stats = computeStats(sessions);
  const stamp = new Date().toISOString().slice(0, 10);

  return (
    <div className="page">
      <header className="page-head">
        <h1>{t('Progress')}</h1>
        <p className="lead">{t('What you have practised, and how you felt before and after.')}</p>
      </header>

      <section className="grid four stats">
        <div className="stat">
          <strong>{stats.count}</strong>
          <span>{t('sessions')}</span>
        </div>
        <div className="stat">
          <strong>{stats.minutes}</strong>
          <span>{t('minutes practised')}</span>
        </div>
        <div className="stat">
          <strong>{stats.streak}</strong>
          <span>{t('day streak')}</span>
        </div>
        <div className="stat">
          <strong>{stats.avgDrop === null ? '–' : stats.avgDrop.toFixed(1)}</strong>
          <span>{t('points calmer on average ({n} rated)', { n: stats.rated })}</span>
        </div>
      </section>

      <section className="card">
        <h3>{t('Distress before and after')}</h3>
        <Chart sessions={sessions} />
      </section>

      <section className="card">
        <div className="row between">
          <h3>{t('History')}</h3>
          <div className="row">
            <button
              className="btn small"
              disabled={!sessions.length}
              onClick={() => void bridge.exportFile(`calmtide-sessions-${stamp}.csv`, toCsv(sessions))}
            >
              {t('Export CSV')}
            </button>
            <button className="btn small" onClick={() => void bridge.exportFile(`calmtide-backup-${stamp}.json`, JSON.stringify(data, null, 2))}>
              {t('Export everything')}
            </button>
          </div>
        </div>
        {sessions.length === 0 ? (
          <p className="hint">{t('Nothing here yet. Your first session will appear after you save it.')}</p>
        ) : (
          <table className="history">
            <thead>
              <tr>
                <th>{t('When')}</th>
                <th>{t('Exercise')}</th>
                <th>{t('Time')}</th>
                <th>{t('Distress')}</th>
                <th>{t('Note')}</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {[...sessions].reverse().map((s) => (
                <tr key={s.id}>
                  <td>
                    {new Date(s.startedAt).toLocaleDateString(dateLocale(), { day: 'numeric', month: 'short' })}{' '}
                    <span className="hint">{new Date(s.startedAt).toLocaleTimeString(dateLocale(), { hour: '2-digit', minute: '2-digit' })}</span>
                  </td>
                  <td>
                    {s.title}
                    {!s.completed && <span className="hint">{' '}{t('· ended early')}</span>}
                  </td>
                  <td>{Math.max(1, Math.round(s.durationSec / 60))}{' '}{t('min')}</td>
                  <td className="mono">{s.sudBefore !== null || s.sudAfter !== null ? `${s.sudBefore ?? '–'} → ${s.sudAfter ?? '–'}` : '–'}</td>
                  <td className="note">{s.note}</td>
                  <td>
                    <button
                      className="btn ghost icon"
                      aria-label={t('Delete this session')}
                      title={t('Delete')}
                      onClick={() => update((d) => ({ ...d, sessions: d.sessions.filter((x) => x.id !== s.id) }))}
                    >
                      <Icon name="trash" size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>
    </div>
  );
}
