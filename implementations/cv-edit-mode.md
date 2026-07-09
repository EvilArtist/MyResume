# CV Edit Mode

## Implementation Steps

1. **Editor state hook**
   - Added [`src/hooks/useCvEditor.ts`](../frontend/src/hooks/useCvEditor.ts) to manage edit mode, draft copies of CV data and theme, live preview values, save/cancel actions, and save error state.

2. **Save service stubs**
   - Extended [`src/services/cvService.ts`](../frontend/src/services/cvService.ts) with `saveCvData()` and `saveThemeConfig()` async stubs (backend integration deferred).
   - Extended [`src/hooks/useCvData.ts`](../frontend/src/hooks/useCvData.ts) with `setData` and `setTheme` so saved state stays in sync after a successful save.

3. **Floating action controls**
   - Added [`src/components/editor/FloatingEditControls.tsx`](../frontend/src/components/editor/FloatingEditControls.tsx).
   - View mode shows an Edit FAB.
   - Edit mode shows Save and Cancel FABs; Save is hidden until Edit is pressed.

4. **Edit drawer and section swiper**
   - Added [`src/components/editor/EditDrawer.tsx`](../frontend/src/components/editor/EditDrawer.tsx) as a right slide-out panel.
   - Added [`SectionSwiper.tsx`](../frontend/src/components/editor/SectionSwiper.tsx) with synced horizontal header/body swipers, chevron navigation, and swipe support.
   - Added shared form primitives in [`src/components/editor/FormField.tsx`](../frontend/src/components/editor/FormField.tsx).
   - Added section forms:
     - [`ProfileFormSection.tsx`](../frontend/src/components/editor/sections/ProfileFormSection.tsx)
     - [`ContactFormSection.tsx`](../frontend/src/components/editor/sections/ContactFormSection.tsx)
     - [`EducationFormSection.tsx`](../frontend/src/components/editor/sections/EducationFormSection.tsx)
     - [`SkillsFormSection.tsx`](../frontend/src/components/editor/sections/SkillsFormSection.tsx)
     - [`ExperienceFormSection.tsx`](../frontend/src/components/editor/sections/ExperienceFormSection.tsx)
     - [`ThemeFormSection.tsx`](../frontend/src/components/editor/sections/ThemeFormSection.tsx)

5. **Live preview wiring**
   - Updated [`src/App.tsx`](../frontend/src/App.tsx) to render the CV template from `editor.displayData` and `editor.displayTheme` while editing.
   - Overlayed the floating controls and edit drawer on top of the template.

6. **Conditional display for optional fields**
   - [`ContactPanel.tsx`](../frontend/src/templates/modern-two-column/components/ContactPanel.tsx): only shows contact rows with non-empty values.
   - [`CvHeader.tsx`](../frontend/src/templates/modern-two-column/components/CvHeader.tsx): hides profile image column and job title when empty.
   - [`CvSidebar.tsx`](../frontend/src/templates/modern-two-column/components/CvSidebar.tsx): hides Profile, Education, and Skills sections when empty.
   - [`ExperienceTimeline.tsx`](../frontend/src/templates/modern-two-column/components/ExperienceTimeline.tsx): hides empty location, summary, highlights, and the whole section when there are no experience items.

7. **Dynamic contact fields**
   - Contact uses `ContactInfo` in [`src/types/cv.ts`](../frontend/src/types/cv.ts) with mandatory `phone`, `email`, `address` plus optional `links[]`.
   - Mandatory fields are always shown in the editor and cannot be removed.
   - Optional link types: `facebook`, `linkedin`, `github`, `zalo`, `website` (add/remove supported).

8. **Skills and experience accordion editors**
   - Added [`EditorAccordionItem.tsx`](../frontend/src/components/editor/EditorAccordionItem.tsx) for collapsible edit rows.
   - Skills accordion header shows truncated name and level with remove action.
   - Experience accordion header shows `StartYear-EndYear: Title` with remove action.
   - Added [`SkillLevelPicker.tsx`](../frontend/src/components/editor/SkillLevelPicker.tsx) with 5 clickable circle icons (levels 1–5).
   - Updated [`SkillRating.tsx`](../frontend/src/templates/modern-two-column/components/SkillRating.tsx) to render 5 filled circles in the CV preview.

## How to Test

### Run locally

```bash
cd C:\Projects\CV\frontend
npm install
npm run dev
```

Open `http://localhost:5173`.

### Verify floating controls

- [ ] On load, only the Edit button is visible in the bottom-right corner.
- [ ] Click Edit: the drawer opens from the right and Save/Cancel buttons appear.
- [ ] Save and Cancel are not visible before entering edit mode.

### Verify section swiper

- [ ] Drawer shows chevron left/right with the current section name centered in the header.
- [ ] Clicking chevrons slides both header title and body content to the next/previous section.
- [ ] Swiping the body horizontally changes the active section and syncs the header title.
- [ ] Swiping the header title area also changes the active section and syncs the body.

### Verify live preview

- [ ] Change full name in Profile section: header updates immediately.
- [ ] Change accent color in Theme section: contact panel and accent elements update immediately.
- [ ] Clear a contact field: that row disappears from the contact panel while still in edit mode.
- [ ] Remove all education items: Education section disappears from the sidebar preview.
- [ ] Add a new experience item: it appears in the timeline preview.

### Verify save and cancel

- [ ] Click Cancel: drawer closes, FABs return to Edit-only, and unsaved changes are reverted.
- [ ] Make changes, click Save: save state briefly disables buttons, edit mode exits, and changes remain visible.
- [ ] Refresh the page after save: changes reset to original hardcoded data (backend stub does not persist to files yet).

### Verify optional field display

- [ ] Clear profile image URL: image column is removed from header.
- [ ] Clear job title: subtitle line is hidden.
- [ ] Clear profile summary: Profile section is hidden in sidebar.
- [ ] Clear all contact fields: contact panel is hidden.

### Verify contact add/remove

- [ ] Phone, Email, and Address are always visible in the editor with no remove button.
- [ ] In Profile section, use the type dropdown and Add button to add optional link fields.
- [ ] Remove an optional link row: it disappears from both the editor and CV preview.
- [ ] Optional link types are inferred from the value (no type dropdown).
- [ ] Entering a numeric value sets the type to Zalo.
- [ ] URLs containing facebook, linkedin, or github update the header label and icon accordingly.

### Verify skills accordion and level picker

- [ ] Skills list shows collapsed headers with truncated name and level.
- [ ] Click a skill header to expand/collapse its fields.
- [ ] Click circle icons 1–5 to set skill level; preview sidebar updates with 5-circle rating.
- [ ] Remove icon on header deletes the skill.

### Verify experience accordion

- [ ] Experience list shows collapsed headers with `StartYear-EndYear: Title`.
- [ ] Click a header to expand/collapse job fields.
- [ ] Remove icon on header deletes the experience item.

### Verify print behavior

- [ ] Open browser print preview: floating buttons and edit drawer are hidden.

### Build check

```bash
npm run build
```

- [ ] Build completes without TypeScript errors.
