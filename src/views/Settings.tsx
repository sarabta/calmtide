import { useEffect, useState } from 'react';
import { LookPanel, Toggle } from '../components/LookPanel';
import { Modal } from '../components/Support';
import { bridge } from '../lib/bridge';
import { eraseEverything, update, useData } from '../lib/store';
import { DEFAULT_LOOK, type ThemeKind } from '../lib/types';

export function Settings() {
  const data = useData();
  const [info, setInfo] = useState<{ version: string; encrypted: boolean; platform: string } | null>(null);
  const [confirmErase, setConfirmErase] = useState(false);

  useEffect(() => {
    void bridge.info().then(setInfo);
  }, []);

  const setSafety = (patch: Partial<typeof data.safety>) => update((d) => ({ ...d, safety: { ...d.safety, ...patch } }));
  const editResource = (key: keyof typeof data.resources, value: string) =>
    update((d) => ({ ...d, resources: { ...d.resources, [key]: value } }));

  return (
    <div className="page">
      <header className="page-head">
        <h1>Settings</h1>
      </header>

      <div className="grid two top">
        <div className="stack">
          <section className="card">
            <h3>Appearance</h3>
            <label className="select">
              <span className="field-label">Theme</span>
              <select
                value={data.settings.theme}
                onChange={(e) => update((d) => ({ ...d, settings: { ...d.settings, theme: e.target.value as ThemeKind } }))}
              >
                <option value="dark">Dark (easier on the eyes for dot-following)</option>
                <option value="light">Light</option>
                <option value="system">Match my device</option>
              </select>
            </label>
            <Toggle
              label="Larger guidance text"
              checked={data.settings.largeText}
              onChange={(v) => update((d) => ({ ...d, settings: { ...d.settings, largeText: v } }))}
            />
          </section>

          <section className="card">
            <h3>Safety profile</h3>
            <Toggle
              label="Seizure history or sensitivity to moving light"
              checked={data.safety.photosensitive}
              onChange={(v) => {
                setSafety({ photosensitive: v });
                if (v) update((d) => ({ ...d, settings: { ...d.settings, look: { ...d.settings.look, visual: false, audio: true } } }));
              }}
              hint="Switches the moving dot off; sound and self-tapping remain"
            />
            <Toggle
              label="Remind me to use this alongside professional support"
              checked={data.safety.needsSupport}
              onChange={(v) => setSafety({ needsSupport: v })}
            />
          </section>

          <section className="card">
            <h3>Your resources</h3>
            <p className="hint">Created in the exercises. Edit them here any time.</p>
            {(
              [
                ['calmPlace', 'Calm place'],
                ['cueWord', 'Cue word'],
                ['container', 'Container'],
                ['strength', 'Strength'],
              ] as const
            ).map(([key, label]) => (
              <label className="field" key={key}>
                <span className="field-label">{label}</span>
                <input className="text-input" value={data.resources[key]} maxLength={80} onChange={(e) => editResource(key, e.target.value)} />
              </label>
            ))}
          </section>

          <section className="card">
            <h3>Privacy &amp; data</h3>
            <p>
              Everything stays on {bridge.place}. The app has no accounts and no analytics, and sends nothing anywhere.
              {info &&
                (info.platform === 'web'
                  ? ' Running in a browser: your data is kept in this browser’s own storage, and clearing the browser’s site data removes it.'
                  : info.encrypted
                    ? ' Your data file is encrypted with a key held by your operating system.'
                    : ' Your operating system’s keychain is not available, so the data file is stored unencrypted in your user profile.')}
            </p>
            <div className="row wrap">
              <button
                className="btn"
                onClick={() => void bridge.exportFile(`calmtide-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(data, null, 2))}
              >
                Export everything
              </button>
              <button className="btn danger" onClick={() => setConfirmErase(true)}>
                Erase all my data
              </button>
            </div>
            {info && (
              <p className="hint">
                Calmtide {info.platform === 'web' ? 'web' : info.version}
                {!bridge.isDesktop && (
                  <>
                    {' · '}
                    <a className="link" href="./privacy.html">
                      Privacy
                    </a>
                  </>
                )}
              </p>
            )}
          </section>
        </div>

        <section className="card">
          <div className="row between">
            <h3>Stimulation defaults</h3>
            <button
              className="btn small"
              onClick={() =>
                update((d) => ({
                  ...d,
                  settings: { ...d.settings, look: { ...DEFAULT_LOOK, visual: !d.safety.photosensitive } },
                }))
              }
            >
              Reset
            </button>
          </div>
          <LookPanel
            look={data.settings.look}
            photosensitive={data.safety.photosensitive}
            onChange={(look) => update((d) => ({ ...d, settings: { ...d.settings, look } }))}
          />
        </section>
      </div>

      {confirmErase && (
        <Modal title="Erase everything?" onClose={() => setConfirmErase(false)}>
          <p>This deletes your session history, notes, resources and settings from {bridge.place}. It cannot be undone.</p>
          <div className="row end">
            <button className="btn" onClick={() => setConfirmErase(false)}>
              Keep my data
            </button>
            <button
              className="btn danger"
              onClick={() => {
                setConfirmErase(false);
                void eraseEverything();
              }}
            >
              Erase
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}
