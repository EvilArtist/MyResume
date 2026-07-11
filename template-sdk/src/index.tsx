import { CustomTemplate } from './components/CustomTemplate';

export const TEMPLATE_ID = 'custom-example';

const register = window.templateRegister;

register.register(TEMPLATE_ID, CustomTemplate);
register.registerMeta(TEMPLATE_ID, {
  label: 'Custom Example',
  navLabel: 'Custom',
  tags: ['Custom'],
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
    sidebarBackground: '#e8eef5',
    accentColor: '#1e40af',
    headerBackground: '#dbeafe',
  },
});
