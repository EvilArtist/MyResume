# Experience Highlights & Desktop Preview Scale

## Implementation steps

1. **Highlights field** (`components/editor/sections/ExperienceFormSection.tsx`)
   - `textToHighlights` no longer trims each line or filters empty lines on input.
   - Preserves trailing spaces and newlines while typing (split on `\n` only).
   - CV templates still filter empty highlights when rendering.

2. **Desktop edit preview** (`components/profile/ScaledCvPreview.tsx`)
   - Added optional `containerFill` prop (default `0.42` for list cards).
   - Scale is computed from container width so the preview fills the requested fraction of the panel.
   - Resume detail edit mode passes `containerFill={0.9}` for a 90% width preview.

## How to test

1. Open `/resumes/{id}` in edit mode on desktop.
2. Go to **Experience** and expand an entry.
3. In **Highlights**, type text with a trailing space — the space should remain.
4. Press **Enter** at the end of a line — a new line should appear.
5. Confirm the left preview panel uses ~90% of the available width (larger than before).
6. Open `/resumes` list cards — previews should still use the smaller default scale.
