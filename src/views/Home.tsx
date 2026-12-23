import { useState } from 'react';
import type { Go } from '../App';
import { ContactAddress } from '../components/ContactAddress';
import { Glyph, type GlyphName } from '../components/Glyph';
import { Icon } from '../components/Icon';
import { Scene } from '../components/Scene';
import { Sud } from '../components/Sud';
import { allExercises, exerciseById, suggestFor, type Category, type Exercise } from '../content/exercises';
import { computeStats, useData } from '../lib/store';
import { t } from '../lib/i18n';

const CATEGORY_LABEL: Record<Category, string> = { resource: 'Resource', breath: 'Breathing', ground: 'Grounding' };

const CATEGORY_GLYPH: Record<Category, GlyphName> = { resource: 'place', breath: 'breath', ground: 'ground' };
/** Exercises whose movement says more than their category does. */
const OWN_GLYPH: Record<string, GlyphName> = { 'butterfly-hug': 'sway', 'breath-478': 'night' };

export function ExerciseCard({ ex, go, featured }: { ex: Exercise; go: Go; featured?: boolean }) {
  const glyph = OWN_GLYPH[ex.id] ?? CATEGORY_GLYPH[ex.category];
  return (
    <button className={`card exercise tone-${glyph} ${featured ? 'featured' : ''}`} onClick={() => go({ name: 'run', id: ex.id })}>
      <span className="card-top">
        <span className={`tag tag-${ex.category}`}>{t(CATEGORY_LABEL[ex.category])}</span>
        <Glyph name={glyph} />
      </span>
      <strong>{ex.title}</strong>
      <span className="card-text">{featured ? ex.goodFor : ex.tagline}</span>
      <span className="card-foot">
        {ex.minutes}{' '}{t('min')}{' '}<Icon name="arrow" size={16} />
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
      <header className="page-head home-head">
        <Scene />
        <h1>{t(greeting())}</h1>
        <p className="lead">{t('A few quiet minutes, free for everyone. Check in first, and Calmtide will suggest where to start.')}</p>
      </header>

      {data.safety.needsSupport && (
        <p className="callout">
          {t('You told us you are carrying a lot. Use these exercises alongside professional support, keep sessions short, and stop at the first sign of distress.')}{' '}
          <button className="link" onClick={() => go({ name: 'learn' })}>
            {t('Support options')}
          </button>
        </p>
      )}

      <section className="card checkin">
        <Sud value={sud} onChange={setSud} />
        {pick && (
          <div className="suggest">
            <p>{t(pick.message)}</p>
            <div className="grid three">
              {pick.ids.map((id) => (
                <ExerciseCard key={id} ex={exerciseById(id)!} go={go} featured />
              ))}
            </div>
            {sud !== null && sud >= 9 && (
              <p className="hint">
                {t('If this feels unmanageable or you feel unsafe, please reach out to someone now.')}{' '}
                <button className="link" onClick={() => go({ name: 'learn' })}>
                  {t('See support options')}
                </button>
              </p>
            )}
          </div>
        )}
      </section>

      {!pick && (
        <section>
          <h2>{data.sessions.length ? t('Good places to start') : t('New here? Start with one of these')}</h2>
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
          <strong>{t('Free practice')}</strong>
          <span className="card-text">{t('Slow left-right stimulation with your own settings.')}</span>
        </button>
        <button className="card action" onClick={() => go({ name: 'exercises' })}>
          <Icon name="grid" size={22} />
          <strong>{t('All {n} exercises', { n: allExercises().length })}</strong>
          <span className="card-text">{t('Resources, breathing and grounding.')}</span>
        </button>
      </section>

      <section className="grid four stats">
        <div className="stat">
          <strong>{stats.count}</strong>
          <span>{t('sessions')}</span>
        </div>
        <div className="stat">
          <strong>{stats.minutes}</strong>
          <span>{t('minutes')}</span>
        </div>
        <div className="stat">
          <strong>{stats.streak}</strong>
          <span>{t('day streak')}</span>
        </div>
        <div className="stat">
          <strong>{stats.avgDrop === null ? '–' : `${stats.avgDrop > 0 ? '−' : stats.avgDrop < 0 ? '+' : ''}${Math.abs(stats.avgDrop).toFixed(1)}`}</strong>
          <span>{t('average change in distress')}</span>
        </div>
      </section>

      {(data.resources.calmPlace || data.resources.cueWord || data.resources.strength) && (
        <section className="card resources">
          <h3>{t('Your resources')}</h3>
          <div className="chips">
            {data.resources.calmPlace && <span className="chip">{t('Calm place ·')}{' '}{data.resources.calmPlace}</span>}
            {data.resources.cueWord && <span className="chip">{t('Cue word · “')}{data.resources.cueWord}”</span>}
            {data.resources.strength && <span className="chip">{t('Strength ·')}{' '}{data.resources.strength}</span>}
            {data.resources.container && <span className="chip">{t('Container ·')}{' '}{data.resources.container}</span>}
          </div>
        </section>
      )}

      <p className="hint home-contact">
        <Icon name="mail" size={16} />
        <span>
          {t('Questions about Calmtide?')} <ContactAddress />
        </span>
      </p>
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
        <h1>{t('Exercises')}</h1>
        <p className="lead">{t('Each one checks in with you before and after, so you can see what helps.')}</p>
      </header>
      {groups.map(([cat, title, blurb]) => (
        <section key={cat}>
          <h2>{t(title)}</h2>
          <p className="hint">{t(blurb)}</p>
          <div className="grid three">
            {allExercises().filter((e) => e.category === cat).map((ex) => (
              <ExerciseCard key={ex.id} ex={ex} go={go} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
