import { useState } from 'react';
import { getLang, t } from '../lib/i18n';
import { Icon } from './Icon';

const SITE = 'https://calmtide.org/';

/** Copies text without asking for a permission; works where the newer clipboard call is refused (the desktop app). */
function copyQuietly(text: string): boolean {
  const box = document.createElement('textarea');
  box.value = text;
  box.setAttribute('readonly', '');
  box.style.position = 'fixed';
  box.style.opacity = '0';
  document.body.append(box);
  box.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  box.remove();
  return ok;
}

/**
 * Passes Calmtide on: the phone's own share sheet where there is one, otherwise the link is copied.
 * Nothing is sent anywhere by Calmtide itself.
 */
export function ShareButton({ className = 'btn', label }: { className?: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const url = getLang() === 'en' ? SITE : `${SITE}?lang=${getLang()}`;

  const share = async () => {
    const data = { title: 'Calmtide', text: t('A free tool to ease anxiety: slow left-right exercises, breathing and grounding.'), url };
    try {
      if (navigator.share) {
        await navigator.share(data);
        return;
      }
    } catch {
      return; // closed the share sheet without choosing
    }
    let ok = false;
    try {
      await navigator.clipboard.writeText(url);
      ok = true;
    } catch {
      ok = copyQuietly(url);
    }
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <button className={className} onClick={() => void share()}>
      {copied ? t('Link copied') : (label ?? t('Share Calmtide'))} <Icon name={copied ? 'check' : 'share'} />
    </button>
  );
}
