# Template and Background Pattern Registers

## Implementation steps

1. Added a generic registry factory in [`lib/createRegistry.ts`](../lib/createRegistry.ts) with `register`, `get`, `getAll`, and `has`.
2. Added [`data/templateRegister.ts`](../data/templateRegister.ts):
   - `templateRegister.register(name, Component)` registers a template component
   - `templateRegister.registerMeta(name, meta)` attaches label, nav label, and theme defaults
   - `templateRegister.get(name)` returns the registered component
   - `templateRegister.getAll()` returns all templates with component and metadata
3. Added [`data/backgroundPatternRegister.ts`](../data/backgroundPatternRegister.ts):
   - `backgroundPatternRegister.register(name, label)` registers a page background pattern
   - `backgroundPatternRegister.get(name)` returns pattern metadata
   - `backgroundPatternRegister.getAll()` returns all registered patterns
4. Added [`data/registerTemplates.ts`](../data/registerTemplates.ts) as the bootstrap file that registers all templates and background patterns.
5. Updated [`data/themeConfig.ts`](../data/themeConfig.ts) to build `defaultTheme` and per-template defaults from `templateRegister.getAll()`.
6. Updated [`templates/index.tsx`](../templates/index.tsx) to render templates through `templateRegister.get(name)`.
7. Updated [`components/profile/themeUtils.ts`](../components/profile/themeUtils.ts) to derive `TEMPLATE_OPTIONS` and `applyTemplateDefaults()` from the template register.
8. Updated [`components/profile/ProfileThemeSettingsGrid.tsx`](../components/profile/ProfileThemeSettingsGrid.tsx) and [`components/editor/sections/ThemeFormSection.tsx`](../components/editor/sections/ThemeFormSection.tsx):
   - Always show Accent color, Sidebar background, and Header background for every template
   - Populate pattern options from `backgroundPatternRegister.getAll()`
9. Updated [`lib/validation/schemas.ts`](../lib/validation/schemas.ts) to derive the `templateId` enum from `templateRegister.getAll()`.
10. Exposed both registers on `window` for third-party scripts via [`lib/exposeRegistriesToWindow.ts`](../lib/exposeRegistriesToWindow.ts) and [`components/ExposeRegistries.tsx`](../components/ExposeRegistries.tsx), mounted in [`app/layout.tsx`](../app/layout.tsx).
11. Added [`types/window.d.ts`](../types/window.d.ts) for global TypeScript declarations.

## Window global API (third-party JS)

After the app loads in the browser, third-party scripts can use:

```js
// Register a custom template component (must be a React component)
window.templateRegister.register('my-custom-template', MyTemplateComponent);

// Optional: add gallery/editor metadata
window.templateRegister.registerMeta('my-custom-template', {
  label: 'My Custom Template',
  navLabel: 'Custom',
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
    sidebarBackground: '#e5e5e5',
    accentColor: '#2b2b2b',
    headerBackground: '#f5b792',
  },
});

// Get a registered component
const Template = window.templateRegister.get('my-custom-template');

// List all registered templates
window.templateRegister.getAll();

// Register a custom background pattern label
window.backgroundPatternRegister.register('my-pattern', 'My Pattern');

// List all registered patterns
window.backgroundPatternRegister.getAll();
```

Built-in templates and patterns are registered before `window` exposure, so third-party code can extend the same registries at runtime.

## How to test

1. Start the app and open the home page.
2. Confirm the template gallery still lists all six templates and switching templates updates the preview.
3. Open a CV or profile theme settings form.
4. Confirm Accent color, Sidebar background, and Header background are visible for every template, including `modern-two-column`.
5. Change each color field and confirm the preview updates.
6. Open the page background pattern dropdown and confirm all nine registered patterns appear with the expected labels.
7. Select a different template in the editor theme form and confirm default colors/background are applied from the register.
8. Save a CV and reload it to confirm theme settings persist correctly.
9. Open browser DevTools console on any page and run `window.templateRegister.getAll()` — confirm built-in templates are listed.
10. Run `window.templateRegister.get('modern-two-column')` — confirm a component function is returned.
11. Run `window.backgroundPatternRegister.getAll()` — confirm all nine patterns are listed.
12. Register a test entry in the console with `window.backgroundPatternRegister.register('test-pattern', 'Test')` and confirm it appears in `getAll()`.

## Adding a new template

1. Create the template component under `templates/<id>/`.
2. In [`data/registerTemplates.ts`](../data/registerTemplates.ts):
   - Call `templateRegister.register('<id>', Component)`
   - Call `templateRegister.registerMeta('<id>', { label, navLabel, defaults })`
3. Add the new id to the `TemplateId` union in [`types/cv.ts`](../types/cv.ts).

## Adding a new background pattern

1. Add the CSS pattern in [`app/globals.css`](../app/globals.css).
2. Add the pattern id to `PatternName` in [`types/cv.ts`](../types/cv.ts).
3. Call `backgroundPatternRegister.register('<pattern-id>', 'Label')` in [`data/registerTemplates.ts`](../data/registerTemplates.ts).
