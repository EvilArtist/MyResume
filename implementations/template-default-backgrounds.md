# Template Default Backgrounds

## Implementation Steps

1. Updated default `pageBackground` values in [`data/themeConfig.ts`](../data/themeConfig.ts) for each template's theme defaults:
   - **Modern two column** — Pattern: `light-gray-diagonal` (Light gray diagonal)
   - **Peach sidebar** — Pattern: `brown-eggs` (Brown Eggs)
   - **Yellow sidebar** — Pattern: `deep-ocean-glow` (Deep Ocean Glow)
   - **Green sidebar** — Solid: `#9ad5ac`
   - **Golden charcoal** — Pattern: `wood-003` (Wood - Natural maple)
   - **Slate gold** — Pattern: `wood-006` (Wood - Ebony dark)

2. These defaults apply when:
   - Selecting a template on the home page gallery
   - Switching templates in the profile/resume theme editor via `applyTemplateDefaults()`
   - Building preview themes in `buildThemeForTemplate()`

## How to Test

1. Open `http://localhost:3000` and scroll to the template gallery.
2. Click each template and confirm the main preview background:
   - Modern two column → light gray diagonal pattern
   - Peach sidebar → brown eggs pattern
   - Yellow sidebar → deep ocean glow pattern
   - Green sidebar → solid light green (`#9ad5ac`)
   - Golden charcoal → natural maple wood pattern
   - Slate gold → ebony dark wood pattern
3. Open a resume/profile editor, switch templates in Theme settings, and confirm the same defaults apply.
