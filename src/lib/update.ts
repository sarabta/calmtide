/* Web build only: keeps the offline copy working, and makes sure a new release replaces an old one.
 *
 * Browsers hold on to an installed site for a long time. Safari on a phone in particular brings a
 * tab back exactly as it was left, sometimes days later. So this asks for the new release whenever
 * the page is opened or comes back into view, and reloads once when one has arrived — but never in
 * the middle of an exercise.
 */

import { at } from './address';

let busy = false;
let waiting = false;

function reloadIfSafe(): void {
  if (!waiting || busy) return;
  waiting = false;
  window.location.reload();
}

/** Called by the app while an exercise is on screen, so a reload never interrupts one. */
export function setBusy(value: boolean): void {
  busy = value;
  reloadIfSafe();
}

export function startOfflineSupport(): void {
  if (!('serviceWorker' in navigator)) return;
  const sw = navigator.serviceWorker;
  // No worker in charge yet means a first visit: the worker taking over then is not a new release.
  let hadWorker = sw.controller !== null;

  sw.addEventListener('controllerchange', () => {
    if (hadWorker) {
      waiting = true;
      reloadIfSafe();
    }
    hadWorker = true;
  });

  const check = () => void sw.getRegistration().then((registration) => registration?.update()).catch(() => undefined);

  window.addEventListener('load', () => {
    // 'none': the check for a new release always goes to the network, never to the browser's own cache.
    void sw.register(at('sw.js'), { updateViaCache: 'none' }).then(check).catch(() => undefined);
  });
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') check();
  });
  // A page restored from the back/forward cache does not load again, so check there too.
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) check();
  });
}
