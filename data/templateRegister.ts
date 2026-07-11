import type { ComponentType } from 'react';
import { createRegistry } from '@/lib/createRegistry';
import type { TemplateTag } from '@/data/templateTags';
import type { ThemeConfig } from '@/types/cv';

export type TemplateComponent = ComponentType<{
  data: import('@/types/cv').CvData;
  theme: ThemeConfig;
}>;

export type TemplateThemeDefaults = Pick<
  ThemeConfig,
  'sidebarBackground' | 'accentColor' | 'headerBackground' | 'pageBackground'
>;

export interface TemplateMeta {
  label: string;
  navLabel: string;
  tags: TemplateTag[];
  defaults: TemplateThemeDefaults;
}

interface TemplateRegistryValue {
  component: TemplateComponent;
  meta?: TemplateMeta;
}

const registry = createRegistry<TemplateRegistryValue>();

export const templateRegister = {
  register(name: string, component: TemplateComponent) {
    const existing = registry.get(name);
    registry.register(name, {
      component,
      meta: existing?.meta,
    });
  },
  registerMeta(name: string, meta: TemplateMeta) {
    const existing = registry.get(name);
    if (!existing) {
      throw new Error(`Template "${name}" must be registered before setting meta.`);
    }
    registry.register(name, { ...existing, meta });
  },
  get(name: string): TemplateComponent | undefined {
    return registry.get(name)?.component;
  },
  getMeta(name: string): TemplateMeta | undefined {
    return registry.get(name)?.meta;
  },
  getAll(): Array<{
    name: string;
    component: TemplateComponent;
    meta?: TemplateMeta;
  }> {
    return registry.getAll().map(({ name, value }) => ({
      name,
      component: value.component,
      meta: value.meta,
    }));
  },
  has(name: string): boolean {
    return registry.has(name);
  },
};
