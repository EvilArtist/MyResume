# Template Picker Modal

## Implementation Steps

1. Extracted reusable [`components/cv/TemplateGalleryGrid.tsx`](../components/cv/TemplateGalleryGrid.tsx):
   - Renders up to 16 template cards with tag chips on previews
   - Optional multi-select tag filter (OR logic — templates matching any active tag)
   - Selected card uses dark border + ring highlight
2. Added [`components/cv/TemplatePickerModal.tsx`](../components/cv/TemplatePickerModal.tsx):
   - Full-screen on mobile (`w-full`, `h-full`)
   - Desktop: `max-w-5xl`, `h-[90%]`, centered with rounded corners
   - Scrollable gallery body; fixed header and footer with **Close** | **Apply**
   - Pending selection only commits on **Apply**; **Close** discards changes
   - Tag filter resets each time the modal opens
3. Updated [`components/editor/sections/ThemeFormSection.tsx`](../components/editor/sections/ThemeFormSection.tsx):
   - Replaced template `<select>` with a button showing the current template label
   - Button opens `TemplatePickerModal` with resume preview data
4. Passed `previewData` into `ThemeFormSection` from:
   - [`components/resume/ResumeDetailPageClient.tsx`](../components/resume/ResumeDetailPageClient.tsx)
   - [`components/editor/EditDrawer.tsx`](../components/editor/EditDrawer.tsx)
5. Refactored home [`components/home/TemplateGallery.tsx`](../components/home/TemplateGallery.tsx) to reuse `TemplateGalleryGrid`.

## How to Test

1. Start the dev server:
   ```bash
   npm run dev
   ```

2. Open a resume (`/resumes/new` or an existing resume) and go to the **Template Config** tab.

3. Confirm the template dropdown is replaced by a button showing the current template name.

4. Click the button — the modal should open:
   - **Mobile**: full viewport width and height
   - **Desktop** (md+): centered panel, `max-w-5xl`, 90% viewport height

5. In the modal:
   - Scroll the gallery; header and **Close** / **Apply** footer stay fixed
   - Click tag chips to filter templates (e.g. **Modern**, **Sidebar**)
   - Click a template card — it shows a bordered/ring selected state
   - Click **Close** — modal closes, template unchanged
   - Reopen, select a different template, click **Apply** — preview and button label update

6. Load a custom template URL and confirm it appears in the modal gallery with a **Custom** tag.

7. On the home page (`/`), confirm the template gallery still works (immediate selection, no modal).
