# Share Page 404 with Custom Templates

## Root cause

The share link token was valid (`GET /api/public/cvs/{token}` returned 200), but `/share/{token}` returned 404 because:

1. The saved CV uses a **custom template** (`templateId: custom-example`).
2. The share page server-rendered `renderTemplate()` during SSR.
3. Custom templates are only registered in the browser after loading a JS bundle — not on the server.
4. `renderTemplate` threw `Template "custom-example" is not registered.`
5. The page caught **all** errors and called `notFound()` → 404.

## Fix

1. Added [`lib/sharedCvTemplate.ts`](../lib/sharedCvTemplate.ts):
   - `getSharedCvServerTheme()` — uses `modern-two-column` for SSR when a custom template URL is saved
   - `resolveRenderTheme()` — picks custom template after bundle load, otherwise fallback
2. Added [`hooks/useCustomTemplateLoader.ts`](../hooks/useCustomTemplateLoader.ts) — loads `customTemplateUrl` once on the client
3. Added [`components/cv/CvTemplateView.tsx`](../components/cv/CvTemplateView.tsx) — safe client render for resume editor/preview (fallback first, then custom)
4. Updated [`app/share/[shareToken]/page.tsx`](../app/share/[shareToken]/page.tsx) — server-renders fallback template, passes HTML to `SharedCvView`
5. Updated [`components/cv/SharedCvView.tsx`](../components/cv/SharedCvView.tsx) — keeps SSR HTML until custom bundle registers the template
6. Updated [`components/resume/ResumeDetailPageClient.tsx`](../components/resume/ResumeDetailPageClient.tsx) and [`components/profile/ScaledCvPreview.tsx`](../components/profile/ScaledCvPreview.tsx) to use `CvTemplateView`

## How to test

1. Save a resume with **Custom Example** and `customTemplateUrl` set (e.g. `http://localhost:5000/custom-template.js`).
2. Enable sharing and copy the share link.
3. Open the share link — expect HTTP 200 with **Modern Two Column** visible first (view page source confirms SSR).
4. With the template SDK dev server running, confirm the view swaps to **Custom Example** after the bundle loads.
5. Stop the SDK dev server, reload the share link — default template should remain (no 404, no blank page).
6. Share a resume with a built-in template only (no custom URL) — SSR and client should match with no swap.

## Note for production shares

`customTemplateUrl` must be a **publicly reachable** URL. `http://localhost:5000/...` only works on your machine. Host the bundle on a CDN or use `/templates/custom-template.js` from the main app for shared links others can open.
