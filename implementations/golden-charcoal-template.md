# Golden Charcoal Template

## Implementation steps

1. Created a new `golden-charcoal` template in `frontend/src/templates/golden-charcoal/` based on the reference design:
   - `GoldenCharcoalTemplate.tsx` — main two-column layout shell with theme CSS variables
   - `golden-charcoal.css` — dedicated stylesheet for layout, colors, typography, skill bars, and decorative triangles
   - `CvSidebar.tsx` — dark left column with profile photo, contact, education, and skills
   - `EducationSection.tsx` — education entries in the sidebar
   - `SkillsSection.tsx` — skill progress bars in the sidebar
   - `MainContent.tsx` — right column with header, about me, and job experience
   - `CvHeader.tsx` — grey name band with split name styling (last name in accent color)
   - `WorkExperience.tsx` — job entries with right-aligned dates

2. Matched the reference design layout:
   - Left sidebar (~1/3): dark charcoal background, profile image, contact, education, and skills
   - Right column (~2/3): light grey header band, about me, and job experience
   - **References** section from the reference image is not rendered
   - **Skills** moved from the main area to the bottom of the sidebar

3. Visual styling in CSS:
   - Base styles first, then desktop (`min-width: 1024px`), then mobile (`max-width: 1023px`) overrides at the end of `golden-charcoal.css` so mobile rules are not overridden by later defaults

4. Extended theme support:
   - Added `golden-charcoal` to `templateId` in `frontend/src/types/cv.ts`
   - Registered the template in `frontend/src/templates/index.tsx`
   - Added golden charcoal defaults in `frontend/src/data/themeConfig.ts`
   - Added template selection and header background picker support in `ThemeFormSection.tsx`

5. Removed `min-height: 100vh` from `.golden-charcoal__page` so the sheet sizes to its content.

## How to test

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click **Edit** and open the **Theme** section.
4. Select **Golden charcoal** from the **Template** dropdown.
5. Verify the desktop layout:
   - Dark charcoal left sidebar with circular profile photo and white border
   - Yellow triangle accent in the top-left corner
   - Contact Me, Education, and Skills sections in the sidebar (no References)
   - Skill bars fit the sidebar width
   - Light grey header band with name (last name in yellow) and job title
   - About Me and Job Experience sections in the white main column
   - Job dates aligned to the right of each role title
   - Yellow triangle accent in the bottom-right corner
6. Resize to mobile width and verify the layout stacks into a single column.
7. Edit profile, skills, education, and experience content and confirm live preview updates.
8. Change accent, sidebar, and header colors and confirm they apply correctly.
9. Switch to other templates and confirm they still work.
