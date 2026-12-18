import logo from '../lib/logo.json';

/** The Calmtide mark: a crescent moon over the tide. Drawn in the text colour, with the moon in the accent colour. */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <path className="brand-moon" d={logo.moon} />
      <g fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round">
        <path d={logo.wave} />
        <path d={logo.wave2} opacity="0.42" />
      </g>
    </svg>
  );
}
