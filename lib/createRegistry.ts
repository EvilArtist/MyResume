export interface RegistryEntry<T> {
  name: string;
  value: T;
}

export interface Registry<T> {
  register(name: string, value: T): void;
  get(name: string): T | undefined;
  getAll(): RegistryEntry<T>[];
  has(name: string): boolean;
}

export function createRegistry<T>(): Registry<T> {
  const items = new Map<string, T>();

  return {
    register(name, value) {
      items.set(name, value);
    },
    get(name) {
      return items.get(name);
    },
    getAll() {
      return [...items.entries()].map(([name, value]) => ({ name, value }));
    },
    has(name) {
      return items.has(name);
    },
  };
}
