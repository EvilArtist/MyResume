# Template Tags & Gallery Chips

## Implementation Steps

1. Added [`data/templateTags.ts`](../data/templateTags.ts) with canonical tag constants and descriptions:
   - `Single-column` — ATS-safe, works with any parser
   - `Two-column` / `Sidebar` — visually rich, but ATS-risky
   - `Header-focused` — big header block, content below
   - `Modern` — sidebar with accent color
   - `Classic` — serif fonts, black & white, conservative
   - `ATS-Friendly` — optimized for applicant tracking systems
   - `Custom` — third-party or user-loaded template
2. Extended `TemplateMeta` in [`data/templateRegister.ts`](../data/templateRegister.ts) with required `tags: TemplateTag[]`.
3. Tagged built-in templates in [`data/registerTemplates.ts`](../data/registerTemplates.ts):
   - `modern-two-column` → Two-column, Modern
   - `peach-sidebar`, `yellow-sidebar`, `green-sidebar` → Two-column, Sidebar
   - `golden-charcoal`, `slate-gold` → Two-column, Sidebar, Modern
4. Exposed `tags` on `TemplateOption` via [`components/profile/themeUtils.ts`](../components/profile/themeUtils.ts).
5. Updated [`components/home/TemplateGallery.tsx`](../components/home/TemplateGallery.tsx) to render tag chips floating over each preview thumbnail.
6. Mirrored `tags` on SDK `TemplateMeta` in [`template-sdk/@type/index.ts`](../template-sdk/@type/index.ts) and [`template-sdk/src/index.tsx`](../template-sdk/src/index.tsx) (`Custom` tag for `custom-example`).

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:3000` and scroll to the **Template gallery** section.

3. Confirm each template card shows tag chips over the preview image (e.g. **Modern two column** shows `Two-column` and `Modern`; **Golden charcoal** shows `Two-column`, `Sidebar`, and `Modern`).

4. Click templates and verify preview selection still works and chips remain visible on inactive cards.

5. Open a resume editor, go to **Template Config**, load `/templates/custom-template.js`, and confirm the custom template appears with a `Custom` tag in the gallery after refresh.

6. In DevTools console, run:
   ```js
   window.templateRegister.getMeta('golden-charcoal')
   ```
   Confirm the returned object includes a `tags` array.

7. Rebuild the SDK bundle after SDK changes:
   ```bash
   npm run template-sdk:build
   ```
