import { t } from '../lib/i18n';
import { update, useData } from '../lib/store';
import { shownTheme } from '../lib/theme';
import { Icon } from './Icon';

/** One button that switches between day view and night view. It shows the view it switches to. */
export function ThemeToggle() {
  const data = useData();
  const next = shownTheme(data.settings.theme) === 'light' ? 'dark' : 'light';
  const label = next === 'light' ? t('Switch to day view') : t('Switch to night view');
  return (
    <button
      className="btn ghost icon theme-toggle"
      aria-label={label}
      title={label}
      onClick={() => update((d) => ({ ...d, settings: { ...d.settings, theme: next } }))}
    >
      <Icon name={next === 'light' ? 'sun' : 'moon'} size={20} />
    </button>
  );
}
