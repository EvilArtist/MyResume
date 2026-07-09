# Green Sidebar Template

## Implementation steps

1. Extended the CV data schema in `frontend/src/types/cv.ts`:
   - Added `CertificationItem` with `name` and `organization`
   - Added `certifications: CertificationItem[]` to `CvData`
   - Added `green-sidebar` to the `templateId` union

2. Updated default data and persistence:
   - Added sample certifications in `frontend/src/data/cvData.ts`
   - Normalized stored CV data in `frontend/src/services/cvService.ts` so older localStorage entries default `certifications` to an empty array

3. Created the `green-sidebar` template in `frontend/src/templates/green-sidebar/`:
   - `GreenSidebarTemplate.tsx` — two-column layout shell
   - `CvSidebar.tsx` — dark green left column with profile image, name, contact, skills, and certifications
   - `ContactSection.tsx` — address, phone, and email with bold labels
   - `CertificationsSection.tsx` — sidebar certifications block, hidden when empty
   - `SkillRating.tsx` — 1-to-5 white dot rating display
   - `MainContent.tsx` — right column with profile summary, work history, and education
   - `WorkHistory.tsx` — two-column date and job details layout
   - `EducationSection.tsx` — two-column graduation year and degree layout
   - `SidebarSectionHeading.tsx` — darker green bar headings for sidebar sections
   - `SectionHeading.tsx` — dark green headings with grey divider for main content

4. Matched the reference design:
   - Left sidebar: dark green background, white text, contact-style certifications
   - Skills show name plus dot ratings from 1 to 5
   - Languages section is not rendered
   - Certifications render only when data is not empty
   - Right column: white background with profile summary, work history, and education

5. Extended editor and theme support:
   - Added `CertificationsFormSection.tsx` and registered it in `EditDrawer.tsx`
   - Registered the template in `frontend/src/templates/index.tsx`
   - Added green sidebar defaults in `frontend/src/data/themeConfig.ts`
   - Added template selection and header background support in `ThemeFormSection.tsx`

## How to test

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click **Edit** and open the **Theme** section.
4. Select **Green sidebar** from the **Template** dropdown.
5. Verify the desktop layout:
   - Dark green left sidebar with centered circular profile photo
   - Sidebar background defaults to `#075700`
   - Contact and Skills section header bars default to `#064600`
   - Work History and Education headings default to `#075700`
   - Name in large white text below the photo
   - Contact, Skills, and Certifications sections with darker green header bars
   - Skills show name and white dot ratings from 1 to 5
   - No Languages section
   - White right column with profile summary, work history, and education
6. Open the **Certifications** editor section:
   - Add, edit, and remove certifications
   - Confirm the sidebar section appears only when at least one certification has content
   - Remove all certification content and confirm the section disappears
7. Open the **Skills** editor section:
   - Change skill levels from 1 to 5 and confirm dot ratings update in the preview
8. Change accent, sidebar, and header colors and confirm they apply correctly.
9. Switch to other templates and confirm they still work.
