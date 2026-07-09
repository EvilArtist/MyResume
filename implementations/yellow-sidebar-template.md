# Yellow Sidebar Template

## Implementation steps

1. Created a new `yellow-sidebar` template in `frontend/src/templates/yellow-sidebar/` with these components:
   - `YellowSidebarTemplate.tsx` — main two-column layout shell
   - `ProfileImage.tsx` — circular profile photo wrapped in a yellow border container
   - `CvSidebar.tsx` — dark left column with photo, name, job title, contact, and skills
   - `ContactSection.tsx` — email, phone, and website with yellow labels
   - `MainContent.tsx` — right column with **Profile**, **Experience**, and **Education**
   - `ExperienceTimeline.tsx` — vertical timeline with yellow dots
   - `SkillBar.tsx` — yellow progress bars on a dark track
   - `SectionHeading.tsx` — yellow circular icon, title, and divider line

2. Matched the reference design layout:
   - Left sidebar: dark charcoal background, yellow accent, contact, and skills
   - Right column: white background with profile summary, experience, and education
   - **Interests** and **Portfolio** sections from the reference image are not rendered

3. Profile image behavior:
   - Desktop: yellow header block at the top of the sidebar with the photo centered and overlapping the block
   - Photo is always wrapped in a container with a yellow border
   - Mobile: photo is positioned in the top-right corner of the information card (name and job title area)

4. Extended theme support:
   - Added `yellow-sidebar` to `templateId` in `frontend/src/types/cv.ts`
   - Registered the template in `frontend/src/templates/index.tsx`
   - Added yellow sidebar defaults in `frontend/src/data/themeConfig.ts`
   - Added template selection and header background picker support in `ThemeFormSection.tsx`

## How to test

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click **Edit** and open the **Theme** section.
4. Select **Yellow sidebar** from the **Template** dropdown.
5. Verify the desktop layout:
   - Dark left sidebar with yellow header block and centered profile photo
   - Profile photo has a yellow border wrapper
   - Name in yellow and job title in white below the photo
   - Contact and skills sections with yellow circular icons
   - White right column with profile, experience timeline, and education
   - No interests or portfolio sections
6. Resize to mobile width and verify:
   - Profile photo appears in the top-right corner of the information card
   - Name and job title remain readable with spacing for the photo
7. Edit profile, skills, education, and experience content and confirm live preview updates.
8. Change accent, sidebar, and header colors and confirm they apply correctly.
9. Switch to other templates and confirm they still work.
