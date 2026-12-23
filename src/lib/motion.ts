/* Moving scenery on or off. Off means the picture stays and nothing in it moves; breathing with the pacer still works. */
const KEY = 'calmtide-motion';

/** The visitor's device asks for less motion: the scenery is already still, so there is nothing to switch. */
export const prefersStill = (): boolean => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function motionOff(): boolean {
  try {
    return localStorage.getItem(KEY) === 'off';
  } catch {
    return false;
  }
}

export function setMotion(on: boolean): void {
  document.documentElement.dataset.motion = on ? 'on' : 'off';
  try {
    if (on) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, 'off');
  } catch {
    // Storage can be unavailable (private browsing); the choice still holds for this visit.
  }
}
