import { useSyncExternalStore } from 'react';
import { followLang } from './address';
import { bridge } from './bridge';
import { setLang, type Lang } from './i18n';
import { migrate } from './data';
import { defaultData, type AppData, type SessionRecord } from './types';

/**
 * A single small store. Everything the person does stays in one JSON document that the
 * main process writes to their own machine (encrypted where the OS supports it).
 */

let data: AppData = defaultData();
let loaded = false;
const listeners = new Set<() => void>();
let saveTimer: number | undefined;

function emit(): void {
  for (const l of listeners) l();
}

export async function loadStore(): Promise<void> {
  try {
    const text = await bridge.load();
    data = migrate(text ? JSON.parse(text) : null);
  } catch {
    data = defaultData();
  }
  loaded = true;
  emit();
}

export async function flush(): Promise<void> {
  window.clearTimeout(saveTimer);
  saveTimer = undefined;
  // Leaving before the saved data was read (an older ?lang= address moves on at once) must not write blanks over it.
  if (!loaded) return;
  await bridge.save(JSON.stringify(data));
}

export function update(fn: (d: AppData) => AppData): void {
  data = fn(data);
  emit();
  window.clearTimeout(saveTimer);
  saveTimer = window.setTimeout(() => void flush(), 250);
}

/** Switch the interface language now and remember the choice. */
export function chooseLang(lang: Lang): void {
  // The words arrive first, then the saved choice changes, which redraws the screen in the new language.
  void setLang(lang).then(() => {
    followLang();
    update((d) => ({ ...d, settings: { ...d.settings, lang } }));
  });
}

export function getData(): AppData {
  return data;
}

export function useData(): AppData {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => data,
  );
}

export function isLoaded(): boolean {
  return loaded;
}

export function addSession(rec: SessionRecord): void {
  update((d) => ({ ...d, sessions: [...d.sessions, rec] }));
}

export async function eraseEverything(): Promise<void> {
  window.clearTimeout(saveTimer);
  await bridge.clear();
  data = defaultData();
  emit();
}

export function newId(): string {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export { computeStats, migrate, toCsv, type Stats } from './data';
