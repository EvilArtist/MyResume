import '@/data/registerTemplates';
import { backgroundPatternRegister } from '@/data/backgroundPatternRegister';
import { templateRegister } from '@/data/templateRegister';

export function exposeRegistriesToWindow() {
  if (typeof window === 'undefined') {
    return;
  }

  window.templateRegister = templateRegister;
  window.backgroundPatternRegister = backgroundPatternRegister;
}
