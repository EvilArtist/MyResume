# Template SDK for Third-Party Templates

## Implementation steps

1. Added [`template-sdk/`](../template-sdk/) package for third-party template authors:
   - [`@type/index.ts`](../template-sdk/@type/index.ts) — SDK type definitions (`CvData`, `ThemeConfig`, `TemplateProps`, `TemplateRegister`, etc.)
   - [`src/components/CustomTemplate.tsx`](../template-sdk/src/components/CustomTemplate.tsx) — example single-column template
   - [`src/index.tsx`](../template-sdk/src/index.tsx) — registers `custom-example` on `window.templateRegister`
   - [`esbuild.config.mjs`](../template-sdk/esbuild.config.mjs) — builds an IIFE bundle using host `window.React` via shims; emits linked source maps for debugging
   - Built output: [`template-sdk/dist/custom-template.js`](../template-sdk/dist/custom-template.js) and [`public/templates/custom-template.js`](../public/templates/custom-template.js)
   - [`index.html`](../template-sdk/index.html) — SDK intro and usage guide
   - [`dev-server.mjs`](../template-sdk/dev-server.mjs) — `npm run dev` serves `http://localhost:3001/custom-template.js`
2. Extended [`types/cv.ts`](../types/cv.ts):
   - `customTemplateUrl?: string` on `ThemeConfig`
   - `templateId` accepts built-in ids plus any custom string
3. Added [`lib/loadCustomTemplateBundle.ts`](../lib/loadCustomTemplateBundle.ts) to inject a `<script>` tag and dedupe loads by URL.
4. Updated [`lib/exposeRegistriesToWindow.ts`](../lib/exposeRegistriesToWindow.ts) to expose `window.React` and `window.ReactDOM` for bundled templates.
5. Updated [`components/profile/themeUtils.ts`](../components/profile/themeUtils.ts) with `getTemplateOptions()` for runtime refresh after custom templates register.
6. Updated [`components/editor/sections/ThemeFormSection.tsx`](../components/editor/sections/ThemeFormSection.tsx):
   - Custom template URL input below the template selector
   - **Load template** button loads the JS bundle, saves URL to theme settings, and refreshes options from `templateRegister.getAll()`
   - Auto-loads saved URL when the tab opens
7. Updated [`components/resume/ResumeDetailPageClient.tsx`](../components/resume/ResumeDetailPageClient.tsx) to load saved `customTemplateUrl` when opening a resume so preview works.
8. Relaxed [`lib/validation/schemas.ts`](../lib/validation/schemas.ts) `templateId` validation to `z.string().min(1)` and added optional `customTemplateUrl`.

## Dev server and build

```bash
cd template-sdk
npm install
npm run dev    # http://localhost:3001 — intro page + live bundle
npm run build  # production bundle
```

## How to test

1. Start the template SDK dev server: `cd template-sdk && npm run dev`
2. Start the CV app: `npm run dev` (from project root)
3. Open a resume and go to the **Template Config** tab.
4. In **Custom template URL**, enter `http://localhost:3001/custom-template.js` (or `/templates/custom-template.js` if using the built-in public copy)
4. Click **Load template** — confirm a success toast and that **Custom Example** appears in the template dropdown.
5. Select **Custom Example** and confirm the preview updates to the custom layout.
6. Save the resume, reload the page, and confirm:
   - The custom template URL is still filled in
   - **Custom Example** remains in the dropdown
   - Preview renders the custom template without clicking Load again
7. In DevTools console, run `window.templateRegister.getAll()` and confirm `custom-example` is listed alongside built-in templates.
8. Rebuild the SDK after editing `template-sdk/src/` with `cd template-sdk && npm run build`.

## Authoring a custom template

1. Copy or work inside `template-sdk/`.
2. Implement a React component that accepts `{ data, theme }` (see `@type/index.ts`).
3. Register it in `src/index.tsx` with `window.templateRegister.register()` and `registerMeta()`.
4. Run `npm run build` and host the output `.js` file (or use `/templates/custom-template.js` locally).
5. Load the URL from the resume **Template Config** tab.
