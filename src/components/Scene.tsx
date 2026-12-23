import type { Ref } from 'react';

/** Two whole waves side by side, so sliding by half its width loops without a seam. */
const WAVE = 'M0 40C120 0 240 0 360 40S600 80 720 40S960 0 1080 40S1320 80 1440 40V400H0Z';

const Wave = ({ n }: { n: number }) => (
  <svg className={`wave wave-${n}`} viewBox="0 0 1440 400" preserveAspectRatio="none">
    <path d={WAVE} />
  </svg>
);

/** x and y in percent, size in pixels. Fixed, so the sky is the same on every visit.
 * Drawn without inline styles, because the guide pages use this picture too and their content policy forbids them. */
const STARS: [number, number, number][] = [
  [4, 12, 2], [9, 38, 1.5], [14, 7, 2.5], [21, 22, 1.5], [27, 9, 2], [33, 31, 1.5], [38, 6, 2], [44, 18, 2.5], [49, 40, 1.5],
  [53, 8, 2], [58, 26, 1.5], [63, 12, 2.5], [68, 45, 1.5], [72, 6, 2], [79, 14, 1.5], [84, 7, 2.5], [88, 30, 2], [93, 17, 1.5], [97, 42, 2],
];

/**
 * The tide itself: a dusk sky at night, a morning one in day view, over slowly moving water.
 * Purely decorative. `tide` lets a breathing pacer lift the water with each breath in.
 */
export function Scene({ tide, boat = false }: { tide?: Ref<HTMLDivElement>; boat?: boolean }) {
  return (
    <div className="scene" aria-hidden="true">
      <svg className="scene-stars">
        {STARS.map(([x, y, size]) => (
          <circle key={x} cx={`${x}%`} cy={`${y}%`} r={size / 2} />
        ))}
      </svg>
      <div className="scene-cloud one" />
      <div className="scene-cloud two" />
      <div className="scene-tide" ref={tide}>
        <Wave n={1} />
        {boat && (
          <svg className="scene-boat" viewBox="0 0 64 60">
            <path className="sail" d="M31 4V42H9Z" />
            <path className="sail small" d="M35 12V42H52Z" />
            <path className="hull" d="M4 46H60L51 57H14Z" />
          </svg>
        )}
        <Wave n={2} />
        <Wave n={3} />
      </div>
      <Wave n={4} />
    </div>
  );
}
