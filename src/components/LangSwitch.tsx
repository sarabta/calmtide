import { getLang } from '../lib/i18n';
import { chooseLang } from '../lib/store';

/** One button that switches to the other language, labelled in that language. */
export function LangSwitch({ className = 'btn ghost small' }: { className?: string }) {
  const next = getLang() === 'ar' ? 'en' : 'ar';
  return (
    <button className={className} lang={next} onClick={() => chooseLang(next)}>
      {next === 'ar' ? 'العربية' : 'English'}
    </button>
  );
}
