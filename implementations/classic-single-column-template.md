# Classic Single Column Template

## Implementation steps

1. Added a new `classic-single-column` template under `templates/classic-single-column/` matching the provided ATS-friendly design:
   - Centered all-caps name and professional title in the header.
   - Full-width light gray contact bar with phone, email, and address separated by `|`.
   - Optional social links row below the contact line (e.g. `Facebook: facebook.com | LinkedIn: ... | Zalo: ...`).
   - Single-column body with centered all-caps section headings and thin divider lines.
   - **Professional Summary** section uses divider lines above and below the heading.
   - **Work Experience** entries show company (bold, left) and date range (right), italic job title, and bullet highlights.
   - **Education** entries show degree and institution (bold, left) with graduation year (right).
   - **Skills** displayed in a three-column grid.
   - No profile image, sidebar, or decorative elements for ATS compatibility.
2. Registered the template in `data/registerTemplates.ts` with tags: `ATS-Friendly`, `Classic`, `Single-column`.
3. Extended `BuiltinTemplateId` in `types/cv.ts`.
4. Added `classicSingleColumnThemeDefaults` in `data/themeConfig.ts`.

## How to test

1. Start the dev server and open a CV profile or resume editor.
2. In Theme settings, select **Classic single column** from the template dropdown.
3. Confirm the preview shows:
   - Centered name and job title at the top.
   - Gray contact bar with pipe-separated contact details.
   - Social links on a second line below contact details when configured.
   - Professional Summary with framed heading (lines above and below).
   - Work Experience with company/dates on one line and italic job title below.
   - Education with degree/institution left and year right.
   - Skills in three columns.
   - No profile photo or sidebar layout.
4. Fill in profile, experience, education, and skills data and verify all sections render correctly.
5. Test on mobile viewport — job/education rows stack vertically; skills become a single column.
6. Test print/export view to confirm the single-column layout is preserved.
7. Change accent, header background, and divider (sidebar background) colors in theme settings and confirm they update the template.
