# CV Template SDK

Build third-party CV templates as JavaScript bundles that register with the host app at runtime.

## Structure

```
template-sdk/
  @type/           Type definitions shared with template authors
  src/
    components/    Template React components
    index.tsx      Entry point — registers template on window.templateRegister
  shims/           Legacy React shims (classic JSX uses window.React directly)
  dist/            Built bundle output
  package.json
  tsconfig.json
  esbuild.config.mjs
```

## Prerequisites

The host app exposes `window.React` and `window.templateRegister` before loading your bundle.

## Dev server

```bash
cd template-sdk
npm install
npm run dev
```

Opens a local server at **http://localhost:3001**:

- **http://localhost:3001/** — SDK intro and usage (`index.html`)
- **http://localhost:3001/custom-template.js** — example bundled template

Use the bundle URL in the CV app **Template Config** tab while developing.

## Build

```bash
npm run build
```

Output:

- `template-sdk/dist/custom-template.js` + `custom-template.js.map`
- `public/templates/custom-template.js` + `custom-template.js.map` (copied for local testing)

## Debug with source maps

Builds emit linked source maps (`sourcemap: 'linked'`) with embedded original sources. In Chrome DevTools:

1. Run `npm run dev` and load `http://localhost:5000/custom-template.js` in the CV app.
2. Open DevTools → **Sources** — original `.tsx` files appear under the bundle.
3. Set breakpoints directly in `src/components/CustomTemplate.tsx`.

Builds use classic JSX (`jsx: 'transform'`) so siblings compile to variadic `React.createElement` calls instead of `children` arrays, avoiding React key warnings in bundled templates.

## Register a template

In `src/index.tsx`:

```tsx
import { MyTemplate } from './components/MyTemplate';

window.templateRegister.register('my-template-id', MyTemplate);
window.templateRegister.registerMeta('my-template-id', {
  label: 'My Template',
  navLabel: 'Mine',
  defaults: {
    pageBackground: { type: 'pattern', pattern: 'light-gray-diagonal' },
    sidebarBackground: '#e5e5e5',
    accentColor: '#2b2b2b',
    headerBackground: '#f5b792',
  },
});
```

## Load in the app

On the resume **Template Config** tab, enter the bundled JS URL (e.g. `/templates/custom-template.js`) and click **Load template**. The template list refreshes from `templateRegister.getAll()`.
