# Modern Two Column — Profile Image Container Sizing

## Implementation Steps

1. **Always show accent strip container**
   - Updated [`src/templates/modern-two-column/components/CvHeader.tsx`](../frontend/src/templates/modern-two-column/components/CvHeader.tsx).
   - The accent-colored profile image container always renders so the header keeps its left border accent.

2. **Conditional image only**
   - Added `hasProfileImage` using `Boolean(profileImage?.trim())` so whitespace-only URLs are treated as empty.
   - The `<img>` renders only when `hasProfileImage` is true.

3. **Min-width when no image**
   - Mobile: `min-w-2` (8px) on the container.
   - Desktop (`lg:`): `min-w-16` (4rem) on the container.
   - Container stretches to header height via `self-stretch` and `lg:h-full`.

4. **Full size when image is present**
   - Image uses fixed dimensions: 120×120 mobile, 240×240 desktop.
   - Container uses `w-auto lg:aspect-square` so it grows with the image on larger screens.

5. **Header grid**
   - Desktop layout stays `lg:grid-cols-[auto_1fr_320px]` (accent strip | name | contact) in all cases.

## How to Test

### Run locally

```bash
cd C:\Projects\CV\frontend
npm install
npm run dev
```

### Verify no-image state

1. Open the CV and click **Edit** → **Profile**.
2. Clear **Profile image URL** completely.
3. On mobile width, confirm a thin accent strip (~8px) appears beside the name with no image.
4. On desktop (`≥1024px`), confirm the accent strip is 4rem wide and spans the header height.
5. Confirm no broken or empty image placeholder is shown.

### Verify with-image state

1. Enter a valid image URL.
2. Confirm the image renders at 120×120 on mobile and 240×240 on desktop inside the accent container.
3. Confirm the three-column desktop layout (image | name | contact) is preserved.

### Verify edge cases

1. Enter only spaces in **Profile image URL** — treat as no image (thin strip, no `<img>`).
2. Run `npm run build` and confirm the project compiles without errors.
