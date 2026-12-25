import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { leaveOldAddress } from './lib/address';
import { askedLang, detectLang, getLang, missing, setLang } from './lib/i18n';
import { flush, getData, loadStore, update } from './lib/store';
import { themeChosenElsewhere } from './lib/theme';
import { startOfflineSupport } from './lib/update';
import { motionOff, setMotion } from './lib/motion';
import './styles.css';
import './scene.css';

// Lets tests confirm that nothing on screen fell back to English while Arabic is selected.
(window as unknown as { calmtideMissingText: Set<string> }).calmtideMissingText = missing;

setMotion(!motionOff());

async function start(): Promise<void> {
  await loadStore();
  // Day or night view switched on a guide page carries over into the app.
  const theme = themeChosenElsewhere();
  if (theme && theme !== getData().settings.theme) update((d) => ({ ...d, settings: { ...d.settings, theme } }));
  const lang = detectLang(getData().settings.lang);
  await setLang(lang);
  // A language asked for in the address (for example from a guide page in that language) is remembered.
  if (askedLang() && getData().settings.lang !== getLang()) {
    update((d) => ({ ...d, settings: { ...d.settings, lang: getLang() } }));
  }
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}
if (!leaveOldAddress()) void start();

// Make sure the last change is written before the window goes away.
window.addEventListener('beforeunload', () => void flush());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') void flush();
});

// Web build only: cache the app so it keeps working with no connection.
if (import.meta.env.MODE === 'web') startOfflineSupport();
