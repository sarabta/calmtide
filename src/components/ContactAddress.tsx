import { bridge } from '../lib/bridge';
import { CONTACT_EMAIL } from '../lib/contact';

/** The public address: a link on the website, plain text in the desktop app, which opens no links. */
export function ContactAddress() {
  if (bridge.isDesktop) return <span className="mono selectable">{CONTACT_EMAIL}</span>;
  return (
    <a className="link" href={`mailto:${CONTACT_EMAIL}`}>
      <bdi>{CONTACT_EMAIL}</bdi>
    </a>
  );
}
