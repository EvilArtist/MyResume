import type { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import type { templateRegister } from '@/data/templateRegister';

declare global {
  interface Window {
    templateRegister: typeof templateRegister;
    backgroundPatternRegister: typeof backgroundPatternRegister;
  }
}

export {};
