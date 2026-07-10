# Home Page Template Gallery

## Implementation Steps

1. Added `buildThemeForTemplate()` in [`components/profile/themeUtils.ts`](../components/profile/themeUtils.ts) to build a full `ThemeConfig` for any template using its default colors and layout settings.
2. Created [`components/home/TemplateGallery.tsx`](../components/home/TemplateGallery.tsx):
   - Renders up to 16 templates from `TEMPLATE_OPTIONS` in a responsive grid (`2` / `3` / `4` columns)
   - Each card uses `ScaledCvPreview` with sample `cvData` and the template's default theme
   - Highlights the active template with a dark border and ring
   - Clicking a card calls `onSelect` with the chosen `templateId`
2. Updated [`app/page.tsx`](../app/page.tsx):
   - Calls `createHomePreviewData()` on the server for each request
   - Passes `previewData` to `HomePageClient` (client keeps the same value, no client-side random)
   - Uses `dynamic = 'force-dynamic'` so reload picks a new image
3. Updated [`components/home/HomePageClient.tsx`](../components/home/HomePageClient.tsx):
   - Accepts `previewData` prop from the server
   - Passes it to main preview and `TemplateGallery`
   - Removes `min-h-screen` from `.cv-theme` on the home main preview via `[&_.cv-theme]:min-h-0`
4. Updated [`components/home/TemplateGallery.tsx`](../components/home/TemplateGallery.tsx):
   - Removed `bg-gray-100` from the gallery section background

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open `http://localhost:3000`

3. Verify the main preview shows the default **Modern two column** template at the top.

4. Scroll down and confirm the **Template gallery** section appears below with a grid of template cards (currently 6 templates).

5. Click a different template card (e.g. **Peach sidebar** or **Slate gold**):
   - The main preview at the top updates to that template
   - The page scrolls back to the top
   - The selected card shows an active highlight (dark border/ring)

6. Click through all available templates and confirm each one applies correctly to the main preview.

7. Confirm the bottom navigation and auth form still work as before when scrolling and interacting with the gallery.
