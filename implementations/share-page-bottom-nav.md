# Share Page Bottom Navigation

## Implementation steps

1. Created `SharedCvBottomNav` client component in `components/cv/SharedCvBottomNav.tsx`.
2. Added two bottom nav items on the public share page (`/share/[shareToken]`):
   - **Home Page** — links to `/`
   - **Export** — triggers `window.print()` for PDF export
3. Wired the component into `app/share/[shareToken]/page.tsx` below the rendered CV template.

## How to test

1. Open a shared CV URL, e.g. `/share/{shareToken}`.
2. Confirm the bottom nav shows **Home Page** and **Export**.
3. Tap **Home Page** and verify navigation to `/`.
4. Tap **Export** and verify the browser print dialog opens.
5. In print preview, confirm the bottom nav is hidden and only the CV is shown.
