import { useState } from 'react';
import type { Go } from '../App';
import { Icon } from '../components/Icon';
import { Sud } from '../components/Sud';
import { EXERCISES, exerciseById, suggestFor, type Category, type Exercise } from '../content/exercises';
import { computeStats, useData } from '../lib/store';

const CATEGORY_LABEL: Record<Category, string> = { resource: 'Resource', breath: 'Breathing', ground: 'Grounding' };

export function ExerciseCard({ ex, go, featured }: { ex: Exercise; go: Go; featured?: boolean }) {
  return (
    <button className={`card exercise ${featured ? 'featured' : ''}`} onClick={() => go({ name: 'run', id: ex.id })}>
      <span className={`tag tag-${ex.category}`}>{CATEGORY_LABEL[ex.category]}</span>
      <strong>{ex.title}</strong>
      <span className="card-text">{featured ? ex.goodFor : ex.tagline}</span>
      <span className="card-foot">
        {ex.minutes} min <Icon name="arrow" size={16} />
      </span>
    </button>
  );
}

function greeting(): string {
  const h = new Date().getHours();
  return h < 5 ? 'Still up?' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

export function Home({ go }: { go: Go }) {
  const data = useData();
  const [sud, setSud] = useState<number | null>(null);
  const stats = computeStats(data.sessions);
  const pick = sud === null ? null : suggestFor(sud);
  const starters = ['calm-place', 'butterfly-hug', 'breath-sigh'].map((id) => exerciseById(id)!);

  return (
    <div className="page">
      <header className="page-head">
        <h1>{greeting()}</h1>
        <p className="lead">A few quiet minutes, free for everyone. Check in first, and Calmtide will suggest where to start.</p>
      </header>

      {data.safety.needsSupport && (
        <p className="callout">
          You told us you are carrying a lot. Use these exercises alongside professional support, keep sessions short, and stop at the
          first sign of distress.{' '}
          <button className="link" onClick={() => go({ name: 'learn' })}>
            Support options
          </button>
        </p>
      )}

      <section className="card checkin">
        <Sud value={sud} onChange={setSud} />
        {pick && (
          <div className="suggest">
            <p>{pick.message}</p>
            <div className="grid three">
              {pick.ids.map((id) => (
                <ExerciseCard key={id} ex={exerciseById(id)!} go={go} featured />
              ))}
            </div>
            {sud !== null && sud >= 9 && (
              <p className="hint">
                If this feels unmanageable or you feel unsafe, please reach out to someone now.{' '}
                <button className="link" onClick={() => go({ name: 'learn' })}>
                  See support options
                </button>
              </p>
            )}
          </div>
        )}
      </section>

      {!pick && (
        <section>
          <h2>{data.sessions.length ? 'Good places to start' : 'New here? Start with one of these'}</h2>
          <div className="grid three">
            {starters.map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} go={go} featured />
            ))}
          </div>
        </section>
      )}

      <section className="grid two">
        <button className="card action" onClick={() => go({ name: 'free' })}>
          <Icon name="sway" size={22} />
          <strong>Free practice</strong>
          <span className="card-text">Slow left-right stimulation with your own settings.</span>
        </button>
        <button className="card action" onClick={() => go({ name: 'exercises' })}>
          <Icon name="grid" size={22} />
          <strong>All {EXERCISES.length} exercises</strong>
          <span className="card-text">Resources, breathing and grounding.</span>
        </button>
      </section>

      <section className="grid four stats">
        <div className="stat">
          <strong>{stats.count}</strong>
          <span>sessions</span>
        </div>
        <div className="stat">
          <strong>{stats.minutes}</strong>
          <span>minutes</span>
        </div>
        <div className="stat">
          <strong>{stats.streak}</strong>
          <span>day streak</span>
        </div>
        <div className="stat">
          <strong>{stats.avgDrop === null ? '–' : `${stats.avgDrop > 0 ? '−' : stats.avgDrop < 0 ? '+' : ''}${Math.abs(stats.avgDrop).toFixed(1)}`}</strong>
          <span>average change in distress</span>
        </div>
      </section>

      {(data.resources.calmPlace || data.resources.cueWord || data.resources.strength) && (
        <section className="card resources">
          <h3>Your resources</h3>
          <div className="chips">
            {data.resources.calmPlace && <span className="chip">Calm place · {data.resources.calmPlace}</span>}
            {data.resources.cueWord && <span className="chip">Cue word · “{data.resources.cueWord}”</span>}
            {data.resources.strength && <span className="chip">Strength · {data.resources.strength}</span>}
            {data.resources.container && <span className="chip">Container · {data.resources.container}</span>}
          </div>
        </section>
      )}
    </div>
  );
}

export function Exercises({ go }: { go: Go }) {
  const groups: [Category, string, string][] = [
    ['resource', 'Build resources', 'Imagery paired with slow left-right stimulation. Best when you are fairly settled.'],
    ['breath', 'Breathe', 'Paced breathing. The quickest way to turn the dial down.'],
    ['ground', 'Ground', 'Come back to the present through your body and senses.'],
  ];
  return (
    <div className="page">
      <header className="page-head">
        <h1>Exercises</h1>
        <p className="lead">Each one checks in with you before and after, so you can see what helps.</p>
      </header>
      {groups.map(([cat, title, blurb]) => (
        <section key={cat}>
          <h2>{title}</h2>
          <p className="hint">{blurb}</p>
          <div className="grid three">
            {EXERCISES.filter((e) => e.category === cat).map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} go={go} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
