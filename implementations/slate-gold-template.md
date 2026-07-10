# Slate Gold Template

## Implementation steps

1. Added a new `slate-gold` template under `templates/slate-gold/` matching the provided design:
   - Full-width dark header with circular profile photo (gold border), split name styling (first name gold, last name white), job title, and professional summary.
   - Gold ribbon separator between header and body.
   - Two-column body: dark left sidebar (~30%) and white main column (~70%).
   - Sidebar: contact details with icons, skills as bullet list (gold-outlined pill heading).
   - Main column: experience and education sections with solid gold pill headings.
   - Gold footer bar at the bottom of the sheet.
   - **Hobbies section omitted** per request.
2. Registered the template in `templates/index.tsx`.
3. Extended `TemplateId` in `types/cv.ts` and validation schema in `lib/validation/schemas.ts`.
4. Added `slateGoldThemeDefaults` in `data/themeConfig.ts` and wired template selection in `components/profile/themeUtils.ts`.
5. Enabled header background color picker for this template in theme settings UI.
6. Mobile header layout uses a two-row grid: row 1 has image and name/title side by side; row 2 has the introduction full width.
7. Removed `min-height: 100vh` from `.slate-gold__page` so the sheet sizes to its content.

## How to test

1. Start the dev server and open a CV profile or resume editor.
2. In Theme settings, select **Slate gold** from the template dropdown.
3. Confirm the preview shows:
   - Dark header with photo, name, job title, and profile summary.
   - Gold ribbon between header and content.
   - Left sidebar with contact icons and skills bullets.
   - Right column with Experience and Education sections.
   - No Hobbies section anywhere.
   - Gold footer bar at the bottom.
4. On mobile viewport, confirm the header layout:
   - Row 1: `[Image]  Name + title` on the same line.
   - Row 2: Introduction text spans the full width below.
5. Fill in contact, skills, experience, and education data and verify all sections render correctly.
6. Test print/export view to confirm the two-column layout is preserved.
7. Change accent, sidebar, and header colors in theme settings and confirm they update the template.
