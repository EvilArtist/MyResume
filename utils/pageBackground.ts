import type { CSSProperties } from 'react';
import type { PageBackground } from '../types/cv';

export function resolvePageBackground(pageBackground: PageBackground): {
  className: string;
  style: CSSProperties;
} {
  switch (pageBackground.type) {
    case 'solid':
      return {
        className: '',
        style: { backgroundColor: pageBackground.color },
      };
    case 'image':
      return {
        className: '',
        style: {
          backgroundImage: `url("${pageBackground.imageSrc}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
        },
      };
    case 'pattern':
      return {
        className: `pattern ${pageBackground.pattern}`,
        style: {},
      };
  }
}
