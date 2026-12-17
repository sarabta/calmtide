import { audio } from '../lib/audio';
import { controllerName, pulse } from '../lib/haptics';
import type { AmbientKind, AudioMode, BlsLook, Easing, PathKind, ShapeKind, ToneKind } from '../lib/types';
import { t } from '../lib/i18n';

const COLORS = ['#7fd1c7', '#8fb8f2', '#c3a6f0', '#f2b880', '#f0a3b1', '#b9dba0', '#f4f1ea'];
const BACKGROUNDS = ['#0d1218', '#000000', '#14202b', '#1d1a26', '#e9e5dc'];

const PATHS: [PathKind, string][] = [
  ['horizontal', 'Side to side'],
  ['arc', 'Arc'],
  ['diagonal-up', 'Diagonal ↗'],
  ['diagonal-down', 'Diagonal ↘'],
  ['infinity', 'Figure eight'],
  ['vertical', 'Up and down'],
];
const SHAPES: [ShapeKind, string][] = [
  ['orb', 'Glowing orb'],
  ['dot', 'Plain dot'],
  ['ring', 'Ring'],
];
const TONES: [ToneKind, string][] = [
  ['soft', 'Soft hum'],
  ['chime', 'Chime'],
  ['drop', 'Water drop'],
  ['wood', 'Wood tap'],
];

export function Toggle({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange(v: boolean): void; hint?: string }) {
  return (
    <label className="toggle">
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="toggle-track" aria-hidden="true" />
      <span className="toggle-label">
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  );
}

export function Range({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format(v: number): string;
  onChange(v: number): void;
}) {
  return (
    <label className="range">
      <span>
        {label} <output>{format(value)}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

function Swatches({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange(v: string): void }) {
  return (
    <div className="swatches" role="radiogroup" aria-label={label}>
      <span className="field-label">{label}</span>
      <div>
        {options.map((c) => (
          <button
            key={c}
            type="button"
            role="radio"
            aria-checked={value === c}
            aria-label={c}
            className={`swatch ${value === c ? 'on' : ''}`}
            style={{ background: c }}
            onClick={() => onChange(c)}
          />
        ))}
      </div>
    </div>
  );
}

/** Everything about how stimulation looks, sounds and feels. */
export function LookPanel({ look, onChange, photosensitive }: { look: BlsLook; onChange(l: BlsLook): void; photosensitive: boolean }) {
  const set = <K extends keyof BlsLook>(key: K, value: BlsLook[K]) => onChange({ ...look, [key]: value });
  const pad = look.haptic ? controllerName() : null;

  return (
    <div className="panel-sections">
      <section>
        <h4>{t('Channels')}</h4>
        <Toggle
          label={t('Moving dot')}
          checked={look.visual}
          onChange={(v) => set('visual', v)}
          hint={photosensitive ? t('You reported sensitivity to moving light. Check with your doctor before turning this on.') : undefined}
        />
        <Toggle label={t('Left-right sound')} checked={look.audio} onChange={(v) => set('audio', v)} hint={t('Needs headphones')} />
        <Toggle
          label={t('Controller pulses')}
          checked={look.haptic}
          onChange={(v) => {
            set('haptic', v);
            if (v) pulse('left');
          }}
          hint={look.haptic ? (pad ? t('Connected: {name}', { name: pad.slice(0, 40) }) : t('Press any button on a game controller to connect it')) : t('Hold a game controller for tactile taps')}
        />
      </section>

      <section>
        <h4>{t('Movement')}</h4>
        <label className="select">
          <span className="field-label">{t('Path')}</span>
          <select value={look.path} onChange={(e) => set('path', e.target.value as PathKind)}>
            {PATHS.map(([v, l]) => (
              <option key={v} value={v}>
                {t(l)}
              </option>
            ))}
          </select>
        </label>
        <label className="select">
          <span className="field-label">{t('Motion')}</span>
          <select value={look.easing} onChange={(e) => set('easing', e.target.value as Easing)}>
            <option value="smooth">{t('Smooth (slows at the edges)')}</option>
            <option value="linear">{t('Even speed')}</option>
          </select>
        </label>
        <Range label={t('Travel')} value={look.travel} min={0.4} max={1} step={0.02} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => set('travel', v)} />
      </section>

      <section>
        <h4>{t('Appearance')}</h4>
        <label className="select">
          <span className="field-label">{t('Shape')}</span>
          <select value={look.shape} onChange={(e) => set('shape', e.target.value as ShapeKind)}>
            {SHAPES.map(([v, l]) => (
              <option key={v} value={v}>
                {t(l)}
              </option>
            ))}
          </select>
        </label>
        <Range label={t('Size')} value={look.size} min={20} max={96} step={2} format={(v) => `${v}px`} onChange={(v) => set('size', v)} />
        <Swatches label={t('Colour')} value={look.color} options={COLORS} onChange={(v) => set('color', v)} />
        <Swatches label={t('Background')} value={look.background} options={BACKGROUNDS} onChange={(v) => set('background', v)} />
        <Toggle label={t('Soft trail')} checked={look.trail} onChange={(v) => set('trail', v)} />
      </section>

      <section>
        <h4>{t('Sound')}</h4>
        <label className="select">
          <span className="field-label">{t('Style')}</span>
          <select value={look.audioMode} onChange={(e) => set('audioMode', e.target.value as AudioMode)}>
            <option value="alternate">{t('A tone on each side')}</option>
            <option value="glide">{t('One tone that travels')}</option>
          </select>
        </label>
        <label className="select">
          <span className="field-label">{t('Tone')}</span>
          <select
            value={look.tone}
            onChange={(e) => {
              const tone = e.target.value as ToneKind;
              set('tone', tone);
              audio.tick('left', tone, look.volume);
              window.setTimeout(() => audio.tick('right', tone, look.volume), 500);
            }}
          >
            {TONES.map(([v, l]) => (
              <option key={v} value={v}>
                {t(l)}
              </option>
            ))}
          </select>
        </label>
        <Range label={t('Volume')} value={look.volume} min={0} max={1} step={0.05} format={(v) => `${Math.round(v * 100)}%`} onChange={(v) => set('volume', v)} />
        <label className="select">
          <span className="field-label">{t('Background sound')}</span>
          <select value={look.ambient} onChange={(e) => set('ambient', e.target.value as AmbientKind)}>
            <option value="off">{t('None')}</option>
            <option value="ocean">{t('Slow waves')}</option>
            <option value="brown">{t('Steady low noise')}</option>
          </select>
        </label>
        {look.ambient !== 'off' && (
          <Range
            label={t('Background volume')}
            value={look.ambientVolume}
            min={0}
            max={1}
            step={0.05}
            format={(v) => `${Math.round(v * 100)}%`}
            onChange={(v) => set('ambientVolume', v)}
          />
        )}
      </section>
    </div>
  );
}
