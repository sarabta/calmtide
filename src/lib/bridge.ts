import type { CalmtideApi } from '../../electron/preload';

/**
 * One interface to the host. Inside Electron this is the preload bridge; in a plain
 * browser (development, tests) it falls back to web equivalents so the UI still runs.
 */

const native = (window as unknown as { calmtide?: CalmtideApi }).calmtide;
const LS_KEY = 'calmtide-data';

let wakeLock: { release(): Promise<void> } | null = null;

export const bridge = {
  isDesktop: !!native,
  /** How to refer to where the data lives, in the interface text. */
  place: native ? 'this computer' : 'this device',

  async load(): Promise<string | null> {
    return native ? native.loadData() : localStorage.getItem(LS_KEY);
  },

  async save(json: string): Promise<void> {
    if (native) await native.saveData(json);
    else localStorage.setItem(LS_KEY, json);
  },

  async clear(): Promise<void> {
    if (native) await native.clearData();
    else localStorage.removeItem(LS_KEY);
  },

  async exportFile(name: string, content: string): Promise<boolean> {
    if (native) return native.exportData(name, content);
    const url = URL.createObjectURL(new Blob([content], { type: 'text/plain' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = name;
    a.click();
    URL.revokeObjectURL(url);
    return true;
  },

  async info(): Promise<{ version: string; encrypted: boolean; platform: string }> {
    return (await native?.info()) ?? { version: 'web', encrypted: false, platform: 'web' };
  },

  async keepAwake(on: boolean): Promise<void> {
    if (native) {
      await native.keepAwake(on);
      return;
    }
    try {
      if (on && !wakeLock) {
        wakeLock = await (navigator as unknown as { wakeLock: { request(t: string): Promise<typeof wakeLock> } }).wakeLock.request('screen');
      } else if (!on && wakeLock) {
        await wakeLock.release();
        wakeLock = null;
      }
    } catch {
      /* wake lock is a nicety */
    }
  },

  async setFullscreen(on: boolean): Promise<void> {
    if (native) {
      await native.setFullscreen(on);
      return;
    }
    try {
      if (on) await document.documentElement.requestFullscreen();
      else if (document.fullscreenElement) await document.exitFullscreen();
    } catch {
      /* ignored */
    }
  },

  onFullscreenChanged(cb: (on: boolean) => void): () => void {
    if (native) return native.onFullscreenChanged(cb);
    const listener = () => cb(!!document.fullscreenElement);
    document.addEventListener('fullscreenchange', listener);
    return () => document.removeEventListener('fullscreenchange', listener);
  },
};
