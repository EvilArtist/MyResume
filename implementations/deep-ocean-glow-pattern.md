# Deep Ocean Glow Background Pattern

## Implementation steps

1. Added `deep-ocean-glow` to the `PatternName` union in `frontend/src/types/cv.ts`.
2. Added CSS pattern class in `frontend/src/index.css` under `.background.pattern.deep-ocean-glow`:
   - Base layer: three radial glow accents (cyan, pink, purple) over a deep blue diagonal linear gradient.
   - `::before` overlay: a 4×4px dot grid with `soft-light` blend mode at 35% opacity.
3. Registered the pattern in the theme editor dropdown in `frontend/src/components/editor/sections/ThemeFormSection.tsx`.
4. Pattern rendering is handled by the existing `resolvePageBackground()` utility and template background layers.

## How to test

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click the edit button and open the **Theme** section.
4. Set **Page background type** to **Pattern**.
5. Select **Deep ocean glow** from the **Pattern** dropdown.
6. Confirm the full-page background shows:
   - A deep blue gradient base.
   - Cyan glow at the top-left, pink glow at the bottom-right, and purple glow at the top-right.
   - A subtle dot texture overlay across the entire background.
7. Resize the browser window and verify the pattern scales to fill the viewport.
8. Switch to another pattern and back to confirm the background updates immediately.
