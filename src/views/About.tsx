import { useState } from 'react';
import { Icon } from '../components/Icon';
import { GUIDES } from '../../web/guide-list';
import { bridge } from '../lib/bridge';

const SITE = 'https://calmtide.org';
const SOURCE = 'https://github.com/sarabta/calmtide';

const INSIDE: { title: string; text: string }[] = [
  {
    title: 'Slow left-right exercises',
    text: 'Calm place, butterfly hug, container, light stream and more: the steadying skills EMDR therapists teach, paired with a slow moving dot, stereo tones or your own taps.',
  },
  {
    title: 'Breathing that works in minutes',
    text: 'Cyclic sighing, coherent breathing and box breathing, with a pacer you can follow with your eyes closed.',
  },
  {
    title: 'Grounding for the hard moments',
    text: 'A 5-4-3-2-1 senses exercise, and a Stop & ground button that is always one tap away.',
  },
  {
    title: 'A check-in that guides you',
    text: 'Rate how you feel from 0 to 10 and Calmtide suggests where to start. Rate again afterwards to see what helps you.',
  },
  {
    title: 'A screen for therapy sessions',
    text: 'Therapists can use the faster settings with clients, in person or over a video call, with a simple log for ratings.',
  },
];

const FREE_MEANS = ['No subscription', 'No account or sign-up', 'No adverts', 'No trial that runs out', 'Nothing locked behind a payment'];

/**
 * The public face of Calmtide: who it is for and why it is free.
 * Shown to first-time visitors of the website (with a Start button), and as the About page inside the app.
 */
export function About({ onStart }: { onStart?: () => void }) {
  const [copied, setCopied] = useState(false);
  const landing = !!onStart;

  const share = async () => {
    const data = { title: 'Calmtide', text: 'A free tool to ease anxiety: slow left-right exercises, breathing and grounding.', url: SITE };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
      await navigator.clipboard.writeText(SITE);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      /* cancelled, or not allowed here: the address is printed on the page anyway */
    }
  };

  return (
    <div className={`about ${landing ? 'is-landing' : ''}`}>
      {landing && (
        <header className="about-nav">
          <div className="brand">
            <span className="brand-mark" aria-hidden="true" />
            Calmtide
          </div>
          <button className="btn primary" onClick={onStart}>
            Start now
          </button>
        </header>
      )}

      <section className="about-hero">
        <div className="about-hero-text">
          <p className="eyebrow">Free for everyone</p>
          <h1>Calm for an anxious mind, without a subscription.</h1>
          <p className="lead">
            Calmtide is a free tool for easing anxiety: slow left-right exercises drawn from EMDR practice, paced breathing and
            grounding. Open it and begin. Nobody asks for your email or your card.
          </p>
          <div className="row wrap">
            {landing ? (
              <button className="btn primary big" onClick={onStart} autoFocus>
                Start now, it is free <Icon name="arrow" />
              </button>
            ) : (
              !bridge.isDesktop && (
                <button className="btn primary big" onClick={() => void share()}>
                  {copied ? 'Link copied' : 'Share Calmtide'} <Icon name={copied ? 'check' : 'arrow'} />
                </button>
              )
            )}
          </div>
          <ul className="about-facts">
            <li>
              <Icon name="check" size={16} /> Free, with no sign-up
            </li>
            <li>
              <Icon name="lock" size={16} /> Private: nothing leaves {bridge.place}
            </li>
            <li>
              <Icon name="check" size={16} /> Works offline, on phone or computer
            </li>
          </ul>
        </div>

        <div className="about-demo" aria-hidden="true">
          <div className="about-demo-dot" />
          <span>slow · left · right</span>
        </div>
      </section>

      <section className="about-split">
        <h2>Why it is free</h2>
        <div>
          <p>
            Tools like this usually sit behind a monthly fee. Anxiety does not check whether you can afford one. Calmtide was made so
            that anyone, anywhere, can have a few steadying minutes when they need them, whatever their means.
          </p>
          <p>It is free today and it will stay free. That means:</p>
          <ul className="about-ticks">
            {FREE_MEANS.map((line) => (
              <li key={line}>
                <Icon name="check" size={16} /> {line}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about-split">
        <h2>What is inside</h2>
        <dl className="about-list">
          {INSIDE.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="about-split">
        <h2>Who it is for</h2>
        <div>
          <p>
            <strong>Anyone who feels anxious, tense or overwhelmed</strong> and wants something practical to do about it right now.
          </p>
          <p>
            <strong>Therapists, counsellors, teachers and community workers</strong> are welcome to use it with the people they
            support, in clinics, schools, youth centres and online. No licence or permission is needed.
          </p>
          <p>
            <strong>Organisations</strong> can share the address freely
            {bridge.isDesktop ? (
              <>
                : <span className="mono selectable">calmtide.org</span>.
              </>
            ) : (
              '. It also installs to a phone’s home screen like an app.'
            )}
          </p>
        </div>
      </section>

      <section className="about-split">
        <h2>Honest about what it is</h2>
        <div>
          <p>
            Calmtide is a self-care tool, not therapy and not medical care. It offers the calming, preparatory side of EMDR only and
            never asks you to bring up a distressing memory. Working through trauma belongs with a trained professional.
          </p>
          <p>
            The evidence is explained plainly inside the app, including where it is thin. If you are in danger or thinking about
            ending your life, call your local emergency number now.
          </p>
        </div>
      </section>

      <section className="about-split">
        <h2>Private by design</h2>
        <div>
          <p>
            There are no accounts, no analytics and no tracking. Everything you enter stays on {bridge.place}, and you can export or
            erase it at any time.
          </p>
          <p>
            The code is open for anyone to inspect
            {bridge.isDesktop ? (
              <>
                {' '}
                at <span className="mono selectable">github.com/sarabta/calmtide</span>.
              </>
            ) : (
              <>
                :{' '}
                <a className="link" href={SOURCE} target="_blank" rel="noreferrer noopener">
                  source on GitHub
                </a>
                .{' '}
                <a className="link" href="./privacy.html">
                  Privacy details
                </a>
                .
              </>
            )}
          </p>
        </div>
      </section>

      {!bridge.isDesktop && (
        <section className="about-split">
          <h2>Guides</h2>
          <ul className="about-guides">
            {GUIDES.map((g) => (
              <li key={g.slug}>
                <a className="link" href={`./${g.slug}/`}>
                  {g.title}
                </a>
                <span>{g.blurb}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {landing && (
        <section className="about-cta">
          <h2>Take a few quiet minutes.</h2>
          <button className="btn primary big" onClick={onStart}>
            Start now, it is free <Icon name="arrow" />
          </button>
          <p className="hint">A short safety check comes first. It takes under a minute.</p>
        </section>
      )}

      <footer className="about-foot">
        <span>Calmtide · free for everyone · calmtide.org</span>
        <span>Not a medical device. Does not diagnose, treat or cure any condition.</span>
      </footer>
    </div>
  );
}
