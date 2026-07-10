import type React from 'react';
import type * as ReactDOM from 'react-dom';
import type { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import type { templateRegister } from '@/data/templateRegister';

declare global {
  interface Window {
    React: typeof React;
    ReactDOM: typeof ReactDOM;
    templateRegister: typeof templateRegister;
    backgroundPatternRegister: typeof backgroundPatternRegister;
  }
}

export {};
