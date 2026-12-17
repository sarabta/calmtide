import type { ReactNode } from 'react';

/**
 * Renders a translated sentence that carries light inline markup, so the whole sentence can be
 * translated as one unit: **bold** and `key`.
 */
export function Rich({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, i) => {
    if (part.startsWith('**')) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`')) {
      return (
        <span key={i} className="kbd">
          {part.slice(1, -1)}
        </span>
      );
    }
    return part;
  });
}
