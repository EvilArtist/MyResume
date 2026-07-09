# Contact Social Icon Fix

## Implementation steps

1. **Root cause** — SVG imports in `ContactPanel.tsx` resolved to objects (`{ src, ... }`) in Next.js, producing `src="[object Object]"` on `<img>` tags.

2. **Fix** — Use public asset paths (`/assets/facebook.svg`, etc.) for Facebook, LinkedIn, and GitHub icons.

3. **Zalo** — uses `/assets/zalo.svg` from `public/assets/` (same as other social icons).

## How to test

1. Open a resume using the **Modern two column** template.
2. Add contact links for Facebook, LinkedIn, GitHub, Zalo, and Website.
3. Confirm each icon renders correctly in the contact panel (no `[object Object]` in img src).
4. Inspect icons in devtools — `src` should be `/assets/facebook.svg` (or similar), not `[object Object]`.
