import { getLang, LANGS, t, type Lang } from '../lib/i18n';
import { chooseLang } from '../lib/store';

/** Chooses the interface language. Each language is listed under its own name. */
export function LangSwitch() {
  return (
    <select className="lang-select" aria-label={t('Language')} value={getLang()} onChange={(e) => chooseLang(e.target.value as Lang)}>
      {LANGS.map((l) => (
        <option key={l.code} value={l.code} lang={l.code}>
          {l.name}
        </option>
      ))}
    </select>
  );
}
