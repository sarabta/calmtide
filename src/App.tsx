import { useEffect, useState } from 'react';
import { ContactAddress } from './components/ContactAddress';
import { Icon } from './components/Icon';
import { LangSwitch } from './components/LangSwitch';
import { Logo } from './components/Logo';
import { Onboarding } from './components/Onboarding';
import { ThemeToggle } from './components/ThemeToggle';
import { exerciseById } from './content/exercises';
import { bridge } from './lib/bridge';
import { useData } from './lib/store';
import { applyTheme } from './lib/theme';
import { setBusy } from './lib/update';
import { About } from './views/About';
import { Exercises, Home } from './views/Home';
import { Learn } from './views/Learn';
import { Practice } from './views/Practice';
import { Progress } from './views/Progress';
import { Runner } from './views/Runner';
import { Settings } from './views/Settings';
import { t } from './lib/i18n';

export type View =
  | { name: 'home' }
  | { name: 'exercises' }
  | { name: 'run'; id: string }
  | { name: 'free' }
  | { name: 'clinician' }
  | { name: 'progress' }
  | { name: 'learn' }
  | { name: 'about' }
  | { name: 'settings' };

export type Go = (view: View) => void;

/** Guide pages link straight to an exercise with /?start=<id>; read it once, then tidy the address. */
function readStart(): View | null {
  const params = new URLSearchParams(window.location.search);
  const start = params.get('start');
  if (!start) return null;
  // Remove only our marker; anything else in the address stays.
  params.delete('start');
  const rest = params.toString();
  window.history.replaceState(null, '', window.location.pathname + (rest ? `?${rest}` : ''));
  if (start === 'free') return { name: 'free' };
  // The page for therapists links to the in-session screen, which still asks for its own confirmation.
  if (start === 'clinician') return { name: 'clinician' };
  return exerciseById(start) ? { name: 'run', id: start } : null;
}
// Read when the app is first drawn, not when this file loads: an older ?lang= address moves on before that, and has to
// take ?start= with it (see leaveOldAddress).
let start: View | null | undefined;
const startView = (): View | null => (start === undefined ? (start = readStart()) : start);

const NAV: { name: Exclude<View['name'], 'run'>; label: string; icon: string }[] = [
  { name: 'home', label: 'Home', icon: 'home' },
  { name: 'exercises', label: 'Exercises', icon: 'grid' },
  { name: 'free', label: 'Free practice', icon: 'sway' },
  { name: 'progress', label: 'Progress', icon: 'chart' },
  { name: 'clinician', label: 'With my therapist', icon: 'pair' },
  { name: 'learn', label: 'Learn & safety', icon: 'book' },
  { name: 'about', label: 'About', icon: 'heart' },
  { name: 'settings', label: 'Settings', icon: 'cog' },
];

export function App() {
  const data = useData();
  const [view, setView] = useState<View>(() => startView() ?? { name: 'home' });
  const [runKey, setRunKey] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  // Someone arriving from a guide has already read what Calmtide is, so skip the front page for them.
  const [entered, setEntered] = useState(() => startView() !== null);

  const go: Go = (v) => {
    setView(v);
    setRunKey((k) => k + 1);
    setMenuOpen(false);
    window.scrollTo(0, 0);
  };

  // Theme: explicit choice, or follow the operating system.
  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: light)');
    const apply = () => applyTheme(data.settings.theme);
    apply();
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [data.settings.theme]);

  // A new release of the website never reloads the page under someone who is mid-exercise or mid-setup.
  const occupied = view.name === 'run' || view.name === 'free' || view.name === 'clinician' || (!data.onboardedAt && entered);
  useEffect(() => {
    setBusy(occupied);
  }, [occupied]);

  if (!data.onboardedAt) {
    // Website visitors first see what Calmtide is and that it is free; the desktop app goes straight to setup.
    if (!bridge.isDesktop && !entered) {
      const enter = (exercise?: string) => {
        if (exercise) setView({ name: 'run', id: exercise });
        setEntered(true);
      };
      return <About onStart={enter} />;
    }
    return <Onboarding startPage={bridge.isDesktop ? 0 : 1} />;
  }

  if (view.name === 'run') return <Runner key={runKey} id={view.id} go={go} />;

  return (
    <div className={`shell ${menuOpen ? 'menu-open' : ''}`}>
      <header className="topbar">
        <div className="brand">
          <Logo />
          {t('Calmtide')}
        </div>
        <div className="row tight">
          <LangSwitch />
          <ThemeToggle />
          <button className="btn ghost icon" aria-label={t('Menu')} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? 'x' : 'menu'} size={22} />
          </button>
        </div>
      </header>
      <nav className="sidebar" aria-label={t('Main')}>
        <div className="brand">
          <Logo />
          {t('Calmtide')}
        </div>
        {NAV.map((item) => (
          <button
            key={item.name}
            className={`nav-item ${view.name === item.name ? 'on' : ''}`}
            aria-current={view.name === item.name ? 'page' : undefined}
            onClick={() => go({ name: item.name } as View)}
          >
            <Icon name={item.icon} /> {t(item.label)}
          </button>
        ))}
        <div className="sidebar-tools">
          <LangSwitch />
          <ThemeToggle />
        </div>
        <p className="sidebar-foot">
          <Icon name="mail" size={14} /> <ContactAddress />
        </p>
        <p className="sidebar-foot">
          <Icon name="lock" size={14} />{' '}{t('Free, private and offline')}
        </p>
      </nav>
      <main className="main">
        {view.name === 'home' && <Home go={go} />}
        {view.name === 'exercises' && <Exercises go={go} />}
        {view.name === 'free' && <Practice key={`free-${runKey}`} mode="self" go={go} />}
        {view.name === 'clinician' && <Practice key={`clin-${runKey}`} mode="clinician" go={go} />}
        {view.name === 'progress' && <Progress />}
        {view.name === 'learn' && <Learn />}
        {view.name === 'about' && <About />}
        {view.name === 'settings' && <Settings />}
      </main>
    </div>
  );
}
