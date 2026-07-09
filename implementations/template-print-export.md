# Template Print Export — Desktop Layout

Ensure Export (print) output matches the desktop two-column layout for all templates, including when printing from a mobile viewport.

## Implementation steps

1. **Global print rules** (`app/globals.css`)
   - `@page { margin: 0; }` for full-page CV output
   - `print-color-adjust: exact` to preserve sidebar/accent colors
   - Hide decorative page backgrounds (`.background`)
   - Reset `.cv-theme` min-height for print

2. **Tailwind templates** — added `print:` variants mirroring `lg:` / `md:` breakpoints:
   - **Modern two column**: two-column grid, header grid, timeline columns, image sizes
   - **Peach sidebar**: two-column grid, header row layout
   - **Yellow sidebar**: two-column grid, desktop sidebar header (hide mobile avatar row)
   - **Green sidebar**: two-column grid, sidebar padding, education/work date columns

3. **Golden charcoal** (`templates/golden-charcoal/golden-charcoal.css`)
   - Print media block forces desktop grid (`320px` sidebar + main)
   - Resets mobile `display: contents` / reorder rules
   - Restores desktop typography, triangle sizes, and profile image dimensions

## How to test

1. Open a resume on a **mobile viewport** (or device emulation) at `/resumes/{id}`.
2. Tap **Export** and open print preview.
3. Confirm the layout uses **two columns** (sidebar + main), not stacked mobile layout.
4. Repeat for each template (Modern, Peach, Yellow, Green, Golden Charcoal).
5. Verify sidebar colors, accent bars, and profile images render in print preview.
6. Save as PDF and confirm the exported file matches desktop layout.
7. On desktop, export again and confirm output is unchanged.
