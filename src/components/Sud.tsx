import { t } from '../lib/i18n';

/** 0 – 10 distress rating (Subjective Units of Distress). */
export function Sud({
  value,
  onChange,
  label = t('How distressed do you feel right now?'),
}: {
  value: number | null;
  onChange(v: number): void;
  label?: string;
}) {
  return (
    <fieldset className="sud">
      <legend>{label}</legend>
      <div className="sud-row" role="radiogroup" aria-label={label}>
        {Array.from({ length: 11 }, (_, n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            className={`sud-btn ${value === n ? 'on' : ''}`}
            data-level={n >= 7 ? 'high' : n >= 4 ? 'mid' : 'low'}
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="sud-ends">
        <span>{t('0 · calm, at ease')}</span>
        <span>{t('5 · uncomfortable')}</span>
        <span>{t('10 · the worst it could be')}</span>
      </div>
    </fieldset>
  );
}

/** 1 – 7 Validity of Cognition, used in clinician-led sessions. */
export function Voc({ value, onChange }: { value: number | null; onChange(v: number): void }) {
  return (
    <fieldset className="sud">
      <legend>{t('How true does the positive belief feel? (VoC)')}</legend>
      <div className="sud-row" role="radiogroup" aria-label={t('Validity of cognition')}>
        {Array.from({ length: 7 }, (_, i) => i + 1).map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            className={`sud-btn ${value === n ? 'on' : ''}`}
            data-level="low"
            onClick={() => onChange(n)}
          >
            {n}
          </button>
        ))}
      </div>
      <div className="sud-ends">
        <span>{t('1 · completely false')}</span>
        <span>{t('7 · completely true')}</span>
      </div>
    </fieldset>
  );
}
