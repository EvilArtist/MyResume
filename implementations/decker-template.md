# Decker Template

## Implementation steps

1. Added a new `decker` template under `templates/decker/` matching the provided ATS-friendly design:
   - Large bold sans-serif name at top left with orange-red divider line below.
   - Contact row with bold labels (`Phone`, `Address`, `Email`) separated by square bullets.
   - Social links row below contact line (e.g. `Facebook: ... | LinkedIn: ... | Zalo: ...`).
   - Orange-red section headers with white text and extending divider line.
   - **Profile** section with paragraph text.
   - **Education**, **Work Experience**, and **Certifications** use a split-row layout: dates/location on the left (~25%), title/organization/bullets on the right (~75%).
   - **Skills** displayed in a four-column horizontal grid.
   - Serif body font with sans-serif headings for a classic look.
   - No profile image or sidebar for ATS compatibility.
2. Registered the template in `data/registerTemplates.ts` with tags: `ATS-Friendly`, `Classic`, `Single-column`.
3. Extended `BuiltinTemplateId` in `types/cv.ts`.
4. Added `deckerThemeDefaults` in `data/themeConfig.ts`.

## How to test

1. Start the dev server and open a CV profile or resume editor.
2. In Theme settings, select **Decker** from the template dropdown.
3. Confirm the preview shows:
   - Bold name top-left with orange divider below.
   - Labeled contact fields with square bullet separators.
   - Social links on a second line when configured.
   - Orange section header boxes with extending lines.
   - Profile paragraph text.
   - Education/Experience entries with dates on the left and title/company on the right.
   - Skills in four columns.
   - Certifications section when data is present.
4. Fill in profile, education, experience, skills, and certifications and verify all sections render.
5. Test on mobile — split entries stack vertically; skills become two columns.
6. Test print/export view to confirm layout is preserved.
7. Change accent and divider (sidebar background) colors in theme settings and confirm section headers and lines update.
