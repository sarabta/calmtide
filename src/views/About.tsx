import { GUIDES } from '../../web/guide-list';
import { BreatheHero } from '../components/BreatheHero';
import { Glyph, type GlyphName } from '../components/Glyph';
import { Icon } from '../components/Icon';
import { LangSwitch } from '../components/LangSwitch';
import { ShareButton } from '../components/ShareButton';
import { Logo } from '../components/Logo';
import { Scene } from '../components/Scene';
import { ThemeToggle } from '../components/ThemeToggle';
import { Rich } from '../components/Rich';
import { bridge } from '../lib/bridge';
import { CONTACT_EMAIL } from '../lib/contact';
import { getLang, guideNames, t } from '../lib/i18n';

const SOURCE = 'https://github.com/sarabta/calmtide';
/** Set to true once the first desktop release has been published on GitHub, so the buttons have files to point at. */
const DESKTOP_RELEASED = false;
const DOWNLOAD = `${SOURCE}/releases/latest/download/`;
const DOWNLOADS: [string, string][] = [
  ['Windows', 'Calmtide-win-x64.exe'],
  ['Mac (Apple chip)', 'Calmtide-mac-arm64.dmg'],
  ['Mac (Intel)', 'Calmtide-mac-x64.dmg'],
  ['Linux', 'Calmtide-linux-x86_64.AppImage'],
];

const INSIDE: [string, string][] = [
  [
    'Slow left-right exercises',
    'Calm place, butterfly hug, container, light stream and more: the steadying skills EMDR therapists teach, paired with a slow moving dot, stereo tones or your own taps.',
  ],
  ['Breathing that works in minutes', 'Cyclic sighing, coherent breathing and box breathing, with a pacer you can follow with your eyes closed.'],
  ['Grounding for the hard moments', 'A 5-4-3-2-1 senses exercise, and a Stop & ground button that is always one tap away.'],
  [
    'A check-in that guides you',
    'Rate how you feel from 0 to 10 and Calmtide suggests where to start. Rate again afterwards to see what helps you.',
  ],
  [
    'A screen for therapy sessions',
    'Therapists can use the faster settings with clients, in person or over a video call, with a simple log for ratings.',
  ],
];

/** The moving picture beside each line of INSIDE, in the same order. */
const INSIDE_GLYPHS: GlyphName[] = ['sway', 'breath', 'ground', 'checkin', 'pair'];

/** Ways in by feeling rather than by technique. Each goes to the exercise named, after the safety check. */
const FEELINGS: { id: string; kind: GlyphName; title: string; text: string }[] = [
  { id: 'breath-sigh', kind: 'breath', title: 'My body is racing', text: 'Two breaths in, one long breath out.' },
  { id: 'butterfly-hug', kind: 'sway', title: 'My thoughts will not stop', text: 'Slow taps, one side and then the other.' },
  { id: 'grounding', kind: 'ground', title: 'Everything is too much', text: 'Come back to the room through your senses.' },
  { id: 'breath-478', kind: 'night', title: 'I cannot sleep', text: 'In for four, hold for seven, out for eight.' },
];

const FREE_MEANS = ['No subscription', 'No account or sign-up', 'No adverts', 'No trial that runs out', 'Nothing locked behind a payment'];

const WHO = [
  '**Anyone who feels anxious, tense or overwhelmed** and wants something practical to do about it right now.',
  '**Therapists, counsellors, teachers and community workers** are welcome to use it with the people they support, in clinics, schools, youth centres and online. No licence or permission is needed.',
];

/**
 * The public face of Calmtide: who it is for and why it is free.
 * Shown to first-time visitors of the website (with a Start button), and as the About page inside the app.
 */
export function About({ onStart }: { onStart?: (exercise?: string) => void }) {
  const landing = !!onStart;
  // The recorded tour exists in these languages; anyone else gets the English one.
  const tour = (['en', 'ar', 'es', 'fr'] as string[]).includes(getLang()) ? getLang() : 'en';

  return (
    <div className={`about ${landing ? 'is-landing' : ''}`}>
      <BreatheHero
        nav={
          landing && (
            <header className="about-nav">
              <div className="brand">
                <Logo size={30} />
                Calmtide
              </div>
              <div className="row">
                <ThemeToggle />
                <LangSwitch />
                <button className="btn primary" onClick={() => onStart?.()}>
                  {t('Start now')}
                </button>
              </div>
            </header>
          )
        }
      >
        <div className="about-hero-text">
          <p className="eyebrow">{t('Free for everyone')}</p>
          <h1>{t('Calm for an anxious mind, without a subscription.')}</h1>
          <p className="lead">
            {t(
              'Calmtide is a free tool for easing anxiety: slow left-right exercises drawn from EMDR practice, paced breathing and grounding. Open it and begin. Nobody asks for your email or your card.',
            )}
          </p>
          <div className="row wrap">
            {landing ? (
              <>
                <button className="btn primary big" onClick={() => onStart?.()} autoFocus>
                  {t('Start now, it is free')} <Icon name="arrow" />
                </button>
                <ShareButton className="btn ghost big" label={t('Share')} />
              </>
            ) : (
              <ShareButton className="btn primary big" />
            )}
          </div>
          <ul className="about-facts">
            <li>
              <Icon name="check" size={16} /> {t('Free, with no sign-up')}
            </li>
            <li>
              <Icon name="lock" size={16} /> {t('Private: nothing you enter leaves {place}', { place: t(bridge.place) })}
            </li>
            <li>
              <Icon name="check" size={16} /> {t('Works offline, on phone or computer')}
            </li>
          </ul>
        </div>
      </BreatheHero>

      {landing && (
        <section className="feelings">
          <h2>{t('What is it like right now?')}</h2>
          <div className="feelings-grid">
            {FEELINGS.map((f) => (
              <button key={f.id} className={`feeling tone-${f.kind}`} onClick={() => onStart(f.id)}>
                <Glyph name={f.kind} />
                <strong>{t(f.title)}</strong>
                <span>{t(f.text)}</span>
              </button>
            ))}
          </div>
          <p className="hint">{t('A short safety check comes first. It takes under a minute.')}</p>
        </section>
      )}

      {!bridge.isDesktop && (
        <section className="about-split">
          <h2>{t('See it in one minute')}</h2>
          <div>
            <video className="about-video" controls playsInline preload="none" poster={`./video/poster-${tour}.jpg`} src={`./video/calmtide-demo-${tour}.mp4`} />
            <p>{t('A short tour of the exercises. The video is silent, with captions.')}</p>
          </div>
        </section>
      )}

      <section className="about-split band">
        <h2>{t('Why it is free')}</h2>
        <div>
          <p>
            {t(
              'Tools like this usually sit behind a monthly fee. Anxiety does not check whether you can afford one. Calmtide was made so that anyone, anywhere, can have a few steadying minutes when they need them, whatever their means.',
            )}
          </p>
          <p>{t('It is free today and it will stay free. That means:')}</p>
          <ul className="about-ticks">
            {FREE_MEANS.map((line) => (
              <li key={line}>
                <Icon name="check" size={16} /> {t(line)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-inside">
        <h2>{t('What is inside')}</h2>
        <dl className="about-list">
          {INSIDE.map(([title, text], i) => (
            <div key={title} className={`tone-${INSIDE_GLYPHS[i]}`}>
              <Glyph name={INSIDE_GLYPHS[i]!} />
              <dt>{t(title)}</dt>
              <dd>{t(text)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-split">
        <h2>{t('Who it is for')}</h2>
        <div>
          {WHO.map((line) => (
            <p key={line}>
              <Rich text={t(line)} />
            </p>
          ))}
          <p>
            <Rich
              text={
                bridge.isDesktop
                  ? t('**Organisations** can share the address freely: calmtide.org.')
                  : t('**Organisations** can share the address freely. It also installs to a phone’s home screen like an app.')
              }
            />
          </p>
        </div>
      </section>

      <section className="about-split">
        <h2>{t('Honest about what it is')}</h2>
        <div>
          <p>
            {t(
              'Calmtide is a self-care tool, not therapy and not medical care. It offers the calming, preparatory side of EMDR only and never asks you to bring up a distressing memory. Working through trauma belongs with a trained professional.',
            )}
          </p>
          <p>
            {t(
              'The evidence is explained plainly inside the app, including where it is thin. If you are in danger or thinking about ending your life, call your local emergency number now.',
            )}
          </p>
        </div>
      </section>

      <section className="about-split">
        <h2>{t('Private by design')}</h2>
        <div>
          <p>
            {t('There are no accounts and no adverts. Everything you enter stays on {place}, and you can export or erase it at any time.', {
              place: t(bridge.place),
            })}
          </p>
          {bridge.isDesktop ? (
            <p>
              {t('The code is open for anyone to inspect:')} <span className="mono selectable">github.com/sarabta/calmtide</span>
            </p>
          ) : (
            <p>
              {t('The code is open for anyone to inspect:')}{' '}
              <a className="link" href={SOURCE} target="_blank" rel="noreferrer noopener">
                {t('source on GitHub')}
              </a>
              {' · '}
              <a className="link" href={getLang() === 'en' ? './privacy.html' : `./privacy-${getLang()}.html`}>
                {t('Privacy details')}
              </a>
            </p>
          )}
        </div>
      </section>

      {!bridge.isDesktop && DESKTOP_RELEASED && (
        <section className="about-split">
          <h2>{t('Desktop app')}</h2>
          <div>
            <p>
              {t('Prefer an app on your computer? The desktop version is the same tool, free, and keeps its data in an encrypted file on your machine.')}
            </p>
            <div className="row wrap">
              {DOWNLOADS.map(([label, file]) => (
                <a key={file} className="btn" href={DOWNLOAD + file}>
                  {t(label)}
                </a>
              ))}
            </div>
            <p className="hint">{t('The downloads are not code-signed, so Windows and macOS show a warning the first time you open them.')}</p>
          </div>
        </section>
      )}

      {!bridge.isDesktop && (
        <section className="about-split">
          <h2>{t('Guides')}</h2>
          <div>
            <ul className="about-guides">
              {(guideNames() ?? GUIDES).map((g) => (
                <li key={g.slug}>
                  <a className="link" href={getLang() === 'en' ? `./${g.slug}/` : `./${getLang()}/${g.slug}/`}>
                    {g.title}
                  </a>
                  <span>{g.blurb}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="about-split">
        <h2>{t('Contact')}</h2>
        <div>
          <p>
            {t('Questions, corrections or ideas about Calmtide? Write to us:')}{' '}
            {bridge.isDesktop ? (
              <span className="mono selectable">{CONTACT_EMAIL}</span>
            ) : (
              <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
                <bdi>{CONTACT_EMAIL}</bdi>
              </a>
            )}
          </p>
          <p>
            {t(
              'We cannot give therapy, medical advice or urgent help by email, and a reply may take some time. If you are in danger, call your local emergency number now.',
            )}
          </p>
        </div>
      </section>

      {landing && (
        <section className="about-cta">
          <Scene />
          <h2>{t('Take a few quiet minutes.')}</h2>
          <button className="btn primary big" onClick={() => onStart?.()}>
            {t('Start now, it is free')} <Icon name="arrow" />
          </button>
          <p className="hint">{t('A short safety check comes first. It takes under a minute.')}</p>
        </section>
      )}

      <footer className="about-foot">
        <span>{t('Calmtide · free for everyone · calmtide.org')}</span>
        {!bridge.isDesktop && (
          <a className="link" href="./tv/">
            {t('Calmtide for TV')}
          </a>
        )}
        <span>{t('Not a medical device. Does not diagnose, treat or cure any condition.')}</span>
      </footer>
    </div>
  );
}
