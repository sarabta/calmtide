import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { detectLang, missing, setLang } from './lib/i18n';
import { flush, getData, loadStore } from './lib/store';
import './styles.css';

// Lets tests confirm that nothing on screen fell back to English while Arabic is selected.
(window as unknown as { calmtideMissingText: Set<string> }).calmtideMissingText = missing;

void loadStore().then(() => {
  setLang(detectLang(getData().settings.lang));
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
});

// Make sure the last change is written before the window goes away.
window.addEventListener('beforeunload', () => void flush());
document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'hidden') void flush();
});

// Web build only: cache the app so it keeps working with no connection.
if (import.meta.env.MODE === 'web' && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => void navigator.serviceWorker.register('./sw.js').catch(() => undefined));
}
