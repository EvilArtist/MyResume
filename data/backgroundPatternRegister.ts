import { createRegistry } from '@/lib/createRegistry';

export interface BackgroundPatternMeta {
  label: string;
}

const registry = createRegistry<BackgroundPatternMeta>();

export const backgroundPatternRegister = {
  register(name: string, label: string) {
    registry.register(name, { label });
  },
  get(name: string): BackgroundPatternMeta | undefined {
    return registry.get(name);
  },
  getAll(): Array<{ name: string; label: string }> {
    return registry.getAll().map(({ name, value }) => ({
      name,
      label: value.label,
    }));
  },
  has(name: string): boolean {
    return registry.has(name);
  },
};
