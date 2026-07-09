# Wood Background Patterns

## Implementation steps

1. Added six new `PatternName` values in `frontend/src/types/cv.ts`: `wood-001` through `wood-006`.
2. Added CSS pattern classes in `frontend/src/index.css` under `.background.pattern.*`:
   - Each class uses its matching image from `public/assets/wood-00x.png`.
   - `background-repeat: repeat` tiles the texture across the page.
   - `background-size` matches each image's native dimensions for seamless tiling.
   - A fallback `background-color` is set to reduce visible gaps while images load.
3. Registered the six patterns in the theme editor dropdown in `frontend/src/components/editor/sections/ThemeFormSection.tsx`.
4. Pattern rendering is handled by the existing `resolvePageBackground()` utility and `ModernTwoColumnTemplate` background layer.

## How to test

1. Start the dev server:
   ```bash
   cd C:\Projects\CV\frontend
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click the edit button and open the **Theme** section.
4. Set **Page background type** to **Pattern**.
5. Select each wood option from the **Pattern** dropdown:
   - Wood - Light birch (`wood-001`)
   - Wood - Dark walnut (`wood-002`)
   - Wood - Natural maple (`wood-003`)
   - Wood - Medium oak (`wood-004`)
   - Wood - Cherry red (`wood-005`)
   - Wood - Ebony dark (`wood-006`)
6. Confirm the full-page background tiles the selected wood texture and repeats without stretching.
7. Resize the browser window and verify the pattern continues to tile across the viewport.
8. Switch to another pattern and back to confirm the background updates immediately.
