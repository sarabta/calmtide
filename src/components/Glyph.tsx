export type GlyphName = 'sway' | 'breath' | 'ground' | 'checkin' | 'pair' | 'night' | 'place';

/** Small moving pictures of what an exercise does. Decorative: the words beside them say the same. */
export function Glyph({ name }: { name: GlyphName }) {
  return (
    <svg className={`glyph glyph-${name}`} viewBox="0 0 96 64" aria-hidden="true">
      {name === 'sway' && (
        <>
          <path className="line" d="M14 40Q48 58 82 40" />
          <circle className="soft" cx="14" cy="40" r="4" />
          <circle className="soft" cx="82" cy="40" r="4" />
          <circle className="mover" cx="48" cy="28" r="10" />
        </>
      )}
      {name === 'breath' && (
        <>
          <circle className="ring r3" cx="48" cy="32" r="29" />
          <circle className="ring r2" cx="48" cy="32" r="21" />
          <circle className="mover" cx="48" cy="32" r="12" />
        </>
      )}
      {name === 'ground' && (
        <>
          <path className="line" d="M8 54H88" />
          {[5, 4, 3, 2, 1].map((n, i) => (
            <rect key={n} className="step" x={14 + i * 14.5} y={50 - n * 8} width="10" height={n * 8} rx="4" style={{ animationDelay: `${i * 0.9}s` }} />
          ))}
        </>
      )}
      {name === 'checkin' && (
        <>
          <path className="line" d="M16 52A32 32 0 0 1 80 52" />
          <path className="mover needle" d="M48 52L48 27" />
          <circle className="hub" cx="48" cy="52" r="5" />
        </>
      )}
      {name === 'pair' && (
        <>
          <circle className="soft" cx="22" cy="22" r="9" />
          <path className="soft" d="M6 54a16 16 0 0 1 32 0z" />
          <circle className="soft" cx="74" cy="22" r="9" />
          <path className="soft" d="M58 54a16 16 0 0 1 32 0z" />
          <circle className="mover" cx="48" cy="34" r="5" />
        </>
      )}
      {name === 'night' && (
        <>
          <path className="mover" d="M52 8a24 24 0 1 0 20 34A20 20 0 0 1 52 8Z" />
          <circle className="star" cx="72" cy="14" r="2.5" />
          <circle className="star late" cx="84" cy="28" r="2" />
          <circle className="star later" cx="18" cy="12" r="2" />
        </>
      )}
      {name === 'place' && (
        <>
          <circle className="mover" cx="60" cy="26" r="12" />
          <path className="hill back" d="M34 56Q62 20 92 56Z" />
          <path className="hill" d="M4 56Q32 26 64 56Z" />
        </>
      )}
    </svg>
  );
}
