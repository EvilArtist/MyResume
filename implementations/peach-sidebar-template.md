# Peach Sidebar Template

## Implementation steps

1. Created a new `peach-sidebar` template in `frontend/src/templates/peach-sidebar/` with these components:
   - `PeachSidebarTemplate.tsx` — main layout shell
   - `CvHeader.tsx` — circular profile photo and peach rounded name/contact block
   - `CvSidebar.tsx` — left column with **Profile summary** and **Skills**
   - `MainContent.tsx` — right column with **Education** above **Experience**
   - `SkillBar.tsx` — horizontal orange progress bars for skill levels
   - `SectionHeading.tsx` — bold section titles

2. Applied the requested section mapping from the reference design:
   - `Summary` → **Profile summary** (left sidebar)
   - `Tech Skills` → **Skills** with progress bars (left sidebar)
   - `Skills` (bulleted list) → **Removed** (not rendered)
   - `Education` → **Education**, placed above Experience (right column)
   - `Expierence` → **Experience** (right column, correctly spelled)

3. Extended theme support in `frontend/src/types/cv.ts`:
   - Added `peach-sidebar` to `templateId`
   - Added `headerBackground` for the peach header box color

4. Registered the template in `frontend/src/templates/index.tsx`.

5. Added template selection and peach-specific theme defaults in `frontend/src/components/editor/sections/ThemeFormSection.tsx`:
   - Switching to **Peach sidebar** applies peach/orange/grey defaults
   - Header background color picker appears for this template

6. Added default peach theme values in `frontend/src/data/themeConfig.ts`.

7. Updated `CvHeader.tsx` so the profile image overlaps the name card:
   - Profile image sits inside a white (`#fff`) rounded container
   - Name card uses `border-radius: 2rem`
   - Name card `margin-left` is `calc(var(--spacing) * -8)` when an image exists, otherwise `0`
   - On mobile, the image stacks above the name card with a `24px` overlap (`-mt-6`)
   - Mobile header uses `padding-x: 0`; desktop uses `padding-x: 2rem`
   - Header bottom padding is `pb-4` on mobile and `pb-8` on desktop
   - Main content card (element after background) has `padding-bottom: 2rem`
   - Experience positions are separated by a horizontal rule between entries

## How to test

1. Start the dev server:
   ```bash
   npm run dev
   ```
2. Open the CV page in the browser.
3. Click **Edit** and open the **Theme** section.
4. Select **Peach sidebar** from the **Template** dropdown.
5. Verify the layout matches the design:
   - Profile image is inside a white rounded container and overlaps the peach name card
   - Name card has `2rem` corner radius and `margin-left: calc(var(--spacing) * -8)` when a photo exists
   - On mobile, the photo sits above the name card with a `24px` overlap
   - On mobile, header horizontal padding is `0`
   - Sidebar top-right and bottom-right corners use `2rem` radius
   - With no profile image, the name card has `margin-left: 0`
   - Peach rounded header block with name, phone, email, and website
   - Left grey sidebar with **Profile summary** and **Skills** progress bars
   - Right white column with **Education** above **Experience**
   - No separate bulleted Skills section on the right
6. Edit profile, skills, education, and experience content and confirm live preview updates.
7. Change accent, sidebar, and header colors and confirm they apply correctly.
8. Switch back to **Modern two column** and confirm the previous template still works.
